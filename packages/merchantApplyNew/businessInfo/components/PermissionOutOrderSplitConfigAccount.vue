<template>
  <el-form ref="outOrderFundsRef" :model="form" :rules="rules" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="全域资金分账手续费费率" prop="feeRate">
          <el-input
            v-model.trim="form.feeRate"
            placeholder="请输入全域资金分账手续费费率"
            maxlength="9"
            @input="handleInput($event, 'feeRate', 100)"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="全域资金分账手续费固定金额" prop="fixAmt">
          <el-input v-model.trim="form.fixAmt" placeholder="请输入全域资金分账手续费固定金额" maxlength="9">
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
  name: 'OutOrderSplitConfigAccount',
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
        fixAmt: '',
        feeRate: '',
      },
      rules: {
        fixAmt: [
          { required: true, message: '请输入全域资金分账固定手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validateFloorFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        feeRate: [
          { required: true, message: '请输入全域资金分账手续费率', trigger: ['blur', 'change'] },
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
          this.form.feeRate = this.form.feeRate || newValue?.feeRate;
          this.form.fixAmt = this.form.fixAmt || newValue?.fixAmt;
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
     * 全域资金分账固定手续费
     * @param {Object} rule 规则
     * @param {String} value 输入的值
     * @param {Function} callback 回调方法
     */
    validateFloorFeeFixAmt(rule, value, callback) {
      const { fixAmt } = this.configData;
      const { fixAmt: fix_amt } = this.getFeeRate('FZ02');
      // 总部商户业务
      if (Number(value) < fixAmt && !this.channelDetail.isSubMerchant) {
        callback(new Error('全域资金分账固定手续费不能低于业务配置价格' + fixAmt + '元'));
      }
      // 上级费率
      else if (Number(value) < fix_amt) {
        callback(new Error('全域资金分账固定手续费不能低于上级配置价格' + fix_amt + '元'));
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
      const { feeRate } = this.configData;
      const { rate } = this.getFeeRate('F112');
      // 总部商户业务
      if (Number(value) < feeRate && !this.channelDetail.isSubMerchant) {
        callback(new Error('全域资金分账手续费率不能低于业务配置价格' + feeRate + '%'));
      }
      // 渠道商是否允许商户费率低签
      else if (Number(value) < rate) {
        callback(new Error('全域资金分账手续费率不能低于上级配置价格' + rate + '%'));
      }
      // 费率不能大于100
      else if (Number(value) > 100) {
        callback(new Error('全域资金分账手续费率不能大于100！'));
      } else {
        callback();
      }
    },

    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(busiType) {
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
      return { outOrderSplitConfig: { ...this.form } };
    },
  },
};
</script>
<style lang="scss" scoped>
.file-wrapper {
  display: inline-block;
}
</style>
