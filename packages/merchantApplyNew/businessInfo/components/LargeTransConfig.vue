<template>
  <el-form ref="largeTransConfigRef" :model="form" :rules="rules" :disabled="disabled">
    <el-row>
      <div v-for="(item, idx) in form.largeTransConfigList" :key="item.businessModel">
        <el-col v-if="!item.disabled" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item
            :label="item.modelName"
            label-width="90px"
            :prop="getPropCheckName(idx, 'switchState')"
            class="switch-label-align"
          >
            <el-switch
              v-model="item.switchState"
              active-value="Y"
              active-text="开通"
              inactive-text="关闭"
              inactive-value="N"
            />
          </el-form-item>
        </el-col>
        <template v-if="item.switchState === 'Y' && !item.disabled">
          <el-col v-if="checkSameCardAuth(item)" :xs="24" :sm="24" :md="24" :lg="4" :xl="4">
            <normal-form-item
              label="商户同名卡充值权限"
              :prop="getPropCheckName(idx, 'merSameCardRechargeFlag')"
              label-width="150px"
              label-position="top"
            >
              <div class="switch-label-style">
                <el-switch v-model="item.merSameCardRechargeFlag" active-value="Y" inactive-value="N"></el-switch>
              </div>
            </normal-form-item>
          </el-col>
          <el-col v-if="!sourceName" :xs="24" :sm="24" :md="24" :lg="4" :xl="4">
            <normal-form-item
              label="调账标识申请类型"
              :prop="getPropCheckName(idx, 'adjustApplyType')"
              label-width="150px"
              :rules="[{ required: true, message: `请选择调账标识申请类型`, trigger: ['blur', 'change'] }]"
            >
              <div class="switch-label-style">
                <el-select v-model="item.adjustApplyType" placeholder="请选择调账标识申请类型">
                  <el-option
                    v-for="selectItem in adjustApplyTypeOptions[item.businessModel]"
                    :key="selectItem.value"
                    :label="selectItem.label"
                    :value="selectItem.value"
                  />
                </el-select>
              </div>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item
              label="银行大额转账手续费率"
              :prop="getPropCheckName(idx, 'feeRate')"
              :rules="[
                { required: true, message: `请输入银行大额转账手续费率`, trigger: 'blur' },
                {
                  validator: (rule, value, callback) => {
                    // 统一校验转账手续费率
                    return validateFeeRatePrice(rule, value, callback, item.businessModel);
                  },
                  trigger: 'blur',
                },
              ]"
            >
              <div slot="tooltip">
                <div slot="content" class="tooltip_txt">
                  <p>消费者通过该功能支付到商户账户，产生的手续费率;</p>
                  商户同名卡充值到商户账户，产生的手续费率;
                </div>
              </div>
              <el-input
                v-model="item.feeRate"
                placeholder="请输入银行大额转账手续费率"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                maxlength="9"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item
              label="银行大额转账固定收取手续费"
              :prop="getPropCheckName(idx, 'feeFixAmt')"
              :rules="[
                { required: true, message: `请输入银行大额转账固定收取手续费`, trigger: 'blur' },
                {
                  validator: (rule, value, callback) => {
                    // 统一校验转账手续费率
                    return validateFeeFixAmtPrice(rule, value, callback, item.businessModel);
                  },
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="item.feeFixAmt"
                placeholder="请输入银行大额转账固定收取手续费"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                maxlength="9"
              >
                <span slot="suffix">元/笔</span>
              </el-input>
            </normal-form-item>
          </el-col>
        </template>
      </div>
    </el-row>
    <el-row v-if="!sourceName">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <div class="col-title">额度申请</div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
        <normal-form-item label="申请银行大额转账单笔额度" prop="largeTransEveryDeal">
          <el-input
            v-model="form.largeTransEveryDeal"
            placeholder="请输入申请银行大额转账单笔额度"
            oninput="value=value.replace(/^0(?=\d)/,'').replace(/\D/g,'')"
            maxlength="14"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
        <normal-form-item label="申请银行大额转账单日额度" prop="largeTransEveryday">
          <el-input
            v-model="form.largeTransEveryday"
            placeholder="请输入申请银行大额转账单日额度"
            oninput="value=value.replace(/^0(?=\d)|[^\d.]/g,'').replace(/(\.\d{2}).+/,'$1');"
            maxlength="10"
          >
            <span slot="suffix">万元</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>

    <template v-if="!sourceName">
      <div class="dashed-divider"></div>
      <!-- 手续费配置 -->
      <ServiceChargeBtn :active-names="['银行大额转账支付']" />
    </template>
  </el-form>
</template>
<script>
import merDefaultForm from '../../../../src/config/default-form/merchant';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { EventBus, getDefineAttrsData } from '../../../../src/utils/comm';
import { cloneDeep, defaultsDeep, isEmpty, isNil, merge } from 'lodash-es';
// import { mapGetters } from 'vuex';


export default {
  name: 'LargeTransConfig',
  components: { ServiceChargeBtn },
  props: {
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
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
    // 顶级渠道商详情
    topChannelInfo: {
      type: Object,
      default: () => ({}),
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    // 自定义校验数据model名称
    propsCheckModelName: {
      type: String,
      default: '',
    },
  },

  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      syncState: false, // 数据同步状态
      form: cloneDeep(merDefaultForm.otherPayConf.largeTransConfigInfo),
      adjustApplyTypeOptions: {
        provisions: [
          {
            label: '四要素',
            value: '01',
          },
          {
            label: '新三要素',
            value: '05',
          },
        ],
        bank: [
          {
            label: '四要素',
            value: '01',
          },
        ],
      },
      rules: {
        largeTransEveryday: [
          {
            required: true,
            message: '请输入银行大额转账单日额度',
            trigger: ['blur', 'change'],
          },
        ],
        largeTransEveryDeal: [
          {
            required: true,
            message: '请输入银行大额转账单笔额度',
            trigger: ['blur', 'change'],
          },
        ],
      },
      // channelDetail:getChannelDetail()
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 获取渠道商补贴支付的底价配置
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
        // 监听值存在
        if (!isEmpty(newValue)) {
          const configDataCopy = cloneDeep(newValue);
          const { largeTransConfigList: largeTransConfigListForm } = this.form;
          this.syncState = configDataCopy.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(configDataCopy, ['largeTransConfigList']);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = defaultsDeep(configDataCopy, this.form);
          }
          const { largeTransConfigList } = newValue;
          // 数组无法使用defaultsDeep
          if (largeTransConfigList) {
            this.form.largeTransConfigList = largeTransConfigListForm.map((item) => {
              const { businessModel } = item;
              const mergeItem = largeTransConfigList.find((v) => v.businessModel === businessModel);
              return merge(item, mergeItem);
            });
          }
          const { allowOfflineGatewayPayFlag, allowOfflineGatewayBankPayFlag } = this.topChannelInfo || {};
          // 同步上级权限
          this.form.largeTransConfigList?.forEach((item) => {
            // 上级备付金模式开关
            if (item.businessModel === 'provisions') {
              item.disabled = allowOfflineGatewayPayFlag !== 'Y';
              // 上级银行模式开关
            } else if (item.businessModel === 'bank') {
              item.disabled = allowOfflineGatewayBankPayFlag !== 'Y';
            }
          });
          const { largeTransEveryDeal } = this.form;
          // 银行大额转账单笔额度小于等于0时不回填
          if (Number(largeTransEveryDeal) <= 0) {
            this.form.largeTransEveryDeal = '';
          }
        }
      },
    },
    topChannelInfo: {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 有返回数据
        if (!isEmpty(newValue)) {
          // 同步上级权限
          this.form.largeTransConfigList?.forEach((item) => {
            // 上级备付金模式开关
            if (item.businessModel === 'provisions') {
              item.disabled = newValue.allowOfflineGatewayPayFlag !== 'Y';
              // 上级银行模式开关
            } else if (item.businessModel === 'bank') {
              item.disabled = newValue.allowOfflineGatewayBankPayFlag !== 'Y';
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
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //
        if (!this.syncState) {
          const syncDataResult = {
            name: 'largeTransConfigInfo',
            value: newValue,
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
  mounted() {
    //  内控则展示调账标识申请类型
    if (this.$SYS_ID === '1') {
      this.adjustApplyTypeOptions['provisions'] = [
        { label: '四要素（18位入账标识、金额、付款人卡号、付款人姓名）', value: '01' },
        { label: '二要素（18位入账标识、金额）', value: '02' },
        // { label: '三要素（18位入账标识、金额、付款人姓名）', value: '03' }, // 历史定义，接口已经下线
        { label: '新二要素（12位入账标识、金额）', value: '04' },
        { label: '新三要素（12位入账标识、金额、付款人姓名）', value: '05' },
      ];
    }
  },
  methods: {
    /**
     * 校验同名卡充值权限,下级不展示同名卡充值配置
     * @param {Object} item
     */
    checkSameCardAuth(item) {
      return (
        this.topChannelInfo.allowMerSameCardRechargeFlag === 'Y' &&
        !this.channelDetail.isSubMerchant &&
        item.hasSameCardRecharge &&
        !this.sourceName
      );
    },
    // 校验表单
    validateForm() {
      let flag = false;
      this.$refs.largeTransConfigRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取银行银行大额转账配置数据
    getFormData() {
      const copyForm = cloneDeep(this.form);
      const { largeTransEveryday, largeTransConfigList } = this.form;
      //传参时万元转换为元
      if (largeTransEveryday) {
        copyForm.largeTransEveryday = largeTransEveryday * 10000;
      }

      // 过滤没有开通传的'N'没有费率
      // 只上传有权限的数据配置
      const reqLargeTransConfigList = [];
      largeTransConfigList.forEach((item) => {
        const { disabled, switchState, feeFixAmt, feeRate } = item;
        const feeFixAmtStr = isNil(feeFixAmt) ? '' : String(feeFixAmt);
        const feeRateStr = isNil(feeRate) ? '' : String(feeRate);
        // 有权限
        if (!disabled) {
          // 关闭有费率
          if (switchState !== 'N' && switchState !== '') {
            reqLargeTransConfigList.push(item);
            // 等于N
          } else if (feeFixAmtStr && feeRateStr) {
            reqLargeTransConfigList.push(item);
          }
        }
      });

      // 存在开关数据
      if (reqLargeTransConfigList.length) {
        copyForm.largeTransConfigList = reqLargeTransConfigList;
      } else {
        copyForm.largeTransConfigList = [];
      }
      return { largeTransConfigInfo: copyForm };
    },

    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     * @param {*} callback
     */
    validfeeRate(value, feeRate, callback) {
      let validMsg = '银行大额转账手续费率不能低于渠道商底价' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '银行大额转账手续费率不能低于上级配置价格' + feeRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '银行大额转账手续费率不能低于商户业务价格' + feeRate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('银行大额转账手续费率不能大于100！'));
      } else {
        callback();
      }
    },

    /**
     * 校验固定手续费
     * @param {string} value
     * @param {string} fixAmt
     * @param {*} callback
     */
    validFixAmt(value, fixAmt, callback) {
      let validMsg = '银行大额转账固定手续费不能低于渠道商底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '银行大额转账固定手续费不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '银行大额转账固定手续费不能低于商户业务价格' + fixAmt + '元';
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
     * @param {string} businessModel
     */
    getFeeRateAmt(businessModel) {
      const businessModelType = {
        bank: 'W10',
        provisions: 'W01',
      };
      const busiType = businessModelType[businessModel] || '';
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === busiType);
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
    /**
     * 根据不同控台接入配置返回form校验的字段名称
     * @param { Number } idx
     * @param { String } attr
     */
    getPropCheckName(idx, attr) {
      let returnName = `largeTransConfigList.${idx}.${attr}`;
      // 存在配置父级字段名称
      if (this.propsCheckModelName) {
        returnName = `${this.propsCheckModelName}.largeTransConfigList.${idx}.${attr}`;
      }
      return returnName;
    },
    /**
     * 校验手续费率底价
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @param {String} businessModel 大额转账业务模式 bank：银行模式 provisions：备付金模式
     */
    validateFeeRatePrice(rule, value, callback, businessModel) {
      const checkFeeRate = this.getFeeRateAmt(businessModel);
      return this.validfeeRate(value, checkFeeRate.rate, callback);
    },
    /**
     * 校验固定收取手续费率底价
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @param {String} businessModel 大额转账业务模式 bank：银行模式 provisions：备付金模式
     */
    validateFeeFixAmtPrice(rule, value, callback, businessModel) {
      const checkFeeRate = this.getFeeRateAmt(businessModel);
      return this.validFixAmt(value, checkFeeRate.fixAmt, callback);
    },
  },
};
</script>
<style lang="scss" scoped>
.col-title {
  padding-top: 20px;
  border-top: 1px dashed #e5e6eb;
  font-size: 14px;
}

.switch-label-style {
  position: relative;
  display: inline-block;
  width: 100%;
  font-size: 14px;
}

::v-deep .switch-label-align .el-form-item__label {
  text-align: left;
}
</style>
