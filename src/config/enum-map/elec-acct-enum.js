/**
 * 商户电子账户枚举
 */
import EnumFactory from './enum-factory';

// 账户类型
export const ELEC_ACCT_TYPE = new EnumFactory({
  '01': '中信E管家',
});

// 处理状态
export const ELEC_CARD_TYPE = new EnumFactory({
  0: '对公',
  1: '对私法人',
});
// 电子账户体现手续费承担方
export const CASH_FEE_PARTY = new EnumFactory({
  1: '总部',
  2: '其他',
});

// 电子E账户卡状态
export const ELEC_CARD_STATUS_MAP = new EnumFactory({
  S: '成功',
  F: '失败',
  C: '已解绑',
  P: '处理中',
});
