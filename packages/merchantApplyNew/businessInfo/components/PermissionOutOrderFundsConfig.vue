<template>
  <el-form ref="outOrderFundsRef" :model="form" :rules="rules" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="全域支付手续费率" prop="feeRate">
          <el-input
            v-model.trim="form.feeRate"
            placeholder="请输入全域支付手续费率"
            maxlength="9"
            @input="handleInput($event, 'feeRate', 100)"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="全域支付保底手续费率" prop="feeFixAmt">
          <el-input v-model.trim="form.feeFixAmt" placeholder="请输入全域支付保底手续费率" maxlength="9">
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <!--      <el-col>-->
      <!--        <normal-form-item label="批次入账手续费率" prop="batchFeeRate">-->
      <!--          <el-input-->
      <!--            v-model.trim="form.batchFeeRate"-->
      <!--            placeholder="请输入批次入账手续费率"-->
      <!--            maxlength="9"-->
      <!--            @input="handleInput($event, 'batchFeeRate', 100)"-->
      <!--          >-->
      <!--            <span slot="suffix">%</span>-->
      <!--          </el-input>-->
      <!--        </normal-form-item>-->
      <!--      </el-col>-->
      <!--      <el-col>-->
      <!--        <normal-form-item label="批次入账保底手续费率" prop="batchFeeFixAmt">-->
      <!--          <el-input v-model.trim="form.batchFeeFixAmt" placeholder="请输入批次入账保底手续费率" maxlength="9">-->
      <!--            <span slot="suffix">元</span>-->
      <!--          </el-input>-->
      <!--        </normal-form-item>-->
      <!--      </el-col>-->
      <el-col>
        <normal-form-item label="对公专属账户开户费" prop="publicFeeFixAmt">
          <el-input v-model.trim="form.publicFeeFixAmt" placeholder="请输入对公专属账户开户费" maxlength="9">
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="对私专属账户开户费" prop="privateFeeFixAmt">
          <el-input v-model.trim="form.privateFeeFixAmt" placeholder="请输入对私专属账户开户费" maxlength="9">
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import { formatFeeRate } from '@/utils/comm';

export default {
  name: 'OutOrderFundsConfig',
  components: {},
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
    // 自助入驻不需要材料
    propsIsNeedMaterials: {
      type: Boolean,
      default: true,
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    // 初始化组件时，是否以当前数据为基准
    useCurrentData: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      syncState: false, // 数据同步状态
      form: {
        batchFeeFixAmt: '',
        batchFeeRate: '',
        feeFixAmt: '',
        feeRate: '',
        privateFeeFixAmt: '',
        publicFeeFixAmt: '',
      },
      rules: {
        batchFeeRate: [
          { required: true, message: '请输入批次入账手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateBatchFeeRate, trigger: ['blur', 'change'] },
        ],
        batchFeeFixAmt: [
          { required: true, message: '请输入批次入账保底手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validateBatchFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        privateFeeFixAmt: [
          { required: true, message: '请输入对私专属账户开户费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validPrivateFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        publicFeeFixAmt: [
          { required: true, message: '请输入对公专属账户开户费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validPublicFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        feeFixAmt: [
          { required: true, message: '请输入全域支付保底手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validateFloorFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        feeRate: [
          { required: true, message: '请输入全域支付手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateFloorFeeRate, trigger: ['blur', 'change'] },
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
    floorFee() {
      const { floorFeeConfigList = [] } = this.channelDetail;
      const configItem = floorFeeConfigList?.find((item) => item.busiType === 'CP01');
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};

      return { rate, fixAmt };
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
        // 监听值存在
        if (newValue) {
          const { outOrderAcctOpenFees } = newValue;
          this.form.feeRate = this.form.feeRate || outOrderAcctOpenFees?.feeRate;
          this.form.feeFixAmt = this.form.feeFixAmt || outOrderAcctOpenFees?.feeFixAmt;
          this.form.privateFeeFixAmt = this.form.privateFeeFixAmt || outOrderAcctOpenFees?.privateFeeFixAmt;
          this.form.publicFeeFixAmt = this.form.publicFeeFixAmt || outOrderAcctOpenFees?.publicFeeFixAmt;
          this.form.batchFeeRate = this.form.batchFeeRate || outOrderAcctOpenFees?.batchFeeRate;
          this.form.batchFeeFixAmt = this.form.batchFeeFixAmt || outOrderAcctOpenFees?.batchFeeFixAmt;
        }
      },
    },
  },
  methods: {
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
     * 批次入账手续费率
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateBatchFeeRate(rule, value, callback) {
      const { rate } = this.getFeeRate('F102');
      let validMsg = '批次入账手续费率不能低于业务配置价格' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '批次入账手续费率不能低于上级配置价格' + rate + '%';
      }
      // 渠道商是否允许商户费率低签
      if (Number(value) < rate) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },

    /**
     * 批次入账保底手续费率
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateBatchFeeFixAmt(rule, value, callback) {
      const { floorAmt } = this.getFeeRate('F102');
      let validMsg = '批次入账保底手续费率不能低于业务配置价格' + floorAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '批次入账保底手续费率不能低于上级配置价格' + floorAmt + '元';
      }
      // 渠道商是否允许商户费率低签
      if (Number(value) < floorAmt) {
        callback(new Error(validMsg));
      }
      // 费率不能大于100
      else if (Number(value) > 100) {
        callback(new Error('全域支付保底手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 全域支付保底手续费率
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateFloorFeeFixAmt(rule, value, callback) {
      const { outOrderFundsConfig } = this.configData;
      const { floorAmt } = this.getFeeRate('F101');

      // 总部商户业务
      if (Number(value) < outOrderFundsConfig?.feeMinAmt && !this.channelDetail.isSubMerchant) {
        callback(new Error('全域支付保底手续费率不能低于业务配置价格' + outOrderFundsConfig?.feeMinAmt + '元'));
      }
      // 上级费率
      else if (Number(value) < floorAmt) {
        callback(new Error('全域支付保底手续费率不能低于上级配置价格' + floorAmt + '元'));
      } else {
        callback();
      }
    },

    /**
     * 全域支付手续费率
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateFloorFeeRate(rule, value, callback) {
      const { outOrderFundsConfig } = this.configData;
      const { rate } = this.getFeeRate('F101');
      // 总部商户业务
      if (Number(value) < outOrderFundsConfig?.feeRate && !this.channelDetail.isSubMerchant) {
        callback(new Error('全域支付手续费率不能低于业务配置价格' + outOrderFundsConfig?.feeRate + '%'));
      }
      // 渠道商是否允许商户费率低签
      else if (Number(value) < rate) {
        callback(new Error('全域支付手续费率不能低于上级配置价格' + rate + '%'));
      }
      // 费率不能大于100
      else if (Number(value) > 100) {
        callback(new Error('全域支付手续费率不能大于100！'));
      } else {
        callback();
      }
    },

    /**
     * 对私开户费金额校验
     * @param {string} value
     * @param {string} feeRate
     */
    validPrivateFeeFixAmt(rule, value, callback) {
      const { outOrderAcctOpenFees } = this.configData;
      const { fixAmt } = this.getFeeRate('F104');
      // 总部商户业务
      if (Number(value) < outOrderAcctOpenFees?.privateFeeFixAmt && !this.channelDetail.isSubMerchant) {
        callback(new Error('对私专属账户开户费不能低于业务配置价格' + outOrderAcctOpenFees?.privateFeeFixAmt + '元'));
      }
      //不允许开户费低签，且商户输入的开户费低于渠道商底价
      if (Number(value) < Number(fixAmt)) {
        callback(new Error('对私专属账户开户费不能低于上级配置价格' + fixAmt + '元'));
      } else {
        callback();
      }
    },
    /**
     * 对公开户费金额校验
     * @param {string} value
     * @param {string} feeRate
     */
    validPublicFeeFixAmt(rule, value, callback) {
      const { outOrderAcctOpenFees } = this.configData;
      const { fixAmt } = this.getFeeRate('F103');
      // 总部商户业务
      if (Number(value) < outOrderAcctOpenFees?.publicFeeFixAmt && !this.channelDetail.isSubMerchant) {
        callback(new Error('对公专属账户开户费不能低于业务配置价格' + outOrderAcctOpenFees?.publicFeeFixAmt + '元'));
      }
      //不允许开户费低签，且商户输入的开户费低于渠道商底价
      else if (Number(value) < Number(fixAmt)) {
        callback(new Error('对公专属账户开户费不能低于上级配置价格' + fixAmt + '元'));
      } else {
        callback();
      }
    },

    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(busiType) {
      //F103-全域资金开户手续费（企业电子账户），F104-全域资金开户手续费（个人电子账户）
      // F101-全域资金管理单笔入账底价 F102-全域资金管理批次入账底价
      const configItem = this.channelDetail?.floorFeeConfigList.find((j) => j.busiType === busiType);
      const { rate = '', fixAmt = '', floorAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt, floorAmt };
    },

    // 表单验证（供父组件调用）
    validateForm() {
      // 此处为了兼容自主入驻不需要传材料的情况
      let flag = false;
      this.$refs.outOrderFundsRef?.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      return { outOrderAcctOpenFees: { ...this.form } };
    },
  },
};
</script>
<style lang="scss" scoped>
.file-wrapper {
  display: inline-block;
}
</style>
