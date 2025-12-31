/**
 * 费率区间校验信息
 * @param {*} obj
 * @return {String} 校验错误信息
 */
export const getValidMsg = (obj) => {
  // value: 输入的值 feeRate：费率区间对象，feeType：费率类型 isSubMerchant：下级商户 sourceName：总部 unit：单位
  const { value, feeRate, feeType, isSubMerchant, sourceName, unit } = obj;
  let validMsg = '';
  // 小于
  if (Number(value) < feeRate?.min) {
    // 下级商户
    if (isSubMerchant) {
      validMsg = `${feeType}手续费率不能低于上级配置价格${feeRate.min}${unit}`;
      // 总部
    } else if (sourceName) {
      validMsg = `${feeType}手续费率不能低于商户业务价格${feeRate.min}${unit}`;
    } else {
      validMsg = `${feeType}手续费率不能低于渠道商底价${feeRate.min}${unit}`;
    }
  }
  // 大于
  if (feeRate?.max && Number(value) > feeRate?.max) {
    // 下级商户
    if (isSubMerchant) {
      validMsg = `${feeType}手续费率不能高于上级配置价格${feeRate.max}${unit}`;
      // 总部
    } else if (sourceName) {
      validMsg = `${feeType}手续费率不能高于商户业务价格${feeRate.max}${unit}`;
    } else {
      validMsg = `${feeType}手续费率不能高于渠道商底价${feeRate.max}${unit}`;
    }
  }
  return validMsg;
};
/**
 * 获取费率的区间
 * @param {*} channelDetail 渠道商详情
 * @param {*} sourceName 来源是否为权限
 * @param {*} feeType 费率类型
 * @param {*} key 获取数据的键值
 * @return {Object} {max:'', min:''}
 */
export const getIntervalFeeRate = (channelDetail, feeType, key) => {
  const { feeTemplateListMax = [], feeTemplateListMin = [], floorFeeConfigList = [] } = channelDetail;
  const feeTypes = Array.isArray(feeType) ? feeType : [feeType];
  const obj = { max: '', min: '' };
  const configItem = floorFeeConfigList?.find((j) => feeTypes.includes(j.busiType) && j?.feeFormulaDescDetail[key]);
  obj.min = configItem?.feeFormulaDescDetail[key] || '';
  // 有上下限费率
  if (feeTemplateListMax?.length && feeTemplateListMin?.length) {
    const maxItem = feeTemplateListMax?.find((j) => feeTypes.includes(j.busiType) && j?.feeFormulaDescDetail[key]);
    const minItem = feeTemplateListMin?.find((j) => feeTypes.includes(j.busiType) && j?.feeFormulaDescDetail[key]);
    obj.max = maxItem?.feeFormulaDescDetail[key] || '';
    obj.min = minItem?.feeFormulaDescDetail[key] ? Math.max(minItem?.feeFormulaDescDetail[key], obj.min) : obj.min;
  }
  return obj;
};
/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path) {
  return /^(https?:|mailto:|tel:)/.test(path);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUsername(str) {
  const valid_map = ['admin', 'editor'];
  return valid_map.indexOf(str.trim()) >= 0;
}

/**
 * @param {string} url
 * @returns {Boolean}
 */
export function validURL(url) {
  const reg =
    /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/;
  return reg.test(url);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validLowerCase(str) {
  const reg = /^[a-z]+$/;
  return reg.test(str);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUpperCase(str) {
  const reg = /^[A-Z]+$/;
  return reg.test(str);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validAlphabets(str) {
  const reg = /^[A-Za-z]+$/;
  return reg.test(str);
}

/**
 * @param {string} email
 * @returns {Boolean}
 */
export function validEmail(email) {
  const reg =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return reg.test(email);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function isString(str) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof str === 'string' || str instanceof String) {
    return true;
  }
  return false;
}

/**
 * @param {Array} arg
 * @returns {Boolean}
 */
export function isArray(arg) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof Array.isArray === 'undefined') {
    return Object.prototype.toString.call(arg) === '[object Array]';
  }
  return Array.isArray(arg);
}

/* eslint-disable consistent-return */
/* eslint-disable no-param-reassign */
/* eslint-disable prefer-named-capture-group */
import { loginNmExistInsp } from '@/api/bff/merchant';
// 客户旅程kyc新接口
// import { loginNmExistInsp as loginNmExistInspKyc } from '@/api/bffcustmng/user.js';

// 数字规则：0~100，最多四位小数
export const regNumber = /^\d\.([1-9]{1,4}|[0-9][1-9])$|^[0-9]\d{0,1}(\.\d{1,4}){0,1}$|^100(\.0{1,4}){0,1}$/;

// eslint-disable-next-line @fone/func-annotation
export const regMoney = '^(([1-9]\\d*)|0)(\\.\\d{1,2})?$';
/**
 * 验证股东占比值是否符合要求 0.00~100.00
 */
export function validateRatio(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }

  const reg = new RegExp('^(((\\d{1,2})[.]((\\d{1,2})?))|100|(?:0|[1-9][0-9]?)|100.00|100.0)$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('持股比例必须为0.00~100.00的数字值'));
    } else {
      callback();
    }
  }
}

// eslint-disable-next-line @fone/func-annotation
export function _validateRatio(value) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(((\\d{1,2})[.]((\\d{1,4})?))|100|(?:0|[1-9][0-9]?)|100.0000|100.000|100.00|100.0)$');
  if (value === '' || value === undefined || value === null) {
    return true;
  }
  if (!reg.test(value) && value !== '') {
    return false;
  }
  return true;
}

/**
 * 验证股东出资金额是否符合要求 以万元位单位，故小数点后最多能有6位小数
 */
export function validateShareholderAmount(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{1,6})?$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('出资金额必须为正确的数字值'));
    } else {
      callback();
    }
  }
}

/**
 * 注册资本
 */
export function regFundAmount(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{1,6})?$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('注册资本必须为正确的数字值'));
    } else {
      callback();
    }
  }
}

/**
 * 验证证照是否符合正则要求
 */
export function validateCertNo(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Za-z/-_*]{6,20}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('证件号码格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 身份证号码校验
 */
export function validateIDNo(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }

  // 如果不等于18位，报错
  if (value.length !== 18) {
    callback(new Error('法人证件号码格式不正确'));
  } else {
    callback();
  }
}

/**
 * 验证elementUI里面地址是否都已选（省市区）
 */
export function validateAddrSelect(rule, value, callback) {
  // eslint-disable-next-line @fone/if-annotation
  if (value !== undefined && value !== null && value.length === 3) {
    let result = true;
    for (const item in value) {
      // eslint-disable-next-line @fone/if-annotation
      if (result && value[item] !== undefined && value[item] !== null && value[item].length > 0) {
        result = true;
      } else {
        result = false;
      }
    }
    // eslint-disable-next-line @fone/if-annotation
    if (result) {
      callback();
    } else {
      callback(new Error('请选择省/市/区'));
    }
  } else {
    callback(new Error('请选择省/市/区'));
  }
}

/**
 * 验证elementUI里面地址是否都已选（省市）
 */
export function validateBankAddrSelect(rule, value, callback) {
  // eslint-disable-next-line @fone/if-annotation
  if (value !== undefined && value !== null && value.length === 2) {
    let result = true;
    for (const item in value) {
      // eslint-disable-next-line @fone/if-annotation
      if (result && value[item] !== undefined && value[item] !== null && value[item].length > 0) {
        result = true;
      } else {
        result = false;
      }
    }
    // eslint-disable-next-line @fone/if-annotation
    if (result) {
      callback();
    } else {
      callback(new Error('请选择省市'));
    }
  } else {
    callback(new Error('请选择省市'));
  }
}

/**
 * 验证协议编号是否符合正则要求
 */
export function validateAgreementNo(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Za-z/-_\\.]{1,32}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('协议编号格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证银行卡bin是否符合要求
 */
export function validateCardBinNo(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9]{6,10}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('卡bin格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证账户号是否符合正则要求
 */
export function validateBankcardNo(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Za-z-]{1,32}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('账户号格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证手机号是否符合正则要求
 */
export function validateMpNew(rule, value, callback, msg) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[1][0-9]{10}$');
  const regex = /^(\d)\1{10}$/;
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) || regex.test(value)) {
      callback(new Error(msg));
    } else {
      callback();
    }
  }
}

/**
 * 验证手机号是否符合正则要求
 */
export function validateMp(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[1][0-9]{10}$');
  const regex = /^(\d)\1{10}$/;
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) || regex.test(value)) {
      callback(new Error('手机号码不符合要求'));
    } else {
      callback();
    }
  }
}

/**
 * 验证手续费费率是否符合正则要求（最多两位小数）
 */
export function validateFeeRate(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  // if (!value) {
  //   callback(new Error('费率不能为空'));
  // }
  const reg = new RegExp(regNumber);
  //
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    //
    if (!reg.test(value) && value !== '') {
      callback(new Error('费率格式不正确'));
    }
    //
    else if (parseFloat(value) > 100) {
      callback(new Error('费率最高不能超过100'));
    }
    //
    else {
      callback();
    }
  }
}

// eslint-disable-next-line @fone/func-annotation
export function _validateFeeRate(value) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d{0,13})|0)(\\.\\d{1,4})?$');
  if (value === '' || value === undefined || value === null) {
    return true;
  }
  if (!reg.test(value) && value !== '') {
    return false;
  }
  return true;
}

/**
 * 验证商户分期费率是否符合正则要求（最多两位小数）
 */
export function validateFqPeriodRate(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{1,4})?$');
  if (value !== '' && value !== undefined && value !== null) {
    if (!reg.test(value) && value !== '') {
      callback(new Error('分期费率格式不正确'));
    } else {
      callback();
    }
  } else {
    callback();
  }
}

/**
 * 验证手续费金额是否符合正则要求（最多两位小数）
 */
export function validateFeeAmount(rule, value, callback) {
  //
  if (typeof value === 'number') {
    value = String(value);
  }
  //
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{1,2})?$');
  //
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    //
    if (!reg.test(value) && value !== '') {
      callback(new Error('金额格式不正确'));
    }
    //
    else if (parseFloat(value) > 100000) {
      callback(new Error('金额最高不能超过100000'));
    }
    //
    else {
      callback();
    }
  }
}
/**
 * 验证外扣手续费ID是否符合正则要求
 */
export function validateHuifuId(rule, value, callback) {
  // eslint-disable-next-line no-param-reassign
  value = value.replace(/^\s*|\s*$/g, '');
  const reg = new RegExp('^[0-9]{16}$');
  // eslint-disable-next-line @fone/if-annotation
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    // eslint-disable-next-line @fone/if-annotation
    if (!reg.test(value) && value !== '') {
      callback(new Error('ID格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证外扣手续费子账户号是否符合正则要求
 */
export function validateFeeAcctId(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Z]{9,10}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('子账户号格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证商户注册名称是否符合正则要求
 */
export function validateRegName(rule, value, callback) {
  //
  if (typeof value === 'number') {
    value = String(value);
  }
  //
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = /^[^@#￥%$&?!*！？\|\^]*$/;
  //
  if (value === '' || value === undefined || value === null) {
    callback('商户注册名称格式不正确');
  } else {
    //
    if (!reg.test(value)) {
      callback(new Error('商户名称不能包含特殊字符'));
    }
    //
    else if (value?.length < 2) {
      callback(new Error('商户名称长度不符合要求，至少2个字符'));
    } else {
      callback();
    }
  }
}

/**
 * 验证详细地址是否符合正则要求
 */
export function validateDetailAddr(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = /^[^?!"$%^&*？！&<>]*$/;
  const regex = /^\d+$/;
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value)) {
      callback(new Error('地址不能包含特殊字符'));
    } else if (regex.test(value)) {
      callback(new Error('详细地址格式不正确'));
    } else if (value?.length < 4) {
      callback(new Error('详细地址的长度不符合要求，必须为4-256个字符'));
    } else {
      callback();
    }
  }
}

/**
 * 验证详细地址是否符合正则要求
 */
export function validateDetailAddrNew(rule, value, callback, msg) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = /^[^?!"$%^&*？！&<>]*$/;
  const regex = /^\d+$/;
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value)) {
      callback(new Error('地址不能包含特殊字符'));
    } else if (regex.test(value)) {
      callback(new Error('详细地址格式不正确'));
    } else if (value?.length < 4) {
      callback(new Error(msg));
    } else {
      callback();
    }
  }
}

/**
 * 验证法人姓名是否符合正则要求
 */
export function validateName1(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  // const reg = /^[^*?!&￥$%\^#/@";:><\[\]\{\}\-_=+\\\\]*$/;
  const reg = /^[^*?!&￥$%^#/@";:><$$\]{}\-_=+\\]*$/;
  if (value === '' || value === undefined || value === null) {
    callback('商户名格式不正确');
  } else {
    if (!reg.test(value)) {
      callback(new Error('商户名不能包含特殊字符'));
    } else if (value?.length < 2) {
      callback(new Error('商户名长度不符合要求，至少2个字符'));
    } else {
      callback();
    }
  }
}

/**
 * 验证联系人姓名是否符合正则要求
 */
export function validateName2(rule, value, callback) {
  // const reg = new RegExp('^[A-Za-z ·~\u4E00-\u9FA5\uF900-\uFA2D]{1,64}$');
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  callback();
  // if (value === '' || value === undefined || value === null) {
  //   callback('姓名格式不正确')
  // } else {
  //   if (!reg.test(value) && value !== '') {
  //     callback(new Error('姓名格式不正确'))
  //   } else {
  //     callback()
  //   }
  // }
}
/**
 * 验证操作员是否符合正则要求
 */
export function validateName3(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  callback();
  // const reg = new RegExp('^[A-Za-z ·~\u4E00-\u9FA5\uF900-\uFA2D]{1,32}$')
  // if (value === '' || value === undefined || value === null) {
  //   callback()
  // } else {
  //   if (!reg.test(value) && value !== '') {
  //     callback(new Error('操作员格式不正确'))
  //   } else {
  //     callback()
  //   }
  // }
}
// 正则校验只能输入中文英文字母
// eslint-disable-next-line @fone/func-annotation
export function validateName4(rule, value, callback) {
  // const reg = new RegExp('^[\u4e00-\u9fa5]+$');
  const reg = /^[\u4e00-\u9fa5a-zA-Z\s]+$/;
  //
  if (!reg.test(value) && value !== '') {
    callback(new Error('管理员姓名格式不正确，仅支持中文或字母'));
  } else {
    callback();
  }
}
/**
 * 验证联系人电子邮箱是否符合正则要求
 */
export function validateEmail(rule, value, callback, msg) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'number') {
    // eslint-disable-next-line no-param-reassign
    value = String(value);
  }
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'string') {
    // eslint-disable-next-line no-param-reassign
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^([a-zA-Z0-9_.-])+@(([a-zA-Z0-9-])+\\.)+([a-zA-Z0-9]{2,4})+$');
  // eslint-disable-next-line @fone/if-annotation
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    // eslint-disable-next-line @fone/if-annotation
    if (!reg.test(value) && value !== '') {
      // eslint-disable-next-line @fone/if-annotation
      if (msg) {
        callback(new Error(msg));
      } else {
        callback(new Error('联系人电子邮箱格式不正确'));
      }
    } else {
      callback();
    }
  }
}

/**
 * 验证商户简称/小票名称是否符合正则要求
 */
export function validateShortName(rule, value, callback) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'number') {
    // eslint-disable-next-line no-param-reassign
    value = String(value);
  }
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'string') {
    // eslint-disable-next-line no-param-reassign
    value = value.replace(/^\s*|\s*$/g, '');
  }
  callback();
}

/**
 * 验证英文名称是否符合正则要求
 */
export function validateEnName(rule, value, callback) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'number') {
    // eslint-disable-next-line no-param-reassign
    value = String(value);
  }
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'string') {
    // eslint-disable-next-line no-param-reassign
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[-A-Za-z_\\(\\)\\. ]{1,128}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('英文名称格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证小票名称是否符合正则要求
 */
export function validateReceiptName(rule, value, callback) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'number') {
    // eslint-disable-next-line no-param-reassign
    value = String(value);
  }
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'string') {
    // eslint-disable-next-line no-param-reassign
    value = value.replace(/^\s*|\s*$/g, '');
  }
  callback();
}

/**
 * 验证客服电话是否符合正则要求
 */
export function validateServicePhone(rule, value, callback) {
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'number') {
    // eslint-disable-next-line no-param-reassign
    value = String(value);
  }
  // eslint-disable-next-line @fone/if-annotation
  if (typeof value === 'string') {
    // eslint-disable-next-line no-param-reassign
    value = value.replace(/^\s*|\s*$/g, '');
  }

  const reg = new RegExp('^[0-9-\\(\\)]{1,32}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('客服电话格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证管理员账号是否符合正则要求
 */
export async function validateLoginName(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[-0-9A-Za-z_]{1,32}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('管理员账号格式不正确'));
    }
    try {
      await loginNmExistInsp({ login_name: value });
      callback();
    } catch (error) {
      callback(new Error('管理员账号已存在'));
    }
  }
}
/**
 * 验证管理员账号是否符合正则要求(客户旅程新)
 */
export function validateLoginNameGa(rule, value, callback) {
  value = String(value);
  value = value.replace(/^\s*|\s*$/g, '');
  const reg = new RegExp('^[-0-9A-Za-z_]{1,32}$');
  if (!value) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('管理员账号格式不正确'));
    }
    // try {
    //   await loginNmExistInspKyc({ loginName: value });
    //   callback();
    // } catch (error) {
    //   callback(new Error('管理员账号已存在，请重新输入'));
    // }
    callback();
  }
}
/**
 * 验证营业执照是否符合正则要求
 */
export function validateLicenseCode(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Z.]{1,18}$');
  if (value === '' || value === undefined || value === null) {
    callback('营业执照编号格式不正确');
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('营业执照编号格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证手续费费率是否符合正则要求（最多两位小数）
 */
export function aliValidateFeeRate(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{2})$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('费率格式不正确'));
    } else {
      if (parseFloat(value) < 0.38 || parseFloat(value) > 3.0) {
        callback(new Error('费率格式取值范围：0.38~3.00'));
      }
      callback();
    }
  }
}

/**
 * 验证营业执照是否符合正则要求
 */
export function aliValidateLicenseCode(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Z]{1,18}$');
  if (value === '' || value === undefined || value === null) {
    callback('营业执照编号格式不正确');
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('营业执照编号格式不正确'));
    } else {
      callback();
    }
  }
}

// eslint-disable-next-line @fone/func-annotation
export function aliValidateName1(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  callback();
  // const reg = new RegExp('^[A-Za-z ·~\u4E00-\u9FA5\uF900-\uFA2D]{1,16}$')
  // if (value === '' || value === undefined || value === null) {
  //   callback(new Error('请输入 姓名'))
  // } else {
  //   if (!reg.test(value) && value !== '') {
  //     callback(new Error('姓名格式不正确'))
  //   } else {
  //     callback()
  //   }
  // }
}

/**
 * 验证联系人电子邮箱是否符合正则要求
 */
export function aliValidateEmail(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^([a-zA-Z0-9_.-])+@(([a-zA-Z0-9-])+.)+([a-zA-Z0-9]{2,4})+$');
  if (value === '' || value === undefined || value === null) {
    callback(new Error('请输入 联系人电子邮箱'));
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('联系人电子邮箱格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 提交之前校验去除两端的空格
 */
export function submitParams(obj) {
  let returnObj = {};
  if (getArr(obj) === 'array') {
    returnObj = [];
  }

  for (const i in obj) {
    if (obj[i] !== '' && obj[i] !== undefined && obj[i] !== null) {
      if (getArr(obj[i]) === 'string') {
        returnObj[i] = obj[i].replace(/^\s*|\s*$/g, '');
      } else if (getArr(obj[i]) === 'number') {
        returnObj[i] = String(obj[i]).replace(/^\s*|\s*$/g, '');
      } else if (getArr(obj[i]) === 'undefined') {
        returnObj[i] = '';
      } else if (getArr(obj[i]) === 'json') {
        returnObj[i] = submitParams(obj[i]);
      } else if (getArr(obj[i]) === 'array') {
        returnObj[i] = submitParams(obj[i]);
      }
    } else {
      returnObj[i] = '';
    }
  }
  return returnObj;
}

function getArr(arr) {
  if (typeof arr === 'object') {
    if (Object.prototype.toString.call(arr).toLowerCase() === '[object object]' && !arr.length) {
      return 'json';
    } else if (Object.prototype.toString.call(arr).toLowerCase() === '[object array]') {
      return 'array';
    }
  } else {
    return typeof arr; //“number,” “string,” “boolean,” “object,” “function,” 和 “undefined.”；
  }
}

/**
 * 验证银行商户号是否符合正则要求
 */
export function validateBankMerId(rule, value, callback) {
  if (typeof value === 'string') {
    value = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Za-z\u4E00-\u9FA5\uF900-\uFA2D]{1,40}$');
  if (value === '' || value === undefined || value === null) {
    callback();
  } else {
    if (!reg.test(value) && value !== '') {
      callback(new Error('账户号格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * form 时间区间不能大于7天验证
 * @param {object} rule 规则
 * @param {array<string>} value 时间数组值
 */
export function validateDateRangeWeek(rule, value, callback) {
  const startTime = value[0] instanceof Date ? value[0].getTime() : Date.parse(new Date(value[0]));
  const endTime = value[1] instanceof Date ? value[1].getTime() : Date.parse(new Date(value[1]));
  if (startTime + 3600 * 1000 * 24 * 7 <= endTime) {
    return callback(new Error('时间区间不能大于7天'));
  }
  callback();
}

/**
 * 校验商户号是否符合要求
 * @param {object} rule 规则
 * @param {array<string>} value 时间数组值
 */
export function validateOutHuifuId(rule, value, callback) {
  const reg = new RegExp('^[0-9]{16}$');
  // 如果传入的值为空，则直接调用回调函数，用于跳过该项检验
  if (!value) {
    callback();
    return;
  }
  const trimmedValue = String(value).trim();

  // 检验是否符合格式要求
  if (!reg.test(trimmedValue)) {
    callback(new Error('服务商/商户号不符合系统要求'));
    return;
  }
  callback();
}

export function validateAmount(rule, value, callback) {
  if (typeof value === 'number') {
    value = String(value);
  }
  if (value === '' || value === undefined || value === null) {
    callback();
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{1,2})?$');
  if (!reg.test(value)) {
    callback(new Error('金额格式不正确'));
  } else if (value <= 0) {
    callback(new Error('不允许为零'));
  } else {
    callback();
  }
}
