import { PRE_CONFIG } from '../../global.conf';
import request from '../../utils/request';

/**
 * 查询资金归集流水
 * @description data参数 {begin_date: "开始日期YYYYMMDD",end_date: "结束日期",in_acct_id: "转入账户号",in_cust_id: "转入商户号",out_acct_id: "转出账户号",out_cust_id: "转出商户号",page_num": "页码必填",page_size": "每页条数必填",sys_id: "系统 ID必填"}
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryCollectionRuleStreamList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/org/fund/collection/queryCollectionRuleStreamList',
    method: 'post',
    data,
  });
}
/**
 * @description: 消费交易详情查询
 * @return {Promise}
 */
export function queryConsumDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/queryConsumDetail',
    method: 'post',
    data,
  });
}
/**
 * @description: 退款交易详情查询
 * @return {Promise}
 */
export function queryRefundDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/queryRefundDetail',
    method: 'post',
    data,
  });
}

/**
 * 分账明细
 * @param {Object} data
 * @return {Promise}
 */
export function querySplitAcctDetailList(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/spacctord/querySplitAcctDetailList',
    method: 'post',
    data,
  });
}

/**
 * 分账明细下载
 * @param {Object} data
 * @return {Promise}
 */
export function downLoadSplitAcctDetailList(data) {
  return request({
    url: PRE_CONFIG.JHUO_REVENUE_PRE + '/spacctord/downLoadSplitAcctDetailList',
    method: 'post',
    data,
  });
}

/**
 * 交易汇总历史查询
 * @param {Object} data
 * @return {Promise}
 */
export function queryHistoryTradeList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/listSumLog',
    method: 'post',
    data,
  });
}

/**
 * 交易汇总历史下载
 * @param {Object} data
 * @return {Promise}
 */
export function downloadHistoryTradeList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/listSumLogDown',
    method: 'post',
    data,
  });
}

/**
 * 线上网关支付查询
 * @param {Object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryCapitalLogList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/ygy/queryCapitalLog',
    method: 'post',
    data,
  });
}

/**
 * 关闭入账标识
 * @param {Object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function closeRecordFlagInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/ygy/closeRecordFlagInfo',
    method: 'post',
    data,
  });
}

/**
 * @description: 结算查询下载
 * @return {*}
 */
export function downloadSettleList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/downloadSetmtList',
    method: 'post',
    data,
  });
}

/**
 * @description: 结算列表
 * @param {*} data
 * @return {*}
 */
export function querySettleList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/querySetmtList',
    method: 'post',
    data,
  });
}

export function payConfirmRefund(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/payConfirmRefund',
    method: 'post',
    data,
  });
}
