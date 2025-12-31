<!-- 结算详情弹窗组件 -->
<template>
  <div class="detail-container">
    <div class="info-title">基础信息</div>
    <el-card class="box-card">
      <el-descriptions title="" size="small">
        <el-descriptions-item label="客户号">{{ reSendSettleDetail.cust_id }}</el-descriptions-item>
        <el-descriptions-item label="客户名称">{{ reSendSettleDetail.cust_name }}</el-descriptions-item>
        <el-descriptions-item label="结算模式">{{ reSendSettleDetail.settle_type }}</el-descriptions-item>
        <el-descriptions-item label="结算金额">{{ reSendSettleDetail.settle_amt }} 元</el-descriptions-item>
      </el-descriptions>
    </el-card>
    <div class="info-title">订单信息</div>

    <el-table :data="reSendSettleDetail.patch_detail_list" style="width: 100%; margin: 0 auto" class="print-table" fit>
      <el-table-column
        v-for="item in uiData"
        :key="item.prop"
        :prop="item.prop"
        :label="item.label"
        :width="item.width"
        :align="item.align"
        :fixed="item.fixed"
        :class-name="item.class"
        :formatter="item.formatter"
      />
    </el-table>
  </div>
</template>

<script>
import { convertTradeTransStateMap, convertTradeBankStateMap } from '@/utils/settleEnum.js';
export default {
  name: 'ReSendSettleDetail',
  props: {
    reSendSettleDetail: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      uiData: [
        { prop: 'settle_date', label: '结算日期', align: 'center' },
        { prop: 'bank_name', label: '结算银行', align: 'left' },
        { prop: 'card_no', label: '结算银行账户', align: 'left' },
        {
          prop: 'card_name',
          label: '银行账户名称',
          align: 'center',
          formatter: this.rateFilter,
          width: '140px', // 根据字段长度调整宽度
        },
        {
          prop: 'trans_stat',
          label: '结算状态',
          align: 'right',
          formatter: this.statusFilter,
          width: '100px',
        },
        {
          prop: 'bank_stat',
          label: '银行结算状态',
          width: '100px',
          class: 'bg',
          align: 'right',
          formatter: this.bankStatusFilter,
        },
        // 银行和状态字段名称需要调整，当时后端加这2个字段
        { prop: 'fail_reason', label: '结算失败原因', class: 'bg', align: 'right' },
        { prop: 'out_time', label: '结算时间', class: 'bg', align: 'right' },
        { prop: 'update_time', label: '更新时间', class: 'bg', align: 'right' },
        { prop: 'settle_trans_id', label: '结算内部订单号', class: 'bg', align: 'right' },
      ],
    };
  },
  methods: {
    //
    statusFilter(row) {
      return convertTradeTransStateMap[row.trans_stat] || '';
    },
    bankStatusFilter(row) {
      return convertTradeBankStateMap[row.bank_stat] || '';
    },
  },
};
</script>

<style lang="scss" scoped>
.detail-container {
  overflow: auto;
  max-height: 500px;
}

.box-card {
  margin-bottom: 20px;
}

.info-title {
  padding-bottom: 20px;
}
</style>
