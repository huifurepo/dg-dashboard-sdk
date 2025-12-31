<!-- 商户详情POS刷卡支付信息 -->
<template>
  <div class="content">
    <el-descriptions v-if="feeRateTableData.length > 0" title="" :column="1" :colon="false">
      <el-descriptions-item label="">
        <el-table :data="feeRateTableData" style="width: 100%">
          <el-table-column prop="name" label="支付类型"></el-table-column>
          <el-table-column label="开关标记">
            <template slot-scope="scope">
              {{ scope.row.flag | configFlagFormat }}
            </template>
          </el-table-column>
          <el-table-column prop="debitRate" label="借记卡费率"></el-table-column>
          <el-table-column prop="creditRate" label="贷记卡费率"></el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <template v-if="propsOutFeeConfig.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }}</el-descriptions-item>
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
import { FEE_CHARGE_MAP, OPEN_STATUS_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum'; // vuex
// import { mapGetters } from 'vuex';
export default {
  name: 'MerchantDetailPosPay',
  components: {},
  filters: {
    configFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsBankCardPayConfig: {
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
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 判断POS支付配置数据显示状态
    showDataConfig: function () {
      const { unionpayFlashFlag } = this.channelDetail;
      const { isOpenCloudFlag } = this.propsBankCardPayConfig;
      // 所属渠道商支付配置开通或者商户支付配置开通 则显示相应数据
      return {
        unionpayFlashFlag: unionpayFlashFlag === 'Y' || isOpenCloudFlag === 'Y',
      };
    },
    // POS刷卡支付配置数据
    feeRateTableData: function () {
      const list = [];
      const {
        creditFeeRate,
        debitFeeLimit,
        debitFeeRate,
        // cloudCreditFeeRateDown,
        // cloudCreditFeeRateUp,
        // cloudDebitFeeLimitDown,
        // cloudDebitFeeLimitUp,
        // cloudDebitFeeRateDown,
        // cloudDebitFeeRateUp,
        isOpenCloudFlag,
      } = this.propsBankCardPayConfig;
      // POS刷卡(1000以内)
      if (debitFeeRate !== null || debitFeeLimit !== null || creditFeeRate !== null) {
        // if (debitFeeRate || debitFeeLimit || creditFeeRate) {
        const pos = {
          name: 'POS刷卡',
          flag: 'Y',
          debitRate: debitFeeRate !== null ? `${debitFeeRate}%+${debitFeeLimit}元(封顶值)` : '--',
          creditRate: creditFeeRate !== null ? `${creditFeeRate}%` : '--',
        };
        list.push(pos);
      }
      // 云闪付数据配置显示判断
      if (this.showDataConfig.unionpayFlashFlag) {
        const cloudDown = {
          name: '云闪付',
          flag: isOpenCloudFlag,
          debitRate: isOpenCloudFlag === 'Y' ? `${debitFeeRate}%+${debitFeeLimit}元(封顶值)` : '--',
          creditRate: isOpenCloudFlag === 'Y' ? `${creditFeeRate}%` : '--',
        };
        // const cloudUp = {
        //   name: '云闪付',
        //   flag: isOpenCloudFlag,
        //   debitRate: isOpenCloudFlag === 'Y' ? `${cloudDebitFeeRateUp}%+${cloudDebitFeeLimitUp}元(封顶值)` : '--',
        //   creditRate: isOpenCloudFlag === 'Y' ? `${cloudCreditFeeRateUp}%` : '--',
        // };
        list.push(cloudDown);
        // list.push(cloudDown, cloudUp);
      }
      return list;
    },
  },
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
