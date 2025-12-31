<template>
  <!-- 国际外卡支付详情 -->
  <div class="content">
    <el-descriptions title="" class="descriptions-box">
      <el-descriptions-item label="审核状态">
        {{ bossCardConfig.checkStatus | checkStatusFormat }}
      </el-descriptions-item>
      <el-descriptions-item v-if="bossCardConfig.checkDesc" label="审核说明">
        {{ bossCardConfig.checkDesc }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" class="descriptions-box">
      <el-descriptions-item label="历史年交易额（万/美元）">
        {{ bossCardConfig.annualVolumePast }}
      </el-descriptions-item>
      <el-descriptions-item label="预估年交易额（万/美元）">
        {{ bossCardConfig.annualVolumeFuture }}
      </el-descriptions-item>
    </el-descriptions>
    <div>
      <el-table
        :data="bossCardConfig.feeContractList"
        highlight-current-row
        fit
        stripe
        :header-cell-style="{ background: '#FAFAFA', color: '#999' }"
      >
        feeCategoryCode : "001" feeCurrency : "IDR" feeMaxDecimal : "876" feeMinDecimal : "35" feeRateDecimal :
        "6.41000" fixFeeDecimal : "35" itemCode : "SALE_SUCCESS_MERCHANT_FEE"
        <el-table-column prop="feeCategoryCode" label="卡组织">
          <template slot-scope="{ row }">
            {{ row.feeCategoryCode | feeCategoryCodeFormat }}
          </template>
        </el-table-column>
        <el-table-column prop="cardFeeRate" label="交易手续费率(%)" />
        <el-table-column prop="cardFixFee" label="交易手续费固定值(元)" />
        <el-table-column prop="refundFixFee" label="退款手续费(元)" />
        <el-table-column prop="chargebackFixFee" label="拒付手续费(元)" />
        <el-table-column prop="feeCurrency" label="币种" />
      </el-table>
      <el-descriptions title="" class="descriptions-box descriptions-box-t">
        <el-descriptions-item label="退款是否退费">
          {{ bossCardConfig.returnFeeFlag | YNFlagFormat }}
        </el-descriptions-item>
        <el-descriptions-item label="手续费内外扣标记">
          {{ bossCardConfig.chargeType | formatFeeFlag }}
        </el-descriptions-item>
        <el-descriptions-item label="手续费收取类型">
          {{ bossCardConfig.chargeNode | formatFeeChargeType }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>
<script>
import { FEE_CHARGE_MAP, HK_FEE_CATEGORY_CODE, YES_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum';

export default {
  name: 'HkBossCardDetail',
  filters: {
    YNFlagFormat(value) {
      const map = {
        Y: '是',
        N: '否',
      };
      return map[value] || '否';
    },
    configFlagFormat(value) {
      const map = {
        S: '已开通',
        N: '关闭',
      };
      return map[value] || '未开通';
    },
    checkStatusFormat(value) {
      const map = {
        S: '审核通过',
        F: '审核拒绝',
        P: '审核中',
        I: '审核中',
      };
      return map[value] || '';
    },
    feeCategoryCodeFormat(value) {
      return HK_FEE_CATEGORY_CODE[value] || value;
    },
    /**
     * 格式化手续费收取类型
     */
    formatFeeChargeType(key) {
      return FEE_CHARGE_MAP[key] || '';
    },
    /**
     * 格式化手续费扣收类型
     */
    formatFeeFlag(key) {
      const OUT_FEE_MAP = {
        1: '内扣',
        2: '外扣',
      };
      return OUT_FEE_MAP[key] || '内扣';
    },
    returnFeeFlagFormat(value) {
      return YES_STATUS_MAP[value] || value;
    },
  },
  props: {
    propsHkCardConfig: {
      type: Object,
      default: () => null,
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      bossCardConfig: {
        annualVolumePast: '', // 历年交易量（万/美元）
        annualVolumeFuture: '', // 预估年交易（万/美元）
        checkStatus: '', // 审核状态
        checkDesc: '', // 审核说明
        returnFeeFlag: '', // 退款是否退费
        chargeType: '', // 内外扣标识
        chargeNode: '', // 手续费收取类型
        feeContractList: [], // 费率配置
      },
    };
  },
  computed: {},
  watch: {
    propsHkCardConfig: {
      deep: true,
      immediate: true,
      // eslint-disable-next-line ../../../../../srcfone/func-annotation
      handler(newValue) {
        //
        if (newValue) {
          const {
            returnFeeFlag,
            feeContractDTOList,
            checkStatus,
            checkDesc,
            chargeType,
            chargeNode,
            annualVolumePast,
            annualVolumeFuture,
          } = newValue;
          this.bossCardConfig = {
            annualVolumePast, // 历年交易量（万/美元）
            annualVolumeFuture, // 预估年交易（万/美元）
            checkStatus, // 审核状态
            checkDesc, // 审核说明
            returnFeeFlag, // 退款是否退费
            chargeType, // 内外扣标识
            chargeNode, // 手续费收取类型
            feeContractList: feeContractDTOList || [], // 费率配置
          };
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

.descriptions-box-t {
  padding-top: 20px;
}

.red {
  color: red;
  font-weight: bold;
}

.green {
  color: green;
  font-weight: bold;
}
</style>
