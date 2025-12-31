<!-- 商户详情其他配置 -->
<template>
  <CommonCollapseItem head-title="其他配置" head-bg-color="grey" name="otherConfig">
    <el-descriptions title="">
      <template v-for="(value, key) in labelMap">
        <el-descriptions-item v-if="showDataConfig[key]" :key="key" :label="value">
          <template slot="label">
            <span>{{ value }}</span>
            <el-tooltip
              v-if="key === 'supportDebitFlag'"
              popper-class="normal-tooltips"
              effect="light"
              content="此功能仅限制银联二维码和POS刷卡的交易"
              placement="top-start"
            >
              <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
            </el-tooltip>
          </template>
          <span :class="propsOtherBusinessConfig[key] === 'Y' ? 'active' : ''">
            {{ propsOtherBusinessConfig[key] | openFlagFormat }}
          </span>
        </el-descriptions-item>
      </template>
    </el-descriptions>
    <HuiYouCaiConfigInfo :props-you-cai-config="youCaiConfig" :props-lg-config="lgConfig" />
    <HycWxLssuingConfigInfo :props-hyc-wx-lssuing-config="hycWxLssuingConfig" />
  </CommonCollapseItem>
</template>
<script>
// vuex
// import { mapGetters } from 'vuex';
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
import HuiYouCaiConfigInfo from './HuiYouCaiConfigInfo.vue';
import HycWxLssuingConfigInfo from './HycWxLssuingConfigInfo.vue';
import { queryLjhEntTaxAreaConfDetail } from '../../../../src/api/bff/ljh';

export default {
  name: 'MerchantDetailOtherConfig',
  components: {
    CommonCollapseItem,
    HuiYouCaiConfigInfo,
    HycWxLssuingConfigInfo,
  },
  filters: {
    openFlagFormat(value) {
      const map = { Y: '开启', N: '关闭' };
      return map[value] || '关闭';
    },
  },
  props: {
    propsOtherBusinessConfig: {
      type: Object,
      default: () => ({}),
    },
    propsHuifuId: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      labelMap: {
        allPayHostFlag: '是否开通全支付托管',
        allowMerBillPay: '是否开通账单支付',
        halfPayHostFlag: '是否开通半支付托管',
        refundMendOpenFlag: '是否开通退款垫资',
        delayFlag: '延迟入账开通标记',
        forcedDelayFlag: '强制延迟开通标记',
        marketCardFlag: '是否开通营销功能',
        onlineRefundFlag: '是否支持在线退货(终端)',
        platformRefundFlag: '是否支持平台退货',
        refundToDoSurrogateFlag: '是否退货失败转代发',
        supportDebitFlag: '是否仅支持借记卡',
        supportRevokeFlag: '是否支持撤销交易',
        
      },
      lgConfig: null,
    };
  },
  computed: {
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 汇优财配置信息
    youCaiConfig: function () {
      const { invoiceConfigDTO, hycContractInfoList } = this.propsOtherBusinessConfig || {};
      const {
        openTaxState,
        buyerTaxNo,
        buyerAccount,
        buyerName,
        buyerAddress,
        buyerPhone,
        buyerBank,
        openTaxStateDesc,
      } = invoiceConfigDTO || [];
      return {
        openTaxFlag: this.lgConfig?.lg_status,
        openTaxState,
        buyerTaxNo, // 开票税务登记号
        buyerAccount, // 开票账号
        buyerName, // 开票账户名
        buyerAddress, // 开票地址
        buyerPhone, // 开票电话
        buyerBank, // 开票开户行
        openTaxStateDesc, // 开通失败原因
        contractList: hycContractInfoList || [], // 商户签约税优列表
      };
    },
    //
    hycWxLssuingConfig: function () {
      const { hycWxLssuingConfig } = this.propsOtherBusinessConfig || {};
      return hycWxLssuingConfig;
    },
    // 判断配置数据显示状态
    showDataConfig: function () {
      const {
        allowMerAllPayHostFlag,
        allowMerHalfPayHostFlag,
        allowMerOpenRefundMendFlag,
        allowMerBillPay: merAllowMerBillPay,
      } = this.channelDetail || {};
      const {
        allPayHostFlag,
        allowMerBillPay,
        halfPayHostFlag,
        refundMendOpenFlag,
        // delayFlag,
        // forcedDelayFlag,
        // marketCardFlag,
        // onlineRefundFlag,
        // platformRefundFlag,
        // refundToDoSurrogateFlag,
        // supportDebitFlag,
        // supportRevokeFlag,
      } = this.propsOtherBusinessConfig || {};
      // 所属渠道商支付配置开通或者商户支付配置开通 则显示相应数据
      return {
        allPayHostFlag: allowMerAllPayHostFlag === 'Y' || allPayHostFlag === 'Y',
        halfPayHostFlag: allowMerHalfPayHostFlag === 'Y' || halfPayHostFlag === 'Y',
        refundMendOpenFlag: allowMerOpenRefundMendFlag === 'Y' || refundMendOpenFlag === 'Y',
        allowMerBillPay: merAllowMerBillPay === 'Y' || allowMerBillPay === 'Y',
        delayFlag: true,
        forcedDelayFlag: true,
        marketCardFlag: true,
        onlineRefundFlag: true,
        platformRefundFlag: true,
        refundToDoSurrogateFlag: true,
        supportDebitFlag: true,
        supportRevokeFlag: true,
      };
    },
  },
  watch: {
    propsHuifuId: {
      immediate: true,
      /**
       * 监听传入
       * @param {Object} newValue
       */
      handler: async function (newValue) {
        // snewValue
        if (newValue) {
          const { data } = await queryLjhEntTaxAreaConfDetail({ huifu_id: newValue });
          this.lgConfig = data || null;
        }
      },
    },
  },
  methods: {},
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.active {
  color: #00da9a;
}
</style>
