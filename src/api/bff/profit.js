import request from '@/utils/request';
import { PRE_CONFIG } from '@/global.conf';

/**
 * 渠道商直属代理商或商户查询
 * @param {Object} data
 * @return {Promise}
 */
export function queryDirectMerList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/queryDirectMerList',
    method: 'post',
    data,
  });
}

/**
 * 实时分润查询
 * @param {Object} data
 * @return {Promise}
 */
export function queryRealTimeProfitList(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryRealTimeProfitList',
    method: 'post',
    data,
  });
}

/**
 * 实时分润导出
 * @param {Object} data
 * @return {Promise}
 */
export function queryRealTimeProfitListExport(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryRealTimeProfitListExport',
    method: 'post',
    data,
  });
}

/**
 * 分润日汇总查询
 * @param {Object} data
 * @return {Promise}
 */
export function queryDayProfitList(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryDayProfitList',
    method: 'post',
    data,
  });
}

/**
 * 分润日汇总查询导出
 * @param {Object} data
 * @return {Promise}
 */
export function queryDayProfitListExport(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryDayProfitListExport',
    method: 'post',
    data,
  });
}

/**
 * 分润月汇总查询
 * @param {Object} data
 * @return {Promise}
 */
export function queryMonthProfitList(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryMonthProfitList',
    method: 'post',
    data,
  });
}

/**
 * 分润月汇总查询导出
 * @param {Object} data
 * @return {Promise}
 */
export function queryMonthProfitListExport(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryMonthProfitListExport',
    method: 'post',
    data,
  });
}

/**
 * 支付渠道
 * @param {Object} data
 * @return {Promise}
 */
export function queryPolicyModel(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/policy/template/queryPolicyModel',
    method: 'post',
    data,
  });
}

/**
 * 支付渠道
 * @param {Object} data
 * @return {Promise}
 */
export function payConsoleTypeList(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/getPayConsoleList',
    method: 'post',
    data,
  });
}

/**
 * 政策中心-分润查询-按服务商查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryChannelProfitInfos(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryChannelProfitInfos',
    method: 'post',
    data,
  });
}

/**
 * 政策中心-分润查询-按商户查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryMerProfitInfos(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/queryMerProfitInfos',
    method: 'post',
    data,
  });
}

/**
 * 政策中心-分润查询-导出汇总
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function downloadGatherReport(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/downloadGatherReport',
    method: 'post',
    data,
  });
}

/**
 * 政策中心-分润查询-导出明细
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function downloadReportDetail(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/downloadReportDetail',
    method: 'post',
    data,
  });
}

export function downloadProfit(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/sibreport/downloadProfit',
    method: 'post',
    data,
  });
}
