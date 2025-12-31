<template>
  <div>
    <el-drawer
      v-loading="loading"
      element-loading-text="处理中"
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(0, 0, 0, 0.7)"
      title="分账详情"
      :visible.sync="dialogParam.dialogVisible"
      size="70%"
      :append-to-body="true"
      :destroy-on-close="true"
      @open="onOpen"
    >
      <div class="top-sep-line"></div>
      <div class="drawer-container">
        <el-descriptions title="商户信息" :column="2">
          <el-descriptions-item label="商户号">{{ this.dialogParam.huifuId }}</el-descriptions-item>
          <el-descriptions-item label="商户名称">{{ this.dialogParam.huifuName }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="dash-line"></div>
      <div class="drawer-container">
        <el-descriptions title="分账订单信息" :column="2">
          <el-descriptions-item label="分账全局流水号">{{ this.dialogParam.hfSeqId }}</el-descriptions-item>
          <el-descriptions-item label="分账请求时间">{{ this.dialogParam.createTime }}</el-descriptions-item>
          <el-descriptions-item label="分账完成时间">{{ this.dialogParam.divFinishTime }}</el-descriptions-item>
          <el-descriptions-item v-if="descriptionsRefundShow(this.splitInfo.canRefAmt)" label="分账订单可退款金额(元)">
            {{ this.splitInfo.canRefAmt }}
            <el-link
              v-if="divRefundShow(this.splitInfo.canRefAmt)"
              style="margin-left: 10px"
              type="primary"
              @click="splitRefund"
            >
              退款
            </el-link>
          </el-descriptions-item>
          <el-descriptions-item label="分账订单手续费金额(元)">
            {{ this.splitInfo.divFeeAmt }}
          </el-descriptions-item>
          <el-descriptions-item label="是否开通灵工模式">{{ this.dialogParam.lgStatus }}</el-descriptions-item>
          <el-descriptions-item v-if="this.dialogParam.lgStatus === '是'" label="合作平台">{{
            this.dialogParam.platformType
          }}</el-descriptions-item>

          <el-descriptions-item v-if="this.dialogParam.loan_source_flag === '是'" label="是否垫资退款">{{
            this.dialogParam.loan_source_flag
          }}</el-descriptions-item>
          <el-descriptions-item v-if="this.dialogParam.loan_source_flag === '是'" label="垫资客户号">{{
            this.dialogParam.loan_huifu_id
          }}</el-descriptions-item>
          <el-descriptions-item v-if="this.dialogParam.loan_source_flag === '是'" label="垫资账户类型">{{
            this.dialogParam.loan_acct_type
          }}</el-descriptions-item>
          <el-descriptions-item v-if="this.dialogParam.loan_source_flag === '是'" label="垫资金额">{{
            this.dialogParam.loan_trans_amt
          }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="dash-line"></div>
      <div class="drawer-container">
        <el-descriptions title="原交易订单信息" :column="2">
          <el-descriptions-item label="原交易全局流水号">{{ this.dialogParam.transHfSeqId }}</el-descriptions-item>
          <el-descriptions-item label="原交易手续费(元)">
            {{ this.orderInfo.fee_amt }}
          </el-descriptions-item>
          <el-descriptions-item label="原交易订单金额(元)">{{ this.orderInfo.ord_amt }}</el-descriptions-item>
          <!--<el-descriptions-item label="原交易已分账总金额(元)">{{ this.orderInfo.ord_div_amt }}</el-descriptions-item>-->
          <el-descriptions-item label="原交易可退款金额(元)">
            {{ this.orderInfo.can_ref_amt }}
            <el-link
              v-if="refundShow(this.orderInfo.can_ref_amt)"
              style="margin-left: 10px"
              type="primary"
              @click="showRefund()"
            >
              退款
            </el-link>
          </el-descriptions-item>
          <el-descriptions-item label="原交易分账类型">{{ this.dialogParam.divType }}</el-descriptions-item>
          <el-descriptions-item label="原支付方式">{{ this.dialogParam.consolePayType }}</el-descriptions-item>
          <el-descriptions-item label="原交易管控标识">{{ this.dialogParam.fundFreeStat }}</el-descriptions-item>
          <el-descriptions-item label="原交易解冻时间">{{ this.dialogParam.unfreeze_time }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-drawer>
    <order-refund :ref-param="refParam" @closeOrderRefund="closeOrderRefund"/>
    <SplitRefund :split-refund-param="splitRefundParam" @closeSplitRefund="closeSplitRefund"></SplitRefund>
  </div>
</template>

<script>
import SplitRefund from '@/components/SplitDetail/splitRefund/SplitRefund.vue';
import { querySplitAcctDetailList } from '@/api/bff/trans';
import { queryTransDetail } from '@/api/toptransapi/toptrans.js';
// import { mapGetters } from 'vuex';
import OrderRefund from './refund/OrderRefund.vue';
import { default as global_enum } from '@/global.conf.js';
export default {
  name: 'SplitDetail',
  components: { SplitRefund, OrderRefund },
  props: {
    // dialog数据对象
    dialogParam: {
      type: Object,
      default: () => {
        return {
          dialogVisible: { type: Boolean, default: false }, // dialog状态
          refundFlag: { type: Boolean, default: false }, // 可退款状态
          huifuId: { type: String, default: '' }, // 商户号
          productId: { type: String, default: '' }, // 产品号
          huifuName: { type: String, default: '' }, // 商户名
          transHfSeqId: { type: String, default: '' }, // 原交易全局流水号
          transDate: { type: String, default: '' }, // 日期
          hfSeqId: { type: String, default: '' }, // 分账全局流水号
          createTime: { type: String, default: '' }, // 分账请求时间
          divFinishTime: { type: String, default: '' }, // 分账完成时间
          divType: { type: String, default: '' }, // 分账类型
          consolePayType: { type: String, default: '' }, // 支付方式
          div_type: { type: String, default: '' }, // 分账类型
          transCreateTime: { type: String, default: '' }, // 原交易时间
          lgStatus: { type: String, default: '' }, //是否灵工模式
          platformType: { type: String, default: '' }, //合作平台
          loan_source_flag: { type: String, default: '' }, //是否垫资退款
          loan_huifu_id: { type: String, default: '' }, //垫资客户号
          loan_acct_type: { type: String, default: '' }, //垫资账户类型
          loan_trans_amt: { type: String, default: '' }, //垫资金额
        };
      },
    },
  },
  data() {
    return {
      loading: false,
      splitInfo: {
        canRefAmt: '',
        divFeeAmt: '',
      },
      orderInfo: {
        ord_amt: '',
        fee_amt: '',
        can_ref_amt: '',
        ord_div_amt: '',
      },
      splitRefundVisible: false,
      splitRefundParam: {
        huifu_id: '',
        product_id: '',
        hfSeqId: '',
        org_req_date: '',
      },
      splitRefParam: {
        visible: false,
      },
      refParam: {
        visible: false,
        canRefAmt: '',
        transHfSeqId: '',
        huifu_id: '',
        org_req_date: '',
        product_id: '',
        payType: '',
        transType: '',
        is_fq: '',
      },
    };
  },
  computed: {
    // ...mapGetters(['mer_huifu_id']),
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
  },
  methods: {
    closeOrderRefund(){
      this.refParam.visible = false;
      // 关闭父页面
      this.$emit('close');
    },
    closeSplitRefund(){
      this.splitRefundParam.splitRefundVisible = false;
      this.refParam.visible = false;
      // 关闭父页面
      this.$emit('close');
    },
    async onOpen() {
      this.loading = true;

      await this.initData()
        .then(() => {
          this.loading = false;
        })
        .catch(() => {
          this.loading = false;
        });
    },
    /**
     * 初始化分账详情数据 and 订单详情数据
     */
    async initData() {
      const { transHfSeqId, hfSeqId, productId, huifuId, transDate, transCreateTime } = this.dialogParam;
      // 分账信息查询
      let canRefAmt = 0; // 当前分账订单 可退金额
      let divFeeAmt = 0; // 当前分账订单 分账金额
      let ordDivCanRefAmt = 0; // 该交易订单的所有分账订单 可退金额
      // 查询100条正常订单分账不会超过100条
      const { data } = await querySplitAcctDetailList({
        trans_hf_seq_id: transHfSeqId,
        page_num: 1,
        page_size: 100,
      });
      const result = data.result || [];
      for (const o of result) {
        ordDivCanRefAmt += parseFloat(o.ref_amt || '0');
        if (o.hf_seq_id === hfSeqId) {
          canRefAmt += parseFloat(o.ref_amt || '0');
          divFeeAmt += parseFloat(o.div_fee_amt || '0');
        }
      }
      this.splitInfo.canRefAmt = canRefAmt.toFixed(2);
      this.splitInfo.divFeeAmt = Math.abs(divFeeAmt.toFixed(2));
      // 订单信息查询
      const orderQuery = {
        hf_seq_id: transHfSeqId,
        product_id: productId,
        huifu_id: huifuId,
        trans_date: transDate,
        create_time: transCreateTime,
      };
      const orderDetail = await queryTransDetail(orderQuery);
      this.orderInfo = orderDetail.data || {};
      this.orderInfo.ord_div_amt = ordDivCanRefAmt.toFixed(2);
      if (this.orderInfo.ref_amt) {
        if (this.orderInfo.is_acct_div === '2') {
          // 订单可退金额
          const orderCanRefAmt = parseFloat(this.orderInfo.ref_amt) - ordDivCanRefAmt;
          let orderCanRefAmtStr = orderCanRefAmt.toFixed(2);
          if (orderCanRefAmtStr === '-0.00') {
            orderCanRefAmtStr = '0.00';
          }
          this.orderInfo.can_ref_amt = orderCanRefAmtStr;
        } else {
          this.orderInfo.can_ref_amt = this.orderInfo.ref_amt;
        }
      } else {
        this.orderInfo.can_ref_amt = '0.00';
      }
    },
    refundShow(amt) {
      if (!this.dialogParam.refundFlag) {
        return false;
      }
      if (!amt || amt <= 0) {
        return false;
      }
      if (this.mer_huifu_id !== this.dialogParam.huifuId) {
        return false;
      }
      if (this.orderInfo.trans_stat !== 'S') {
        return false;
      }
      if ('3013,3014,3015,3022,3023'.includes(this.orderInfo.trans_type) && this.dialogParam.transHfSeqId !== '') {
        return false;
      }
      const orderType = this.getOrderType();
      if (!orderType) {
        return false;
      }
      return true;
    },
    descriptionsRefundShow(amt) {
      return amt && amt > 0;
    },
    divRefundShow(amt) {
      if (this.dialogParam.lgStatus === '是') {
        return false;
      }
      if (!this.dialogParam.refundFlag) {
        return false;
      }
      if (this.dialogParam.consolePayType === '全域资金') {
        return false;
      }
      if (!amt || amt <= 0) {
        return false;
      }
      if (this.mer_huifu_id !== this.dialogParam.huifuId) {
        return false;
      }
      if (this.orderInfo.trans_stat !== 'S') {
        return false;
      }
      const orderType = this.getOrderType();
      if (!orderType) {
        return false;
      }
      return true;
    },
    // 获取交易类型
    getOrderType() {
      const { pay_type, trans_type, is_fq } = this.orderInfo;
      let type = '';
      if (pay_type === '100') {
        if (is_fq === 'Y') {
          type = '1';
        } else {
          type = '4';
        }
      }
      if ('101,102,103'.includes(pay_type) || 'JSAPI,MICROPAY,MINIAPP,NATIVE'.includes(pay_type)) {
        type = '3';
      }
      if (pay_type === '104') {
        type = '7';
      }
      if (pay_type === '105') {
        type = '8';
      }
      if (trans_type === 'ACCT_PAYMENT') {
        type = '6';
      }
      if (
        '3000,3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3016,3017,3018,3019,3020,3021,3013,3014,3022,3023'.includes(
          trans_type,
        )
      ) {
        type = '5';
      }
      return type;
    },
    /**
     * 展示交易退款页面
     */
    showRefund() {
      const { transHfSeqId, huifuId, productId } = this.dialogParam;
      const { can_ref_amt, req_date, pay_type, trans_type, is_fq } = this.orderInfo;
      const data = {
        visible: true,
        canRefAmt: can_ref_amt,
        transHfSeqId,
        huifu_id: huifuId,
        org_req_date: req_date,
        product_id: productId,
        pay_type,
        trans_type,
        is_fq,
      };
      this.refParam = data;
    },
    /**
     * 分账退款
     */
    splitRefund() {
      const { transHfSeqId, huifuId, productId } = this.dialogParam;
      const { can_ref_amt, req_date, pay_type, trans_type, is_fq, mer_ord_id } = this.orderInfo;
      if (this.dialogParam.div_type === '0') {
        // 实时分账，退款页面
        const data = {
          visible: true,
          canRefAmt: can_ref_amt,
          transHfSeqId,
          huifu_id: huifuId,
          org_req_date: req_date,
          product_id: productId,
          pay_type,
          trans_type,
          is_fq,
        };
        this.refParam = data;
        return;
      }
      const data = {
        splitRefundVisible: true,
        huifu_id: this.dialogParam.huifuId,
        hfSeqId: this.dialogParam.hfSeqId,
        product_id: this.dialogParam.productId,
        mer_ord_id,
        org_req_date: this.dialogParam.transDate,
        outHuifuId: this.dialogParam.huifuId,
        req_seq_id: this.dialogParam.req_seq_id,
      };
      this.splitRefundParam = data;
    },
    formatConsolePayType(val) {
      const { getEnumsLabelForKey, PAYMENT_CHANNEL_ENUMS } = global_enum;
      return getEnumsLabelForKey(PAYMENT_CHANNEL_ENUMS, val);
    },
  },
};
</script>

<style lang="scss" scoped>
.top-sep-line {
  height: 1px;
  background-color: #e5e6eb;
}

.drawer-container {
  padding: 24px;
}

.dash-line {
  height: 1px;
  margin-top: 24px;
  background: linear-gradient(to left, transparent 0%, transparent 50%, #ccc 50%, #ccc 100%);
  background-repeat: repeat-x;
  background-size: 10px 1px;
}

::v-deep .el-descriptions .el-descriptions__header .el-descriptions__title {
  font-size: 16px;
  font-weight: 500;
}
</style>
