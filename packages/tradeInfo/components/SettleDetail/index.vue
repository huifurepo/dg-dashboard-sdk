<!-- 结算详情弹窗组件 -->
<template>
  <div class="detail-container">
    <div class="info-title">商户结算配置</div>
    <el-card class="box-card">
      <el-descriptions title="" size="small">
        <el-descriptions-item label="出款商户名字">{{ settleDetail.huifu_name }}</el-descriptions-item>
        <el-descriptions-item label="出款商户号">{{ settleDetail.huifu_id }}</el-descriptions-item>
        <el-descriptions-item label="出款账户号">{{ settleDetail.acct_id }}</el-descriptions-item>
        <el-descriptions-item label="是否有外部账单">
          {{ settleDetail.is_public }}
          <el-popover placement="top-start" trigger="hover" content="商户通过小红书、饿了么、美团等外部通道收款的资金">
            <i slot="reference" class="el-icon-question" style="color: #409eff"></i>
          </el-popover>
        </el-descriptions-item>
        <el-descriptions-item label="外部账单资金"
          >{{ settleDetail.public_amt }} 元
          <el-popover placement="top-start" trigger="hover" content="商户通过斗拱平台日切账户余额">
            <i slot="reference" class="el-icon-question" style="color: #409eff"></i>
          </el-popover>
        </el-descriptions-item>

        <el-descriptions-item label="账户可用余额">{{ settleDetail.trans_amt }} 元</el-descriptions-item>
        <el-descriptions-item label="是否支持日切前资金退款">{{ settleDetail.is_freeze }}</el-descriptions-item>
        <el-descriptions-item label="结算出款方式">{{ settleDetail.settle_mode }}</el-descriptions-item>
        <el-descriptions-item label="自动出款时间设置">{{ settleDetail.settle_time }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
    <div class="info-title">资金出款信息</div>
    <el-card class="box-card">
      <el-descriptions title="">
        <el-descriptions-item label="实际资金出款时间">{{ settleDetail.trans_time }}</el-descriptions-item>
        <el-descriptions-item label="收款方总金额">{{ settleDetail.in_amt }} 元</el-descriptions-item>
        <el-descriptions-item label="出款方结算金额">{{ settleDetail.out_amt }} 元</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-table :data="settleDetail.share_in_dtl" style="width: 100%; margin: 0 auto" class="print-table" fit>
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
export default {
  name: 'SettleDetail',
  props: {
    settleDetail: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      uiData: [
        { prop: 'huifu_id', label: '收款方商户', align: 'center' },
        { prop: 'huifu_name', label: '商户名称', align: 'left' },
        { prop: 'acct_id', label: '子账户号', align: 'left' },
        {
          prop: 'settle_amt_rate',
          label: '收款方资金比例（%）',
          align: 'center',
          formatter: this.rateFilter,
          width: '160px', // 根据字段长度调整宽度
        },
        {
          prop: 'settle_amt',
          label: '收款方资金金额（元）',
          align: 'right',
          formatter: this.amtFilter,
          width: '160px',
        },
        { prop: 'card_no', label: '结算卡号', width: '140px', class: 'bg', align: 'right' },
        // 银行和状态字段名称需要调整，当时后端加这2个字段
        { prop: 'bank', label: '结算银行', class: 'bg', align: 'right' },
        { prop: 'status', label: '结算状态', class: 'bg', align: 'right' },
      ],
    };
  },
  methods: {
    // 根据需要格式化金额
    amtFilter(row) {
      return '￥' + row.settle_amt;
    },
    // 根据需要格式化比例
    rateFilter(row) {
      return row.settle_amt_rate + '%';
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
