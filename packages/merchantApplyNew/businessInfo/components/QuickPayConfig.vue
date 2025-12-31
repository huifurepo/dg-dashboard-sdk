<template>
  <el-form ref="quickPayRef" :model="form" :disabled="disabled">
    <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
    <el-row v-if="!sourceName">
      <el-col>
        <normal-form-item label="申请快捷支付单笔额度" prop="quickPayEveryDeal">
          <el-tooltip
            class="item"
            effect="dark"
            content="申请额度仅审核参考，实际额度将根据商户经营场景设置，功能开通后在商户信息查询-功能详情中查看实际额度。"
            placement="top-start"
          >
            <i class="el-icon-question"></i>
          </el-tooltip>
          <el-input
            v-model="form.quickPayEveryDeal"
            placeholder="请输入申请快捷支付单笔额度"
            oninput="value=value.replace(/^0(?=\d)/,'').replace(/\D/g,'')"
            maxlength="14"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="申请快捷支付单日额度" prop="quickPayEveryday">
          <el-input
            v-model="form.quickPayEveryday"
            placeholder="请输入申请快捷支付单日额度"
            oninput="value=value.replace(/^0(?=\d)|[^\d.]/g,'').replace(/(\.\d{2}).+/,'$1');"
            maxlength="10"
          >
            <span slot="suffix">万元</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col v-if="channelDetail.allowQuickPayExemptSmsFlag === 'Y'">
        <normal-form-item
          label="开通快捷免短业务"
          label-position="right"
          prop="exemptSmsOpenFlag"
          class="label-width-auto custom_margin"
        >
          <el-switch v-model="form.exemptSmsOpenFlag" inactive-value="N" active-value="Y" />
        </normal-form-item>
        <normal-form-item
          v-if="!sourceName && form.exemptSmsOpenFlag === 'Y'"
          label="免短信验证额度"
          prop="exemptSmsMaxAmt"
          :rules="[{ required: true, message: '请输入免短信验证额度', trigger: ['blur', 'change'] }]"
        >
          <el-input
            v-model="form.exemptSmsMaxAmt"
            placeholder="请输入免短信验证额度，不大于10000"
            oninput="value=value.replace(/^0(?=\d)|[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>10000){value=10000}"
            maxlength="8"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <div class="dashed-divider"></div>
    <div v-for="item in rateList" :key="item.prop">
      <normal-form-item
        v-if="item.visible === 'Y'"
        :label="item.label"
        label-position="right"
        class="label-width-auto"
        :prop="item.prop"
      >
        <el-switch v-model="form[item.prop]" inactive-value="N" active-value="Y" />
      </normal-form-item>
      <PayRateTable
        v-if="form[item.prop] === 'Y' && item.visible === 'Y'"
        :ref="item.ref"
        :busi-type="item.busiType"
        :dc-flag="item.dcFlag"
        :disabled="disabled"
        :payment-rate-data="item.data"
        :product-id="productId"
      />
    </div>
    <template v-if="!sourceName">
      <div class="dashed-divider"></div>
      <ServiceChargeBtn :active-names="['快捷支付']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import PayRateTable from './PayRateTable.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import merDefaultForm from '@/config/default-form/merchant';

export default {
  name: 'QuickPayConfig',
  components: {
    PayRateTable,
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
      form: { ...merDefaultForm.otherPayConf.quickPayConfig },
      // 借记卡费率
      debitRateData: [{}],
      // 贷记卡费率
      creditRateData: [{}],
      // 费率项

      rateList: [
        {
          label: '快捷支付贷记卡费率',
          busiType: 'QK',
          dcFlag: '01',
          prop: 'creditOpenFlag',
          ref: 'creditRateRef',
          visible: 'Y',
          data: [],
        },
        {
          label: '快捷支付借记卡费率',
          busiType: 'QK',
          dcFlag: '00',
          prop: 'debitOpenFlag',
          ref: 'debitRateRef',
          visible: 'Y',
          data: [],
        },
      ],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //判断是否所有的费率都没配置
    errorTip() {
      const { creditOpenFlag, debitOpenFlag } = this.form;
      const flagList = [creditOpenFlag, debitOpenFlag];
      const notVisibleFeeRate = this.rateList.every((ele) => ele.visible === 'N');
      //判断是否所有的快捷支付费率都未配置
      if (!flagList.includes('Y') && !notVisibleFeeRate) {
        return '您已选择开通快捷支付，请至少配置一种支付费率';
      }
      return '';
    },
  },
  watch: {
    'configData': {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          const { quickPayFeeRateList = [] } = newValue;
          this.form = Object.assign(this.form, newValue);
          // 01-贷记
          this.rateList[0].data = quickPayFeeRateList.filter((item) => item.dcFlag === '01') || [];
          // 00-借记
          this.rateList[1].data = quickPayFeeRateList.filter((item) => item.dcFlag === '00') || [];
          const { quickPayEveryday } = this.form;
          //单日额度转换为万元
          if (quickPayEveryday) {
            this.form.quickPayEveryday = quickPayEveryday / 10000;
          }
        }
      },
    },
    'channelDetail.allowQuickPayExemptSmsFlag': {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 上级渠道商未开通对应权限，exemptSmsOpenFlag 传空，GALV-2654
        if (newValue === 'N') {
          this.form.exemptSmsOpenFlag = null;
        }
      },
    },
    'channelDetail': {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          // 01-贷记
          this.rateList[0].visible = newValue.qkCreditFeeFlag;
          this.rateList[1].visible = newValue.qkDebitFeeFlag;
        }
      },
    },
  },
  methods: {
    // 校验表单
    validateForm() {
      //快捷支付打开，但是贷记卡和借记卡费率都未配置
      if (this.errorTip) {
        return false;
      }
      const flagList = [];
      this.rateList.forEach((item) => {
        // 开通项，要校验
        if (this.form[item.prop] && this.form[item.prop] === 'Y') {
          flagList.push(this.getRef(item.ref)?.validateForm());
        }
      });
      let flag = true;
      this.$refs.quickPayRef.validate((valid) => {
        flag = valid;
      });
      return !flagList.includes(false) && flag;
    },

    // 获取快捷支付数据
    getFormData() {
      let quickPayFeeRateList = [];
      this.rateList.forEach((item) => {
        // 开通费率项，获取费率
        if (this.form[item.prop] && this.form[item.prop] === 'Y') {
          const feeRateList = this.getRef(item.ref)?.getFormData();
          quickPayFeeRateList = quickPayFeeRateList.concat(feeRateList);
        }
      });
      this.form.quickPayFeeRateList = quickPayFeeRateList;
      const copyForm = { ...this.form };
      const { quickPayEveryday } = copyForm;
      //传参时万元转换为元
      if (quickPayEveryday) {
        copyForm.quickPayEveryday = quickPayEveryday * 10000;
      }
      return {
        quickPayConfig: copyForm,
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
<style lang="scss" scoped>
.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}

.custom_margin {
  margin-bottom: 10px;
}

@media only screen and (min-width: 1200px) {
  ::v-deep {
    .el-col-lg-8 {
      min-width: 310px;
    }
  }
}
</style>
