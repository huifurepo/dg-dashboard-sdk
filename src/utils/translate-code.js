/**
 * 业务代码转换
 */
/**
 *  结算类型:
 */
export const TRADE_SETTLE_TYPE_LIST_ENUMS = [
  { value: '0', label: '结算' },
  { value: '1', label: 'TS结算' },
  { value: '2', label: '取现' },
  { value: '3', label: '代发' },
];
/**
 *  结算状态:
 */
export const TRADE_TRANS_STAT_LIST_ENUMS = [
  { value: 'S', label: '成功' },
  { value: 'F', label: '失败' },
  { value: 'I', label: '初始' },
  { value: 'P', label: '处理中' },
];
/**
 *  结算状态新:
 */
export const NEW_TRADE_TRANS_STAT_LIST_ENUMS = [
  { value: 'S', label: '成功' },
  { value: 'F', label: '失败' },
  { value: 'I', label: '处理中' },
  { value: 'P', label: '处理中' },
];

/**
 *  人工处理状态:
 */
export const RE_EXCHANGE_TRANS_STAT_LIST_ENUMS = [
  { value: '1', label: '退汇成功' },
  { value: '2', label: '重发成功' },
  { value: '3', label: '重发失败' },
  { value: '4', label: '回账成功' },
  { value: '5', label: '回账失败' },
  { value: '6', label: '' },
];

// eslint-disable-next-line @fone/func-annotation
export const getEnums = (enums, key, field = 'value') => {
  console.log();
  const arr2 = enums.filter((item) => item[field] === key);
  if (arr2.length === 0) {
    return key;
  }
  return arr2[0];
};

// eslint-disable-next-line @fone/func-annotation
export const getEnumsLabel = (enums, key, field = 'value') => {
  const arr = enums.filter((item) => item[field] === key);
  if (arr.length === 0) {
    return key;
  }
  return arr[0].label;
};
/** 查询field对应的值 */
// eslint-disable-next-line max-params, @fone/func-annotation
export const getEnumsField = (enums, fieldValue, field = 'value', searchField = 'label') => {
  const arr = enums.filter((item) => item[field] === fieldValue);
  if (arr.length === 0) {
    return null;
  }
  return arr[0][searchField];
};

// 签约类型
export const SING_TYPE_MAP = {
  0: '法人',
  1: '非法人',
};
/**
 *  商户类别:
 */
export const SETTLE_NATURE_TYPE_LIST_ENUMS = [
  { value: '1', label: '渠道' },
  { value: '2', label: '商户' },
  { value: '3', label: '用户' },
];
/**
 *  结算流水查询类型:
 */
export const SETTLE_SETTLE_TYPE_LIST_ENUMS = [
  { value: '0', label: '结算' },
  { value: '1', label: 'TS结算' },
  { value: '2', label: '取现' },
  { value: 'settle', label: '结算' },
  { value: 'ts', label: 'TS结算' },
  { value: 'ENCHASHMENT', label: '取现' },
  { value: 'TSENCHASHMENT', label: 'TS结算' },
  { value: 'spadasettle', label: '结算' },
  { value: '3', label: '代发' },
];
/**
 * 结算手续费收取方式
 */
export const IS_FEE_IN_TRANS_LIST_ENUMS = [
  { value: '0', label: '外扣' },
  { value: '1', label: '内扣' },
];

/**
 * 通道类型
 */
export const PAY_CHANNEL_TYPE_ENUMS = [
  { value: 'H', label: '' },
  { value: 'A', label: '支付宝' },
  { value: 'W', label: '微信' },
];

/**
 * 通道类型
 */
export const COLLECT_ENUMS = [
  { value: '1', label: '是' },
  { value: '0', label: '否' },
];

/**
 * 是否资金归集
 */
export const GATHER_ENUMS = [
  { value: '1', label: '是' },
  { value: '0', label: '否' },
];

/**
 * 是否多方结算
 */
export const SHARE_ENUMS = [
  { value: '1', label: '是' },
  { value: '0', label: '否' },
];

/**
 * 灵工代发交易状态
 */
export const LG_TYPE_ENUMS = [
  { value: 'I', label: '未处理' },
  { value: 'P', label: '处理中' },
  { value: 'S', label: '成功' },
  { value: 'F', label: '失败' },
  { value: 'T', label: '部分成功' },
];

/**
 * 结算模式
 */
export const SETTLE_CYCLE_ENUMS = [{ value: 'DY', label: '全域出金' }];

/**
 * 出金前置业务类型
 */
export const PATCH_TYPE_ENUMS = [
  { value: '1', label: '资金归集' },
  { value: '2', label: '汇总结算' },
  { value: '3', label: '银行卡合并结算' },
  { value: '4', label: '无' },
];

//结算配置-结算批次号
export const settle_batch_no_list_enums = [
  { value: '0', label: '00:00:00至23:59:59结算' },
  { value: '100', label: '01:00:00至00:59:59结算' },
  { value: '200', label: '02:00:00至01:59:59结算' },
  { value: '300', label: '03:00:00至次日02:59:59结算' },
  { value: '400', label: '04:00:00至次日03:59:59结算' },
  { value: '500', label: '05:00:00至次日04:59:59结算' },
  { value: '600', label: '06:00:00至次日05:59:59结算' },
  { value: '700', label: '07:00:00至次日06:59:59结算' },
  { value: '800', label: '08:00:00至次日07:59:59结算' },
  { value: '900', label: '09:00:00至次日08:59:59结算' },
  { value: '1000', label: '10:00:00至次日09:59:59结算' },
  { value: '1100', label: '11:00:00至次日10:59:59结算' },
  { value: '1200', label: '12:00:00至次日11:59:59结算' },
  { value: '1300', label: '13:00:00至次日12:59:59结算' },
  { value: '1400', label: '14:00:00至次日13:59:59结算' },
  { value: '1500', label: '15:00:00至次日14:59:59结算' },
  { value: '1600', label: '16:00:00至次日15:59:59结算' },
  { value: '1700', label: '17:00:00至次日16:59:59结算' },
  { value: '1800', label: '18:00:00至次日17:59:59结算' },
  { value: '1900', label: '19:00:00至次日18:59:59结算' },
  { value: '2000', label: '20:00:00至次日19:59:59结算' },
  { value: '2100', label: '21:00:00至次日20:59:59结算' },
  { value: '2200', label: '22:00:00至次日21:59:59结算' },
  { value: '2300', label: '23:00:00至次日22:59:59结算' },
];
