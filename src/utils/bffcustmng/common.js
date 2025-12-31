import { getFileUrl } from '../../api/bffcustmng/file.js';
import { queryAreaString } from '../../api/bffcustmng/common.js';
import { queryChannelDetail } from '../../api/bff/channel.js';
import doc from '../../assets/images/doc.svg';
import xlsx from '../../assets/images/xlsx.svg';
import pdf from '../../assets/images/pdf.svg';
import zip from '../../assets/images/zip.svg';
import video from '../../assets/images/video.svg';
import { getSysId } from '../../utils/auth.js';

const SYS_ID = getSysId();
/**
 * 获取图片地址
 * @param {*} fileToken
 * @return {*} download_url
 */
export const GetFiles = async function (fileToken) {
  const { data } = await getFileUrl({ fileToken });
  return data.fileUrl || '';
};

/**
 * 获取图片对象-处理文件类型
 * @param {*} fileToken
 * @return {*} download_url
 */
export const GetFileObj = async function (fileToken) {
  const { data } = await getFileUrl({ fileToken });
  let returnData = {
    fileSuffix: '',
    fileUrl: '',
    replaceIcon: '',
  };
  // data存在
  if (data) {
    const { fileSuffix } = data;
    returnData = { ...data };
    // 表格文件
    if (fileSuffix.includes('xls')) {
      returnData.replaceIcon = xlsx;
    }
    // word文件
    if (fileSuffix.includes('doc')) {
      returnData.replaceIcon = doc;
    }
    // pdf文件
    if (fileSuffix.includes('pdf')) {
      returnData.replaceIcon = pdf;
    }
    // zip文件
    if (fileSuffix.includes('zip') || fileSuffix.includes('7z') || fileSuffix.includes('rar')) {
      returnData.replaceIcon = zip;
    }
    // video文件
    if (
      fileSuffix.includes('mp4') ||
      fileSuffix.includes('avi') ||
      fileSuffix.includes('rmvb') ||
      fileSuffix.includes('mov') ||
      fileSuffix.includes('mpeg')
    ) {
      returnData.replaceIcon = video;
    }
  }
  return returnData;
};
/**
 * 获取地区中文
 * @param {*} list  ['430000-430100-430102','430000-430100-430102']
 * @return {*} data
 */
export const GetAreaString = async function (addrList) {
  const { data } = await queryAreaString({ addrList });
  return data;
};
/**
 * 获取商户业务信息权限
 * @param {*} file_token
 * @return {*}
 */
export const getMerchantBusinessLimits = async function (params) {
  const { data } = await queryChannelDetail(params);
  return data.download_url || '';
};
/**
 * 对起止日期和是否永久有效标记进行文字翻译
 * @param {*} beginDate 起始时间
 * @param {*} endDate 结束时间
 * @param {*} validType 是否永久有效 0-非永久 1-长期
 */
export const validTimes = (beginDate, endDate, validType) => {
  let beginDateFormat = '';
  let endDateFormat = '';
  // 日期格式为20220101
  if (beginDate && beginDate.length === 8) {
    beginDateFormat = beginDate.slice(0, 4) + '-' + beginDate.slice(4, 6) + '-' + beginDate.slice(6, 8);
  }
  // 永久有效
  if (validType === 'Y' || validType === '1') {
    endDateFormat = '长期';
  } else {
    // 日期格式为20220101
    if (endDate && endDate.length === 8) {
      endDateFormat = endDate.slice(0, 4) + '-' + endDate.slice(4, 6) + '-' + endDate.slice(6, 8);
    }
  }
  // 起止时间为空
  if (beginDateFormat === '' && endDateFormat === '') {
    return '';
  }
  // 开始时间为空
  if (beginDateFormat === '') {
    beginDateFormat = 'N/A';
  }
  // 结束时间为空
  if (endDateFormat === '') {
    endDateFormat = 'N/A';
  }
  return beginDateFormat + ' 至 ' + endDateFormat;
};
/**
 * 日期格式化
 * @param {*} date
 * @return {*}
 */
export const validDate = (date) => {
  let dateFormat = '';
  // 日期格式为20220101
  if (date && date.length === 8) {
    dateFormat = date.slice(0, 4) + '-' + date.slice(4, 6) + '-' + date.slice(6, 8);
  }
  return dateFormat || date;
};

/**
 * 时间格式化
 * @param {*} value
 * @return {*}
 */
export const validDateTime = (value) => {
  // 日期格式为20221118174256
  if (value && value.length === 14) {
    return value.replace(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, '$1-$2-$3 $4:$5:$6');
  }
  return value;
};

/**
 * 时间格式化
 * @param {*} value
 * @return {*}
 */
export const validTime = (value) => {
  // 日期格式为20221118174256
  if (value && value.length === 6) {
    return value.replace(/^(\d{2})(\d{2})(\d{2})$/, '$1:$2:$3');
  }
  return value;
};

/**
 * 检查字段是否变更 显示不同状态
 * @description:
 * @param {*} detailVal
 * @param {*} currentVal
 * @param {*} beforeVal
 * @param {*} realmeVal
 * @return {*}
 */
export const fieldChangeCheck = (detailVal, currentVal, beforeVal, realmeVal) => {
  let state = '1';
  const before = beforeVal;
  const current = currentVal || detailVal;
  // realme信息不一致
  if (realmeVal && current !== realmeVal) {
    state = '2';
  }
  // 信息变更
  if (beforeVal && currentVal && beforeVal !== current) {
    state = '3';
  }
  return {
    current,
    before,
    state,
    realme: realmeVal,
  };
};

/**
 * 检查字段是否变更 返回不同状态
 * @description:
 * @param {*} detailVal
 * @param {*} currentVal
 * @param {*} beforeVal
 * @return {*}
 */
export const fieldChangeState = (detailVal, currentVal, beforeVal) => {
  let state = '1';
  let current;
  //特判currentVal为数字0的情况
  if (currentVal || currentVal === 0) {
    current = currentVal;
  } else {
    current = detailVal;
  }
  // 信息变更
  if ((beforeVal || beforeVal === 0) && (current || current === 0) && beforeVal !== current) {
    state = '3';
  }
  return state;
};

// 图片格式枚举, 没有扩展名时也通过
export const IMAGE_FORMAT_MAP = ['png', 'svg', 'jpg', 'jpeg', 'gif', 'PNG', 'JPG', 'JPEG', 'GIF', 'SVG', ''];

/**
 * 敏感信息掩码
 * @param {*} date
 * @return {*}
 */
export const maskInfoNumber = (infoNumber, prefixLen, suffixLen) => {
  // 内控不脱敏 只有运营审核的时候不做掩码，商户信息查看（看自己的信息，看下属商户的信息，看上级渠道信息，看申请单信息）都应该是掩码，只有内部控台是不做掩码的，用于审核和查询数据
  if (SYS_ID === '1') return infoNumber;
  // 无数据
  if (!infoNumber) return '';
  const infoLen = infoNumber.length;
  // 错误长度处理
  if (infoLen < prefixLen + suffixLen) {
    return infoNumber.substr(0, suffixLen) + '*'.repeat(suffixLen);
  }
  const maskLen = infoLen - prefixLen - suffixLen;
  let maskStr = '';
  for (let i = 0; i < maskLen; i++) {
    maskStr += '*';
  }
  return infoNumber.substr(0, prefixLen) + maskStr + infoNumber.substr(infoLen - suffixLen);
};

/**
 * 反洗钱证件掩码处理（身份证掩中间12位，其他6-9位的证件号掩中间4位）
 * @param {string} str 输入字符串
 * @returns {string} 掩码后的字符串
 */
export const maskString = (str) => {
  // 为空或不是字符串，不做处理
  if (!str || typeof str !== 'string') return str;
  const len = str.length;
  // 小于4位不做处理
  if (len < 6) return str;
  // 大于12位：掩中间12位（前后保留剩余字符）
  const maskLen = len > 12 ? 12 : 4; // 掩码长度
  const visibleChars = len - maskLen; // 需要保留的总字符数
  const prefixLength = Math.ceil(visibleChars / 2); // 前段保留
  const suffixLength = Math.floor(visibleChars / 2); // 后段保留
  return str.slice(0, prefixLength) + '*'.repeat(maskLen) + str.slice(-suffixLength);
};

/**
 * @description: 邮箱掩码
 * @param {*} email
 * @return {*}
 */
export const maskEmail = (email) => {
  // 内控不脱敏 只有运营审核的时候不做掩码，商户信息查看（看自己的信息，看下属商户的信息，看上级渠道信息，看申请单信息）都应该是掩码，只有内部控台是不做掩码的，用于审核和查询数据
  if (SYS_ID === '1') return email;
  // 无数据
  if (!email) return '';
  const parts = email.split('@');
  if (parts.length === 2) {
    const username = parts[0];
    const domain = parts[1];
    let maskedUsername = username.slice(0, 1);
    let maskedStr = '*'.repeat(Math.max(username.length - 2, 0));
    let lastStr = username.slice(-1);

    // 两位
    if (username.length === 2) {
      maskedStr = '*'.repeat(Math.max(username.length - 1, 0));
    }
    // 一位
    if (username.length === 1) {
      maskedStr = '*'.repeat(Math.max(username.length, 0));
      maskedUsername = '';
      lastStr = '';
    }

    return maskedUsername + maskedStr + lastStr + '@' + domain;
  }
  return email;
};

/**
 * 转字符串
 * @param {*} val
 * @return {*}
 */
export const toStringFormat = (val) => {
  // undefined null
  if (val === undefined || val === null) {
    return '';
  }
  // {} []
  if (typeof val === 'object') {
    return JSON.stringify(val);
  }
  return String(val);
};

/**
 * 检查字段是否变更 返回不同状态
 * @param {*} info
 * @return {*} 1：正常状态 3：变更状态
 */
export const fieldChangeStateNew = (info) => {
  let state = '1';
  const { orderType, current, before, detail, newOpenFlag } = info;
  // 准入申请单 或者 新开功能
  if (orderType === 'M01' || newOpenFlag) {
    state = '1';
  } else {
    const currentVal = toStringFormat(current) || toStringFormat(detail);
    const beforeVal = toStringFormat(before);
    // current有值 并且 于before不相等 返回3
    state = toStringFormat(current) && currentVal !== beforeVal ? '3' : '1';
  }
  return state;
};

/**
 * 组件自定义校验通知导航栏状态
 * @param {*} formNodeRef 要校验的表单的ref
 * @param {*} validateFormFun 表单校验的方法
 * @param {*} eventBus 广播事件
 * @param {*} key 导航条的key
 * @return {*}
 */
export const formSelfValidateToAnchor = (formNodeRef, validateFormFun, eventBus, key) => {
  let flag = true;
  for (const nodeKey in formNodeRef) {
    const item = formNodeRef[nodeKey];
    //
    if (item) {
      const fields = item?.fields || [];
      for (let cont = 0; cont < fields.length; cont++) {
        const field = fields[cont];
        // 输入框的规则有true
        const ruleFlag = field?.getRules()?.some((item) => item.required === true);
        // 规则有true 并且 值不为空
        if (ruleFlag && toStringFormat(field.fieldValue) === '') {
          flag = false;
          break;
        }
      }
    } else {
      flag = false;
    }
    //
    if (!flag) {
      break;
    }
  }
  // 自定义校验通过
  if (flag) {
    let validateVlaue = false;
    const validate = validateFormFun();
    // 兼容 线上平台补充材料 校验信息返回的是对象
    if (typeof validate === 'object') {
      validateVlaue = validate[key];
    } else {
      validateVlaue = validate;
    }
    eventBus.$emit('formSelfValidate', { key, value: validateVlaue });
  } else {
    eventBus.$emit('formSelfValidate', { key, value: false, type: 'init' });
  }
};
