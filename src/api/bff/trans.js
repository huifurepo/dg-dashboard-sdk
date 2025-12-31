import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 代发查询
 * POST /trans/agentpay/query
 * @param {*} data
 * @returns
 */
export function queryAgentPayList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/agentpay/query',
    method: 'post',
    data,
  });
}

/**
 * 代发查询下载
 * POST /trans/agentpay/query/download
 * @param {*} data
 * @returns
 */
export function agentpayDownload(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/agentpay/query/download',
    method: 'post',
    data,
  });
}

/**
 * 代发明细查询
 * POST /trans/agentpay/detail
 * @param {*} data
 * @returns
 */
export function agentpayDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/agentpay/detail',
    method: 'post',
    data,
  });
}

/**
 * 单笔代发
 * POST /trans/agentpay/pay
 * @returns
 */
export function agentPay(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/agentpay/pay',
    method: 'post',
    data,
  });
}
/**
 * 代发批量文件列表查询
 * POST /trans/agentpay/batch/query
 * @param {*} data
 */
export function agentpayBatch(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/agentpay/batch/query',
    method: 'post',
    data,
  });
}

/**
 * 代发批量文件上传
 * POST /trans/agentpay/batchupload
 * @param {*} data
 * @returns
 */
export function agentpayBatchUpload(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/trans/agentpay/batchupload',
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
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/queryConsumDetail',
    method: 'post',
    data,
  });
}

/**
 * 余额支付详情
 * @param {*} data
 * @returns
 */
export function transferPaymentDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/detail',
    method: 'post',
    data,
  });
}

/**
 * 分账明细查询
 * @param {Object} data
 * @return Promise
 */
export function queryTransSplit(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/queryTransSplit',
    method: 'post',
    data,
  });
}

/**
 * 银行卡消费撤销
 * @param {Object} data
 * @return {Promise}
 */
export function cardCancel(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/call',
    method: 'post',
    data,
  });
}

/**
 * 延时交易垫资退款查询
 * @param {Object} data
 * @return Promise
 */
export function queryTransLoanList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/queryTransLoanList',
    method: 'post',
    data,
  });
}

/**
 * 垫资回退
 * @param {Object} data
 * @return Promise
 */
export function transLoanRefund(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/transLoanRefund',
    method: 'post',
    data,
  });
}

/**
 * 交易退款
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function transRefundBff(data) {
  //退款按钮
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/transRefund',
    method: 'post',
    data,
  });
}
/**
 * @description: 退款交易详情查询

 * @param {Object} data
 * @return {Promise}
 */
export function queryRefundDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/queryRefundDetail',
    method: 'post',
    data,
  });
}
/**
 * 交易确认退款

 * @param {Object} data
 * @return Promise
 */
export function payConfirmRefund(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/payConfirmRefund',
    method: 'post',
    data,
  });
}

/**
 * 余额支付
 * @description
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function balancePay(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/balancePay',
    method: 'post',
    data,
  });
}

/**
 * 查询余额支付入账客户名称
 * @description
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryCustomName(data) {
  return request({
    url: PRE_CONFIG.ORG_OPPS_BFF_PRE + '/trans/balancePay/inCustQuery',
    method: 'post',
    data,
  });
}

/**
 * 余额支付短信发送
 * @description
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function balancePaySendSms(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/balancePay/sendSms',
    method: 'post',
    data,
  });
}

/**
 * 批量余额支付
 * @description
 */
export function batPaysDo(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/batchBalancePay',
    method: 'post',
    data,
    __customApiName__: 'batPaysDo',
  });
}

/**
 * 批量余额支付
 * @description
 */
export function batPaysDoCheck(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/batchCheckRendering',
    method: 'post',
    data,
  });
}

/**
 * 乐接活商户税源地配置列表查询
 * @param { Object } data
 * @returns  Promise
 */
export function queryLjhEntTaxAreaConfList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/queryLjhEntTaxAreaConfList',
    method: 'post',
    data,
  });
}

/**
 * 乐接活商户详情查询
 * @param { Object } data
 * @returns  Promise
 */
export function queryLjhEntTaxAreaConfDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/queryLjhEntTaxAreaConfDetail',
    method: 'post',
    data,
  });
}

/*
 * 商户/用户税优签约列表查询
 * @return {Promise<object>}
 */
export function queryTaxHycContractList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/hyc/queryTaxHycContractList',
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
 * 分账明细查询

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
