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
  3013: '网银转账',
  3015: '平台收款资金归集',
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
  201: '平台收款资金归集',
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
/**
 * 新结算状态，I和P都变成处理中
 */
export const newTradeTransStateMap = { S: '成功', F: '失败', IP: '处理中' };
/**
 * 新结算状态，I和P都变成处理中
 */
export const convertTradeTransStateMap = { S: '成功', F: '失败', I: '处理中', P: '处理中' };

/**
 * 银行结算状态，I和P都变成处理中
 */
export const convertTradeBankStateMap = { S: '成功', F: '失败', I: '处理中', P: '处理中' };

//人工处理状态 exchangeTypeMap
export const exchangeTypeMap = { 1: '退汇', 2: '重新结算', 3: '回账'};

//出金前置业务类型 patchType
export const patchTypeMap = { 1: '资金归集', 2: '汇总结算', 3: '银行卡合并结算', 4: '无'};
