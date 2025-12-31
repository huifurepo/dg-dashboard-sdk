<template>
  <el-descriptions :title="propsConfig.name ? propsConfig.name : ''">
    <el-descriptions-item label="手续费内外扣标记">
      {{ propsConfig.outFeeFlag | outFeeFlagFormat }}
    </el-descriptions-item>
    <template v-if="propsConfig.outFeeFlag === '1'">
      <el-descriptions-item label="手续费外扣ID">
        {{ propsConfig.outFeeHuifuId | outFeeFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="手续费外扣子账户号">
        {{ propsConfig.outFeeAcctId | outFeeFormat }}
      </el-descriptions-item>
    </template>
    <el-descriptions-item label="手续费收取类型">
      {{ propsConfig.feeChargeType | feeChargeTypeFormat }}
    </el-descriptions-item>
  </el-descriptions>
</template>

<script>
// 枚举常量
import { FEE_CHARGE_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
export default {
  name: 'DougongOutFeeConfigDetail',
  filters: {
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    outFeeFormat(value) {
      // 钱包外扣规则 当前商户
      if (value === '{self}') {
        return '';
      }
      return value;
    },
  },
  props: {
    propsConfig: {
      type: Object,
      default: () => ({}),
    },
  },
};
</script>
