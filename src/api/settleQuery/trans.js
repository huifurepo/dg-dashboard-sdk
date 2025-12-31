import request from '@/utils/request';
import { PRE_CONFIG } from '@/global.conf';

/**
 * 代发查询
 * POST /trans/agentpay/query
 * @param {*} data
 * @returns
 */
export function queryAgentPayList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/query',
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
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/query/download',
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
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/detail',
    method: 'post',
    data,
  });
}

/**
 * 单笔代发汇出
 * POST /trans/agentpay/pay
 * @param {*} data
 * @returns
 */
export function agentPay(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/pay',
    method: 'post',
    data,
  });
}

/**
 * 单笔代发复核
 * @returns
 */
export function agentpayCommitAudit(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/commitAudit',
    method: 'post',
    data,
  });
}

/**
 * 是否有复核权限
 * @returns
 */
export function agentpayCheckAuth(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/checkAuth',
    method: 'post',
    data,
  });
}

/**
 * 单笔代发复核审核
 * @returns
 */
export function confirmAuditReject(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/confirmAuditReject',
    method: 'post',
    data,
  });
}

/**
 * 批量代发复核审核
 * @returns
 */
export function batchConfirmAudit(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/batchConfirmAudit',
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
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/batch/query',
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
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/batchupload',
    method: 'post',
    data,
  });
}

/**
 * 代发批量汇出
 * @param {*} data
 * @returns
 */
export function batchAgentpay(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/batchAgentpay',
    method: 'post',
    data,
  });
}

/**
 * 批量代发复核
 * @returns
 */
export function batchCommit(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/batchCommit',
    method: 'post',
    data,
  });
}

/**
 * 代发批量文件解析
 * @param {*} data
 * @returns
 */
export function batchParse(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/batch/parse',
    method: 'post',
    data,
  });
}

/**
 * 查询账户余额
 * @param {*} data
 * @returns
 */
export function queryAcctBal(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/queryAcctBal',
    method: 'post',
    data,
  });
}

/**
 * 获取管理员手机号
 * @param {*} data
 * @returns
 */
export function queryManagerInfo(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/queryManagerInfo',
    method: 'post',
    data,
  });
}

/**
 * 获取商户账户号列表
 * @param {*} data
 * @returns
 */
export function queryAcctInfoList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/queryAcctInfoList',
    method: 'post',
    data,
  });
}

/**
 * 生成验证码
 * @param {*} data
 * @returns
 */
export function genMsgCode(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/genMsgCode',
    method: 'post',
    data,
  });
}

/**
 * 验证码验证
 * @param {*} data
 * @returns
 */
export function verifyMsgCode(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/agentpay/verifyMsgCode',
    method: 'post',
    data,
  });
}

/**
 * 机构控台解除结算和名单
 * POST /org/trans/removeSettleBlackList
 * @param {*} data
 * @returns
 */
export function removeSettleBlackList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/org/trans/removeSettleBlackList',
    method: 'post',
    data,
  });
}

/**
 * 结算列表查询
 * @returns
 */
export function querySettleList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/querySetmtList',
    method: 'post',
    data,
  });
}

/**
 * 结算列表汇总查询
 * @param {object} data
 * @returns
 */
export function querySettleListSum(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/querySetmtList-sum',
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
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/downloadSetmtList',
    method: 'post',
    data,
  });
}

/**
 * @description: 回帐重新结算
 * @return {*}
 */
export function handleSettlePatch(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/settle/doPatch',
    method: 'post',
    data,
  });
}

/**
 * 用户提现批量文件列表查询
 * POST cashTrans/userCash/batch/query
 * @param {*} data
 */
export function inCashBatchQuery(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cashTrans/userCash/batch/query',
    method: 'post',
    data,
  });
}

/**
 * 取现批量文件上传
 * POST cashTrans/userCash/batchupload
 * @returns
 */
export function inCashBatchUpload(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cashTrans/userCash/batchupload',
    method: 'post',
    data,
  });
}
/**
 * 取现批量回单生成
 * POST cashTrans/userCash/batchupload
 * @returns
 */
export function genElectronicBill(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cashTrans/genElectronicBill',
    method: 'post',
    data,
  });
}
/**
 * 代发批量回单生成
 * POST /trans/genElectronicBill
 * @returns
 */
export function genTransElectronicBill(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/genElectronicBill',
    method: 'post',
    data,
  });
}
/**
 * 下载代发结果文件
 * @param {*} data
 * @returns
 */
export function genResultFile(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/genAgentPayResult',
    method: 'post',
    data,
  });
}

/**
 * 查询结算详情接口
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function querySettleShareInfo(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/settleshare/detail',
    method: 'post',
    data,
  });
}

/**
 * 灵工微信代发查询
 */
export function queryLgWechatSgt(data) {
  //
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/lgWechatSgt/queryLgWechatSgt',
    method: 'post',
    data,
  });
}
/**
 * 查询结算详情接口
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function queryReSendSettleShareInfo(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/settle/resendDetails',
    method: 'post',
    data,
  });
}

/**
 * 电子簿记交易查询接口
 * POST /api/ebookkeeping/query
 * @param {*} data
 * @returns
 */
export function queryEbookkeepingList(data) {
  return request({
    url: PRE_CONFIG.OPPS_TOP_TRANS_SER_API + '/api/ebookkeeping/query',
    method: 'post',
    data,
  });
}

/* 根据huifu_id产品列表查询 */
export function queryMerproductList(data) {
  return request({
    url: PRE_CONFIG.OPPS_TOP_TRANS_SER_API + '/api/comm/product-list',
    method: 'post',
    data,
  });
}
