<template>
  <div class="view-container">
    <div class="router-title">分账明细</div>
    <el-tabs v-model="activeName" @tab-click="handleTabClick">
      <el-tab-pane label="商户分账明细" name="first">
        <SubAccount ref="firstTab" :table-column-data="tableColumnData" :sub-type="'mer'" />
      </el-tab-pane>
      <el-tab-pane label="我的分账明细" name="second">
        <SubAccount ref="secondTab" :table-column-data="tableColumnData" :sub-type="'my'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import SubAccount from './components/SubAccount/index.vue';
export default {
  components: { SubAccount },
  name: 'HRevenueDetail',
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      activeName: 'first',
      tableColumnData: [
        {
          label: '产品号',
          prop: 'product_id',
        },
        // {
        //   label: '服务商号',
        //   width: '155',
        //   prop: 'channel_id',
        // },
        // {
        //   label: '服务商名称',
        //   prop: 'service_mer_name',
        // },
        {
          label: '分账发起方',
          prop: 'out_huifu_id',
          width: '155',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账发起方名称',
          prop: 'out_mer_name',
          width: '160',
        },
        {
          label: '分账接收方',
          prop: 'in_huifu_id',
          width: '155',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账接收方名称',
          prop: 'in_mer_name',
          width: '160',
        },
        {
          label: '分账金额(元)',
          prop: 'div_amt',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账手续费(元)',
          prop: 'div_fee_amt',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账手续费扣款商户号',
          prop: 'fee_huifu_id',
          width: '165',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账账务状态',
          prop: 'acct_stat',
          formatter: 'formatAcctStat',
          isChecked: true,
          disabled: true,
        },
        {
          label: '原交易分账类型',
          prop: 'div_type',
          formatter: 'formatDivType',
          width: '160',
          isChecked: true,
          disabled: true,
        },
        {
          label: '交易类型',
          prop: 'trans_major_category',
          formatter: 'formatTransMajorCategory',
          isChecked: true,
          disabled: true,
        },
        {
          label: '支付方式',
          prop: 'console_pay_type',
          formatter: 'formatPayType',
        },
        {
          label: '分账请求时间',
          prop: 'create_time',
          width: '160',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账完成时间',
          prop: 'div_finish_time',
          width: '160',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账全局流水号',
          prop: 'hf_seq_id',
          width: '160',
          isChecked: true,
          disabled: true,
        },
        {
          label: '分账请求流水号',
          prop: 'req_seq_id',
          width: '160',
        },
        {
          label: '备注',
          prop: 'remark',
        },
        {
          label: '原交易订单金额（元）',
          prop: 'ord_amt',
          width: '165',
        },
        {
          label: '原交易手续费（元）',
          prop: 'trans_fee_amt',
          width: '150',
        },
        {
          label: '原交易手续费扣款商户号',
          prop: 'trans_fee_huifu_id',
          width: '180',
        },
        {
          label: '原交易全局流水号',
          prop: 'trans_hf_seq_id',
          width: '180',
        },
        {
          label: '原商户交易订单号',
          prop: 'trans_req_seq_id',
          width: '160',
        },
        {
          label: '原交易订单号',
          prop: 'trans_ord_id',
          width: '160',
        },
        {
          label: '原通道交易订单号',
          prop: 'party_order_id',
          width: '160',
        },
        {
          label: '退款原交易全局流水号',
          prop: 'refund_org_trans_hf_seq_id',
          width: '180',
        },
        {
          label: '原交易资金解冻时间',
          prop: 'unfreeze_time',
          width: '160',
        },
        {
          label: '原交易资金管控标识',
          prop: 'fund_freeze_stat',
          formatter: 'formatFundFreezeStat',
          width: '160',
        },
        {
          label: '是否垫资退款',
          prop: 'loan_source_flag',
          width: '100',
        },
        {
          label: '垫资方客户号',
          prop: 'loan_huifu_id',
          width: '155',
        },
        {
          label: '垫资账户类型',
          prop: 'loan_acct_type',
          width: '100',
        },
        {
          label: '垫资金额',
          prop: 'loan_trans_amt',
          width: '100',
        },
      ],
    };
  },

  methods: {
    /* 切换tab */
    handleTabClick(val) {
      // 根据tab调用组件方法
      if (val.name === 'first') {
        this.$refs.firstTab.reloadCustomColumn();
      } else {
        this.$refs.secondTab.reloadCustomColumn();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../../src/styles/revenueHead/head-list.scss';
@import '../../src/styles/revenueHead/comm.scss';
::v-deep .el-tabs {
  padding: 0;

  .el-tabs__nav-wrap {
    padding: 0 24px;
  }
}
</style>
