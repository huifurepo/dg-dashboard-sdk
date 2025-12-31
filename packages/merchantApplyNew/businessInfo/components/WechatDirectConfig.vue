<template>
  <el-form ref="merWxDirectConfigFormRef" :rules="rules" :model="form" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="信用卡费率" prop="creditFeeRate">
          <el-input
            v-model="form.creditFeeRate"
            placeholder="请输入信用卡费率"
            maxlength="9"
            @input="handleInput($event, 'creditFeeRate')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="非信用卡费率" prop="debitFeeRate">
          <el-input
            v-model="form.debitFeeRate"
            placeholder="请输入非信用卡费率"
            maxlength="9"
            @input="handleInput($event, 'debitFeeRate')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
// import { mapGetters } from 'vuex';
// import { getChannelDetail } from '@/utils/auth.js';
import { validateFeeRate } from '@/utils/validate.js';
import { formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep, cloneDeep } from 'lodash-es';

export default {
  name: 'WechatDirectConfig',
  components: {},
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
    /** 校验信用卡费率
     * @param {String} newValue
     */
    var wxCreditFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.creditFeeRate, '信用卡费率');
    };
    /** 校验非信用卡费率
     * @param {String} newValue
     */
    var wxDebitFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.debitFeeRate, '非信用卡费率');
    };
    return {
      syncState: false, // 数据同步状态
      form: { creditFeeRate: '', debitFeeRate: '' },
      //校验规则
      rules: {
        creditFeeRate: [
          { required: true, message: '请输入信用卡费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: wxCreditFeeRate, trigger: ['blur', 'change'] },
        ],
        debitFeeRate: [
          { required: true, message: '请输入非信用卡费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: wxDebitFeeRate, trigger: ['blur', 'change'] },
        ],
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 手续费率
    creditFeeRate() {
      const obj = this.getChannelFeeForType('WH01');
      return obj?.rate || '';
    },
    // 手续费率
    debitFeeRate() {
      const obj = this.getChannelFeeForType('WH02');
      return obj?.rate || '';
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
          const syncData = getDefineAttrsData(newValue, ['creditFeeRate', 'debitFeeRate']);
          this.form = defaultsDeep(syncData, this.form);
        }
      },
    },
  },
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
      this.$refs.merWxDirectConfigFormRef.validate((vwxd) => {
        flag = vwxd;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const resData = cloneDeep(this.form);
      return {
        wxDirectConfig: resData,
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate, feeType) {
      let validMsg = feeType + '不能低于渠道商底价' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '不能低于上级配置价格' + feeRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '不能低于商户业务价格' + feeRate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '不能大于100！'));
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
