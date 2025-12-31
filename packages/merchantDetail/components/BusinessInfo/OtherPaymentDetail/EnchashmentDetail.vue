<!-- 商户详情手动取现信息 -->
<template>
  <div class="content">
    <el-descriptions title="" :column="1" :colon="false">
      <el-descriptions-item label="">
        <el-table :data="cashConfigList" style="width: 100%">
          <el-table-column prop="cashType" label="取现业务类型">
            <template slot-scope="{ row }">
              {{ getCashTypeName(row.cashType) }}
            </template>
          </el-table-column>
          <el-table-column prop="settleMerLevel" label="优先取现标记">
            <template slot-scope="{ row }">
              <span v-if="row.settleMerLevel === '4'">开通</span>
              <span v-else>关闭</span>
            </template>
          </el-table-column>
          <el-table-column prop="fixAmt" label="取现手续费">
            <template slot-scope="{ row }">
              <span v-if="row.fixAmt || row.fixAmt === 0">{{ `${row.fixAmt}元` }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
          <el-table-column prop="feeRate" label="取现费率">
            <template slot-scope="{ row }">
              <span v-if="row.feeRate || row.feeRate === 0">{{ `${row.feeRate}%` }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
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
import { FEE_CHARGE_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';

export default {
  name: 'MerchantDetailCashConfig',
  components: {},
  filters: {
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsCashConfigList: {
      type: Array,
      default: () => [],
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
    // 过滤掉已经关闭的数据
    cashConfigList: function () {
      const showList = this.propsCashConfigList?.filter((v) => v.switchState === 'Y');
      const d1Iitem = showList.find((v) => v.cashType === 'D1');
      // 存在D1配置
      if (d1Iitem) {
        const d1Weekday = {
          cashType: 'DW',
          settleMerLevel: d1Iitem.settleMerLevel,
          feeRate: d1Iitem.weekdayFeeRate,
          fixAmt: d1Iitem.weekdayFixAmt,
        };
        showList.push(d1Weekday);
      }
      return showList;
    },
  },
  watch: {},
  methods: {
    getCashTypeName(type) {
      let typeName = type;
      //
      if (type === 'DS') {
        typeName = '交接班';
      } else if (type === 'D1') {
        typeName = 'D1节假日';
      } else if (type === 'DW') {
        typeName = 'D1工作日';
      }
      return typeName;
    },
  },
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
