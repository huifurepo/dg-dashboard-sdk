<template>
  <el-form ref="onlinePayRef" :model="form" :disabled="disabled">
    <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
    <template v-for="item in rateList">
      <div v-if="item.dcFlag !== '00' || propsSketchType !== 'A14'" :key="item.prop">
        <normal-form-item
          v-if="item.visible === 'Y'"
          :label="item.label"
          label-position="right"
          class="label-width-auto"
          :prop="item.prop"
        >
          <el-switch v-model="form[item.prop]" inactive-value="N" active-value="Y" />
        </normal-form-item>
        <RechargeRateTable
          v-if="form[item.prop] === 'Y' && item.visible === 'Y'"
          :ref="item.ref"
          :busi-type="item.busiType"
          :dc-flag="item.dcFlag"
          :disabled="disabled"
          :payment-rate-data="item.data"
          :product-id="productId"
          :source-name="sourceName"
        />
      </div>
    </template>

    <template v-if="!sourceName">
      <div class="dashed-divider"></div>
      <ServiceChargeBtn :active-names="['网银充值']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import RechargeRateTable from './RechargeRateTable.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import merDefaultForm from '@/config/default-form/merchant';
import { cloneDeep, defaultsDeep } from 'lodash-es';
import { QUICK_BANK_LIST } from '@/spin-utils/rate-bank.js';

export default {
  name: 'OnlinePayConfig',
  components: {
    RechargeRateTable,
    ServiceChargeBtn,
  },
  props: {
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      form: cloneDeep(merDefaultForm.otherPayConf.onlineRechargeConfig),
      // 费率项
      rateList: [
        {
          label: '网银充值B2C费率(借记)',
          busiType: 'OC',
          dcFlag: '00',
          prop: 'debitB2cOpenFlag',
          ref: 'b2cDebitRateRef',
          visible: 'Y',
          data: [],
        },
        {
          label: '网银充值B2B费率',
          busiType: 'OC',
          dcFlag: '02',
          prop: 'b2bOpenFlag',
          ref: 'b2bRateRef',
          visible: 'Y',
          data: [],
        },
      ],
      bankList: QUICK_BANK_LIST,
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //判断是否所有的费率都没配置
    errorTip() {
      const { debitB2cOpenFlag, b2bOpenFlag } = this.form;
      const flagList = [debitB2cOpenFlag, b2bOpenFlag];
      const notVisibleFeeRate = this.rateList.every((ele) => ele.visible === 'N');
      //判断是否所有的网银充值费率都未配置
      if (!flagList.includes('Y') && !notVisibleFeeRate) {
        return '您已选择开通网银充值，请至少配置一种充值费率';
      }
      return '';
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
        // 值存在
        if (newValue) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form);
          const { onlinePayFeeRateList = [] } = cloneValue;
          this.form = Object.assign({}, newFormData);
          // 00-借记
          this.rateList[0].data = onlinePayFeeRateList.filter((item) => item.dcFlag === '00') || [];
          // 02-B2B
          this.rateList[1].data = onlinePayFeeRateList.filter((item) => item.dcFlag === '02') || [];
          // 00-借记
          this.rateList[0].visible = this.channelDetail?.debitB2cOpenFlag;
          // 02-费率
          this.rateList[1].visible = this.channelDetail?.b2bOpenFlag;
        }
      },
    },
    channelDetail: {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          // 00-借记
          this.rateList[0].visible = newValue?.debitB2cOpenFlag;
          // 02-费率
          this.rateList[1].visible = newValue?.b2bOpenFlag;
        }
      },
    },
  },
  methods: {
    // 校验表单
    validateForm() {
      //开通了网银充值，但是未配置任何费率
      if (this.errorTip) {
        return false;
      }
      const flagList = [];
      // 校验列表
      this.rateList.forEach((item) => {
        // 开通费率项，要校验
        if (this.form[item.prop] && this.form[item.prop] === 'Y') {
          flagList.push(this.getRef(item.ref)?.validateForm());
        }
      });
      return !flagList.includes(false);
    },

    // 获取快捷充值数据
    getFormData() {
      let onlinePayFeeRateList = [];
      this.rateList.forEach((item) => {
        // 开通费率项，获取费率
        if (this.form[item.prop] && this.form[item.prop] === 'Y') {
          const feeRateList = this.getRef(item.ref)?.getFormData();
          onlinePayFeeRateList = onlinePayFeeRateList.concat(feeRateList);
        }
      });
      this.form.onlinePayFeeRateList = onlinePayFeeRateList;
      const copyForm = { ...this.form };
      return {
        onlineRechargeConfig: copyForm,
      };
    },

    /**
     * 获取ref数据
     * @param {string} ref ref值
     */
    getRef(ref) {
      return Array.isArray(this.$refs[ref]) ? this.$refs[ref]?.[0] : this.$refs[ref];
    },
  },
};
</script>
<style scoped>
.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}
</style>
