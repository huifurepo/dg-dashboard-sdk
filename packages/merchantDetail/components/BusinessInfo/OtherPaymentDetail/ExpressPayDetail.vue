<!-- 商户详情运通卡支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="用户英文商户名称">
        <span v-if="propsExpressPayConf.mchntEnNm">{{ propsExpressPayConf.mchntEnNm }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="用户英文商户城市">
        <span v-if="propsExpressPayConf.cityEn">{{ propsExpressPayConf.cityEn }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-table :data="tableData" style="width: 100%">
      <el-table-column prop="cardType" label="支付类型" width="180"></el-table-column>
      <el-table-column prop="flag" label="开关标记" width="180"></el-table-column>
      <el-table-column prop="debitFeeRate" label="借记卡费率"></el-table-column>
      <el-table-column prop="creditFeeRate" label="贷记卡费率"></el-table-column>
    </el-table>
    <el-descriptions style="margin-top: 20px" title="">
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsExpressPayConf.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <template v-if="propsExpressPayConf.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ propsExpressPayConf.outFeeHuifuid }} </el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ propsExpressPayConf.outFeeAcctid }}</el-descriptions-item>
      </template>
      <el-descriptions-item label="手续费收取类型">
        {{ propsExpressPayConf.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<script>
// 枚举常量
import { FEE_CHARGE_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
export default {
  name: 'MerchantExpressPay',
  filters: {
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsExpressPayConf: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      tableData: [],
    };
  },
  computed: {},
  watch: {
    propsExpressPayConf: {
      deep: true,
      immediate: true,
      // eslint-disable-next-line ../../../../../srcfone/func-annotation
      handler(newValue) {
        if (newValue) {
          this.tableData = [];
          this.tableData.push({
            cardType: '运通内卡',
            flag: newValue.expressState === '1' ? '开通' : '关闭',
            debitFeeRate: newValue.debitFormula ? newValue.debitFormula : '--',
            creditFeeRate: newValue.creditFormula ? newValue.creditFormula : '--',
          });
          this.tableData.push({
            cardType: '运通外卡',
            flag: newValue.expressOutState === '1' ? '开通' : '关闭',
            debitFeeRate: newValue.outDebitFormula ? newValue.outDebitFormula : '--',
            creditFeeRate: newValue.outCreditFormula ? newValue.outCreditFormula : '--',
          });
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
.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}
</style>
