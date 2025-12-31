<!-- 商户详情银联线上收银台信息 -->
<template>
  <div class="content">
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="云闪付免密支付">
        <span>{{ propsUniAppPaymentConf.cloudQuickPassSecretFreeFlag | configFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="借记卡费率">
        <span v-if="propsUniAppPaymentConf.uniAppPay || propsUniAppPaymentConf.uniAppPay === 0">{{
          `${propsUniAppPaymentConf.uniAppPay}%`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="贷记卡费率">
        <span v-if="propsUniAppPaymentConf.uniAppCredit || propsUniAppPaymentConf.uniAppCredit === 0">{{
          `${propsUniAppPaymentConf.uniAppCredit}%`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <template v-if="propsOutFeeConfig.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }} </el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ propsOutFeeConfig.outFeeAcctId }}</el-descriptions-item>
      </template>
      <el-descriptions-item label="手续费收取类型">
        {{ propsOutFeeConfig.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<script>
// 枚举常量
import { FEE_CHARGE_MAP, OUT_FEE_MAP, OPEN_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
export default {
  name: 'MerchantDetailCombinePay',
  filters: {
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    configFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
  },
  props: {
    propsUniAppPaymentConf: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {};
  },
  computed: {},
  watch: {},
  methods: {},
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}
</style>
