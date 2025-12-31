<!-- 商户详情跨境支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="B2B网银充值(跨境业务)手续费率">
        <span>{{ `${propsCrossBorderPayConfig.crossBorderB2bFeeRate}%` }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="B2B网银充值(跨境业务)固定手续费">
        <span>{{ `${propsCrossBorderPayConfig.crossBorderB2bFixAmt}元` }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="人民币跨境(出境)手续费费率">
        <span>{{ `${propsCrossBorderPayConfig.crossBorderRmbFeeRate}%` }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="低于出境起结金额结算固定手续费">
        <span>{{ `${propsCrossBorderPayConfig.crossBorderMinSettleFixAmt}元` }}</span>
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
import { OPEN_STATUS_MAP, FEE_CHARGE_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
export default {
  name: 'MerchantDetailCrossBorderPay',
  components: {},
  filters: {
    openFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || value || '未开通';
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsCrossBorderPayConfig: {
      type: Object,
      default: () => ({
        crossBorderB2bFeeRate: '',
        crossBorderB2bFixAmt: '',
        crossBorderRmbFeeRate: '',
        crossBorderMinSettleFixAmt: '',
      }),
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

.img-box {
  width: 128px;
  height: 128px;
  background-color: #f7f8fa;
  border-radius: 2px;
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}
</style>
