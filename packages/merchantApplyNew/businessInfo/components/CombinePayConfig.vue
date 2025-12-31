<template>
  <el-form ref="combinePayRef" :model="form" :rules="rules" :disabled="disabled">
    <el-row>
      <el-col>
        <normal-form-item label="补贴支付账户出金固定金额" prop="feeFixAmt">
          <el-input
            v-model.trim="form.feeFixAmt"
            placeholder="请输入补贴支付账户出金固定金额"
            maxlength="9"
            @input="handleInput($event, 'feeFixAmt', 100000)"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="补贴支付账户出金费率" prop="feeRate">
          <el-input
            v-model.trim="form.feeRate"
            placeholder="请输入补贴支付账户出金费率"
            maxlength="9"
            @input="handleInput($event, 'feeRate', 100)"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <template v-if="!sourceName">
      <BusinessMaterial
        v-if="propsIsNeedMaterials"
        ref="businessMaterialRef"
        material-type="combinePay"
        :config-data="form"
        :disabled="disabled"
        :props-control-flags.sync="propsControlFlags"
      />
      <div class="dashed-divider"></div>
      <!-- 手续费配置 -->
      <ServiceChargeBtn :active-names="['补贴支付']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
// import  { getChannelDetail } from '../../../../src/utils/auth';

import ServiceChargeBtn from './ServiceChargeBtn.vue';
import BusinessMaterial from './BusinessMaterial.vue';
import { validateFeeAmount, validateFeeRate } from '../../../../src/utils/validate.js';
import merDefaultForm from '../../../../src/config/default-form/merchant';
import { EventBus, formatFeeRate, getDefineAttrsData } from '../../../../src/utils/comm';
import { defaultsDeep } from 'lodash-es';

export default {
  name: 'CombinePayConfig',
  components: {
    ServiceChargeBtn,
    BusinessMaterial,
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
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
  },
  data() {
    return {
      syncState: false, // 数据同步状态
      form: { ...merDefaultForm.otherPayConf.combinePayConfig },
      rules: {
        feeFixAmt: [
          { required: true, message: '请输入补贴支付账户出金固定金额', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validateFloorFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        feeRate: [
          { required: true, message: '请输入补贴支付账户出金费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateFloorFeeRate, trigger: ['blur', 'change'] },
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
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, ['feeRate', 'feeFixAmt']);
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
            name: 'combinePayConfig',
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
      const configItem = this.channelFloorFeeConfigList?.find((item) => item.busiType === 'CP01');
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};

      return { rate, fixAmt };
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
    validateFloorFeeFixAmt(rule, value, callback) {
      // const { allowMerRateLowSignFlag } = this.channelDetail;
      const { fixAmt } = this.floorFee();
      let validMsg = '补贴支付账户出金固定金额不能低于渠道商底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '补贴支付账户出金固定金额不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '补贴支付账户出金固定金额不能低于商户业务价格' + fixAmt + '元';
      }
      // 渠道商是否允许商户费率低签
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error(validMsg));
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
    validateFloorFeeRate(rule, value, callback) {
      // const { allowMerRateLowSignFlag } = this.channelDetail;
      const { rate } = this.floorFee();
      let validMsg = '补贴支付账户出金费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '补贴支付账户出金费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '补贴支付账户出金费率不能低于商户业务价格' + rate + '%';
      }
      // 渠道商是否允许商户费率低签
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
      }
      // 费率不能大于100
      else if (Number(value) > 100) {
        callback(new Error('补贴支付账户出金费率不能大于100%！'));
      } else {
        callback();
      }
    },

    // 表单验证（供父组件调用）
    validateForm() {
      // 此处为了兼容自主入驻不需要传材料的情况
      let flag = false;
      // 此处为了兼容自主入驻不需要传材料的情况
      if (this.propsIsNeedMaterials) {
        flag = this.$refs.businessMaterialRef?.validateForm();
      } else {
        flag = true;
      }
      this.$refs.combinePayRef?.validate((valid) => {
        flag = flag && valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      const formData = { combinePayConfig: { ...this.form, ...businessMaterialData } };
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
