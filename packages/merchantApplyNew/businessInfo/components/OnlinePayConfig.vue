<template>
  <el-form ref="onlinePayRef" :model="form" :disabled="disabled">
    <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
    <template v-if="!this.sourceName">
      <el-row>
        <el-col>
          <normal-form-item label="申请网银支付单笔额度" prop="onlinePayEveryDeal">
            <el-tooltip
              class="item"
              effect="dark"
              content="申请额度仅审核参考，实际额度将根据商户经营场景设置，功能开通后在商户信息查询-功能详情中查看实际额度。"
              placement="top-start"
            >
              <i class="el-icon-question"></i>
            </el-tooltip>
            <el-input
              v-model="form.onlinePayEveryDeal"
              placeholder="请输入申请网银支付单笔额度"
              oninput="value=value.replace(/^0(?=\d)/,'').replace(/\D/g,'');"
              maxlength="14"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col>
          <normal-form-item label="申请网银支付单日额度" prop="onlinePayEveryday">
            <el-input
              v-model="form.onlinePayEveryday"
              placeholder="请输入申请网银支付单日额度"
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
        :source-name="sourceName"
      />
    </div>
    <template v-if="!sourceName">
      <div class="dashed-divider"></div>
      <ServiceChargeBtn :active-names="['网银支付']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';

import PayRateTable from './PayRateTable.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import merDefaultForm from '../../../../src/config/default-form/merchant';
import { cloneDeep, defaultsDeep } from 'lodash-es';

export default {
  name: 'OnlinePayConfig',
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
      form: cloneDeep(merDefaultForm.otherPayConf.onlinePayConfig),
      // 费率项
      rateList: [
        {
          label: '网银支付B2C贷记卡费率',
          busiType: 'OL',
          dcFlag: '01', //类型标记：00-B2C借记，01-B2C贷记、02-B2B
          prop: 'creditB2cOpenFlag',
          ref: 'b2cCreditRateRef',
          visible: 'Y',
          data: [],
        },
        {
          label: '网银支付B2C借记卡费率',
          busiType: 'OL',
          dcFlag: '00',
          prop: 'debitB2cOpenFlag',
          ref: 'b2cDebitRateRef',
          visible: 'Y',
          data: [],
        },
        {
          label: '网银支付B2B费率',
          busiType: 'OL',
          dcFlag: '02',
          prop: 'b2bOpenFlag',
          ref: 'b2bRateRef',
          visible: 'Y',
          data: [],
        },
      ],
      // channelDetail:getChannelDetail()
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //判断是否所有的费率都没配置
    errorTip() {
      const { creditB2cOpenFlag, debitB2cOpenFlag, b2bOpenFlag } = this.form;
      const flagList = [creditB2cOpenFlag, debitB2cOpenFlag, b2bOpenFlag];
      const notVisibleFeeRate = this.rateList.every((ele) => ele.visible === 'N');
      //判断是否所有的网银支付费率都未配置
      if (!flagList.includes('Y') && !notVisibleFeeRate) {
        return '您已选择开通网银支付，请至少配置一种支付费率';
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
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form);
          const { onlinePayFeeRateList = [] } = cloneValue;
          this.form = Object.assign({}, newFormData);
          // 01-贷记
          this.rateList[0].data = onlinePayFeeRateList.filter((item) => item.dcFlag === '01') || [];
          // 00-借记
          this.rateList[1].data = onlinePayFeeRateList.filter((item) => item.dcFlag === '00') || [];
          // 02-B2B
          this.rateList[2].data = onlinePayFeeRateList.filter((item) => item.dcFlag === '02') || [];
          this.form.onlinePayEveryDeal = newValue.onlinePayEveryDeal || '';
          this.form.onlinePayEveryday = newValue.onlinePayEveryday || '';
          const { onlinePayEveryday } = this.form;
          //单日额度转换为万元
          if (onlinePayEveryday) {
            this.form.onlinePayEveryday = onlinePayEveryday / 10000;
          }

          // 01-贷记
          this.rateList[0].visible = this.channelDetail?.olCreditFeeFlag;
          // 00-借记
          this.rateList[1].visible = this.channelDetail?.olDebitFeeFlag;
          // 02-费率
          this.rateList[2].visible = this.channelDetail?.olB2bFeeFlag;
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
          this.rateList[0].visible = newValue?.olCreditFeeFlag;
          // 00-借记
          this.rateList[1].visible = newValue?.olDebitFeeFlag;
          // 02-费率
          this.rateList[2].visible = newValue?.olB2bFeeFlag;
        }
      },
    },
  },
  methods: {
    // 校验表单
    validateForm() {
      //开通了网银支付，但是未配置任何费率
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

    // 获取快捷支付数据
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
      const { onlinePayEveryday } = copyForm;
      //传参时万元转换为元
      if (onlinePayEveryday) {
        copyForm.onlinePayEveryday = onlinePayEveryday * 10000;
      }
      return {
        onlinePayConfig: copyForm,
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
