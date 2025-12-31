import request from '@/utils/request';
import { PRE_CONFIG } from '@/global.conf';

/**
 * 全域资金归集交易列表查询
 * POST /cdptrans/cashsweep/list
 * @param {*} data
 * @returns
 */
export function cashSweepList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cdptrans/cashsweep/list',
    method: 'post',
    data,
  });
}

/**
 * 全域资金归集交易汇总查询
 * POST /cdptrans/cashsweep/sum
 * @param {*} data
 * @returns
 */
export function cashSweepSum(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cdptrans/cashsweep/sum',
    method: 'post',
    data,
  });
}

/**
 * 全域资金归集交易明细列表查询
 * POST /cdptrans/cashsweep/detaillist
 * @param {*} data
 * @returns
 */
export function cashSweepDetailList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cdptrans/cashsweep/detaillist',
    method: 'post',
    data,
  });
}

/**
 * 全域资金归集交易列表下载
 * POST /cdptrans/cashsweep/down
 * @param {*} data
 * @returns
 */
export function cashSweepDown(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/cdptrans/cashsweep/down',
    method: 'post',
    data,
  });
}

/**
 * @description: 运营控台微信支付分流水查询
 * @param {*} data
 * @return {*}
 */
export function queryOperaWeChatPayPointsList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/operator/list',
    method: 'post',
    data,
  });
}

/**
 * @description: 运营控台微信支付分流水导出
 * @param {*} data
 * @return {*}
 */
export function downLoadOperaWeChatPayPointsList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/operator/down',
    method: 'post',
    data,
  });
}
/**
 * @description: 服务商控台微信支付分流水查询
 * @param {*} data
 * @return {*}
 */
export function queryChannelWeChatPayPointsList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/channel/list',
    method: 'post',
    data,
  });
}

/**
 * @description: 服务商控台微信支付分流水导出
 * @param {*} data
 * @return {*}
 */
export function downLoadChannelWeChatPayPointsList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/channel/down',
    method: 'post',
    data,
  });
}
/**
 * @description: 商户控台微信支付分流水查询
 * @param {*} data
 * @return {*}
 */
export function queryMerWeChatPayPointsList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/merchant/list',
    method: 'post',
    data,
  });
}

/**
 * @description: 商户控台微信支付分流水导出
 * @param {*} data
 * @return {*}
 */
export function downLoadMerWeChatPayPointsList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/merchant/down',
    method: 'post',
    data,
  });
}

/**
 * @description: 微信支付分流水详情
 * @param {*} data
 * @return {*}
 */
export function queryWechatPayPointsOrderInfo(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/wxPayScore/orderInfo',
    method: 'post',
    data,
  });
}

/**
 * 机构控台-结算列表下载
 * @returns
 */
export function downloadSettleList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/org/trans/downloadSettleList',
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
 * 查询资金归集流水
 * @returns
 */
export function queryCollectionRuleStreamList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/org/fund/collection/queryCollectionRuleStreamList',
    method: 'post',
    data,
  });
}

/**
 * 机构控台-结算列表查询
 * @returns
 */
export function querySettleList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/org/trans/querySettleList',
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
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/org/trans/querySettleList-sum',
    method: 'post',
    data,
  });
}

/**
 * 商户控台-结算查询-电子回单下载
 * @returns
 */
export function downloadElectronicList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/org/trans/downloadElectronicList',
    method: 'post',
    data,
  });
}

/**
 * 运营控台-短信列表查询
 * @returns
 */
export function queryMsgList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/message/queryMsgConfig',
    method: 'post',
    data,
  });
}
/**
 * 运营控台-短信查询，根据产品号和渠道商号查询
 * @returns
 */
export function getChannelInfo(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/message/getChannelInfo',
    method: 'post',
    data,
  });
}

/**
 * 运营控台-短信查询，单笔配置
 * @returns
 */
export function sigleMsgConfig(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/message/sigleMsgConfig',
    method: 'post',
    data,
  });
}

/**
 * 运营控台-短信查询，单笔配置
 * @returns
 */
export function modifyMsgConfig(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/message/modifyMsgConfig',
    method: 'post',
    data,
  });
}

/**
 * 批量重新结算或者批量回账
 * @returns
 */
export function batchSettle(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/settle/batchReturnResend',
    method: 'post',
    data,
  });
}

/**
 * 出金电子配置查询列表
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function queryConfigList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/config/queryConfigList',
    method: 'post',
    data,
  });
}
/**
 * 银行回单权限查询列表
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function queryConfigAuthList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/auth/config/queryConfigAuthList',
    method: 'post',
    data,
  });
}
/**
 * 出金电子配置添加
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function addConfig(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/config/addConfig',
    method: 'post',
    data,
  });
}
/**
 * 银行回单权限添加
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function addConfigAuth(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/auth/config/addConfigAuth',
    method: 'post',
    data,
  });
}

/**
 * 出金电子配置添加批量
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function addConfigBatch(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/config/batch/upload',
    method: 'post',
    data,
  });
}
/**
 * 出金电子配置查询批量
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function queryConfigBatch(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/config/batch/query',
    method: 'post',
    data,
  });
}
/**
 * 交易类型权限查询
 * POST /org/trans/querySettleShareInfo
 * @param {*} data
 * @returns
 */
export function gettransType(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/payer/auth/config/queryConfigAuth',
    method: 'post',
    data,
  });
}
/* DM额度切换列表查询 */
export function dmQueryConfigList(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/dm/config/queryConfigList',
    method: 'post',
    data,
  });
}
/* DM额度切换新增 */
export function dmAddConfig(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/dm/config/addConfig',
    method: 'post',
    data,
  });
}
/* DM配置批量文件查询 */
export function dmConfigBatchQuery(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/dm/config/batch/query',
    method: 'post',
    data,
  });
}
/* DM配置批量文件新增 */
export function dmConfigBatchUpload(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/p/merchant/dm/config/batch/upload',
    method: 'post',
    data,
  });
}
