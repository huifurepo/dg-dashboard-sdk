<template>
  <el-form ref="merAliBnplConfigFormRef" :rules="rules" :model="form" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="手续费率" prop="feeRate">
          <el-input
            v-model="form.feeRate"
            placeholder="请输入手续费率"
            maxlength="9"
            @input="handleInput($event, 'feeRate')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <div class="dashed-divider"></div>
  </el-form>
</template>

<script>
// import { mapGetters } from 'vuex';
import { validateFeeRate } from '@/utils/validate.js';
import { formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep, cloneDeep } from 'lodash-es';

export default {
  name: 'AliBnplConfig',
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
    /** 校验支付宝线下支付手续费率
     * @param {String} newValue
     */
    var validateAliBnplFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.aliBnplFeeRate, '支付宝先享后付');
    };
    return {
      syncState: false, // 数据同步状态
      form: { feeRate: '' },
      //校验规则
      rules: {
        feeRate: [
          { required: true, message: '请输入手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateAliBnplFeeRate, trigger: ['blur', 'change'] },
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
    aliBnplFeeRate() {
      const obj = this.getChannelFeeForType('WS10');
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
          const syncData = getDefineAttrsData(newValue, ['feeRate']);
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
      this.$refs.merAliBnplConfigFormRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const resData = cloneDeep(this.form);
      return {
        aliBnplConfig: resData,
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate, feeType) {
      let validMsg = feeType + '手续费率不能低于渠道商底价' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '手续费率不能低于上级配置价格' + feeRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '手续费率不能低于商户业务价格' + feeRate + '%';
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
