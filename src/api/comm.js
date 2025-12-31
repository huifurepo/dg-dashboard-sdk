import globalEnum from '../global.conf';

/**
 * @param {String} list 传入的数组,默认为null
 * @param {Boolen} result 要返回的boolean值，如果list为undefined/null/[]均返回false，只有为有效值时返回true
 */
export const isListNotEmpty = (list = []) => {
  return list !== undefined && list !== null && list.length > 0;
};

export const isObjectExists = (object = undefined) => {
  return object !== undefined && object !== null;
};

export const isObjectNotExists = (object = undefined) => {
  return object === undefined || object === null;
};

/**
 * @param {Number} num 数值
 * @returns {String} 处理后的字符串
 * @description 如果传入的数值小于10，即位数只有1位，则在前面补充0
 */
const getHandledValue = (num) => {
  return num < 10 ? '0' + num : String(num);
};
/**
 * @param {String} time 传入的时间,默认为''
 * @param {Boolen} type 要返回的时间字符串的格式类型，传入true则返回带时分秒的完整时间
 */
export const formatDateYYYYMMDD = (time = '') => {
  const d = new Date(time);
  return d.getFullYear() + getHandledValue(d.getMonth() + 1) + getHandledValue(d.getDate());
};

/**
 * @param {String} time 传入的时间,默认为''
 * @param {Boolen} type 要返回的时间字符串的格式类型，传入true则返回带时分秒的完整时间
 */
export const formatDateYYYYMM = (time = '') => {
  const d = new Date(time);
  return d.getFullYear() + getHandledValue(d.getMonth() + 1);
};

/**
 * @param {String} time 传入的时间,默认为''
 * @param {Boolen} type 要返回的时间字符串的格式类型，传入true则返回带时分秒的完整时间
 */
export const formatDateYYYYMMDDHHMMSS = (time = '') => {
  const d = new Date(time);
  return (
    d.getFullYear() +
    getHandledValue(d.getMonth() + 1) +
    getHandledValue(d.getDate()) +
    getHandledValue(d.getHours()) +
    getHandledValue(d.getMinutes()) +
    getHandledValue(d.getSeconds())
  );
};

/**
 * @param {ladder_fee_rate_list} 待解析的浮动费率
 */
export const parse07Fee = (ladder_fee_rate_list) => {
  const fee_data = {
    floor_rate_under1000: '',
    top_amt_under1000: '',
    floor_rate_above1000: '',
    top_amt_above1000: '',
  };
  if (ladder_fee_rate_list?.length) {
    ladder_fee_rate_list.forEach((item) => {
      if (item.start_amt === '0.01' && item.end_amt !== undefined && item.end_amt !== null && item.end_amt !== '') {
        fee_data.floor_rate_under1000 = item.rate;
        if (item.type === '03') {
          fee_data.top_amt_under1000 = item.top_amt;
        }
      } else {
        fee_data.floor_rate_above1000 = item.rate;
        if (item.type === '03') {
          fee_data.top_amt_above1000 = item.top_amt;
        }
      }
    });
  }
  return fee_data;
};

/**
 * @param {fee_formula_desc_detail} 待解析的固定费率
 */
export const parse06Fee = (fee_formula_desc_detail) => {
  const fee_data = {
    fixed_amt: '',
    floor_rate: '',
  };
  if (fee_formula_desc_detail?.type === '06') {
    fee_data.fixed_amt = fee_formula_desc_detail.fix_amt;
    fee_data.floor_rate = fee_formula_desc_detail.rate;
  }
  return fee_data;
};

/**
 * @param {fee_formula_desc_detail} 待解析的固定费率
 */
export const parse01Fee = (fee_formula_desc_detail) => {
  if (fee_formula_desc_detail?.type === '01') {
    return fee_formula_desc_detail.rate;
  }
  return '';
};

/**
 * @param {level}  传入的渠道商等级
 */
export const channelLevel = (list = '') => {
  const options = [];
  const optionsLevel1 = [];
  const optionsLevel2 = [];
  const optionsLevel3 = [];
  list.forEach((item) => {
    const { level } = item;
    switch (level) {
      case '1':
        optionsLevel1.push(item);
        break;
      case '2':
        optionsLevel2.push(item);
        break;
      case '3':
        optionsLevel3.push(item);
        break;
      default:
        break;
    }
  });
  if (optionsLevel1.length > 0) {
    options.push({ label: '渠道商', options: optionsLevel1 });
  }
  if (optionsLevel2.length > 0) {
    options.push({ label: '一级代理商', options: optionsLevel2 });
  }
  if (optionsLevel3.length > 0) {
    options.push({ label: '二级代理商', options: optionsLevel3 });
  }
  return options;
};

/**
 * 对源数据截取decimals位小数，不进行四舍五入
 * @param {*} num 源数据
 * @param {*} decimals 保留的小数位数
 */
export const cutOutNum = (num, decimals) => {
  if (isNaN(num) || (!num && num !== 0)) {
    return '--';
  }
  // 默认为保留的小数点后两位
  const dec = decimals || 2;
  const tempNum = Number(num);
  const pointIndex = String(tempNum).indexOf('.') + 1; // 获取小数点的位置 + 1
  const pointCount = pointIndex ? String(tempNum).length - pointIndex : 0; // 获取小数点后的个数(需要保证有小数位)
  // 源数据为整数或者小数点后面小于decimals位的作补零处理
  if (pointIndex === 0 || pointCount <= dec) {
    let tempNumA = tempNum;
    if (pointIndex === 0) {
      tempNumA = `${tempNumA}.`;
      for (let index = 0; index < dec - pointCount; index++) {
        tempNumA = `${tempNumA}0`;
      }
    } else {
      for (let index = 0; index < dec - pointCount; index++) {
        tempNumA = `${tempNumA}0`;
      }
    }
    return tempNumA;
  }
  let realVal = '';
  // 截取当前数据到小数点后decimals位
  realVal = `${String(tempNum).split('.')[0]}.${String(tempNum).split('.')[1].substring(0, dec)}`;
  // 判断截取之后数据的数值是否为0
  if (realVal === 0) {
    realVal = 0;
  }
  return realVal;
};

/**
 * 将8位时间串转变成带“-”号的10位时间串
 * @param {*} date 8位时间串
 */
export const validTime = (date) => {
  if (date && date.length === 8) {
    return date.slice(0, 4) + '-' + date.slice(4, 6) + '-' + date.slice(6, 8);
  }
  return '';
};

export const isNotBlank = (data) => {
  return undefined !== data && data !== '';
};

export const validTimeHMS = (date) => {
  if (date && date.length === 14) {
    return (
      date.slice(0, 4) +
      '-' +
      date.slice(4, 6) +
      '-' +
      date.slice(6, 8) +
      ' ' +
      date.slice(8, 10) +
      ':' +
      date.slice(10, 12) +
      ':' +
      date.slice(12, 14)
    );
  }
  return '';
};

/**
 * 对起止日期和是否长期有效标记进行文字翻译
 * @param {*} beginDate 起始时间
 * @param {*} endDate 结束时间
 * @param {*} validType 是否长期有效 0-非长期 1-长期
 */
export const validTimes = (beginDate, endDate, validType) => {
  let beginDateFormat = '';
  let endDateFormat = '';
  if (beginDate && beginDate.length === 8) {
    beginDateFormat = beginDate.slice(0, 4) + '-' + beginDate.slice(4, 6) + '-' + beginDate.slice(6, 8);
  }
  if (validType === '1') {
    endDateFormat = '长期';
  } else if (validType === '0') {
    if (endDate && endDate.length === 8) {
      endDateFormat = endDate.slice(0, 4) + '-' + endDate.slice(4, 6) + '-' + endDate.slice(6, 8);
    }
  }
  if (beginDateFormat === '' && endDateFormat === '') {
    return '';
  }
  if (beginDateFormat === '') {
    beginDateFormat = 'N/A';
  }
  if (endDateFormat === '') {
    endDateFormat = 'N/A';
  }
  return beginDateFormat + ' 至 ' + endDateFormat;
};

/**
 * 对证照类型进行文字翻译
 * @param {*} code 证照类型编码
 */
export const certTypeName = (code) => {
  if (code === '00') {
    return '身份证';
  } else if (code === '01') {
    return '护照';
  } else if (code === '02') {
    return '军官证';
  } else if (code === '03') {
    return '士兵证';
  } else if (code === '04') {
    return '回乡证';
  } else if (code === '05') {
    return '户口本';
  } else if (code === '06') {
    return '外国护照';
  } else if (code === '07') {
    return '其他';
  } else if (code === '08') {
    return '暂住证';
  } else if (code === '09') {
    return '警官证';
  } else if (code === '10') {
    return '文职干部证';
  } else if (code === '11') {
    return '港澳同胞回乡证';
  }
  return '';
};

export const certTypeForName = (code) => {
  const certYpe = code;
  if (certYpe === '00') {
    return '身份证';
  } else if (certYpe === '01') {
    return '护照';
  } else if (certYpe === '11') {
    return '港澳台通行证';
  } else if (certYpe === '07') {
    return '其他';
  }
  return '';
};

// 微信实名认证状态
export const wxRealnameAuthStat = (code) => {
  if (code === '1') {
    return '已授权';
  } else if (code === '0') {
    return '未授权';
  }
  return '';
};

//直连支付宝申请单状态
export const aliOrderStatusCommon = (code) => {
  if (code === 'MERCHANT_INFO_HOLD') {
    return '暂存';
  } else if (code === 'MERCHANT_AUDITING') {
    return '审核中';
  } else if (code === 'MERCHANT_CONFIRM') {
    return '待商户确认';
  } else if (code === 'MERCHANT_CONFIRM_SUCCESS') {
    return '商户确认成功';
  } else if (code === 'MERCHANT_CONFIRM_TIME_OUT') {
    return '商户超时未确认';
  } else if (code === 'MERCHANT_APPLY_ORDER_CANCELED') {
    return '审核失败或商户拒绝';
  }
  return '';
};

// 微信申请单状态
export const wxApplymentState = (code) => {
  if (code === 'APPLYMENT_STATE_EDITTING') {
    return '编辑中';
  } else if (code === 'APPLYMENT_STATE_WAITTING_FOR_AUDIT') {
    return '审核中';
  } else if (code === 'APPLYMENT_STATE_WAITTING_FOR_CONFIRM_CONTACT') {
    return '待确认联系信息';
  } else if (code === 'APPLYMENT_STATE_REJECTED') {
    return '审核驳回';
  } else if (code === 'APPLYMENT_STATE_WAITTING_FOR_CONFIRM_LEGALPERSON') {
    return '待账户验证';
  } else if (code === 'APPLYMENT_STATE_FREEZED') {
    return '已冻结';
  } else if (code === 'APPLYMENT_STATE_NOAPPLY') {
    return '未申请';
  } else if (code === 'APPLYMENT_STATE_PASSED') {
    return '审核通过';
  } else if (code === 'APPLYMENT_STATE_CANCELED') {
    return '已作废';
  }
  return '';
};

// 微信申请单状态提示语
export const wxApplymentStateTip = (code) => {
  if (code === 'APPLYMENT_STATE_EDITTING') {
    return '编辑中';
  } else if (code === 'APPLYMENT_STATE_WAITTING_FOR_AUDIT') {
    return '请耐心等待3~7个工作日，微信支付将会完成审核';
  } else if (code === 'APPLYMENT_STATE_WAITTING_FOR_CONFIRM_CONTACT') {
    return '请扫描微信支付返回的小程序码确认联系信息(此过程可修改超级管理员手机号)';
  } else if (code === 'APPLYMENT_STATE_REJECTED') {
    return '请按照驳回原因，先修改商户资料，再重新提交申请';
  } else if (code === 'APPLYMENT_STATE_WAITTING_FOR_CONFIRM_LEGALPERSON') {
    return '请扫描微信支付返回的小程序码在小程序端完成账户验证';
  } else if (code === 'APPLYMENT_STATE_FREEZED') {
    return '可能是该主体已完成过入驻，请查看驳回原因，并通知驳回原因中指定的联系人扫描微信支付返回的小程序码在小程序端完成授权流程';
  } else if (code === 'APPLYMENT_STATE_NOAPPLY') {
    return '未申请';
  } else if (code === 'APPLYMENT_STATE_PASSED') {
    return '请扫描微信支付返回的小程序码在小程序端完成授权流程';
  } else if (code === 'APPLYMENT_STATE_CANCELED') {
    return '申请单已被撤销，无需再对其进行操作';
  }
  return '';
};

/**
 * 业务类型
 * 01-标准费率线上 02-标准费率线下 03-非盈利费率 04-缴费费率   05-保险费率   06-行业活动费率 07-校园餐饮费率 08-中小幼费率
 * @param {*} code 类型编码
 */
export const feeTypeComputedForAlipay = (code) => {
  if (code === '01') {
    return '标准费率线上';
  } else if (code === '02') {
    return '标准费率线下';
  } else if (code === '03') {
    return '非盈利费率';
  } else if (code === '04') {
    return '缴费费率';
  } else if (code === '05') {
    return '保险费率';
  } else if (code === '06') {
    return '行业活动费率';
  } else if (code === '07') {
    return '校园餐饮费率';
  } else if (code === '08') {
    return '中小幼费率';
  } else if (code === '09') {
    return '非在线教培';
  }
  return '';
};

/**
 * 业务入驻状态
 *  S:成功 P：审核中 F:失败
 * @param {*} code 类型编码
 */
export const businessStatForAlipay = (code) => {
  if (code === 'S') {
    return '成功';
  } else if (code === 'P') {
    return '审核中';
  } else if (code === 'F') {
    return '失败';
  }
  return '';
};

/**
 * 对业务类型标记进行文字翻译
 * @param {*} code 业务类型编码
 */
export const busiTypeName = (code) => {
  if (code === '1') {
    return '实体';
  } else if (code === '2') {
    return '虚拟';
  }
  return '';
};

export const operationalTypeName = (code) => {
  const operational_type_list = [
    { key: '01', label: '线下' },
    { key: '02', label: '线上' },
    { key: '03', label: '非盈利类' },
    { key: '04', label: '缴费类' },
    { key: '05', label: '保险类' },
    { key: '06', label: '私立院校' },
    { key: '07', label: '线下零售' },
    { key: '08', label: '餐饮/食品' },
    { key: '09', label: '票务/旅游' },
    { key: '10', label: '教育/培训' },
    { key: '11', label: '生活/咨询服务' },
    { key: '12', label: '娱乐/健身服务' },
    { key: '13', label: '医疗' },
    { key: '14', label: '收藏/拍卖' },
    { key: '15', label: '物流/快递' },
    { key: '16', label: '公益' },
    { key: '17', label: '通讯' },
    { key: '18', label: '金融/保险' },
    { key: '19', label: '网络虚拟服务' },
    { key: '20', label: '生活缴费' },
    { key: '21', label: '酒店' },
    { key: '22', label: '家居' },
    { key: '23', label: '电商团购' },
    { key: '24', label: '彩票' },
    { key: '25', label: '时尚' },
    { key: '26', label: '公共事业缴费' },
    { key: '27', label: '房地产' },
    { key: '28', label: '交通运输服务类' },
    { key: '29', label: '机械/电子' },
    { key: '30', label: '软件' },
    { key: '31', label: '装饰' },
    { key: '32', label: '苗木/绿化' },
    { key: '33', label: '母婴/玩具' },
    { key: '34', label: '收藏/宠物' },
    { key: '35', label: '书籍/音像/文具' },
    { key: '36', label: '平台商' },
    { key: '37', label: '数码' },
    { key: '38', label: '数字娱乐' },
    { key: '39', label: '境外' },
    { key: '40', label: '预付卡' },
    { key: '41', label: '直销' },
    { key: '42', label: '众筹' },
    { key: '99', label: '其他' },
  ];
  let str = '';
  for (const item of operational_type_list) {
    if (code === item.key) {
      str = item.label;
    }
  }
  return str;
};

export const onlineTypeName = (code) => {
  if (code === '01') {
    return 'APP';
  } else if (code === '02') {
    return '网站';
  } else if (code === '03') {
    return '公众号/小程序/服务窗';
  }
  return '';
};

export const entTypeName = (code) => {
  if (code === '1') {
    return '政府机构';
  } else if (code === '2') {
    return '国营企业';
  } else if (code === '3') {
    return '私营企业';
  } else if (code === '4') {
    return '外资企业';
  } else if (code === '5') {
    return '个体工商户';
  } else if (code === '6') {
    return '其他';
  } else if (code === '7') {
    return '事业单位';
  }
  return '';
};

/**
 * 对商户类型标记进行文字翻译
 * @param {*} code 商户类型代码
 */
export const custTypeName = (code) => {
  if (code === '1') {
    return '特约商户';
  } else if (code === '2') {
    return '小微商户';
  }
  return '';
};

/**
 * 对商户 支付方式 进行文字翻译
 * @param {*} code 支付方式代码
 */
export const payWayCommon = (code) => {
  if (code === 'W') {
    return '微信';
  } else if (code === 'A') {
    return '支付宝';
  }
  return '全部';
};

/**
 * 对商户 渠道类型 进行文字翻译
 * @param {*} code 渠道类型 代码
 */
export const busiTypeCommon = (code) => {
  if (code === '01') {
    return '直连';
  } else if (code === '02') {
    return '间连';
  }
  return '';
};

/**
 * 对参数进行处理，如果位undefined或者null，则返回空值，否则返回原值的trim值
 * @param {*} value 原值
 */
export const nullForEmpty = (value) => {
  if (value !== undefined && value !== null) {
    return value.trim;
  }
  return '';
};

/**
 * 对开关标记进行文字翻译
 * @param {*} value 开关标记
 */
export const switchStatComputed = (value) => {
  if (value === '1' || value === 'Y') {
    return '开通';
  } else if (value === '0' || value === 'N') {
    return '关闭';
  }
  return '';
};

/**
 * 对小额双免标记进行文字翻译
 * @param {*} value 小额双免标记代码
 */
export const smallFlagComputed = (value) => {
  if (value === '0') {
    return '关闭';
  } else if (value === '1') {
    return '开通双免';
  } else if (value === '2') {
    return '仅免签';
  }
  return '';
};

/**
 * 对手续费收费类型进行文字翻译
 * @param {*} value 手续费收费类型代码
 */
export const feeChargeTypeComputed = (value) => {
  if (value === '1') {
    return '实收';
  } else if (value === '2') {
    return '后收';
  }
  return '';
};

/**
 * 业务类型
 * @param {*} value 业务类型
 */
export const feeTypeName = (value) => {
  const feeTypeMap = {
    '01': '标准费率线上',
    '02': '标准费率线下',
    '03': '非盈利费率',
    '04': '缴费费率',
    '05': '保险费率',
    '06': '行业活动费率',
    '07': '校园餐饮费率',
    '08': '中小幼费率',
    '09': '非在线教培',
  };
  return feeTypeMap[value] || '';
};

/**
 * 对手续费内外扣标记进行文字翻译
 * @param {*} value 手续费内外扣标记代码
 */
export const outFeeFlagComputed = (value) => {
  if (value === '1') {
    return '外扣';
  } else if (value === '2') {
    return '内扣';
  }
  return '';
};

/**
 * 对SPIN定义的子账户类型进行文字翻译
 * @param {*} value 子账户类型代码
 */
export const spinAcctTypeComputed = (value) => {
  return globalEnum.SPIN_ACCT_TYPE_MAP[value] || value;
};

/**
 * 对子账户是否为支付账户标记进行文字翻译
 * @param {*} value 子账户是否为支付账户代码
 */
export const payFlagComputed = (value) => {
  if (value === '01') {
    return '支付账户';
  } else if (value === '02') {
    return '非支付账户';
  }
  return '';
};

/**
 * 对对协议类型标记进行文字翻译
 * @param {*} value 协议类型代码
 */
export const agreementTypeComputed = (value) => {
  if (value === '0') {
    return '电子协议';
  } else if (value === '1') {
    return '纸质协议';
  }
  return '';
};

/**
 * 对结算类型标记进行文字翻译
 * @param {*} value 结算类型代码
 */
export const settleCategoryComputed = (value) => {
  if (value === '0') {
    return '按订单结算';
  } else if (value === '1') {
    return '按余额结算';
  }
  return '';
};

/**
 * 对结算收费日期类别标记进行文字翻译
 * @param {*} value 结算收费日期类别代码
 */
export const settleFeeTypeComputed = (value) => {
  if (value === 'W') {
    return '工作日';
  } else if (value === 'H') {
    return '节假日';
  } else if (value === 'A') {
    return '通用';
  } else if (value === 'D') {
    return '手续费垫资';
  }
  return '';
};

/**
 * 对账户类型标记进行文字翻译
 * @param {*} value 账户类型代码
 */
export const settleTypeComputed = (value) => {
  if (value === '0') {
    return '对公结算';
  } else if (value === '1') {
    return '对私法人结算';
  } else if (value === '2') {
    return '对私非法人结算';
  }
  return '';
};

/**
 * 去除费率文字翻译中的<br/>，用;代替
 * @param {*} value 费率文字翻译
 */
export const formatFormulaDesc = (value) => {
  if (value !== undefined && value !== null && value !== '') {
    if (value.indexOf('<br/>') > 0) {
      return value.replace(/<br\/>/g, '; ').trim();
    }
    return value;
  }
  return '';
};

/**
 * 日期Str（20200101） -> Date对象
 * @param {*} value 日期Str
 */
// eslint-disable-next-line consistent-return, @fone/func-annotation
export const parseDate = (value) => {
  // eslint-disable-next-line @fone/if-annotation
  if (value && value.length === 8) {
    // eslint-disable-next-line no-param-reassign
    value = value.substring(0, 4) + '/' + value.substring(4, 6) + '/' + value.substring(6, 8);
    const t = Date.parse(value);
    if (!isNaN(t)) {
      return new Date(Date.parse(value));
    }
  } else {
    return null;
  }
};

/**
 * 格式化时间 Date对象 -> 日期Str（20200101）
 * @param {*} value Date对象
 */
export const formatDate = (value, type = '1') => {
  if (value === undefined || value === null) {
    return '';
  }
  const year = value.getFullYear();
  let month = (value.getMonth() + 1).toString();
  let day = value.getDate().toString();
  if (month.length === 1) {
    month = '0' + month;
  }
  if (day.length === 1) {
    day = '0' + day;
  }
  let dateStr = '';
  if (type === '2') {
    dateStr = year + '-' + month + '-' + day;
  } else {
    dateStr = year + month + day;
  }
  return dateStr;
};

export const formatDatetime = (value) => {
  return value.replace(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, '$1-$2-$3 $4:$5:$6');
};

export const formatDateDay = (value, type = '1') => {
  if (type === '1') {
    return value.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1$2$3');
  }
  return value.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
};

/**
 * 判断两个对象是否相等
 * @param {*} obj1 第一个对象
 * @param {*} obj2 第二个对象
 * @return {*} boole
 */
export const diffObj = (obj1, obj2) => {
  const o1 = obj1 instanceof Object;
  const o2 = obj2 instanceof Object;
  // 判断是不是对象
  if (!o1 || !o2) {
    return obj1 === obj2;
  }

  // Object.keys() 返回一个由对象的自身可枚举属性(key值)组成的数组,
  // 例如：数组返回下表：let arr = ["a", "b", "c"];console.log(Object.keys(arr))->0,1,2;
  if (Object.keys(obj1).length !== Object.keys(obj2).length) {
    return false;
  }

  for (const o in obj1) {
    const t1 = obj1[o] instanceof Object;
    const t2 = obj2[o] instanceof Object;
    if (t1 && t2) {
      return diffObj(obj1[o], obj2[o]);
    } else if (obj1[o] !== obj2[o]) {
      return false;
    }
  }
  return true;
};

//分账场景
export const split_bill_result_scene = (key) => {
  if (!key) {
    return '';
  }
  if (key === '00') {
    return '其他';
  } else if (key === '01') {
    return '医疗美容';
  }
  return '';
};

//资金模式
export const split_bill_result_capital_model = (key) => {
  if (!key) {
    return '';
  }
  if (key === '00') {
    return '其他';
  } else if (key === '01') {
    return '商户对平台及多用户';
  } else if (key === '02') {
    return '商户对平台';
  } else if (key === '03') {
    return '平台对商户及对用户';
  }
  return '';
};

//分账来源
export const split_bill_result_rule_origin = (key) => {
  if (!key) {
    return '';
  }
  if (key === '01') {
    return '接口发起';
  } else if (key === '02') {
    return '页面配置';
  }
  return '';
};
//分账是否支持撤销交易
export const split_bill_result_repeal_flag = (key) => {
  if (!key) {
    return '';
  }
  if (key === 'Y') {
    return '支持';
  } else if (key === 'N') {
    return '不支持';
  }
  return '';
};
//分账是否支持退货交易
export const split_bill_result_refund_flag = (key) => {
  if (!key) {
    return '';
  }
  if (key === 'Y') {
    return '是';
  } else if (key === 'N') {
    return '否';
  }
  return '';
};

//是否净值分账
export const split_bill_result_no_fee_div_flag = (key) => {
  if (!key) {
    return '';
  }
  if (key === 'Y') {
    return '是';
  } else if (key === 'N') {
    return '否';
  }
  return '';
};

export const accAdd = (arg1, arg2) => {
  var m, r1, r2;
  try {
    r1 = arg1.toString().split('.')[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split('.')[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  return Math.round(arg1 * m + arg2 * m) / m;
};

export const amtFormat = (number, decimals) => {
  // eslint-disable-next-line no-param-reassign
  number = String(number).replace(/[^0-9+-Ee.]/g, '');
  if (!decimals) {
    // eslint-disable-next-line no-param-reassign
    decimals = 2;
  }
  const n = !isFinite(Number(number)) ? 0 : Number(number);
  const prec = !isFinite(Number(decimals)) ? 0 : Math.abs(decimals);
  const sep = ',';
  const dec = '.';
  let s = '';
  const toFixedFix = function (n, prec) {
    // 精度问题 0.07*100 = 7.000000000001 ceil方法会返回8 如果保留2位小数则需要乘1000
    const k = Math.pow(10, prec + 1);
    return String(Math.ceil(n * k) / k);
  };
  s = (prec ? toFixedFix(n, prec) : String(Math.round(n))).split('.');
  const re = /(-?\d+)(\d{3})/;
  while (re.test(s[0])) {
    s[0] = s[0].replace(re, '$1' + sep + '$2');
  }
  if ((s[1] || '').length < prec) {
    s[1] = s[1] || '';
    s[1] += new Array(prec - s[1].length + 1).join('0');
  }
  return s.join(dec);
};
