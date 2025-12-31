<template>
  <el-form ref="uniAppPaymentRef" :model="form" :rules="rules" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="借记费率底价(%)" prop="uniAppPay">
          <el-input
            v-model.trim="form.uniAppPay"
            placeholder="请输入借记费率底价(%)"
            maxlength="9"
            @input="handleInput($event, 'uniAppPay', 100)"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="贷记费率底价(%)" prop="uniAppCredit">
          <el-input
            v-model.trim="form.uniAppCredit"
            placeholder="请输入贷记费率底价(%)"
            maxlength="9"
            @input="handleInput($event, 'uniAppCredit', 100)"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <template v-if="!sourceName">
      <!-- 手续费配置 -->
      <ServiceChargeBtn :active-names="['银联线上收银台']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeRate } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { EventBus, formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep } from 'lodash-es';

export default {
  name: 'UniAppPaymentConf',
  components: {
    ServiceChargeBtn,
  },
  props: {
    configData: { type: Object, default: () => ({}) },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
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
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
  },
  data() {
    return {
      syncState: false, // 数据同步状态
      form: { ...merDefaultForm.otherPayConf.uniAppPaymentConf },
      rules: {
        uniAppPay: [
          { required: true, message: '请输入借记费率底价(%)', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateUniAppPay, trigger: ['blur', 'change'] },
        ],
        uniAppCredit: [
          { required: true, message: '请输入贷记费率底价(%)', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateUniAppCredit, trigger: ['blur', 'change'] },
        ],
      },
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
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, ['uniAppPay', 'uniAppCredit']);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = { ...this.form, ...newValue };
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
        //
        if (!this.syncState) {
          const syncDataResult = {
            name: 'uniAppPaymentConf',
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
  methods: {
    floorFee() {
      const configItem = this.channelFloorFeeConfigList?.find((item) => item.busiType === 'AP01');
      const debitRate = configItem?.debitFeeFormulaDescDetail?.rate;
      const creditRate = configItem?.creditFeeFormulaDescDetail?.rate;

      return { debitRate, creditRate };
    },
    /**
     * @description: 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type, max) {
      this.form[type] = formatFeeRate(val, max);
    },
    /**
     * 校验账户固定金额
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateUniAppPay(rule, value, callback) {
      // const { allowMerRateLowSignFlag } = this.channelDetail;
      const { debitRate } = this.floorFee();
      let validMsg = '银联线上收银台借记费率不能低于渠道商底价' + debitRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '银联线上收银台借记费率不能低于上级配置价格' + debitRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '银联线上收银台借记费率不能低于商户业务价格' + debitRate + '%';
      }
      // 渠道商是否允许商户费率低签
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < debitRate) {
        callback(new Error(validMsg));
      }
      // 费率不能大于100
      else if (Number(value) > 100) {
        callback(new Error('银联线上收银台借记费率不能大于100%！'));
      } else {
        callback();
      }
    },

    /**
     * 校验账户出金费率
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateUniAppCredit(rule, value, callback) {
      // const { allowMerRateLowSignFlag } = this.channelDetail;
      const { creditRate } = this.floorFee();
      let validMsg = '银联线上收银台贷记费率不能低于渠道商底价' + creditRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '银联线上收银台贷记费率不能低于上级配置价格' + creditRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '银联线上收银台贷记费率不能低于商户业务价格' + creditRate + '%';
      }
      // 渠道商是否允许商户费率低签
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < creditRate) {
        callback(new Error(validMsg));
      }
      // 费率不能大于100
      else if (Number(value) > 100) {
        callback(new Error('银联线上收银台贷记费率不能大于100%！'));
      } else {
        callback();
      }
    },

    // 表单验证（供父组件调用）
    validateForm() {
      let flag = false;
      this.$refs.uniAppPaymentRef?.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const formData = { uniAppPaymentConf: { ...this.form } };
      return formData;
    },
  },
};
</script>
<style lang="scss" scoped>
.file-wrapper {
  display: inline-block;
}
</style>
