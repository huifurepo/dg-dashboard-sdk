import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

// 申请单详情查询
export function queryOrderDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/detail',
    method: 'post',
    data,
  });
}

/**
 * 申请单审核记录查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function orderAuditList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/auditList',
    method: 'post',
    data,
  });
}

// 申请单列表查询
export function queryOrderList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/list',
    method: 'post',
    data,
  });
}

// 查询所有申请单
export function queryAllOrder(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/listAll',
    method: 'post',
    data,
  });
}

/**
 * 创建POS卡bin白名单申请单

 * @param {String} data 请求数据
 * @return {Object}
 */
export function createCardBinOrder(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/callBiz/merchantServiceFacade/addFinanceBankInfo',
    method: 'post',
    data,
  });
}

/**
 * 创建商户白名单申请单
 * @param {String} data 请求数据
 * @return {Object}
 */
export function createMerchantOrder(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/allowListApply',
    method: 'post',
    data,
  });
}

/**
 * 申请单撤销
 * POST /common/order/cancel
 * @param {*} data 请求数据
 * @returns Promise
 */
export function cancelOrder(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/cancel',
    method: 'post',
    data,
  });
}

/**
 * 查询订单原始信息
 * @description:
 * @param {String} data 请求数据
 * @return {*}
 */
export function sspmOrderInfo(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/order/sspmorderinfo',
    method: 'post',
    data,
  });
}

/**
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function myOrder(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/myorder',
    method: 'post',
    data,
  });
}
/**
 * 电子合同申请列表
 * @param data 请求数据
 * @returns Promise
 */
export function electronicContractList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/queryEcmsApplyList',
    method: 'post',
    data,
  });
}

/**
 * 流程查询节点-新增
 * @param {*} data
 * @return {*}
 */
export function queryTaskDefList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/procmng/taskdef-short-list',
    method: 'post',
    data,
  });
}
