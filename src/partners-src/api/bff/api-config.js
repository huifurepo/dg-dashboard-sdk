import moment from 'moment';

/**
 * 获取接口请求参数
 * @description: bff接口 call 完全透传 接口固定请求参数需要前端传入
 * @param {Object} data 调用api接口方法入参
 * @param {String} facadeName 接口名称-接口提供
 * @param {String} methodeName 方法名称-接口提供
 * @return {Object} 接口统一参数格式
 */
export function requestParameter(data = {}, facadeName, methodeName) {
  // 接口固定参数
  const fixedParam = {
    reqSysId: 'bff',
    reqSeqId: String(new Date().getTime()),
    reqDate: moment().format('YYYYMMDD'),
  };

  const params = {
    facadeName,
    methodeName,
    requestJsonData: [{ ...data, ...fixedParam }],
  };
  return params;
}

/**
 * 字符串的下划线格式转驼峰格式，eg：hello_world => helloWorld
 * @description:
 * @param {String} s 需要转换的字符串：hello_world
 * @return {String} 转换后的字符串：helloWorld
 */
function underlineToHump(s) {
  return s.replace(/_(\w)/g, function (all, letter) {
    return letter.toUpperCase();
  });
}

/**
 * JSON对象的key值转换为驼峰式
 * @description:
 * @param {Object} obj 需要转换的对象数据
 * @return {Object} 转换后的对象数据
 */
export function jsonToHump(obj) {
  // 对象为数组
  if (obj instanceof Array) {
    obj.forEach(function (v) {
      jsonToHump(v);
    });
  } else if (obj instanceof Object) {
    Object.keys(obj).forEach(function (key) {
      var newKey = underlineToHump(key);
      if (newKey !== key) {
        obj[newKey] = obj[key];
        delete obj[key];
      }
      jsonToHump(obj[newKey]);
    });
  }
  return obj;
}
