/* eslint-disable no-extra-parens */
/* eslint-disable prefer-named-capture-group */
/* eslint-disable @fone/func-annotation */
import Vue from "vue";
import {
  cloneDeep,
  isNil,
  isNumber,
  isPlainObject,
  isString,
  keyBy,
  merge,
  pick,
  reduce,
  values,
} from "lodash-es";
import request from "./request";

function isNumeric(v) {
  return v - parseFloat(v) >= 0;
}
/**
 * @param {*} val
 * @returns {Boolean}
 * @description 判断值是否为undefind,null,空
 */
export const notEmpty = (val) => {
  let checkStatus = true;
  //
  if (isNil(val) || val === "") {
    checkStatus = false;
  }
  return checkStatus;
};

/**
 * @param {*} value
 * @returns {Boolean}
 * @description 判断值是否为纯数字格式
 */
export const isPureNumber = (value) => {
  // 使用 lodash 的 isString 函数判断 value 是否为字符串
  if (isString(value)) {
    // 使用正则表达式检查字符串是否只包含数字
    return /^[0-9]+$/.test(value);
  }
  // 使用 lodash 的 isNumber 函数判断 value 是否为数字
  return isNumber(value);
};

/**
 * @param {Number} num 数值
 * @returns {String} 处理后的字符串
 * @description 如果传入的数值小于10，即位数只有1位，则在前面补充0
 */
export const getHandledValue = (num) => {
  return num < 10 ? "0" + num : String(num);
};

/**
 * @param {String} str 字符串
 * @returns {String} 处理后的字符串
 * @description 将全角圆括号转换为半角圆括号
 */
export function replaceParentheses(str) {
  // 将全角圆括号转换为半角圆括号
  let returnStr = str.replace(/（/g, "(");
  returnStr = returnStr.replace(/）/g, ")");
  return returnStr;
}

/*
 * @param {*} inputVal 数值
 * @returns {String} 处理后的字符串
 * @description 只保存数字
 */
export function returnFloatNumbers(inputVal) {
  // 不存在返回空值
  if (!inputString) {
    return "";
  }
  const inputString = String(inputVal);
  // 使用正则表达式匹配浮点数
  const floatPattern = /(\d+\.\d+|\.\d+|\d+)/g;
  const matches = inputString.match(floatPattern);

  // 将匹配到的浮点数连接成字符串
  return matches ? matches.join("") : "";
}

/**
 * @param {String} inputString 字符
 * @returns {String} 处理后的字符串
 * @description 替换半角圆括号为全角
 */
export function replaceHalfToParentheses(inputString = "") {
  // 使用正则表达式替换半角圆括号为全角圆括号
  const resultString = inputString.replace(/[()]/g, function (match) {
    // 判断匹配到的是左括号还是右括号，进行替换
    return match === "(" ? "（" : "）";
  });

  return resultString;
}

/**
 * @param {String} time 传入的时间,默认为''
 * @param {Boolen} type 要返回的时间字符串的格式类型，传入true则返回带时分秒的完整时间
 */
export const formatDateYYYYMMDD = (time = "") => {
  const d = time ? new Date(time) : new Date();
  return (
    d.getFullYear() +
    getHandledValue(d.getMonth() + 1) +
    getHandledValue(d.getDate())
  );
};

/**
 * @param {String} time 传入的时间,默认为''
 * @param {Boolen} type 要返回的时间字符串的格式类型，传入true则返回带时分秒的完整时间
 */
export const formatDateYYYYMM = (time = "") => {
  const d = new Date(time);
  return d.getFullYear() + getHandledValue(d.getMonth() + 1);
};

/**
 * @param {String} time 传入的时间,默认为''
 * @return {yyyy-MM-dd HH:mm:ss}
 */
export const formatDateYYYYMMDDHHMMSS = (time = "") => {
  const d = new Date(time);
  return (
    d.getFullYear() +
    "-" +
    getHandledValue(d.getMonth() + 1) +
    "-" +
    getHandledValue(d.getDate()) +
    " " +
    getHandledValue(d.getHours()) +
    ":" +
    getHandledValue(d.getMinutes()) +
    ":" +
    getHandledValue(d.getSeconds())
  );
};

// eslint-disable-next-line @fone/func-annotation
export const formatDatetime = (value) => {
  return value.replace(
    /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/,
    "$1-$2-$3 $4:$5:$6"
  );
};

// eslint-disable-next-line @fone/func-annotation
export const formatDateDay = (value, type = "1") => {
  if (type === "1") {
    return value.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1$2$3");
  }
  return value.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
};

// eslint-disable-next-line @fone/func-annotation
export const isObjectExists = (object = undefined) => {
  return object !== undefined && object !== null;
};

// eslint-disable-next-line @fone/func-annotation
export const isObjectNotExists = (object = undefined) => {
  return object === undefined || object === null;
};

// eslint-disable-next-line @fone/func-annotation
export const isObjectEmpty = (object = undefined) => {
  return (
    object === undefined || object === null || Object.keys(object).length === 0
  );
};

/**
 * 判断对象存在且不为空
 * @param {object} object 对象
 * @returns {boole} true:存在且不为空 false:不存在或者为空
 */
export const isObjectNotEmpty = (object = undefined) => {
  return (
    object !== undefined && object !== null && Object.keys(object).length > 0
  );
};

export const isObject = (object = undefined) => {
  return typeof object === "object";
};

export const isStringNotNullOrUndefined = (str = null) => {
  return str !== undefined && str !== null;
};

/**
 * @param {String} list 传入的数组,默认为null
 * @param {Boolen} result 要返回的boolean值，如果list为undefined/null/[]均返回false，只有为有效值时返回true
 */
export const isListNotEmpty = (list = []) => {
  return list !== undefined && list !== null && list.length > 0;
};

export const isListEmpty = (list = []) => {
  return list === undefined || list === null || list.length === 0;
};

export const formatArrToStr = (list = []) => {
  if (isListNotEmpty(list)) {
    let str = "";
    for (let i = 0; i < list.length; i++) {
      // eslint-disable-next-line eqeqeq
      if (i == list.length - 1) {
        str = str + list[i];
      } else {
        str = str + list[i] + ",";
      }
    }
    return str;
  }
  return "";
};
/**
 * 对源数据截取decimals位小数，不进行四舍五入
 * @param {*} num 源数据
 * @param {*} decimals 保留的小数位数
 */
export const cutOutNum = (num, decimals) => {
  if (isNaN(num) || (!num && num !== 0)) {
    return "--";
  }
  // 默认为保留的小数点后两位
  const dec = decimals || 2;
  const tempNum = Number(num);
  const pointIndex = String(tempNum).indexOf(".") + 1; // 获取小数点的位置 + 1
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
  let realVal = "";
  // 截取当前数据到小数点后decimals位
  realVal = `${String(tempNum).split(".")[0]}.${String(tempNum)
    .split(".")[1]
    .substring(0, dec)}`;
  // 判断截取之后数据的数值是否为0
  if (realVal === 0) {
    realVal = 0;
  }
  return realVal;
};

/**
 * 金额添加千分位
 * @description 1023.34 - 1,023.34
 * @param {Number} num
 * @returns {String}
 */
export const formatThousands = (num) => {
  const number = Number(num);
  if (isNaN(number)) {
    return num;
  }
  const reg = new RegExp(/\d{1,3}(?=(\d{3})+$)/g);

  return number
    .toString()
    .replace(/^(\d+)((\.\d+)?)$/, (s, s1, s2) => s1.replace(reg, "$&,") + s2);
};

export const isNotBlank = (date) => {
  return undefined !== date && date !== "";
};

export const validTime = (date) => {
  if (date && date.length === 8) {
    return date.slice(0, 4) + "-" + date.slice(4, 6) + "-" + date.slice(6, 8);
  }
  return "";
};

export const validTimeHMS = (date) => {
  if (date && date.length === 14) {
    return (
      date.slice(0, 4) +
      "-" +
      date.slice(4, 6) +
      "-" +
      date.slice(6, 8) +
      " " +
      date.slice(8, 10) +
      ":" +
      date.slice(10, 12) +
      ":" +
      date.slice(12, 14)
    );
  }
  return "";
};

export const validTimes = (beginDate, endDate, validType) => {
  let beginDateFormat = "";
  let endDateFormat = "";
  if (beginDate && beginDate.length === 8) {
    beginDateFormat =
      beginDate.slice(0, 4) +
      "-" +
      beginDate.slice(4, 6) +
      "-" +
      beginDate.slice(6, 8);
  }
  if (validType === "1") {
    endDateFormat = "长期有效";
  } else if (validType === "0") {
    if (endDate && endDate.length === 8) {
      endDateFormat =
        endDate.slice(0, 4) +
        "-" +
        endDate.slice(4, 6) +
        "-" +
        endDate.slice(6, 8);
    }
  } else {
    if (endDate && endDate.length === 8) {
      endDateFormat =
        endDate.slice(0, 4) +
        "-" +
        endDate.slice(4, 6) +
        "-" +
        endDate.slice(6, 8);
    }
  }
  if (beginDateFormat === "" && endDateFormat === "") {
    return "";
  }
  if (beginDateFormat === "") {
    beginDateFormat = "N/A";
  }
  if (endDateFormat === "") {
    endDateFormat = "N/A";
  }
  return beginDateFormat + " 至 " + endDateFormat;
};

export const certTypeName = (code) => {
  if (code === "00") {
    return "身份证";
  } else if (code === "01") {
    return "护照";
  } else if (code === "02") {
    return "军官证";
  } else if (code === "03") {
    return "士兵证";
  } else if (code === "04") {
    return "回乡证";
  } else if (code === "05") {
    return "户口本";
  } else if (code === "06") {
    return "外国护照";
  } else if (code === "07") {
    return "其他";
  } else if (code === "08") {
    return "暂住证";
  } else if (code === "09") {
    return "警官证";
  } else if (code === "10") {
    return "文职干部证";
  } else if (code === "11") {
    return "港澳台通行证";
  }
  return "";
};

export const busiTypeName = (code) => {
  if (code === "1") {
    return "实体";
  } else if (code === "2") {
    return "虚拟";
  }
  return "";
};

export const custTypeName = (code) => {
  if (code === "1") {
    return "特约商户";
  } else if (code === "2") {
    return "小微商户";
  }
  return "";
};

export const nullForEmpty = (value) => {
  if (value !== undefined && value !== null) {
    return value.trim;
  }
  return "";
};

export const switchStatComputed = (value) => {
  if (value === "1" || value === "Y") {
    return "开通";
  } else if (value === "0" || value === "N") {
    return "关闭";
  }
  return "";
};

export const smallFlagComputed = (value) => {
  if (value === "0") {
    return "关闭";
  } else if (value === "1") {
    return "开通双免";
  } else if (value === "2") {
    return "仅免签";
  }
  return "";
};

export const feeChargeTypeComputed = (value) => {
  if (value === "1") {
    return "实收";
  } else if (value === "2") {
    return "后收";
  }
  return "";
};

export const outFeeFlagComputed = (value) => {
  if (value === "1") {
    return "外扣";
  } else if (value === "2") {
    return "内扣";
  }
  return "";
};

export const spinAcctTypeComputed = (value) => {
  if (value === "01") {
    return "基本户";
  } else if (value === "02") {
    return "现金户";
  } else if (value === "03") {
    return "延迟户";
  }
  return "";
};

export const payFlagComputed = (value) => {
  if (value === "01") {
    return "支付账户";
  } else if (value === "02") {
    return "非支付账户";
  }
  return "";
};

export const agreementTypeComputed = (value) => {
  if (value === "0") {
    return "电子协议";
  } else if (value === "1") {
    return "纸质协议";
  }
  return "";
};

export const settleCategoryComputed = (value) => {
  if (value === "0") {
    return "按订单结算";
  } else if (value === "1") {
    return "按余额结算";
  }
  return "";
};

export const settleFeeTypeComputed = (value) => {
  if (value === "W") {
    return "工作日";
  } else if (value === "H") {
    return "节假日";
  } else if (value === "A") {
    return "通用";
  } else if (value === "D") {
    return "手续费垫资";
  }
  return "";
};

export const settleTypeComputed = (value) => {
  if (value === "0") {
    return "对公结算";
  } else if (value === "1") {
    return "对私法人结算";
  } else if (value === "2") {
    return "对私非法人结算";
  }
  return "";
};

export const formatFormulaDesc = (value) => {
  if (value !== undefined && value !== null && value !== "") {
    if (value.indexOf("<br/>") > 0) {
      return value.replace(/<br\/>/g, "; ").trim();
    }
    return value;
  }
  return "";
};

/**
 * 日期Str（20200101） -> Date对象
 * @param {*} value 日期Str
 */
// eslint-disable-next-line consistent-return
export const parseDate = (value) => {
  if (value !== undefined && value !== null && value.length === 8) {
    // eslint-disable-next-line no-param-reassign
    value =
      value.substring(0, 4) +
      "/" +
      value.substring(4, 6) +
      "/" +
      value.substring(6, 8);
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
export const formatDate = (value, type = "1") => {
  if (value === undefined || value === null) {
    return "";
  }
  const year = value.getFullYear();
  let month = (value.getMonth() + 1).toString();
  let day = value.getDate().toString();
  if (month.length === 1) {
    month = "0" + month;
  }
  if (day.length === 1) {
    day = "0" + day;
  }
  let dateStr = "";
  if (type === "2") {
    dateStr = year + "-" + month + "-" + day;
  } else {
    dateStr = year + month + day;
  }
  return dateStr;
};

export const certTypeForName = (code) => {
  const certYpe = code;
  if (certYpe === "00") {
    return "身份证";
  } else if (certYpe === "01") {
    return "护照";
  } else if (certYpe === "11") {
    return "港澳台通行证";
  } else if (certYpe === "07") {
    return "其他";
  }
  return "";
};

//分账场景
export const split_bill_result_scene = (key) => {
  if (!key) {
    return "";
  }
  if (key === "00") {
    return "其他";
  } else if (key === "01") {
    return "医疗美容";
  }
  return "";
};

//资金模式
export const split_bill_result_capital_model = (key) => {
  if (!key) {
    return "";
  }
  if (key === "00") {
    return "其他";
  } else if (key === "01") {
    return "商户对平台及多用户";
  } else if (key === "02") {
    return "商户对平台";
  } else if (key === "03") {
    return "平台对商户及对用户";
  }
  return "";
};

//分账来源
export const split_bill_result_rule_origin = (key) => {
  if (!key) {
    return "";
  }
  if (key === "01") {
    return "接口发起";
  } else if (key === "02") {
    return "页面配置";
  }
  return "";
};

//分账是否支持撤销交易
export const split_bill_result_repeal_flag = (key) => {
  if (!key) {
    return "";
  }
  if (key === "Y") {
    return "支持";
  } else if (key === "N") {
    return "不支持";
  }
  return "";
};

//分账是否支持退货交易
export const split_bill_result_refund_flag = (key) => {
  if (!key) {
    return "";
  }
  if (key === "Y") {
    return "是";
  } else if (key === "N") {
    return "否";
  }
  return "";
};

//是否净值分账
export const split_bill_result_no_fee_div_flag = (key) => {
  if (!key) {
    return "";
  }
  if (key === "Y") {
    return "是";
  } else if (key === "N") {
    return "否";
  }
  return "";
};

// 驼峰转换下划线
export const toLine = (name) => {
  return name.replace(/([A-Z])/g, "_$1").toLowerCase();
};

// 下划线转换驼峰
export const toHump = (name) => {
  // return name.replace(/\_(\w)/g, "$1").toUpperCase()
  return name.replace(/_(\w)/g, function (all, letter) {
    return letter.toUpperCase();
  });
};

// 首字母大写
export const toFirstUpper = (name) => {
  return name.replace(/^\S/, (s) => s.toUpperCase());
};

/**
 * 查询`{$field:$fieldValue}`所在行的数据
 * @param {array} enums 目标数组
 * @param {string} fieldValue 列的值
 * @param {string} field 列的key
 * @returns {object} 行数据
 */
export const getSomeItem = (enums, fieldValue, field = "value") => {
  const result = isObjectExists(enums)
    ? enums.find((item) => item[field] === fieldValue)
    : undefined;
  return result;
};

// eslint-disable-next-line max-lines-per-function
export const commBankList = () => {
  return [
    {
      label: "中国工商银行",
      value: "01020000",
    },
    {
      label: "中国农业银行",
      value: "01030000",
    },
    {
      label: "中国建设银行",
      value: "01050000",
    },
    {
      label: "中国银行",
      value: "01040000",
    },
    {
      label: "交通银行",
      value: "03010000",
    },
    {
      label: "中信银行",
      value: "03020000",
    },
    {
      label: "招商银行",
      value: "03080000",
    },
    {
      label: "平安银行",
      value: "03134402",
    },
    {
      label: "华夏银行",
      value: "03040000",
    },
    {
      label: "兴业银行",
      value: "03090000",
    },
    {
      label: "中国光大银行",
      value: "03030000",
    },
    {
      label: "中国民生银行",
      value: "03050000",
    },
    {
      label: "上海浦东发展银行",
      value: "03100000",
    },
    {
      label: "广发银行",
      value: "03060000",
    },
    {
      label: "深圳发展银行",
      value: "03070000",
    },
    {
      label: "北京银行",
      value: "03130011",
    },
    {
      label: "上海银行",
      value: "03130031",
    },
    {
      label: "南京银行",
      value: "03133201",
    },
    {
      label: "杭州银行",
      value: "03133301",
    },
    {
      label: "宁波银行",
      value: "03133302",
    },
  ];
};

export const accAdd = (arg1, arg2) => {
  var m, r1, r2;
  try {
    r1 = arg1.toString().split(".")[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split(".")[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  return Math.round(arg1 * m + arg2 * m) / m;
};

/**
 * 两值进行减法(避免精度丢失)
 * @param {int | float | double | string} arg1 被减数
 * @param {int | float | double | string} arg2 减数
 * @returns 两值相减的精度值
 */
export const accSub = (arg1, arg2) => {
  var m, n, r1, r2;
  //获取参数小数点后面的位数，没有的话则为0
  try {
    r1 = arg1.toString().split(".")[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split(".")[1].length;
  } catch (e) {
    r2 = 0;
  }
  //获取两个参数小数点位数大的，生成十的倍数，用来将参数变成整数
  m = Math.pow(10, Math.max(r1, r2)); //last modify by deeka //动态控制精度长度
  n = r1 >= r2 ? r1 : r2;
  // 将浮点数乘以十的倍数变成整数，再做相减，然后再整除
  return ((arg1 * m - arg2 * m) / m).toFixed(n);
};

/**
 * 两值进行乘法(避免精度丢失)
 * @param {*} val 数组
 * @returns 两值相乘的精度值
 */
export const accMultiply = (...val) => {
  let decimalLengthSum = 0,
    sum;

  val.forEach((x, index) => {
    // 获取当前小数位长度
    const decimalLength = getMaxDecimalLength(x);
    // 将当前数变为整数
    const nurVal = Math.round(x * Math.pow(10, decimalLength));

    decimalLengthSum += decimalLength;

    //判断循环索引值
    if (index === 0) {
      sum = nurVal;
    } else {
      sum *= nurVal;
    }
  });

  return sum / Math.pow(10, decimalLengthSum);
};

/**
 * 两值进行除法(避免精度丢失)
 * @param {*} val 数组
 * @returns 两值相除的精度值
 */
export const accDivision = (...val) => {
  let decimalLengthSum = 0,
    sum = 0;

  val.forEach((x, index) => {
    // 获取当前小数位长度
    const decimalLength = getMaxDecimalLength(x);
    // 将当前数变为整数
    const nurVal = Math.round(x * Math.pow(10, decimalLength));

    // 判断索引第1个时逻辑
    if (index === 0) {
      decimalLengthSum = decimalLength;

      sum = nurVal;
    } else {
      decimalLengthSum -= decimalLength;
      sum /= nurVal;
    }
  });

  return sum / Math.pow(10, decimalLengthSum);
};

/*
 * 获取小数位数
 */
function getMaxDecimalLength(...val) {
  // 最大小数位长度
  let maxDecimalLength = 0;

  val.forEach((x) => {
    const strVal = x.toString();
    const dotIndex = strVal.indexOf(".");
    // 如果数组不为空
    if (dotIndex > -1) {
      // 获取当前值小数位长度
      const curDecimalLength = strVal.length - 1 - dotIndex;
      // 最大小数位长度赋值
      if (curDecimalLength > maxDecimalLength) {
        maxDecimalLength = curDecimalLength;
      }
    }
  });

  return maxDecimalLength;
}

/**
 * 轮循更新字段huifuId(避免刷新页面HuifuId丢失)
 * @param {function} callBack 回调函数
 * @param {string} HuifuId 用户登录返回的channel_huifu_id参数
 * @return {void}
 */
export const getHFMonitorSDK = (callBack, huifuId) => {
  const timeObj = setInterval(() => {
    if (typeof window.HFMonitorSDK !== "undefined") {
      clearInterval(timeObj);
      callBack(huifuId);
    }
  }, 700);
};

/**
 * 更新对比项的数据到_self.compareData，并记录对比项状态到flag
 * @param {object} _self   this
 * @param {string} k_old   要对比的旧数据
 * @param {string} k_new   要对比的新数据
 * @param {string} title   对比项的显示名称
 * @param {object} flag    记录变化状态
 * @return null
 */
// eslint-disable-next-line max-params
export const modifyCompareData = (_self, v_old, v_new, title, flag) => {
  if (v_old !== v_new) {
    const hasFlag = _self.compareData.filter((item) => {
      return item.name === title;
    });
    if (isListNotEmpty(hasFlag)) {
      hasFlag[0].currentValue = v_old;
      hasFlag[0].newValue = v_new;
    } else {
      _self.compareData.push({
        name: title,
        currentValue: v_old,
        newValue: v_new,
      });
    }
    flag.hasChanged = true;
  }
};

/**
 * 转换开通关闭标签
 * @param {string} value  Y/N/''
 * @return flag对应的显示
 */
export const transYNFlag = (value) => {
  let openCloseFlag = "";
  if (value) {
    if (value === "Y") {
      openCloseFlag = "开通";
    } else if (value === "N") {
      openCloseFlag = "关闭";
    } else {
      openCloseFlag = "";
    }
  } else {
    openCloseFlag = "未开通";
  }
  return openCloseFlag;
};

/**
 * 过滤emoji
 * @description https://github.com/nizaroni/emoji-strip/blob/master/dist/emoji-strip.js
 * @param {string} val
 * @return {string} val
 */
export const emojiTrip = (val, target = "") => {
  if (!val) {
    return val;
  }
  const reg =
    // eslint-disable-next-line no-useless-escape
    /(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F/g;
  return val.replace(reg, target);
};
/**
 * @description: 费率金额转换
 * @param {*} val
 * @return {*}
 */
export const formatFeeRate = (val, max) => {
  //将中文。转换为.
  let value = val.replace("。", ".");
  let reg4 = /^(\\-)*(\d+)\.(\d\d\d\d).*$/;
  // 不是费率%校验，则保留两位
  if (max > 100) {
    reg4 = /^(\\-)*(\d+)\.(\d\d).*$/;
  }
  value = value.replace(/[^\d.]/g, "").replace(reg4, "$1$2.$3");
  //费率最大值
  if (value > max) {
    value = max;
  }
  return value;
};

/**
 * @description: 合并文件列表
 * @param {*} val
 * @return {*}
 */
export const mergeFileList = (current = [], before = []) => {
  const newCurrent = JSON.parse(JSON.stringify(before));
  current.forEach((ele) => {
    const item = newCurrent.find((beEle) => {
      return beEle.fileType === ele.fileType;
    });
    //如果当前变更文件在变更前存在，替换文件
    if (item) {
      const idx = newCurrent.indexOf(item);
      newCurrent[idx] = ele;
    } else {
      //不存在，添加到变跟前文件列表中
      newCurrent.push(ele);
    }
  });
  return newCurrent || [];
};

/**
 * @description: 组件通信封装
 * @param {*} val
 * @return {*}
 */
export const EventBus = new Vue({
  data: function () {
    return {};
  },
});

/**
 * @description: ajax服务封装
 * @param {*} data
 * @return {*}
 */
export const requestFun = function (data) {
  const { url, method = "post", params } = data;
  return request({
    url,
    method,
    data: params,
  });
};

/**
 * @description: 获取需要同步的数据字段
 * @param {*} orgData 需要处理的数据源
 * @param {*} attrList 需要同步的数据属性字段名称列表
 * @return {*}
 */
export const getDefineAttrsData = function (orgData, attrList) {
  return pick(orgData, attrList);
};

/**
 * @description: 过滤掉json对象值为空的属性
 * @param {*} objData 需要处理的数据源
 * @return {*}
 */
export const removeEmptyProperties = function (objData) {
  for (const key in objData) {
    // 判断是否为空
    if (
      objData[key] === null ||
      objData[key] === undefined ||
      objData[key] === "" ||
      (Array.isArray(objData[key]) && objData[key].length === 0)
    ) {
      delete objData[key];
      //  判断是否需要再次过滤掉json对象值为空的属性
    } else if (typeof objData[key] === "object") {
      removeEmptyProperties(objData[key]);
    }
  }
  return objData;
};

/**
 * @description: 根据指定的prop合并两个数组,相同prop时，后者替换前者
 * @param {*} array1 需要处理的数据源
 * @param {*} array2 需要处理的数据源
 * @param {*} prop 指定的prop
 * @return {*}
 */
export function unionArraysByProperty(array1, array2, prop) {
  const object1 = keyBy(array1, prop);
  const object2 = keyBy(array2, prop);

  // 使用 _.merge 合并两个对象，后面的对象属性将覆盖前面的
  const mergedObject = merge({}, object1, object2);

  // 将合并后的对象转换回数组
  return values(mergedObject) || [];
}

/**
 * @description: 根据指定的prop合并两个数组的空值
 * @param {*} array1 需要处理的数据源
 * @param {*} array2 需要处理的数据源
 * @param {*} prop 指定的prop
 * @param {*} filterProp 指定要过滤的prop
 * @return {*}
 */
export function mergeArraysByProperty(array1, array2, prop, filterProp) {
  // 创建一个 Map 对象来存储合并结果
  const mergedMap = new Map();
  // 合并第一个数组
  for (const obj of array1) {
    // 判断是否存在指定的属性值
    if (mergedMap.has(obj[prop])) {
      const mergedObj = mergedMap.get(obj[prop]);
      for (const key in obj) {
        // 同步空值
        if (
          mergedObj[key] === undefined ||
          mergedObj[key] === null ||
          mergedObj[key] < obj[key]
        ) {
          mergedObj[key] = obj[key];
        }
      }
    } else {
      mergedMap.set(obj[prop], { ...obj });
    }
  }

  // 合并第二个数组
  for (const obj of array2) {
    // 判断是否存在指定的属性值
    if (mergedMap.has(obj[prop])) {
      const mergedObj = mergedMap.get(obj[prop]);
      // eslint-disable-next-line @fone/duplicate
      for (const key in obj) {
        // 同步空值
        if (
          mergedObj[key] === undefined ||
          mergedObj[key] === null ||
          mergedObj[key] < obj[key]
        ) {
          mergedObj[key] = obj[key];
        }
      }
    } else {
      mergedMap.set(obj[prop], { ...obj });
    }
  }
  const returnArrayData = Array.from(mergedMap.values());

  // 判断是否要过滤掉特定prop
  // eslint-disable-next-line max-depth
  if (filterProp) {
    returnArrayData.map((objItem) => {
      filterProp.forEach((propKey) => {
        // 已经存在数据
        objItem[propKey] = "";
      });
      return objItem;
    });
  }

  // 将 Map 转换回数组
  return returnArrayData;
}

/**
 * @description: 只合并同步空值数据
 * @param {*} orgData 源数据
 * @param {*} mergeData 要合并进来的数据
 * @param {*} mergeArrayConfig 要合并进来的数组数据
 * @return {*}
 */
export const mergeEmptyValues = (
  orgData,
  mergeData = {},
  mergeArrayConfig = {}
) => {
  // 为空值时
  if (orgData) {
    for (const key in orgData) {
      const orgDataItem = orgData[key];
      // 判断是否是需要同步合并的空值属性
      if (
        orgDataItem === null ||
        orgDataItem === undefined ||
        orgDataItem === ""
      ) {
        orgData[key] = mergeData[key] || "";
        // 数组 没有值或空数组同步
      } else if (Array.isArray(orgDataItem) && mergeData[key]) {
        const cloneData = cloneDeep(mergeData[key]);
        // 空数组直接赋值
        if (!orgDataItem.length) {
          orgData[key] = cloneData;
          // 同步空值
        } else {
          const { arrName, prop, filterProp } = mergeArrayConfig;
          // 存在关联同步字段prop
          // eslint-disable-next-line max-depth
          if (arrName === key && prop) {
            orgData[key] = mergeArraysByProperty(
              orgDataItem,
              cloneData,
              prop,
              filterProp
            );
          }
        }
        // json对象
      } else if (isPlainObject(orgDataItem)) {
        mergeEmptyValues(orgData[key], mergeData[key], mergeArrayConfig);
        // 同步的数据大于待同步的数据
      } else if (isNumeric(orgData[key]) && isNumeric(mergeData[key])) {
        //
        if (Number(orgData[key]) < Number(mergeData[key])) {
          orgData[key] = mergeData[key];
        }
      }
    }
  }
};

// 手机号加星
export const maskedPhoneNumber = (phoneNumber = "") => {
  const phoneNumStr = String(phoneNumber);
  // 使用正则表达式匹配手机号码的中间四位数字
  const regex = /(\d{3})\d{4}(\d{4})/;
  // 将匹配到的部分替换为星号
  return phoneNumStr.replace(regex, "$1****$2");
};

// 统计中英文，单双字符串长度
export const calculateLength = (str) => {
  const length = reduce(
    str,
    (acc, char) => {
      // 使用字符的 Unicode 编码判断字符是否是中文
      if (char.charCodeAt(0) > 255) {
        return acc + 2; // 中文字符长度加2
      }
      return acc + 1; // 英文字符长度加1
    },
    0
  );
  return length;
};

/**
 * 开放名单判断
 * @param {String} huifuId
 */
export const checkAllowedList = (huifuId) => {
  const allowIdList = [
    "6666000107751314",
    "6666000107829365",
    "6666000126838178",
    "6666000108840829",
    "6666000123710608",
    "6666000107755175",
    "6666000137166666",
    "6666000132816508",
    "6666000101273319",
    "6666000124660394",
  ];
  return allowIdList.includes(huifuId);
};

/**
 * 判断两个长度相同的字符串可以容错几位不同，返回为完全相同
 * @param {String} str1
 * @param {String} str2
 * @param {Number} diffLen
 * @return {Boolean}
 */
export const stringEqualWithDifference = (str1, str2, diffLen = 1) => {
  // 判断两个字符串是否有存在空值
  if (!str1 || !str2) {
    return false;
  }
  // 全部大写
  const str1Upper = str1.toUpperCase();
  const str2Upper = str2.toUpperCase();
  // 字符转数组
  const str1Arr = str1Upper.split("");
  const str2Arr = str2Upper.split("");
  // 检查数组长度是否相等
  if (str1Arr.length !== str2Arr.length) {
    return false;
  }
  // 计数不同的元素数量
  let differences = 0;

  // 遍历数组并比较每个元素
  for (let i = 0; i < str1Arr.length; i++) {
    // 判断是否相同
    if (str1Arr[i] !== str2Arr[i]) {
      differences++;
      // 如果不同的元素超过1个，直接返回false
      if (differences > diffLen) {
        return false;
      }
    }
  }

  return true;
};

/**
 * 校验表单字段是否全部填写完毕
 * @param {Array} rules 校验规则数组
 * @param {Object} form 表单对象
 * @returns {Boolean} 是否全部通过
 */
export function useDynamicValidator(rules, form) {
  // 表单为空则校验失败
  if (!form) return false;

  return rules.every((rule) => {
    // 若条件函数存在，且不满足条件，则跳过此项
    if (rule.condition && !rule.condition(form)) return true;

    const value = getDeepValue(form, rule.key);
    // 判断值是否为“已填写”状态
    if (typeof value === "boolean" || value === 0) return true;
    // 数组
    if (Array.isArray(value)) return value.length > 0;
    return Boolean(value);
  });
}

// 获取当前字段的值（支持嵌套字段路径）
function getDeepValue(obj, path) {
  // 通过路径字符串如 "user.address.city" 获取嵌套对象的值
  return path?.split?.(".").reduce((o, k) => (o ? o[k] : undefined), obj);
}

const allFormRefList = [];

/**
 * 校验表单规则 并且同步到导航栏
 *  @param vueInstance
 */
// eslint-disable-next-line max-lines-per-function
export function formModuleRulesHooks({
  vueInstance,
  configRules,
  formName,
  formKey,
  eventBus,
  ruleCallback,
}) {
  // 创建一个唯一的symbol作为表单实例的标记
  const formSymbol = Symbol(`form-${formName}`);

  const validFailFields = {};
  let isManualSubmit = false; // 标记是否为手动提交
  let isInitialized = false; // 标记是否已初始化
  let originalValidateMethod = null; // 保存原始的validate方法
  let isClearFields = true;

  vueInstance.$nextTick(() => {
    const currentFormRef = vueInstance.$refs[formName];
    //
    if (currentFormRef) {
      allFormRefList.push(currentFormRef);
    }
  });

  // 同步通知
  const asyncNotify = function (allValid) {
    // 多个表单需要单独校验
    if (ruleCallback && typeof ruleCallback === "function") {
      ruleCallback({ key: formKey, value: allValid });
      console.log("ruleCallback", formKey, allValid);
    } else {
      // 获取当前全部校验的结果
      console.log(`📊 表单 ${formKey} ${formName} 整体验证结果:`, allValid);
      setTimeout(() => {
        eventBus.$emit("formSelfValidate", { key: formKey, value: allValid });
      }, 10);
    }
  };

  // 校验form表单中所有必填字段是否都已经填写完成，如果未填写完成，不进行校验，只通知导航init
  const checkValidBefore = function () {
    const vueFormRef = vueInstance.$refs[formName];
    let allFieldValueIsInput = true;
    const allFields = {};
    const hasRequiredProps = [];
    for (const field in configRules) {
      const fieldRules = configRules[field] || [];
      // 1. 提取 required rule
      const requiredRules = fieldRules.filter((rule) => rule.required);
      //
      if (requiredRules && requiredRules.length > 0) {
        hasRequiredProps.push(field);
      }
    }
    vueFormRef.fields.forEach((field) => {
      const { prop, fieldValue, rules } = field;
      // 判断是否是必填字段
      if (hasRequiredProps.includes(prop)) {
        // 判断是否有值
        if (fieldValue) {
          allFields[prop] = true;
        } else {
          allFields[prop] = false;
        }
      } else if (rules) {
        let rulesConfig = rules;
        // 数组格式
        if (Array.isArray(rules)) {
          rulesConfig = rules[0];
        }

        // 配置了必填项
        if (rulesConfig && rulesConfig.required) {
          // 判断是否有值
          if (fieldValue) {
            allFields[prop] = true;
          } else {
            allFields[prop] = false;
          }
        }
      }
    });

    for (const fieldProp in allFields) {
      // 有一个false就算没有填完
      if (!allFields[fieldProp]) {
        allFieldValueIsInput = false;
        break;
      }
    }

    // 没有填写完整发送init通知
    if (!allFieldValueIsInput) {
      eventBus.$emit("formSelfValidate", {
        key: formKey,
        value: false,
        type: "init",
      });
    }

    return allFieldValueIsInput;
  };

  // 通用的校验前全局验证逻辑
  const executeGlobalValidationBeforeFieldCheck = function (
    field,
    value,
    callback
  ) {
    const formRefObj = vueInstance.$refs[formName];

    // 无
    if (!formRefObj) {
      callback();
      return false;
    }

    const formEl = formRefObj.$el;
    const formValidate =
      originalValidateMethod || formRefObj.validate.bind(formRefObj);
    const allFormFields = formRefObj.fields;
    const allFormFieldsProp = allFormFields.map((item) => item.prop);

    // 判断是否存在formEl且不是当前字段触发的全局验证
    if (formEl && !formEl[formSymbol]) {
      formEl[formSymbol] = true;

      console.log(`🔍 字段 ${field} 触发全局验证前检查...`);

      // 单个触发
      if (!isManualSubmit) {
        // 使用nextTick异步执行全局验证
        setTimeout(() => {
          vueInstance.$nextTick(() => {
            captureCustomRulesValidation(formRefObj);
            // 校验全部字段
            formEl.classList.add("custom-form-check-hidden");
            formValidate((allValid) => {
              // 通知
              asyncNotify(allValid);

              // 移除全局验证标记
              formEl[formSymbol] = false;
              const validFailKeys = Object.keys(validFailFields);
              const hasUserCheckedFields = [];

              for (let i = 0; i < validFailKeys.length; i++) {
                // 如果为true，则需要保留校验的错误信息
                if (validFailFields[validFailKeys[i]]) {
                  hasUserCheckedFields.push(validFailKeys[i]);
                }
              }

              // 用户手动单个触发
              if (isClearFields) {
                const clearFields = mergeWithoutDuplicates(
                  hasUserCheckedFields,
                  allFormFieldsProp
                );
                formRefObj.clearValidate(clearFields);
              }

              // 还原自定义的样式
              formEl.classList.remove("custom-form-check-hidden");

              console.log(`✅ 字段 ${field} 全局验证完成，开始执行单独验证...`);

              // 继续执行当前字段的验证
              if (callback) {
                callback();
              }
            });
          });
        }, 500);
      } else {
        vueInstance.$nextTick(() => {
          isManualSubmit = false;
        });
        formValidate((allValid) => {
          // 通知
          asyncNotify(allValid);

          // 移除全局验证标记
          formEl[formSymbol] = false;
          const validFailKeys = Object.keys(validFailFields);
          const hasUserCheckedFields = [];

          for (let i = 0; i < validFailKeys.length; i++) {
            // 如果为true，则需要保留校验的错误信息
            if (validFailFields[validFailKeys[i]]) {
              hasUserCheckedFields.push(validFailKeys[i]);
            }
          }

          // 用户手动单个触发
          if (isClearFields) {
            const clearFields = mergeWithoutDuplicates(
              hasUserCheckedFields,
              allFormFieldsProp
            );
            formRefObj.clearValidate(clearFields);
          }

          // 还原自定义的样式
          formEl.classList.remove("custom-form-check-hidden");

          console.log(`✅ 字段 ${field} 全局验证完成，开始执行单独验证...`);

          // 继续执行当前字段的验证
          if (callback) {
            callback();
          }
        });
      }

      return true; // 表示已触发全局验证
    }

    return false; // 未触发全局验证
  };

  // 初始化必填项标星和拦截validate方法
  const initializeFormEnhancements = function () {
    //
    if (isInitialized) return;

    vueInstance.$nextTick(() => {
      const formRef = vueInstance.$refs[formName];
      //
      if (!formRef) return;

      // 1. 处理必填项标星
      // addRequiredStarsToLabels(formRef);

      // 2. 拦截表单的validate方法以标记手动提交
      interceptFormValidateMethod(formRef);

      // 3. 捕获自定义rules校验结果
      captureCustomRulesValidation(formRef);
      isInitialized = true;

      // 监听规则变化，重新处理标星
      // vueInstance.$watch(
      //   () => configRules,
      //   () => {
      //     vueInstance.$nextTick(() => {
      //       addRequiredStarsToLabels(formRef);
      //     });
      //   },
      //   { deep: true },
      // );
    });
  };

  // 为必填项的label添加星号
  // const addRequiredStarsToLabels = function (formRef) {
  //   const formEl = formRef.$el;
  //   if (!formEl) return;

  //   // 先移除所有已存在的星号
  //   const existingStars = formEl.querySelectorAll('.custom-required-star');
  //   existingStars.forEach((star) => star.remove());

  //   // 为每个必填字段添加星号
  //   Object.keys(configRules).forEach((fieldName) => {
  //     const fieldRules = configRules[fieldName];
  //     const isRequired = fieldRules && fieldRules.some((rule) => rule.required);

  //     if (isRequired) {
  //       const formItem = formEl.querySelector(`[prop="${fieldName}"]`);
  //       if (formItem) {
  //         const label = formItem.querySelector('.el-form-item__label');
  //         if (label) {
  //           // 检查是否已有星号
  //           const existingStar = label.querySelector('.custom-required-star');
  //           if (!existingStar) {
  //             const star = document.createElement('span');
  //             star.className = 'custom-required-star';
  //             star.style.cssText = 'color: #f56c6c; margin-right: 4px;';
  //             star.textContent = '*';
  //             label.insertBefore(star, label.firstChild);
  //           }
  //         }
  //       }
  //     } else {
  //       // 如果不是必填项，移除星号
  //       const formItem = formEl.querySelector(`[prop="${fieldName}"]`);
  //       if (formItem) {
  //         const label = formItem.querySelector('.el-form-item__label');
  //         if (label) {
  //           const star = label.querySelector('.custom-required-star');
  //           if (star) {
  //             star.remove();
  //           }
  //         }
  //       }
  //     }
  //   });
  // };

  // 拦截表单的validate方法
  const interceptFormValidateMethod = function (formRef) {
    // 避免重复拦截
    if (originalValidateMethod) return;

    originalValidateMethod = formRef.validate.bind(formRef);

    formRef.validate = function (callback) {
      console.log(`🚀 用户手动提交表单: ${formName}`);
      isManualSubmit = true;
      isClearFields = false;

      return originalValidateMethod.call(this, (valid) => {
        // 通知
        asyncNotify(valid);
        if (callback) {
          callback(valid);
        }
      });
    };
  };
  const formFields = {};

  // 捕获自定义rules校验结果 - 优化版本，同样在校验前获取整个表单验证结果
  const captureCustomRulesValidation = function (formRef) {
    console.log(`🔧 开始捕获表单 ${formName} 的自定义 rules 校验结果...`);

    // 使用 formRef.fields 获取所有字段
    formRef.fields.forEach((field) => {
      const { prop } = field;
      const key = `${prop}_${formName}`;
      if (!prop || formFields[key]) return;
      formFields[key] = true;
      // 检查是否有自定义 rules（不在 configRules 中定义的字段）
      const hasCustomRules = field.rules && !configRules[prop];
      if (hasCustomRules) {
        console.log(`🎯 发现自定义 rules 字段: ${prop}`);

        // 拦截字段的验证方法
        const originalValidate = field.validate.bind(field);

        field.validate = function (trigger, callback) {
          const checkInputFlag = checkValidBefore();
          //
          if (!checkInputFlag) {
            // 继续执行当前字段的验证
            originalValidate.call(this, trigger, (errorMessage) => {
              if (callback) {
                callback(errorMessage);
              }
            });
          } else {
            // 在自定义rules校验前也执行全局验证
            const globalValidationTriggered =
              executeGlobalValidationBeforeFieldCheck(
                prop,
                field.fieldValue,
                () => {
                  // 全局验证完成后，执行原始的字段验证
                  originalValidate.call(field, trigger, (errorMessage) => {
                    // 校验有错误
                    if (errorMessage || errorMessage === undefined) {
                      validFailFields[prop] = true;
                    } else {
                      validFailFields[prop] = false;
                    }

                    if (callback) {
                      callback(errorMessage);
                    }
                  });
                }
              );

            // 如果未触发全局验证（例如正在进行全局验证中），直接执行当前字段验证
            if (!globalValidationTriggered) {
              originalValidate.call(this, trigger, (errorMessage) => {
                if (callback) {
                  callback(errorMessage);
                }
              });
            }
          }
        };
      }
    });
  };

  // 去重数组
  const mergeWithoutDuplicates = function (arr1, arr2) {
    const duplicates = arr1.filter((item) => arr2.includes(item));
    const filtered1 = arr1.filter((item) => !duplicates.includes(item));
    const filtered2 = arr2.filter((item) => !duplicates.includes(item));
    return [...filtered1, ...filtered2];
  };

  const customHook = function (field, value, isValid, callback) {
    const formRefObj = vueInstance.$refs[formName];
    const checkInputFlag = checkValidBefore();
    //
    if (!checkInputFlag) {
      // 继续执行当前字段的验证
      if (callback) {
        callback();
      }
      vueInstance.$nextTick(() => {
        captureCustomRulesValidation(formRefObj);
      });
      return false;
    }
    // 校验之前 - 每次字段触发验证前都先获取整个表单验证结果
    if (isValid === null) {
      const globalValidationTriggered = executeGlobalValidationBeforeFieldCheck(
        field,
        value,
        callback
      );
      return globalValidationTriggered;
    }

    // 正常的校验日志
    if (isValid === true) {
      validFailFields[field] = false;
      console.log(`✅ 字段 ${field} 验证通过`);
    } else if (isValid === false) {
      validFailFields[field] = true;
      console.log(`❌ 字段 ${field} 验证失败`);
    }

    return false; // 未触发全局验证
  };

  const wrapFieldRules = function (field, rules, hookFn) {
    return {
      validator: (rule, value, callback) => {
        // 先执行全局验证
        const globalValidationTriggered = hookFn(field, value, null, () => {
          for (const r of rules) {
            if (
              r.required &&
              (value === "" || value === undefined || value === null)
            ) {
              hookFn(field, value, false);
              callback(new Error(r.message || "必填项"));
              return;
            }
          }

          // 所有验证通过
          hookFn(field, value, true);
          callback();
        });

        // 如果未触发全局验证（例如正在进行全局验证中），直接执行当前字段验证
        if (!globalValidationTriggered) {
          for (const r of rules) {
            if (
              r.required &&
              (value === "" || value === undefined || value === null)
            ) {
              hookFn(field, value, false);
              callback(new Error(r.message || "必填项"));
              return;
            }
          }

          hookFn(field, value, true);
          callback();
        }
      },
      trigger: rules.map((r) => r.trigger).flat(),
    };
  };

  const wrapped = {};

  for (const field in configRules) {
    const originalFieldRules = configRules[field] || [];

    // 1. 提取 required rule（仅用于 label 星号）
    const requiredRules = originalFieldRules
      .filter((rule) => rule.required)
      .map((rule) => ({ ...rule, trigger: "manual" }));

    // 2. 提取非 required 自定义 rules（例如 validator）
    const customValidators = originalFieldRules.filter(
      (rule) => rule.validator
    );

    // 3. 将每个 validator 用 hook 包装一层
    const wrappedValidators = customValidators.map((rule) => {
      const originalValidator = rule.validator;
      return {
        ...rule,
        validator: (ruleParam, value, callback) => {
          const globalTriggered = customHook(field, value, null, () => {
            originalValidator(ruleParam, value, (errMsg) => {
              customHook(field, value, !errMsg);
              callback(errMsg);
            });
          });

          if (!globalTriggered) {
            originalValidator(ruleParam, value, (errMsg) => {
              customHook(field, value, !errMsg);
              callback(errMsg);
            });
          }
        },
      };
    });

    // 4. 添加统一包装逻辑
    const unifiedValidator = wrapFieldRules(
      field,
      originalFieldRules,
      customHook
    );

    // 5. 合并为最终 rules
    wrapped[field] = [...requiredRules, ...wrappedValidators, unifiedValidator];
  }
  // 初始化表单增强功能
  initializeFormEnhancements();
  wrapped._captureCustomRulesValidation_ = captureCustomRulesValidation;

  return wrapped;
}

export function validAllFormModule() {
  allFormRefList.forEach((item) => {
    console.log("allFormRefList-------------", item);
    item.validate();
    item.clearValidate();
  });
}

export const transStat = (value) => {
  if (value === "S") {
    return "成功";
  } else if (value === "F") {
    return "失败";
  } else if (value === "P") {
    return "处理中";
  } else if (value === "I") {
    return "初始";
  } else if (value === "C") {
    return "已撤销";
  } else if (value === "X") {
    return "冲正";
  } else if (value === "H") {
    return "部分退货";
  } else if (value === "R") {
    return "全部退货";
  }
  return "";
};
