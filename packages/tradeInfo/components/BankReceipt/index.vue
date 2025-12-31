<template>
  <div class="ele-content">
    <!-- 非通道类型不打印logo -->
    <img
      v-if="isHuifuChannel(detail.channel_type)"
      class="ele-head"
      src="../../../../src/assets/images/dougongLogo.jpg"
    />
    <div v-if="!isHuifuChannel(detail.channel_type)" class="ele-title-pos"><b>POS签购单</b></div>
    <div class="ele-title">
      <span class="title">商户存根</span>
    </div>
    <p>商户名：{{ detail.mer_short_name || detail.mer_name }}</p>
    <p v-if="isHuifuChannel(detail.channel_type)">商户号：{{ detail.huifu_id }}</p>
    <p v-if="isHuifuChannel(detail.channel_type)">终端号：{{ detail.devs_id }}</p>
    <p>银联商户号：{{ detail.union_mer_id }}</p>
    <p>银联终端号：{{ detail.union_term_id }}</p>
    <p>操作员：{{ detail.mer_oper_id }}</p>
    <p>收单行号：{{ detail.acqr_inst_id }}</p>
    <p>发卡行：{{ detail.bank_name }}({{ detail.bank_id }})</p>
    <p>卡片类型：{{ dcTypeMap[detail.dc_type] }}</p>
    <p>卡号：{{ detail.pay_card_id }}</p>
    <p>
      交易类型：{{ transTypeMap[detail.trans_type] }}({{
        setTypeMap[detail.oper_type] ? setTypeMap[detail.oper_type] : 'N'
      }})
    </p>
    <p>交易时间：{{ detail.create_time }}</p>
    <p class="ele-line-float">批次号：{{ detail.batch_id }}</p>
    <p class="ele-line-float">凭证号：{{ detail.bank_seq_id }}</p>
    <p>参考号：{{ detail.ref_no }}</p>
    <p>授权号：{{ detail.auth_no }}</p>
    <p>订单号：{{ detail.mer_ord_id }}</p>
    <div class="bar-code"><normal-code type="barcode" :text="detail.mer_ord_id"></normal-code></div>
    <p>
      金额：<span class="line-bold">RMB:{{ detail.ord_amt }}</span>
    </p>
    <p>备注：</p>
    <p
      v-if="
        detail.trans_type == '1020' ||
        detail.trans_type == '2000' ||
        detail.trans_type == '2010' ||
        detail.trans_type == '2020' ||
        detail.trans_type == '2030'
      "
    >
      原订单号：{{ detail.org_mer_ord_id }}
    </p>
    <p v-if="detail.out_ord_id">外部订单号：{{ detail.out_ord_id }}</p>
    <p v-if="detail.remark">{{ detail.remark }}</p>
    <p v-if="detail.double_exempt != '11'">持卡人签名：</p>
    <div v-if="detail.double_exempt != '11'" class="sign-img">
      <img v-if="signatureImg" :src="signatureImg" />
    </div>
    <div v-if="detail.trans_type == '1010'" class="qr-code">
      <normal-code :text="qrCode"></normal-code>
    </div>
    <p v-if="detail.double_exempt == '11'" class="ele-line-center">交易金额未超1000.00元，无需签名</p>
    <div class="ele-footer">本人确认以上交易,同意将其计入本人账户</div>
  </div>
</template>
<script>
import '../index.scss';
import moment from 'moment';
import { hex2ascii } from '@/utils/index.js';
import axios from 'axios';

export default {
  name: 'ElectronicReceipt',
  components: {},
  props: {
    detail: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      qrCode: '',
      // 交易类型map
      transTypeMap: {
        1000: '联机消费',
        1010: '银行卡预授权',
        1020: '银行卡预授权完成',
        2000: '消费撤销',
        2010: '银行卡预授权撤销',
        2020: '银行卡预授权完成撤销',
        2030: '消费退货',
      },
      // 卡片类型map
      dcTypeMap: {
        D: '借记卡',
        C: '贷记卡',
        S: '准贷记卡',
        P: '预付费卡',
        O: '其他',
      },
      // 操作类型map
      setTypeMap: {
        '021': 'S',
        '022': 'S',
        '051': 'I',
        '052': 'I',
        '071': 'C',
        '072': 'C',
      },
    };
  },
  asyncComputed: {
    // 签约图片
    signatureImg: async function () {
      if (this.detail.signature_data?.startsWith('http')) {
        try {
          // 从jfile文件读取签名数据
          const { data } = await axios.get(this.detail.signature_data, { responseType: 'arraybuffer' });
          // 十六进制数据
          const buffer = Buffer.from(data, 'base64');
          // 转为base64，用图片显示
          const asciiCode = hex2ascii(buffer.toString('base64'));
          return asciiCode ? `data:image/png;base64,${asciiCode}` : '';
        } catch (e) {
          return '';
        }
      } else {
        return '';
      }
    },
  },
  mounted() {
    // pay_type:1010-预授权
    if (this.detail.trans_type === '1010') {
      this.qrCodeInit();
    }
  },
  methods: {
    /**
     * 判断是否为通道
     * @param {String} code
     */
    isHuifuChannel(code) {
      const huifuChannelList = ['001', '002', '003', '004', '005', '006', '007', '008', '010'];
      const inAcctFlag = this.detail.in_acct_flag || '';
      return huifuChannelList.includes(code) && inAcctFlag !== 'Y';
    },
    // 二维码内容
    qrCodeInit() {
      const { auth_no, ord_amt, pay_card_id, trans_finish_time } = this.detail;
      const qrCode = {
        authNo: auth_no, // 授权号
        ordAmt: ord_amt, // 订单金额
        payCardId: pay_card_id, // 商户订单号
        transDate: moment(trans_finish_time).format('YYYYMMDD'), //交易日期
        transTime: moment(trans_finish_time).format('hhmmss'), // 交易时间
      };
      // 仅预授权有二维码内容
      this.qrCode = JSON.stringify(qrCode);
    },
  },
};
</script>
