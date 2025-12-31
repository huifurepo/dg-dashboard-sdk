/* eslint-disable @fone/if-annotation */
import { cutOutNum } from '@/utils/comm';
import global_enum from '@/global.conf';
import { CARD_CHANNEL_TYPE, request_source_list } from '../../../packages/tradeInfo/commonEnum.js';

// //通道类型
const channel_type_list = [
  { key: '01', label: '' },
  { key: '02', label: '数字货币' },
  { key: '03', label: '合利宝' },
  { key: '04', label: '随行付' },
  { key: '05', label: '海科' },
];

//分账标记
const acct_div_flag_list = [
  { key: '0', label: '不分账' },
  { key: '1', label: '实时分账' },
  { key: '2', label: '延迟分账 ' },
];
//预授权标记
// const pre_auth_flag_list = [
//   { key: '0', label: '非预授权' },
//   { key: '1', label: '预授权' },
//   { key: '2', label: '预授权完成 ' },
// ];

//支付方式
const pay_type_list = [
  { key: '01', label: '刷卡' },
  { key: '02', label: '银联二维码' },
  { key: '03', label: '银联统一支付' },
  { key: '04', label: '微信' },
  { key: '05', label: '支付宝' },
  { key: '06', label: '数字货币' },
  { key: '07', label: '网银' },
  { key: '08', label: '快捷' },
  { key: '09', label: '代发' },
  { key: '10', label: '代扣' },
  { key: '11', label: '手机WAP支付' },
  // { key: '12', label: '转账' },
  { key: '12', label: '余额支付（出金）' },
  { key: '21', label: '全域资金管理' },
  { key: '22', label: '银行大额支付' },
  { key: '23', label: '分期支付' },
  { key: '13', label: '其它' },
  { key: 'A1', label: '余额支付（出金）' },
  { key: 'A2', label: '余额支付（入金）' },
];

//交易状态
const trans_stat_list = [
  { key: 'P', label: '处理中' },
  { key: 'S', label: '成功' },
  { key: 'F', label: '失败' },
  { key: 'C', label: '部分成功' },
];

//交易类型
const trans_major_category_list = [
  { key: '1', label: '消费' },
  { key: '2', label: '退款' },
];

//交易类型
const trans_major_ye_category_list = [
  { key: '1', label: '余额支付' },
  { key: '2', label: '余额支付退款' },
];

//手续费收费方式
const fee_flag_list = [
  { key: '1', label: '外扣' },
  { key: '2', label: '内扣' },
];

//手续费收费类型
const fee_rec_type_list = [
  { key: '1', label: '实收' },
  { key: '2', label: '后收' },
];

//是否补贴
const subsidy_flag_list = [
  { key: '0', label: '不补贴' },
  { key: '1', label: '部分补贴' },
  { key: '2', label: '补贴' },
];

//卡类型
const dc_type_list = [
  { key: 'D', label: '借记卡' },
  { key: 'C', label: '贷记卡' },
  { key: 'O', label: '其他' },
];

// 交易类型枚举
const onlineBankTransTypeMap = {
  3000: 'B2B网银支付',
  3001: 'B2C网银支付',
  3002: 'B2B网银充值',
  3003: 'B2C网银充值',
};

//商户类型
const mer_type_list = [
  { key: '1', label: '企业' },
  { key: '2', label: '小微' },
];

const formatter = {
  formatTransStat(row) {
    const code = row.trans_stat || '';
    let desc = '';
    trans_stat_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  //格式化 交易完成时间
  formatTransFinishTime(row) {
    if (row.trans_finish_time === '2000-01-01 00:00:00') {
      return '';
    }
    return row.trans_finish_time;
  },

  //格式化 入账完成时间
  formatAcctFinishTime(row) {
    // 交易完成时间为'2000-01-01 00:00:00'
    if (row.acct_finish_time === '2000-01-01 00:00:00') {
      return '';
    }
    return row.acct_finish_time;
  },
  // 商户类型
  formatMerType(row) {
    const code = row.mer_type || '';
    let desc = '';
    mer_type_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },
  // 商户类型
  formatMerTypeYe(row) {
    const code = row.out_mer_type || '';
    let desc = '';
    mer_type_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 是否补贴
  formatSubsidyFlag(row) {
    const code = row.subsidy_flag || '';
    let desc = '';
    subsidy_flag_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 手续费收取方式
  formatFeeFlag(row) {
    const code = row.fee_flag || '';
    let desc = '';
    fee_flag_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  /**
   * 手续费收取类型formatter
   * @param {Object} row 行数据
   */
  formatFeeRecType(row) {
    const code = row.fee_rec_type || '';
    let desc = '';
    fee_rec_type_list.forEach((item) => {
      // eslint-disable-next-line @fone/if-annotation
      if (item.key === code) {
        desc = item.label;
      }
    });
    // desc不存在
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 分账标志
  formatAcctDivFlag(row) {
    const code = row.acct_div_flag || '';
    let desc = '';
    acct_div_flag_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  /**
   * 是否分期formatter
   * @param {Object} row 行数据
   */
  formatIsFq(row) {
    const code = row.console_is_fq || '';
    // 子列表不显示分期不分期
    if (row.isChildren) {
      return '';
    }
    return code === '0' ? '不分期' : '分期';
  },

  formatTransYeMajorCategory(row) {
    const code = row && row.trans_major_category && row.trans_major_category ? row.trans_major_category : '';
    let desc = '';
    trans_major_ye_category_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 交易类型
  formatTransMajorCategory(row) {
    const code = row && row.trans_major_category && row.trans_major_category ? row.trans_major_category : '';
    let desc = '';
    trans_major_category_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 支付方式
  formatPayType(row) {
    const code = row.pay_type || '';
    const transType = row.real_trans_type || '';
    let desc = '';
    let transTypeDesc = '';
    pay_type_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    if (code === '07' && transType !== '') {
      transTypeDesc = onlineBankTransTypeMap[transType] || '';
      if (transTypeDesc !== '') {
        desc = desc + '(' + transTypeDesc + ')';
      }
    }
    return desc;
  },

  formatConsolePayType(row) {
    const code = row.console_pay_type || '';
    let desc = '';
    pay_type_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  formatConsolePayTypeDigitalReceipt(row) {
    const code = row.console_pay_type || '';
    const a = row.trans_major_category || '';
    let desc = '';
    if (a === '2') {
      desc = '退款';
    } else {
      pay_type_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
    }
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 预授权标记、交易状态
  formatPreAuthFlag(row) {
    const code = row.pre_auth_flag || '';
    const transCode = row.trans_major_category || '';
    let desc = '';
    // 非预授权
    if (code === '0') {
      desc = '非预授权';
      // 1、预授权+正向交易——展示为预授权
    } else if (code === '1') {
      // 正向
      if (transCode === '1') {
        desc = '预授权';
      } else {
        // 2、预授权+反向交易——展示为预授权撤销
        desc = '预授权撤销';
      }
      // 3、预授权完成+正向交易——展示为预授权完成
    } else if (code === '2') {
      // 正向
      if (transCode === '1') {
        desc = '预授权完成';
      } else {
        // 4、预授权完成+反向交易——展示为预授权完成撤销
        desc = '预授权完成撤销';
      }
    } else {
      desc = code;
    }
    return desc;
  },

  // 退款信息format通过可退金额与交易金额比对，
  // 相等则无退款发生，可退金额为0，则是全额退款，可退金额小于交易金额则是部分退款
  // eslint-disable-next-line consistent-return
  formatInformation(row) {
    if (row.trans_major_category === '2') {
      if (row.table_name === 'top_preauth_unfreeze' && row.real_pay_type === '70') {
        return '';
      } else if (row.org_ord_amt === row.ord_amt) {
        return '全额退款';
      } else {
        return '有部分退款';
      }
    } else {
      if (row.ord_amt === row.ref_amt || (row.table_name === 'top_preauth_freeze' && row.real_pay_type === '70')) {
        return '';
      } else if (Number(row.ref_amt) === 0) {
        if (row.pay_type === '09') {
          return '不可退款';
        }
        return '全额退款';
      } else if (Number(row.ref_amt) < Number(row.ord_amt)) {
        return '有部分退款';
      }
    }
  },

  //通道类型
  formatActualPayChannel(row) {
    let code = row.actual_pay_channel || '';

    //05-钱宝，转为
    code = code === 'NA' ? '01' : code;

    let desc = '';
    channel_type_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  // 订单金额(元)、手续费(元)、商家实收金额(元)的映射
  formatAmt(row, column, cellValue) {
    let num = cutOutNum(cellValue);
    //trans_major_category 2-退款交易流水
    if (!isNaN(num) && row.trans_major_category && row.trans_major_category === '2' && Number(num) > 0) {
      num = '-' + num;
    }
    return num;
  },

  formatRefAmt(row, column, cellValue) {
    let num = cutOutNum(cellValue);
    if (row.trans_stat !== 'S') {
      return '--';
    }
    //trans_major_category 2-退款交易流水
    if (!isNaN(num) && row.trans_major_category && row.trans_major_category === '2' && Number(num) > 0) {
      num = '-' + num;
    }
    return num;
  },

  formatAmtFee(row, column, cellValue) {
    let num = cutOutNum(cellValue);
    if (row.pay_type !== 'A1') {
      return '--';
    }
    //trans_major_category 2-退款交易流水
    if (!isNaN(num) && row.trans_major_category && row.trans_major_category === '2' && Number(num) > 0) {
      num = '-' + num;
    }
    return num;
  },

  // 原交易订单号
  formatOrgOrdId(row) {
    // 仅退款交易时，原交易订单号有值，取商户的原商户订单号
    return row.trans_major_category && row.trans_major_category === '2' ? row.org_ord_id : '';
  },
  /**
   * 终端号（终端别名）
   * @param {Object} row 行数据
   */
  formatterTerminalId(row) {
    const { devs_id: devsId, device_name: devicName } = row;
    // 存在终端别名
    if (devicName) {
      return `${devsId}(${devicName})`;
    }
    return devsId;
  },
  // 卡类型的映射
  formatDcTypeFlag(row) {
    const code = row.console_dc_type || '';
    let desc = '';
    dc_type_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === ' ') {
      desc = code;
    }
    return desc;
  },
  // 是否分期
  formatConsoleIsFq(row) {
    const code = row.console_is_fq || '';
    let desc = '';
    desc = code === '0' ? '不分期' : '分期';
    return desc;
  },
  /**
   * 转义分期类型
   * @param {object} row 原子分期类型
   * @return {string}
   */
  escapeFqType(row) {
    const code = row.fq_type || '';
    const fqTypes = {
      HB: '花呗',
      HBCREDIT: '花呗信用卡',
      HBCOMBINE: '花呗组合支付',
    };

    return fqTypes[code] || '';
  },

  /**
   * 转义退款类型
   * @param {} row
   * @returns
   */
  formatRefundType(row) {
    const code = row.loan_source_flag || '';
    let desc = '';
    if (code === 'HF') {
      desc = '智能退款';
    }
    return desc;
  },

  formatBankModeType(row) {
    const code = row.bank_mode || '';
    let desc = '';
    global_enum.bank_mode_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    if (desc === '') {
      desc = code;
    }
    return desc;
  },

  formatFundFreezeStat(row) {
    const code = row.fund_freeze_stat || '';
    let desc = '';
    global_enum.fund_freeze_stat_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    return desc;
  },

  formatCardChannelType(row) {
    if (!(row.pay_type === '01')) {
      return '';
    }
    const code = row.card_channel_type || '';
    if (code === '') {
      return '银联';
    }
    return CARD_CHANNEL_TYPE[code] || '银联';
  },

  formatCardSign(row) {
    if (!(row.pay_type === '01')) {
      return '';
    }
    const code = row.card_sign || '';
    if (code === '1') {
      return '境外卡';
    }
    return '境内卡';
  },
  formatIsLoanRefund(row) {
    if (row.is_loan_refund === 'Y') {
      return '是';
    } else if (row.is_loan_refund === 'N') {
      return '否';
    }
  },
  formatRequestSource(row) {
    const code = row.request_source || '';
    let desc = '';
    request_source_list.forEach((item) => {
      if (item.key === code) {
        desc = item.label;
      }
    });
    return desc;
  },

  formatIsRefundFee(row) {
    if (row.is_refund_fee === 'N') {
      return '否';
    } else {
      return '';
    }
  },
  formatAcctStat(row) {
    const { getEnumsLabelForKey, ACCT_STAT_ENUMS } = global_enum;
    return getEnumsLabelForKey(ACCT_STAT_ENUMS, row.acct_stat);
  },
  formatDivType(row) {
    if (row && row.div_type) {
      return row.div_type === '0' ? '实时分账' : '延时分账';
    }
    return '';
  },
  formatFundFreezeStat(row) {
    if (row && row.fund_freeze_stat) {
      return row.fund_freeze_stat === 'FREEZE' ? '冻结' : '解冻';
    }
    return '--';
  },
  formatTransMajorCategory(row) {
    if (row && row.trans_major_category) {
      return row.trans_major_category === '1' ? '消费' : '退款';
    }
    return '';
  },
  //格式化 交易完成时间
  formatTransFinishTime(row) {
    if (row.trans_finish_time === '2000-01-01 00:00:00') {
      return '';
    }
    return row.trans_finish_time;
  },
  /**
   * 支付类型列表format
   * @param {object} row 行对像
   * @return {string} desc 支付类型映射字符串
   */
  formatPayType(row) {
    const { getEnumsLabelForKey, PAYMENT_CHANNEL_ENUMS } = global_enum;
    return getEnumsLabelForKey(PAYMENT_CHANNEL_ENUMS, row.console_pay_type);
  },
  formatHycFlag(row) {
    if (row && row.hyc_flag) {
      return row.hyc_flag === 'Y' ? '是' : '否';
    }
    return '否';
  },
  formatLgPlatform(row) {
    if (row && row.lg_platform) {
      return row.lg_platform === 'H' ? '汇优财' : '乐接活';
    }
    return '';
  },
  formatImmediateFlag(row) {
    return global_enum.getEnumsLabelForKey(global_enum.y_or_n_open_enums, row.immediate_flag);
  },
};

export default formatter;
