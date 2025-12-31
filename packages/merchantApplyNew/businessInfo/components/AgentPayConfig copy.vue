<template>
  <el-form ref="agentPayRef" :model="form" :rules="rules" :disabled="disabled" label-position="top">
    <el-row>
      <el-col>
        <el-form-item label="支持代发周期" prop="agentCycle">
          <el-checkbox-group v-model="form.agentCycle">
            <el-checkbox v-if="channelDetail.allowAgentpayOpenFlagT1 === 'Y'" label="T1" />
            <el-checkbox v-if="channelDetail.allowAgentpayOpenFlagD1 === 'Y'" label="D1" />
            <el-checkbox v-if="channelDetail.allowAgentpayOpenFlagD0 === 'Y'" label="D0" />
          </el-checkbox-group>
        </el-form-item>
      </el-col>
      <!-- 根据选择的代发周期，配置对应的代发费率和代发固定金额 -->
      <div v-for="item in form.agentCycle" :key="item">
        <el-col>
          <normal-form-item
            :label="`${item}代发费率`"
            :prop="`${item}.feeRate`"
            :rules="[
              { required: true, message: `请填写${item}代发费率底价`, trigger: ['blur', 'change'] },
              rules.feeRate,
              {
                validator: (rule, value, callback) => {
                  validfeeRate(value, callback, item);
                },
              },
            ]"
          >
            <el-input
              v-model="form[item].feeRate"
              :placeholder="`请输入${item}代发费率`"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
              maxlength="8"
            >
              <span slot="suffix">%</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col>
          <normal-form-item
            :label="`${item}代发固定金额`"
            :prop="`${item}.fixAmt`"
            :rules="[
              rules.fixAmt,
              {
                validator: (rule, value, callback) => {
                  validFixAmt(value, callback, item);
                },
              },
            ]"
          >
            <el-input
              v-model="form[item].fixAmt"
              :placeholder="`请输入${item}代发固定金额`"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
              maxlength="9"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
      </div>
      <template v-if="!sourceName">
        <el-col>
          <normal-form-item label="代发支付单笔额度" prop="agentPay_every_deal">
            <el-input
              v-model="form.agentPayEveryDeal"
              placeholder="请输入代发支付单笔额度"
              oninput="value=value.replace(/^0(?=\d)/,'').replace(/\D/g,'');"
              maxlength="14"
              :rules="[
                rules.agentPayEveryDeal,
                {
                  validator: (rule, value, callback) => {
                    validateFeeAmount(value, callback, item);
                  },
                },
              ]"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col>
          <normal-form-item label="代发支付单日额度" prop="agentPayEveryday">
            <el-input
              v-model="form.agentPayEveryday"
              placeholder="请输入代发支付单日额度"
              oninput="value=value.replace(/^0(?=\d)|[^\d.]/g,'').replace(/(\.\d{2}).+/,'$1');"
              maxlength="10"
            >
              <span slot="suffix">万元</span>
            </el-input>
          </normal-form-item>
        </el-col>
      </template>
    </el-row>

    <normal-form-item
      v-if="channelDetail.allowAgentpayPrivateFlag === 'Y'"
      label="是否开通对私代发"
      prop="agentPayPrivateFlag"
      label-position="right"
      class="label-width-auto"
    >
      <el-switch v-model="form.agentPayPrivateFlag" active-value="Y" inactive-value="N" />
    </normal-form-item>
    <template v-if="!sourceName">
      <BusinessMaterial
        v-if="propsIsNeedMaterials"
        ref="businessMaterialRef"
        material-type="agentPay"
        :config-data="form"
        :disabled="disabled"
        :props-use-supplement-exempt="true"
        :props-control-flags.sync="propsControlFlags"
        :props-is-need-business-desc="false"
      />
      <div class="dashed-divider"></div>
      <ServiceChargeBtn :active-names="['代发支付']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import BusinessMaterial from './BusinessMaterial.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { EventBus } from '@/utils/comm';
import { cloneDeep, defaultsDeep } from 'lodash-es';

export default {
  name: 'AgentPayConfig',
  components: {
    BusinessMaterial,
    ServiceChargeBtn,
  },
  props: {
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [] }),
    },
    // 自助入驻不需要材料
    propsIsNeedMaterials: {
      type: Boolean,
      default: true,
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      syncState: false, // 数据同步状态
      form: {
        // 支持代发周期
        agentCycle: [],
        // T1 代发费率和代发固定金额
        T1: {
          feeRate: '',
          fixAmt: '',
        },
        // D1 代发费率和代发固定金额
        D1: {
          feeRate: '',
          fixAmt: '',
        },
        // D0 代发费率和代发固定金额
        D0: {
          feeRate: '',
          fixAmt: '',
        },
        ...merDefaultForm.otherPayConf.agentPayConfig,
      },
      rules: {
        // 代发周期必填校验
        agentCycle: {
          required: true,
          message: '请选择支持代发周期',
          trigger: 'change',
        },
        // 代发费率校验
        feeRate: {
          validator: validateFeeRate,
          trigger: ['blur', 'change'],
        },
        // 代发固定金额校验
        fixAmt: {
          validator: validateFeeAmount,
          trigger: ['blur', 'change'],
        },
        // 代发支付单笔额度校验
        agentPayEveryDeal: {
          validator: validateFeeAmount,
          trigger: ['blur', 'change'],
        },
      },
      orgAgentPayFeeRateList: [],
    };
  },
  computed: {
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // ...mapGetters(['channelDetail']),
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //
        if (newValue) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form);
          this.syncState = newValue.__syncState__;
          const { agentPayFeeRateList = [] } = newValue;
          this.orgAgentPayFeeRateList = cloneDeep(agentPayFeeRateList);
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = { agentPayFeeRateList: agentPayFeeRateList };
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = Object.assign({}, newFormData);
            const { agentPayEveryDeal, agentPayEveryday } = this.form;
            // 单笔额度小于等于0时不回填
            if (Number(agentPayEveryDeal) <= 0) {
              this.form.agentPayEveryDeal = '';
            }
            //单日额度转换为万元
            if (Number(agentPayEveryday) > 0) {
              this.form.agentPayEveryday = Number(agentPayEveryday) / 10000;
            } else {
              this.form.agentPayEveryday = '';
            }
          }

          this.form.agentCycle = [];
          agentPayFeeRateList.forEach((item) => {
            const { agentPayType, feeRate, fixAmt, switchState } = item;
            // 已选中的代发周期
            if (switchState === 'Y' && !this.form.agentCycle.includes(agentPayType) && agentPayType) {
              this.form.agentCycle.push(agentPayType);
            }
            // 表单中存在的代发周期
            if (this.form[agentPayType]) {
              this.form[agentPayType].feeRate = feeRate;
              this.form[agentPayType].fixAmt = fixAmt;
            }
          });
        }
      },
    },
    form: {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       */
      handler: function () {
        // 非同步时
        if (!this.syncState) {
          const formData = this.getFormData();
          const syncDataResult = {
            name: 'agentPayConfig',
            value: formData.agentPayConfig,
          };
          // 业务配置修改时，则同步到权限数据模块
          if (!this.sourceName) {
            EventBus.$emit('businessOtherPayHandle', syncDataResult);
          }
        }
        this.syncState = false;
      },
    },
  },
  methods: {
    // 校验
    validateForm() {
      let flag = false;
      // 此处为了兼容自主入驻不需要传材料的情况
      if (this.propsIsNeedMaterials) {
        flag = this.$refs?.businessMaterialRef?.validateForm();
      } else {
        flag = true;
      }
      this.$refs?.agentPayRef?.validate((valid) => {
        flag = flag && valid;
      });
      return flag;
    },

    // 获取form数据
    getFormData() {
      const { agentCycle, agentPayEveryDeal, agentPayEveryday, agentPayPrivateFlag, ...agentMaterials } = this.form;
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      const agentPayFeeRateList = [];
      agentCycle.forEach((item) => {
        agentPayFeeRateList.push({
          agentPayType: item,
          feeRate: this.form[item]?.feeRate || '',
          fixAmt: this.form[item]?.fixAmt || '',
          switchState: 'Y',
        });
      });

      // 判断服务下发已经开通的
      if (this.orgAgentPayFeeRateList && this.orgAgentPayFeeRateList.length) {
        this.orgAgentPayFeeRateList.forEach((payItem) => {
          // 查找关闭的数据
          const closeItem = agentPayFeeRateList.find((rItem) => rItem.agentPayType === payItem.agentPayType);
          // 没找到就是关闭了
          if (!closeItem) {
            payItem.switchState = 'N';
            agentPayFeeRateList.push(payItem);
          }
        });
      }

      return {
        agentPayConfig: {
          ...agentMaterials,
          agentPayFeeRateList,
          agentPayEveryDeal,
          agentPayEveryday: agentPayEveryday * 10000,
          agentPayPrivateFlag,
          ...businessMaterialData,
        },
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeType) {
      const { rate } = this.getFeeRate(feeType);
      let validMsg = feeType + '代发费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '代发费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '代发费率不能低于商户业务价格' + rate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '代发费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 代发固定金额
     * @param {string} value
     * @param {string} feeRate
     */
    validFixAmt(value, callback, feeType) {
      const { fixAmt } = this.getFeeRate(feeType);
      let validMsg = feeType + '代发固定金额不能低于渠道商底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '代发固定金额不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '代发固定金额不能低于商户业务价格' + fixAmt + '元';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType) {
      let busiType = '';
      // T1
      if (feeType === 'T1') {
        busiType = 'LL03';
        // D1
      } else if (feeType === 'D1') {
        busiType = 'LL02';
        // D0
      } else if (feeType === 'D0') {
        busiType = 'LL01';
      }
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === busiType);
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
  },
};
</script>
<style lang="scss" scoped>
::v-deep {
  .el-checkbox-group {
    height: 36px;
  }
}

.file-wrapper {
  display: inline-block;
}

// .normal-form-item {
//   ::v-deep {
//     .normal-label-txt {
//       display: inline-block;
//       overflow: hidden;
//       width: 120px;
//       padding-left: 10px;
//       text-align: left;
//       text-overflow: ellipsis;
//       white-space: nowrap;
//     }
//   }
// }
</style>
