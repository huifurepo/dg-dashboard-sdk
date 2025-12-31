// CHAIN_ID徐汇菜场商户的连锁编号,测试-10009242, 10001855，生产-10000176
export const CHAIN_ID = process.env.VUE_APP_CONSOLE_PRINT === 'production' ? '10000176' : '10009242';

// 退款状态
export const REFUND_STAT = [
  { value: 'S', label: '成功' },
  { value: 'F', label: '失败' },
];

/**
 * 格式化用户类型
 * @param {string} user_type 渠道:channel; 分支机构:branch 确定huifu_id是渠道号还是分支机构号
 * @return {string} 渠道|分支机构
 */
export const formatUserType = ({ user_type }) => {
  const map = {
    channel: '渠道',
    branch: '分支机构',
    merchant: '总部商户',
    agent: '代理',
    mertomer: '商户',
    '1': '渠道',
    '2': '代理',
    '3': '商户',
  };
  return map[user_type] || '';
};
// 微信支付场景枚举
export const wxTradeSceneMap = {
  'PARKING': '车场停车场场景',
  'PARKING_SPACE': '车位停车场',
  'GAS': '加油场景',
  'HIGHWAY': '高速场景',
  'BRIDGE': '路桥场景',
  'LIFE_PAY': '生活缴费行业',
  'SHARABLE_BIKE': '共享单车',
  'SHARABLE_CHARGERS': '共享充电宝',
  'E-COMMERCE': '电商',
  'OTHERS': '其他',
};

// 订单状态枚举
export const orderStateMap = {
  I: '初始',
  P: '服务订单处理中',
  S: '服务订单创建成功',
  F: '服务订单失败',
  C: '已取消',
  M: '已完结',
  O: '完结失败',
  Z: '支付成功',
};

// 交易类型枚举
export const transTypeMap = {
  1000: '消费',
  1010: '预授权',
  1020: '预授权完成',
  2000: '消费撤销',
  2010: '预授权撤销',
  2020: '预授权完成撤销',
  2030: '消费退货',
  3000: 'B2B网银支付',
  3001: 'B2C网银支付',
  3002: 'B2B网银充值',
  3003: 'B2C网银充值',
  3004: '快捷支付',
  3005: '快捷充值',
  3006: '代扣支付',
  3007: '代扣充值',
  3008: '手机WAP支付',
  3009: '手机WAP支付(分期)',
  3010: '银联统一支付',
  3011: '银行卡分期申请',
  3012: '银行卡分期确认',
  3013: '银行大额转账支付',
  3014: '银行大额转账充值',
  3015: '全域资金管理',
  3016: '非实时代扣',
  3019: '对公代扣',
  3020: '控台B2B网银充值',
  3021: '控台B2C网银充值',
  3022: '白条分期',
  3023: '银联聚分期',
  4000: '支付宝预授权撤销',
  4001: '支付宝预授权完成撤销',
  4002: '微信预授权撤销',
  4003: '微信预授权完成撤销',
  4004: '支付宝预授权',
  4005: '支付宝预授权完成',
  4006: '微信预授权',
  4007: '微信预授权完成',
  ACCT_PAYMENT: '转账',
  5001: '微信支付分',
  5002: '支付宝先享后付',
};
// 支付方式枚举
export const payTypeMap = {
  100: '刷卡',
  101: '支付宝',
  102: '微信',
  103: '银联二维码',
  104: '支付宝直连',
  105: '微信直连',
  106: '数字货币',
  201: '全域资金管理',
  202: '银行大额支付',
  //以上是历史接口的枚举值
  //以下是预授权的枚举值
  70: '支付宝预授权 ',
  71: '支付宝预授权完成 ',
  72: '微信预授权 ',
  73: '微信预授权完成',
  // 微信支付分
  WAP_PAY_INSTALLMENT: '手机WAP支付(分期)',
  WAP_PAY: '手机WAP支付',
  PAYSCORE: '微信',
  ACCT_PAYMENT: '余额支付',
};
// 交易状态枚举
export const transStateMap = {
  P: '处理中',
  S: '成功',
  F: '失败',
};
/**
 *  结算状态:
 */
export const tradeTransStateMap = { S: '成功', F: '失败', I: '初始', P: '处理中' };

//支付方式 每个前面加一个a定义
export const payTypeList = {
  a01: '刷卡' ,
  a02: '银联二维码' ,
  a03: '银联统一支付' ,
  a04: '微信' ,
  a05: '支付宝' ,
  a06: '数字货币' ,
  a07: '网银' ,
  a08: '快捷' ,
  a09: '代发' ,
  a10: '代扣' ,
  a11: '手机WAP支付' ,
  a12: '余额支付（出金）' ,
  a21: '全域资金管理' ,
  a22: '银行大额支付',
  a23: '分期支付',
  a13: '其它' ,
  aA1: '余额支付（出金）' ,
  aA2: '余额支付（入金）' 
};

export const FQ_TYPE = [
  { key: '0', value: '花呗分期' },
  { key: '1', value: '银行卡分期' },
  { key: '10', value: '白条分期' },
  { key: '11', value: '银联聚分期' },
];

export const ACCT_DIV_FLAG = [
  { key: '0', label: '不分账' },
  { key: '1', label: '实时分账' },
  { key: '2', label: '延迟分账 ' },
];

export const TRANS_STAT_NEW = [
  { key: 'P', label: '处理中' },
  { key: 'S', label: '成功' },
  { key: 'F', label: '失败' },
  { key: 'C', label: '部分成功'},
];

export const TRANS_STAT = [
  { key: 'P', label: '处理中' },
  { key: 'S', label: '成功' },
  { key: 'F', label: '失败' },
];

//手续费收费方式
export const FEE_FLAG = [
  { key: '1', label: '外扣' },
  { key: '2', label: '内扣' },
];

//手续费收费类型
export const FEE_REC_TYPE = [
  { key: '1', label: '实收' },
  { key: '2', label: '后收' },
];

//是否补贴
export const SUBSIDY_FLAG = [
  { key: '0', label: '不补贴' },
  { key: '1', label: '部分补贴' },
  { key: '2', label: '补贴' },
];

// 卡类型
export const DC_TYPE = [
  { key: 'D', label: '借记卡' },
  { key: 'C', label: '贷记卡' },
  { key: 'S', label: '准贷记卡' },
  { key: 'P', label: '预付费卡' },
  { key: 'O', label: '其他' },
  { key: '1', label: '借记卡' },
  { key: '2', label: '贷记卡' },
  { key: '', label: '其他' },
];

export const CARD_CHANNEL_TYPE = {
  UPF: '银联' ,
  EC: '运通',
  MASTER: 'MASTER',
  VISA: 'VISA',
  JCB: 'JCB'
};

export const charge_mode_type = [
  { key: '01', label: '默认规则' },
  { key: '02', label: '收款方分摊' },
  { key: '03', label: '接口指定承担方' },

  { key: '10', label: '指定承担方' },
  { key: '11', label: '出款方承担' },
  { key: '12', label: '接口指定承担方' },
];

export const balance_payment_trans_stat_list = [
  { key: 'P', label: '处理中' },
  { key: 'S', label: '成功' },
  { key: 'F', label: '失败' },
  { key: 'C', label: '部分成功' },
];

export const auth_refund_list = {
  4000: '支付宝预授权撤销',
  4002: '微信预授权撤销',
  PRE_AUTH_CANCEL: '预授权撤销',
  4003: '微信预授权完成撤销',
  4001: '支付宝预授权完成撤销',
  PRE_AUTH_PAY_CANCEL: '预授权完成撤销',
}

export const request_source_list = [
  { key: '01', label: '斗拱终端' },
  { key: '02', label: '斗拱商户控台' },
  { key: '03', label: '斗拱服务商控台' },
  { key: '04', label: '斗拱管家APP' },
];

export const FEE_FLAG_MAP = {
  1: '外扣',
  2: '内扣',
};


//手续费收费类型
export const FEE_REC_TYPE_MAP = {
  1: '实收',
  2: '后收',
};