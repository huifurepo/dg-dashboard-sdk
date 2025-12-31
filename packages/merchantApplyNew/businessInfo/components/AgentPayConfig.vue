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
      <el-col>
        <el-form-item label="代发手续费计费模式" prop="fee_formula_type">
          <el-select v-model="form.fee_formula_type" placeholder="请选择">
            <el-option v-for="item in options" :key="item" :label="flagTypeFormat(item)" :value="item"> </el-option>
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row v-if="form.fee_formula_type != ''">
      <!-- 根据选择的代发周期，配置对应的代发费率和代发固定金额 -->
      <div v-for="item in form.agentCycle" :key="item">
        <el-col
          v-if="
            form.fee_formula_type === '01' ||
            form.fee_formula_type === '02' ||
            form.fee_formula_type === '03' ||
            form.fee_formula_type === '04' ||
            form.fee_formula_type === '06'
          "
        >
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
        <el-col v-if="form.fee_formula_type === '05' || form.fee_formula_type === '06'">
          <normal-form-item
            :label="`${item}代发固定金额`"
            :prop="`${item}.fixAmt`"
            :rules="[
              rules.fixAmt,
              { required: true, message: `请填写${item}代发固定金额`, trigger: ['blur', 'change'] },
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
        <el-col v-if="form.fee_formula_type === '03'">
          <normal-form-item
            :label="`${item}封顶值`"
            :prop="`${item}.topAmt`"
            :rules="[
              rules.topAmt,
              { required: true, message: `请填写${item}封顶值`, trigger: ['blur', 'change'] },

              {
                validator: (rule, value, callback) => {
                  validtopAmt(value, callback, item);
                },
              },
            ]"
          >
            <el-input
              v-model="form[item].topAmt"
              :placeholder="`请输入${item}封顶值`"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
              maxlength="9"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.fee_formula_type === '02'">
          <normal-form-item
            :label="`${item}最低收取手续费`"
            :prop="`${item}.floorAmt`"
            :rules="[
              rules.floorAmt,
              { required: true, message: `请填写${item}最低收取手续费`, trigger: ['blur', 'change'] },
              {
                validator: (rule, value, callback) => {
                  validFloorAmt(value, callback, item);
                },
              },
            ]"
          >
            <el-input
              v-model="form[item].floorAmt"
              :placeholder="`请输入${item}最低收取手续费`"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
              maxlength="9"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
      </div>
    </el-row>
    <el-row>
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
        :props-use-supplement-exempt="propsIsUseSupplementExempt"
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
import { cloneDeep, defaultsDeep } from 'lodash-es';
import { validateFeeAmount, validateFeeRate, getValidMsg, dfgetIntervalFeeRate } from '../../../../src/packages/utils/validate.js';

// 
import BusinessMaterial from './BusinessMaterial.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { querySubFeeList } from '../../../../src/api/bffcustmng/user.js';
export default {
  name: 'AgentPayConfig',
  components: {
    BusinessMaterial,
    ServiceChargeBtn,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    // 父组件广播
    eventBus: {
      type: Object,
      default: () => ({}),
    },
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
    propsIsUseSupplementExempt: {
      type: Boolean,
      default: true,
    },
    // // 计费模式选项
    // subfeeConfig: {
    //   type: Object,
    //   default: () => ({}),
    // },
  },
  data() {
    return {
      syncState: false, // 数据同步状态
      options: [],
      form: {
        // 支持代发周期
        agentCycle: [],
        fee_formula_type: '',
        // T1 代发费率和代发固定金额
        T1: {
          feeRate: '',
          fixAmt: '',
          floorAmt: '',
          topAmt: '',
        },
        // D1 代发费率和代发固定金额
        D1: {
          feeRate: '',
          fixAmt: '',
          floorAmt: '',
          topAmt: '',
        },
        // D0 代发费率和代发固定金额
        D0: {
          feeRate: '',
          fixAmt: '',
          floorAmt: '',
          topAmt: '',
        },
        // 代发支付单笔额度
        agentPayEveryDeal: '',
        // 代发支付单笔额度
        agentPayEveryday: '',
        // 是否开通对私代发
        agentPayPrivateFlag: '',
        // 代发费率配置
        agentPayFeeRateList: [],
        // 业务模式说明
        busiInstruction: '',
        // 资金流向说明
        capitalInstruction: '',
        // 功能用途说明
        functionInstruction: '',
        // 代发说明函
        descLetterF471: '',
        // 历史流水证明
        cooperationFlowF475: '',
        // 场景支撑协议或材料
        supportF474: '',
        // 代发业务用途证明材料
        evidenceF473: '',
        // 代发业务开通资质审核表
        openAuditFormF472: '',
      },
      rules: {
        // 代发周期必填校验
        agentCycle: {
          required: true,
          message: '请选择支持代发周期',
          trigger: 'change',
        },
        // 手续计费模式校验
        fee_formula_type: {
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
        floorAmt: {
          message: '请输入最低收取手续费',
          trigger: 'blur',
        },
        topAmt: {
          message: '请输入封顶值',
          trigger: 'blur',
        },
        // 代发支付单笔额度校验
        agentPayEveryDeal: {
          validator: validateFeeAmount,
          trigger: ['blur', 'change'],
        },
      },
      orgAgentPayFeeRateList: [],
      subfeeConfig: {},
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'products']),
    products() {
      return this.$hfStore.getters.products;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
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
          this.getSubFeeList();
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
            const { agentPayType, feeRate, fixAmt, switchState, floorAmt, topAmt } = item;
            // 已选中的代发周期
            if (switchState === 'Y' && !this.form.agentCycle.includes(agentPayType) && agentPayType) {
              this.form.agentCycle.push(agentPayType);
            }
            this.form.fee_formula_type = item.feeFormulaType;
            // 表单中存在的代发周期
            if (this.form[agentPayType]) {
              this.form[agentPayType].feeRate = feeRate;
              this.form[agentPayType].fixAmt = fixAmt;
              this.form[agentPayType].floorAmt = floorAmt;
              this.form[agentPayType].topAmt = topAmt;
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
        // 重要提示，所有的领域组件在数据变动时会自动通知到主应用，所以不要删除，修改该代码
        // ------------------- begin
        if (!this.sourceName) {
          this.$nextTick(() => {
            const agentData = this.getFormData();
            const syncSphereModuleData = {
              sphereModuleId: 'surrogateModule',
              sphereModuleData: agentData?.agentPayConfig,
            };
            this.eventBus.$emit('sphereModuleChange', syncSphereModuleData);
          });
        }
        // ------------------- end
        // 非同步时
        if (!this.syncState) {
          const formData = this.getFormData();
          const syncDataResult = {
            name: 'agentPayConfig',
            value: formData.agentPayConfig,
          };
          // 业务配置修改时，则同步到权限数据模块
          if (!this.sourceName) {
            this.eventBus.$emit('businessOtherPayHandle', syncDataResult);
          }
        }
        this.syncState = false;
      },
    },
    // subfeeConfig: {
    //   deep: true,
    //   immediate: true,
    //   /**
    //    * 监听传入数据，回显页面
    //    */
    //   handler: function (newValue) {
    //     if (newValue) {
    //       this.options = this.getOptions(this.subfeeConfig.feeFormulaMap);
    //       // console.log(this.options, 'options');
    //     }
    //   },
    // },
  },
  methods: {
    async getSubFeeList() {
      try {
        // 尝试从状态中获取huifu_id，优先级：channel_huifu_id > mer_huifu_id > huifuId
        const huifu_id =
          this.$hfStore.state.main.mainState.channel_huifu_id || this.$hfStore.state.main.mainState.mer_huifu_id;
        // huifu_id存在且productId存在
        if (huifu_id && this.products) {
          // 调用querySubFeeList查询子费用列表，指定huifuId，productId和floorTypeList
          const { data } = await querySubFeeList({
            huifuId: huifu_id,
            productId: this.products[0].product_id,
            floorTypeList: ['LL01', 'LL02', 'LL03'],
          });
          // 将查询结果更新到subfeeConfig中
          this.subfeeConfig = data || {};
          this.options = this.getOptions(this.subfeeConfig.feeFormulaMap);
        }
      } catch (error) {
        // 如果发生错误，清空subfeeConfig
        this.subfeeConfig = {};
      }
    },
    getOptions(data) {
      const keys = ['LL01', 'LL02', 'LL03'];
      for (let key of keys) {
        if (data[key] && data[key].length > 0) {
          return data[key];
        }
      }
      return [];
    },
    flagTypeFormat(value) {
      const map = {
        '01': '百分比(%)',
        '02': '百分比(%)+最低收取手续费(元)',
        '03': '百分比(%)+封顶值(元)',
        '05': '固定值(元)',
        '06': '固定值(元)+百分比(%)',
      };
      return map[value];
    },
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
      console.log(this.form, 'formmmmmmmmm');
      const { agentCycle, agentPayEveryDeal, agentPayEveryday, agentPayPrivateFlag, ...agentMaterials } = this.form;
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      const agentPayFeeRateList = [];
      const feeFormulaType = this.form.fee_formula_type;
      agentCycle.forEach((item) => {
        agentPayFeeRateList.push({
          agentPayType: item,
          feeRate: this.form[item]?.feeRate || '',
          fixAmt: this.form[item]?.fixAmt || '',
          topAmt: this.form[item]?.topAmt || '',
          floorAmt: this.form[item]?.floorAmt || '',
          switchState: 'Y',
          feeFormulaType: feeFormulaType,
        });
      });
      agentPayFeeRateList.forEach((item) => {
        if (item.feeFormulaType === '01') {
          this.$delete(item, 'floorAmt');
          this.$delete(item, 'fixAmt');
          this.$delete(item, 'topAmt');
        } else if (item.feeFormulaType === '02') {
          this.$delete(item, 'fixAmt');
          this.$delete(item, 'topAmt');
        } else if (item.feeFormulaType === '03') {
          this.$delete(item, 'floorAmt');
          this.$delete(item, 'fixAmt');
        } else if (item.feeFormulaType === '05') {
          this.$delete(item, 'feeRate');
          this.$delete(item, 'floorAmt');
          this.$delete(item, 'topAmt');
        } else if (item.feeFormulaType === '06') {
          this.$delete(item, 'floorAmt');
          this.$delete(item, 'topAmt');
        }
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
      const feeRate = this.getFeeRate(feeType, 'rate', this.form.feeFormulaType);
      const validMsg = getValidMsg({
        value,
        feeRate,
        feeType: feeType + '代发',
        isSubMerchant: this.channelDetail.isSubMerchant,
        sourceName: this.sourceName,
        unit: '%',
      });
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && validMsg) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    /**
     * 校验最小值
     * @param {string} value
     * @param {string} floorAmt
     */
    validfloorAmt(value, callback, feeType) {
      const feeRate = this.getFeeRate(feeType, 'floorAmt');
      const validMsg = getValidMsg({
        value,
        feeRate,
        feeType: feeType + '代发',
        isSubMerchant: this.channelDetail.isSubMerchant,
        sourceName: this.sourceName,
        unit: '%',
      });
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && validMsg) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    /**
     * 校验封顶值
     * @param {string} value
     * @param {string} topAmt
     */
    validtopAmt(value, callback, feeType) {
      const feeRate = this.getFeeRate(feeType, 'topAmt');
      const validMsg = getValidMsg({
        value,
        feeRate,
        feeType: feeType + '代发',
        isSubMerchant: this.channelDetail.isSubMerchant,
        sourceName: this.sourceName,
        unit: '%',
      });
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && validMsg) {
        callback(new Error(validMsg));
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
      const feeRate = this.getFeeRate(feeType, 'fixAmt');
      const validMsg = getValidMsg({
        value,
        feeRate,
        feeType: feeType + '代发',
        isSubMerchant: this.channelDetail.isSubMerchant,
        sourceName: this.sourceName,
        unit: '元',
      });
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && validMsg) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType, key) {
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
      return dfgetIntervalFeeRate(
        { floorFeeConfigList: this.channelFloorFeeConfigList },
        busiType,
        key,
        this.form.fee_formula_type,
      );
    },

    // 获取其他模块数据 demo
    getModuleStaticeData() {
      // this.$emit('getModuleStaticeDataById', 'largeTransModule', (staticData) => {
      //   // console.log(staticData, '大额转账支付配置数据');
      // });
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
</style>
