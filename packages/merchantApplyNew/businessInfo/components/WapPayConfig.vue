<template>
  <el-form ref="wapPayRef" :model="form" :disabled="disabled">
    <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
    <template v-if="!this.sourceName">
      <el-row>
        <el-col>
          <normal-form-item label="申请手机WAP支付单笔额度" prop="webPayEveryDeal">
            <el-tooltip
              class="item"
              effect="dark"
              content="申请额度仅审核参考，实际额度将根据商户经营场景设置，功能开通后在商户信息查询-功能详情中查看实际额度。"
              placement="top-start"
            >
              <i class="el-icon-question"></i>
            </el-tooltip>
            <el-input
              v-model="form.webPayEveryDeal"
              placeholder="请输申请入手机WAP支付单笔额度"
              oninput="value=value.replace(/^0(?=\d)/,'').replace(/\D/g,'');"
              maxlength="14"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col>
          <normal-form-item label="申请手机WAP支付单日额度" prop="webPayEveryday">
            <el-input
              v-model="form.webPayEveryday"
              placeholder="请输入申请手机WAP支付单日额度"
              oninput="value=value.replace(/^0(?=\d)|[^\d.]/g,'').replace(/(\.\d{2}).+/,'$1');"
              maxlength="10"
            >
              <span slot="suffix">万元</span>
            </el-input>
          </normal-form-item>
        </el-col>
      </el-row>
      <div class="dashed-divider"></div>
    </template>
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
      <ServiceChargeBtn :active-names="['手机WAP支付']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import PayRateTable from './PayRateTable.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import merDefaultForm from '@/config/default-form/merchant';

export default {
  name: 'WapPayConfig',
  components: {
    PayRateTable,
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
      form: { ...merDefaultForm.otherPayConf.wapPayConfig },
      // 费率项
      rateList: [
        {
          label: '手机WAP支付贷记卡费率',
          busiType: 'WB',
          dcFlag: '01',
          prop: 'creditOpenFlag',
          ref: 'webCreditRateRef',
          visible: 'Y',
          data: [],
        },
        {
          label: '手机WAP支付借记卡费率',
          busiType: 'WB',
          dcFlag: '00',
          prop: 'debitOpenFlag',
          ref: 'webDebitRateRef',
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
      //判断是否所有的手机WAP支付费率都未配置
      if (!flagList.includes('Y') && !notVisibleFeeRate) {
        return '您已选择开通手机WAP支付，请至少配置一种支付费率';
      }
      return '';
    },
  },
  watch: {
    configData: {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          const { wapFeeRateList = [] } = newValue;
          this.form = Object.assign(this.form, newValue);
          // 01-贷记
          this.rateList[0].data = wapFeeRateList.filter((item) => item.dcFlag === '01') || [];
          // 00-借记
          this.rateList[1].data = wapFeeRateList.filter((item) => item.dcFlag === '00') || [];
          const { webPayEveryDeal, webPayEveryday } = this.form;
          // 手机WAP支付单笔额度小于等于0时不回填
          if (Number(webPayEveryDeal) <= 0) {
            this.form.webPayEveryDeal = '';
          }
          //单日额度转换为万元
          if (Number(webPayEveryday) > 0) {
            this.form.webPayEveryday = Number(webPayEveryday) / 10000;
          } else {
            this.form.webPayEveryday = '';
          }

          // 01-贷记
          this.rateList[0].visible = this.channelDetail?.wbCreditFeeFlag;
          // 00-借记
          this.rateList[1].visible = this.channelDetail?.wbDebitFeeFlag;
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
          // 01-贷记
          this.rateList[0].visible = newValue?.wbCreditFeeFlag;
          // 00-借记
          this.rateList[1].visible = newValue?.wbDebitFeeFlag;
        }
      },
    },
  },
  methods: {
    // 校验form表单
    validateForm() {
      //开通了手机WAP支付，但是未配置任何费率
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
      return !flagList.includes(false);
    },

    // 获取手机wap支付配置数据
    getFormData() {
      let wapFeeRateList = [];
      this.rateList.forEach((item) => {
        // 开通费率项，获取费率
        if (this.form[item.prop] && this.form[item.prop] === 'Y') {
          const feeRateList = this.getRef(item.ref)?.getFormData();
          wapFeeRateList = wapFeeRateList.concat(feeRateList);
        }
      });
      this.form.wapFeeRateList = wapFeeRateList;
      const copyForm = { ...this.form };
      const { webPayEveryday } = copyForm;
      //传参时万元转换为元
      if (webPayEveryday) {
        copyForm.webPayEveryday = webPayEveryday * 10000;
      }
      return {
        wapPayConfig: copyForm,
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
