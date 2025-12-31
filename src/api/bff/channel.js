import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 账户基本列表查询
 * @param {Object} data json数据
 * @returns promise
 */
export function queryAccountInfoBaseList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/account/queryAccountInfoBaseList',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryChannelDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/queryChannelDetail',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function modifyChannelEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/modifyChannelEntBaseInfo',
    method: 'post',
    data,
  });
}
// eslint-disable-next-line @fone/func-annotation
export function modifyChannelIndvBaseInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/modifyChannelIndvBaseInfo',
    method: 'post',
    data,
  });
}

/**
 * 修改渠道商业务信息
 * @param {object} data 请求参数
 * @returns {object} 返回结果
 */
export function modifyChannelBusiInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/modifyChannelBusiInfoNew',
    method: 'post',
    data,
  });
}

//直联支付宝 当面付代签约查询
export function queryApplyFaceToFaceSign(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryApplyFaceToFaceSign',
    method: 'post',
    data,
  });
}

//直联支付宝 支付宝直连页面路由
export function queryAliDirectRouterInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/queryAliDirectRouterInfo',
    method: 'post',
    data,
  });
}

// 查询商户取现费率配置模板信息
export function queryMerFeeConfigList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/queryMerFeeConfig',
    method: 'post',
    data,
  });
}

// 商户费率模板配置
export function addMerFeeConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/addMerFeeConfig',
    method: 'post',
    data,
  });
}

/**
 * 企业渠道商基本信息注册
 * @description 接口地址: https://www.apifox.cn/web/project/583206/apis/api-21242654
 * @param {object} data 请求参数
 * @returns {object} 返回结果
 */
export function regChannelEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/regChannelEntBaseInfo',
    method: 'post',
    data,
  });
}

/**
 * 渠道商业务入驻
 * @param {object} data 请求参数
 * @returns {object} 返回结果
 */
export function regChannelBusiInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/regChannelBusiInfo',
    method: 'post',
    data,
  });
}

/**
 * 配置费率模板
 * @param {object} data 请求参数
 * @returns {object} 返回结果
 */
export function configFeeTemplate(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/configFeeTemplate',
    method: 'post',
    data,
  });
}

/**
 * 查询费率模板
 * @param {object} data 请求参数
 * @returns {object} 返回结果
 */
export function queryFeeTemplate(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/queryFeeTemplate',
    method: 'post',
    data,
  });
}

/**
 * 查询渠道商下的商户产品列表
 * @param {object} data 请求参数
 * @returns {object} 返回结果
 */
export function queryMerProductList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/product/queryMerProductList',
    method: 'post',
    data,
  });
}

/**
 * 渠道商自主入驻进度查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function invitationRegProcessQuery(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/invitationRegProcessQuery',
    method: 'post',
    data,
  });
}

/**
 * 渠道商自主入驻申请
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function invitationReg(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/invitationReg',
    method: 'post',
    data,
  });
}

/**
 * 渠道商自主入驻合同查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function invitationRegContractQuery(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/invitationRegContractQuery',
    method: 'post',
    data,
  });
}

/**
 * 渠道商列表查询(多层级)
 * @param {Object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function multiLevelList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/multiLevelList',
    method: 'post',
    data,
  });
}

/**
 * ATU入驻配置列表查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryAtuConfigList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/weixin/queryAtuConfigList',
    method: 'post',
    data,
  });
}

/**
 * ATU入驻配置
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function batchAddAtuConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/weixin/batchAddAtuConfig',
    method: 'post',
    data,
  });
}
