/**
 * 验证手续费金额是否符合正则要求（最多两位小数）
 */
export function validateFeeAmount(rule, value, callback) {
  let str = value;
  //
  if (typeof value === 'number') {
    str = String(value);
  }
  //
  if (typeof value === 'string') {
    str = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^(([1-9]\\d*)|0)(\\.\\d{1,2})?$');
  //
  if (str === '' || str === undefined || str === null) {
    callback();
  } else {
    //
    if (!reg.test(str) && str !== '') {
      callback(new Error('金额格式不正确'));
    }
    //
    else if (parseFloat(str) > 100000) {
      callback(new Error('金额最高不能超过100000'));
    }
    //
    else {
      callback();
    }
  }
}

/**
 * 验证手续费费率是否符合正则要求（最多两位小数）
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 * @return {*}
 */
export function validateFeeRate(rule, value, callback) {
  let str = value;
  //
  if (typeof value === 'number') {
    str = String(value);
  }
  //
  if (typeof value === 'string') {
    str = value.replace(/^\s*|\s*$/g, '');
  }
  const regNumber = /^\d\.([1-9]{1,4}|[0-9][1-9])$|^[0-9]\d{0,1}(\.\d{1,4}){0,1}$|^100(\.0{1,4}){0,1}$/;
  const reg = new RegExp(regNumber);
  //
  if (str === '' || str === undefined || str === null) {
    callback();
  } else {
    //
    if (!reg.test(str) && str !== '') {
      callback(new Error('费率格式不正确'));
    }
    //
    else if (parseFloat(str) > 100) {
      callback(new Error('费率最高不能超过100'));
    }
    //
    else {
      callback();
    }
  }
}

/**
 * @description: 费率金额转换
 * @param {*} val
 * @return {*}
 */
export const formatFeeRate = (val, max) => {
  //将中文。转换为.
  let value = val.replace('。', '.');
  let reg4 = /^(\\-)*(\d+)\.(\d\d\d\d).*$/;
  // 不是费率%校验，则保留两位
  if (max > 100) {
    reg4 = /^(\\-)*(\d+)\.(\d\d).*$/;
  }
  value = value.replace(/[^\d.]/g, '').replace(reg4, '$1$2.$3');
  //费率最大值
  if (value > max) {
    value = max;
  }
  return value;
};

/**
 * 验证账户号是否符合正则要求
 */
export function validateBankcardNo(rule, value, callback) {
  let str = value;
  //
  if (typeof value === 'number') {
    str = String(value);
  }
  //
  if (typeof value === 'string') {
    str = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[0-9A-Za-z-]{1,32}$');
  //
  if (str === '' || str === undefined || str === null) {
    callback();
  } else {
    //
    if (!reg.test(str) && str !== '') {
      //
      if (!reg.test(str) && str !== '') {
        callback(new Error('账户号格式不正确'));
      } else {
        callback();
      }
    }
  }
}

/**
 * 验证手机号是否符合正则要求
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 * @return {*}
 */
export function validateMp(rule, value, callback) {
  let str = value;
  //
  if (typeof value === 'number') {
    str = String(value);
  }
  //
  if (typeof value === 'string') {
    str = value.replace(/^\s*|\s*$/g, '');
  }
  const reg = new RegExp('^[1][0-9]{10}$');
  //
  if (str === '' || str === undefined || str === null) {
    callback();
  } else {
    //
    if (!reg.test(str) && str !== '') {
      callback(new Error('手机号格式不正确'));
    } else {
      callback();
    }
  }
}

/**
 * 验证elementUI里面地址是否都已选（省市）
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 * @return {*}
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
 * 获取费率的区间
 * @param {*} channelDetail 渠道商详情
 * @param {*} sourceName 来源是否为权限
 * @param {*} feeType 费率类型
 * @param {*} key 获取数据的键值
 * @return {Object} {max:'', min:''}
 */
export const dfgetIntervalFeeRate = (channelDetail, feeType, key, feeFormulaType) => {
  const { feeTemplateListMax = [], feeTemplateListMin = [], floorFeeConfigList = [] } = channelDetail;
  const feeTypes = Array.isArray(feeType) ? feeType : [feeType];
  const obj = { max: '', min: '' };
  const configItem = floorFeeConfigList?.find(
    (j) => feeTypes.includes(j.busiType) && j?.subConfigList && j?.subConfigList.length > 0,
  );
  const item = configItem?.subConfigList.find((j) => j.feeFormulaType === feeFormulaType);
  obj.min = item?.[key] || '';
  // 有上下限费率
  if (feeTemplateListMax?.length && feeTemplateListMin?.length) {
    const maxItem = feeTemplateListMax?.find(
      (j) => feeTypes.includes(j.busiType) && j?.subConfigList && j?.subConfigList.length > 0,
    );
    const minItem = feeTemplateListMin?.find(
      (j) => feeTypes.includes(j.busiType) && j?.subConfigList && j?.subConfigList.length > 0,
    );
    const maxItems = maxItem?.subConfigList.find((j) => j.feeFormulaType === feeFormulaType);
    const minItems = minItem?.subConfigList.find((j) => j.feeFormulaType === feeFormulaType);
    obj.max = maxItems?.[key] || '';
    obj.min = minItems?.[key] ? Math.max(minItems?.[key], obj.min) : obj.min;
  }
  return obj;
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
 * 获取费率的区间-借记贷记
 * @param {*} channelDetail 渠道商详情
 * @param {*} sourceName 来源是否为权限
 * @param {*} feeType 费率类型
 * @param {*} descKey creditFeeFormulaDescDetail  借贷记详情key
 * @param {*} key 获取数据的键值
 * @return {Object} {max:'', min:''}
 */
export const getIntervalDebitFeeRate = (channelDetail, config) => {
  const { busiType, descKey, key, range } = config;
  const { feeTemplateListMax = [], feeTemplateListMin = [], floorFeeConfigList = [] } = channelDetail;
  const obj = { max: '', min: '' };
  const configItem = floorFeeConfigList?.find((j) => j.busiType === busiType);
  // 借贷记详情是否存在
  if (configItem[descKey]) {
    let min = configItem[descKey][key] || '';
    // 费率区间数组
    if (configItem[descKey]?.ladderFeeRateList?.length) {
      const { ladderFeeRateList } = configItem[descKey];
      min = range === 'down' ? ladderFeeRateList[0][key] : ladderFeeRateList[1][key];
    }
    obj.min = min;
  }
  // 有上下限费率
  if (feeTemplateListMax?.length && feeTemplateListMin?.length) {
    const maxItem = feeTemplateListMax?.find((j) => j.busiType === busiType);
    const minItem = feeTemplateListMin?.find((j) => j.busiType === busiType);
    // 借贷记详情是否存在
    if (maxItem[descKey]) {
      let max = maxItem[descKey][key] || '';
      // 费率区间数组
      if (maxItem[descKey]?.ladderFeeRateList?.length) {
        const { ladderFeeRateList } = maxItem[descKey];
        max = range === 'down' ? ladderFeeRateList[0][key] : ladderFeeRateList[1][key];
      }
      obj.max = max;
    }
    // 借贷记详情是否存在
    if (minItem[descKey]) {
      let min = minItem[descKey][key] || '';
      // 费率区间数组
      if (minItem[descKey]?.ladderFeeRateList?.length) {
        const { ladderFeeRateList } = minItem[descKey];
        min = range === 'down' ? ladderFeeRateList[0][key] : ladderFeeRateList[1][key];
      }
      obj.min = Math.max(min, obj.min) || '';
    }
  }
  return obj;
};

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
