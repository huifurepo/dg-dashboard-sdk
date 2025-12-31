import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 查询线上银行列表(全量/运营控台)
 * @param {object} data
 * @return {promise}
 */
export function queryOnlineBankList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryOnlineBankList',
    method: 'post',
    data,
  });
}

/**
 * 查询服务商下的线上银行列表
 * @param {object} data
 * @return {promise}
 */
export function querySerBankOnline(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/querySerBankOnline',
    method: 'post',
    data,
  });
}

/**
 * 身份证信息识别
 * @param {object} data
 * @return {promise}
 */
export function idCardIdentify(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/realMe/idCardIdentify',
    method: 'post',
    data,
  });
}

/**
 * 身份证信息识别结果查询
 * @param {object} data
 * @return {promise}
 */
export function queryIdCardIdentify(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/realMe/queryIdCardIdentify',
    method: 'post',
    data,
  });
}

/**
 * 银行卡信息识别文件提交
 * @param {object} data
 * @return {promise}
 */
export function bankCardIdentify(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/realMe/bankCardIdentify',
    method: 'post',
    data,
  });
}

/**
 * 银行卡信息识别结果查询
 * @param {object} data
 * @return {promise}
 */
export function queryBankCardIdentify(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/realMe/queryBankCardIdentify',
    method: 'post',
    data,
  });
}

/**
 * 营业执照信息识别结果查询
 * @param {object} data
 * @return {promise}
 */
export function queryLicenseIdentify(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/realMe/licenseIdentify',
    method: 'post',
    data,
  });
}

/**
 * 查询银行列表
 * @param {object} data
 * @return {promise}
 */
export function queryBankList(data = {}) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryBankList',
    method: 'post',
    data,
  });
}

/**
 * 查询支行列表
 * @param {object} data
 * @return {promise}
 */
export function queryBranchList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryBranchList',
    method: 'post',
    data,
  });
}

/**
 * 查询国籍地区代码列表
 * @param {object} data
 * @return {promise}
 */
export function queryCountryInfoList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryCountryInfoList',
    method: 'post',
    data,
  });
}

/**
 * 地区代码转换文字查询
 * @param {object} data
 * @return {promise}
 */
export function queryAreaString(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/areastring',
    method: 'post',
    data,
  });
}

/**
 * 企业信息查询 realme
 * @param {object} data
 * @return {*}
 */
export function corpInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/realMe/corpInfo',
    method: 'post',
    data,
  });
}

/**
 * 职业枚举查询
 * @param {object} data
 * @return {*}
 */
export function queryOccupationInfoList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryOccupationInfoList',
    method: 'post',
    data,
  });
}

/**
 * 获取省市区地址列表
 * @param {object} data
 * @return {*}
 */
export function queryAreaList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryAreaList',
    method: 'post',
    data,
  });
}

/**
 * 获取 MCC 列表
 * @param {object} data
 * @return {*}
 */
export function queryMccInfoList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryHuifuMccList',
    method: 'post',
    data,
  });
}

/**
 * 根据业务类型获取 MCC 列表
 * @param {object} data
 * @return {*}
 */
export function queryHuifuMccListByBizType(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryHuifuMccListByBizType',
    method: 'post',
    data,
  });
}

/**
 * 获取 MCC 关联材料
 * @param {object} data
 * @return {*}
 */
export function queryHuifuMccRefFile(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryHuifuMccRefFile',
    method: 'post',
    data,
  });
}

/**
 * 获取 MCC 详情
 * @param {object} data
 * @return {*}
 */
export function queryHuiFuMccDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryHuifuMccDetail',
    method: 'post',
    data,
  });
}

/**
 * @description:根据银行卡卡bin获取银行卡信息
 * @param {*} data
 * @return {*}
 */
export function queryCardBinInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryCardBinInfo',
    method: 'post',
    data,
  });
}

/**
 * 线上场景mcc列表
 * @param {object} data
 * @return {*}
 */
export function querySceneMcc(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/querySceneMcc',
    method: 'post',
    data,
  });
}

/**
 * hfMcc转换
 * @param {object} data
 * @return {*}
 */
export function queryHFMccTransferByCorpType(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryHFMccTransferByCorpType',
    method: 'post',
    data,
  });
}

/**
 * 银联MCC全量查询
 * @param {object} data
 * @return {*}
 */
export function listMccUnion(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/listMccUnion',
    method: 'post',
    data,
  });
}

/**
 * 全量地区查询
 * @param {object} data
 * @return {*}
 */
export function queryAreaInfoTree(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryAreaInfoTree',
    method: 'post',
    data,
  });
}
/**
 * 电子账户场景名称角色类型全量数据查询
 * @param {object} data
 * @return {*}
 */
export function queryElecRoleList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryElecRoleList',
    method: 'post',
    data,
  });
}

/**
 * 根据详细地址反查注册地省市区
 * @param {object} data
 * @return {*}
 */
export function queryAreaInfoByAddress(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryAreaInfoByAddress',
    method: 'post',
    data,
  });
}

/**
 * 根据huifuId查询身份渠道还是商户
 * @param {object} data
 * @return {*}
 */
export function queryCustInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryCustInfo',
    method: 'post',
    data,
  });
}

// 商户/服务商合作产品列表查询
export function busi_auth_product_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/auth-product-list',
    method: 'post',
    data,
  });
}
