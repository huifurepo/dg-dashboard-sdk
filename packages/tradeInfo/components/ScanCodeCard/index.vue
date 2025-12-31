<template>
  <div class="ele-content">
    <!-- 非通道类型不打印logo -->
    <img v-if="isHuifuChannel" class="ele-head" src="../../../../src/assets/images/dougongLogo.jpg" />
    <div v-if="!isHuifuChannel" class="ele-title-pos"><b>POS签购单</b></div>
    <!-- <img v-if="payImg" class="ele-type" :src="payImg" /> -->
    <div class="ele-title">
      <span class="title">商户存根</span>
    </div>
    <p>商户名： {{ detail.mer_short_name || detail.mer_name }}</p>
    <p>商户号：{{ detail.huifu_id }}</p>
    <p>终端号：{{ detail.devs_id }}</p>
    <p>操作员：{{ detail.mer_oper_id }}</p>
    <p>交易类型：{{ transType }}</p>
    <p>交易时间：{{ detail.create_time }}</p>
    <p>
      <span>批次号：{{ detail.batch_id }}</span>
      <span class="line-right">凭证号：{{ detail.bank_seq_id }}</span>
    </p>
    <p>参考号：{{ detail.ref_no }}</p>
    <p>订单号：{{ detail.mer_ord_id }}</p>
    <div class="bar-code">
      <normal-code type="barcode" :text="detail.mer_ord_id"></normal-code>
    </div>
    <p>
      金额：<span class="line-bold">RMB {{ detail.ord_amt }}</span>
    </p>
    <p>扫码号：{{ detail.party_order_id }}</p>
    <p>备注：</p>
    <p v-if="detail.org_mer_ord_id">原订单号：{{ detail.org_mer_ord_id }}</p>
    <p v-if="detail.out_ord_id">外部订单号：{{ detail.out_ord_id }}</p>
    <p v-if="detail.remark">备注信息 {{ detail.remark }}</p>
    <div v-if="qrCode" class="qr-code">
      <normal-code :text="qrCode"></normal-code>
    </div>
    <div class="ele-footer">本人确认以上交易,同意将其计入本人账户</div>
  </div>
</template>
<script>
import '../index.scss';
import moment from 'moment';

// 支付方式map
const payTypeMap = {
  101: '支付宝',
  102: '微信',
  103: '银联扫码',
  104: '支付宝',
  105: '微信',
  106: '数字货币',
};
// 交易类型map
const transTypeMap = {
  1000: '消费',
  1010: '预授权',
  1020: '预授权完成',
  2000: '退货', // 撤销，展示为退货
  2010: '预授权撤销',
  2020: '预授权完成撤销',
  2030: '退货',
};
// 特殊的交易类型map
const specialTransTypeMap = {
  4000: '支付宝预授权撤销',
  4001: '支付宝预授权完成撤销',
  4002: '微信预授权撤销',
  4003: '微信预授权完成撤销',
  4004: '支付宝预授权',
  4005: '支付宝预授权完成',
  4006: '微信预授权',
  4007: '微信预授权完成',
};

export default {
  name: 'ScanCodeCard',
  components: {},
  props: {
    detail: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    // 是否是渠道
    isHuifuChannel() {
      const inAcctFlag = this.detail.in_acct_flag || '';
      return this.huifuChannelList.includes(this.detail.channel_type) && inAcctFlag !== 'Y';
    },
  },
  data() {
    return {
      // 支付方式图片展示
      typeImgMap: {
        101: 'alipay_logo', // 支付宝
        104: 'alipay_logo', // 支付宝直连
        102: 'wechat_logo', // 微信
        105: 'wechat_logo', // 微信直连
        103: 'logo_unipay', // 银联二维码
        106: 'print_digital', // 数字活波
      },
      // 展示的交易类型
      transType: '',
      // 二维码内容（仅预授权有）
      qrCode: '',
      // 通道
      huifuChannelList: ['001', '002', '003', '004', '005', '006', '007', '008', '010'],
    };
  },
  mounted() {
    const { pay_type, trans_type, ord_amt, mer_ord_id, create_time } = this.detail;

    this.transType = specialTransTypeMap[trans_type] || `${payTypeMap[pay_type]}${transTypeMap[trans_type]}`;
    // pay_type:1010-预授权,4004-支付宝预授权，4006-微信预授权
    if (['1010', '4004', '4006'].includes(trans_type)) {
      const qrCode = {
        ordAmt: ord_amt, // 订单金额
        termOrdId: mer_ord_id, // 商户订单号
        transDate: moment(create_time).format('YYYYMMDD'), //交易日期
        transName: this.transType, // 交易类型
      };
      // 仅预授权有二维码内容
      this.qrCode = JSON.stringify(qrCode);
    }
  },
  methods: {},
};
</script>
