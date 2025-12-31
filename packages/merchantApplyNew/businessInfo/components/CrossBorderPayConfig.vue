<template>
  <el-form ref="merCrossBorderPayConfigFormRef" :rules="rules" :model="form" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="B2B网银充值(跨境业务)手续费率" prop="crossBorderB2bFeeRate">
          <el-input
            v-model="form.crossBorderB2bFeeRate"
            placeholder="请输入B2B网银充值(跨境业务)手续费率"
            maxlength="9"
            @input="handleInput($event, 'crossBorderB2bFeeRate')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="B2B网银充值(跨境业务)固定手续费" prop="crossBorderB2bFixAmt">
          <el-input
            v-model="form.crossBorderB2bFixAmt"
            placeholder="请输入B2B网银充值(跨境业务)固定手续费"
            maxlength="6"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="人民币跨境(出境)手续费率" prop="crossBorderRmbFeeRate">
          <el-input
            v-model="form.crossBorderRmbFeeRate"
            placeholder="请输入人民币跨境(出境)手续费率"
            maxlength="6"
            @input="handleInput($event, 'crossBorderRmbFeeRate')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="低于出境起结金额结算固定手续费" prop="crossBorderMinSettleFixAmt">
          <el-input
            v-model="form.crossBorderMinSettleFixAmt"
            placeholder="请输入低于出境起结金额结算固定手续费"
            maxlength="6"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <div class="dashed-divider"></div>
    <!-- 手续费配置 -->
    <template v-if="!sourceName">
      <ServiceChargeBtn :active-names="['跨境支付']" />
    </template>
  </el-form>
</template>

<script>
// import { mapGetters } from 'vuex';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeRate, validateFeeAmount } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { EventBus, formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep, cloneDeep } from 'lodash-es';

export default {
  name: 'CrossBorderPayConfig',
  components: {
    ServiceChargeBtn,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    isEdit: {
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
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
  },
  data() {
    /** 校验支付宝线下支付手续费率
     * @param {String} newValue
     */
    var validateCrossBorderB2bFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.crossBorderB2bFeeRate, 'B2B网银充值');
    };
    /** 校验支付宝JS支付手续费率
     * @param {String} newValue
     */
    var validateCrossBorderB2bFixAmt = (rule, value, callback) => {
      this.validMinfeeRate(value, callback, this.crossBorderB2bFixAmt, 'B2B网银充值');
    };

    /** 校验支付宝保底手续费率
     * @param {String} newValue
     */
    var validateCrossBorderRmbFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.crossBorderRmbFeeRate, '人民币跨境');
    };
    /** 校验支付宝保底手续费率
     * @param {String} newValue
     */
    var validateCrossBorderMinSettleFixAmt = (rule, value, callback) => {
      this.validMinfeeRate(value, callback, this.crossBorderMinSettleFixAmt, '出境起结');
    };
    return {
      syncState: false, // 数据同步状态
      form: { ...merDefaultForm.otherPayConf.crossBorderPayConfig },
      //校验规则
      rules: {
        crossBorderB2bFeeRate: [
          { required: true, message: '请输入B2B网银充值(跨境业务)手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateCrossBorderB2bFeeRate, trigger: ['blur', 'change'] },
        ],
        crossBorderB2bFixAmt: [
          { required: true, message: '请输入B2B网银充值(跨境业务)固定手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateCrossBorderB2bFixAmt, trigger: ['blur', 'change'] },
        ],
        crossBorderRmbFeeRate: [
          { required: true, message: '请输入人民币跨境(出境)手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateCrossBorderRmbFeeRate, trigger: ['blur', 'change'] },
        ],
        crossBorderMinSettleFixAmt: [
          { required: true, message: '请输入低于出境起结金额结算固定手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateCrossBorderMinSettleFixAmt, trigger: ['blur', 'change'] },
        ],
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // B2B网银充值(跨境业务)手续费率
    crossBorderB2bFeeRate() {
      const obj = this.getChannelFeeForType('CB01');
      return obj?.rate || '';
    },
    // B2B网银充值(跨境业务)固定手续费
    crossBorderB2bFixAmt() {
      const obj = this.getChannelFeeForType('CB01');
      return obj?.fixAmt || '';
    },
    // 人民币跨境(出境)手续费率
    crossBorderRmbFeeRate() {
      const obj = this.getChannelFeeForType('CB02');
      return obj?.rate || '';
    },
    // B2B网银充值(跨境业务)固定手续费
    crossBorderMinSettleFixAmt() {
      const obj = this.getChannelFeeForType('CB03');
      return obj?.fixAmt || '';
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 存在监听值
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, [
              'crossBorderB2bFeeRate',
              'crossBorderB2bFixAmt',
              'crossBorderRmbFeeRate',
              'crossBorderMinSettleFixAmt',
            ]);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            // newValue
            if (newValue) {
              Object.assign(this.form, newValue);
            }
          }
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
        // 非同步时
        if (!this.syncState) {
          const syncDataResult = {
            name: 'crossBorderPayConfig',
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
  // mounted() {},
  methods: {
    /**
     * 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type) {
      this.form[type] = formatFeeRate(val, 100);
    },

    // 校验表单
    validateForm() {
      let flag = false;
      this.$refs.merCrossBorderPayConfigFormRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const resData = cloneDeep(this.form);
      return {
        crossBorderPayConfig: resData,
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate, feeType) {
      let validMsg = feeType + '支付手续费率不能低于渠道商底价' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '支付手续费率不能低于上级配置价格' + feeRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '支付手续费率不能低于商户业务价格' + feeRate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '支付手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验保底费率
     * @param {string} value
     * @param {string} feeRate
     */
    validMinfeeRate(value, callback, feeRate, feeType) {
      let validMsg = feeType + '支付手续费率不能低于渠道商底价' + feeRate + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '支付手续费率不能低于上级配置价格' + feeRate + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '支付手续费率不能低于商户业务价格' + feeRate + '元';
      }
      // 不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商费率
     * @description:
     * @param {*} type
     * @return {*} rate
     */
    getChannelFeeForType(type) {
      const configItem = this.channelFloorFeeConfigList.find(({ busiType }) => busiType === type);
      return configItem?.feeFormulaDescDetail || {};
    },
  },
};
</script>
<style lang="scss" scoped>
.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}
</style>
