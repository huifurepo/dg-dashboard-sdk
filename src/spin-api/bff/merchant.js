import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

// 根据huifu_id产品列表查询
export function query_mer_product_list(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/queryProductList',
    method: 'post',
    data,
  });
}

// 商户详情
export function merchantDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/detail',
    method: 'post',
    data,
  });
}

//支付业务首次开通时间查询
export function queryOpenPayBusiTime(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryopenpaybusitime',
    method: 'post',
    data,
  });
}

//支付业务首次开通时间查询
export function walletInfoQuery(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/walletinfoquery',
    method: 'post',
    data,
  });
}

//钱包开通
export function configWallet(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/wallet/configWallet',
    method: 'post',
    data,
  });
}

/**
 * 查看合同明细
 * @param {Object} data
 * @return {Promise}
 */
export function queryContractList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryContractList',
    method: 'post',
    data,
  });
}

// 电子协议重发
export function contractRepeat(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/contractRepeat',
    method: 'post',
    data,
  });
}

//商户业务状态查询
export function queryMerBusiStatus(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/busStatus',
    method: 'post',
    data,
  });
}

/**
 * 分账配置信息查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function merchant_mersplitconfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerSplitConfig',
    method: 'post',
    data,
  });
}

// 当面付代签约信息查询
export function queryApplyFaceToFaceSign(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/alidirect/facesigninfo',
    method: 'post',
    data,
  });
}

// 支付宝直连路由信息
export function queryAliDirectRouterInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/queryAliDirectRouterInfo',
    method: 'post',
    data,
  });
}

//数字货币商户报备查询
export function queryDigitalWalletFee(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryDigitalWalletFee',
    method: 'post',
    data,
  });
}

// 微信侧配置查询接口
export function queryWxConfigList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/queryWxConfigList',
    method: 'post',
    data,
  });
}

/**
 * 查询商户特殊标签
 * @description http://spin-stag.huifutest.com/opps-bff-api/doc.html#/1.0.0/%E6%9C%8D%E5%8A%A1%E5%95%86%E5%95%86%E6%88%B7%E6%A8%A1%E5%9D%97/queryMerBusiSpeLabelUsingPOST
 * @param { Object } data
 * @returns  Promise
 */
export function queryMerBusiSpeLabel(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerBusiSpeLabel',
    method: 'post',
    data,
  });
}

/***
 * 商户管理-理财pos配置-收款银行配置
 */

/**
 * 分页查询理财收款银行列表
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryReceiveBankList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/finance/doQueryBankList',
    method: 'post',
    data,
  });
}

/**
 * 删除大额理财收款银行
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function deleteReceiveBankListItem(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/finance/removeBankDetails',
    method: 'post',
    data,
  });
}

/**
 * 商户状态的申请记录
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function changeRecord(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryBusiStatusLogList',
    method: 'post',
    data,
  });
}

/**
 * 大额理财收款银行详情
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function getReceiveBankDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/finance/doQueryBankDetails',
    method: 'post',
    data,
  });
}

/**
 * 新增理财卡
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function addReceiveBankInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/finance/addFinanceBankInfo',
    method: 'post',
    data,
  });
}

/**
 * 编辑理财卡
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function modifyReceiveBankInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/finance/modifyFinanceBankInfo',
    method: 'post',
    data,
  });
}

/**
 * 查询批量DO取现费率优惠权特殊标签任务列表
 * @param { Object } data
 * @returns  Promise
 */
export function queryBatchConfigD0yhList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryBatchConfigD0yhList',
    method: 'post',
    data,
  });
}

/**
 * D0取现费率优惠权特殊标签配置
 * @param { Object } data
 * @returns  Promise
 */
export function batchConfigD0yh(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/batchConfigD0yh',
    method: 'post',
    data,
  });
}

/**
 * 查询商户分账配置
 * @param { Object } data
 * @returns  Promise
 */
export function queryMerSplitConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerSplitConfig',
    method: 'post',
    data,
  });
}

/**
 * 商户信息列表
 * @param { Object } data
 * @returns  Promise
 */
export function queryMerchantList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/merlist',
    method: 'post',
    data,
  });
}

/**
 * @description: 商户活动报名列表查询
 * @return { Promise }
 */
export function getActivityList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/activity/list',
    method: 'post',
    data,
  });
}

/**
 * 活动报名明细查询-sass
 * @param { Object } data
 * @return { Promise }
 */
export function getActivityDetailSass(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/operator/detail',
    method: 'post',
    data,
  });
}

/**
 * 活动报名明细查询-控台
 * @param { Object } data
 * @return { Promise }
 */
export function getActivityDetail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/detail',
    method: 'post',
    data,
  });
}

/**
 * 银联多商户查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryMultiMerInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMultiMerInfo',
    method: 'post',
    data,
  });
}

/**
 * 银联多商户申请
 * @param { Object } data
 * @return { Promise }
 */
export function regMultiMerInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/regMultiMerInfo',
    method: 'post',
    data,
  });
}

/**
 * 银联多商户切换
 * @param { Object } data
 * @return { Promise }
 */
export function setMerBusiInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/setMerBusiInfo',
    method: 'post',
    data,
  });
}

/**
 * 批量关闭商户分账功能
 * @param {Object} data
 * @returns { Promise }
 */
export function closeBatchMerSplit(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/closeBatchMerSplit',
    method: 'post',
    data,
  });
}

/**
 * 查询批量关闭商户分账功能
 * @param {Object} data
 * @returns { Promise }
 */
export function queryCloseBatchMerSplit(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryCloseBatchMerSplit',
    method: 'post',
    data,
  });
}

/**
 * 查询批量配置结算账户列表
 * @param { Object } data
 * @return { Promise }
 */
export function queryBatchSettleInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryBatchSettleInfo',
    method: 'post',
    data,
  });
}

/**
 * 批量配置结算账户
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function configBatchSettleInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/configBatchSettleInfo',
    method: 'post',
    data,
  });
}

/**
 * 保存商户分账配置信息
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function saveMerSplitConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/saveMerSplitConfig',
    method: 'post',
    data,
  });
}

/**
 * 商户业务入驻状态列表查询
 * @return { Promise }
 */
export function queryMerBusiStatusList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerBusiStatusList',
    method: 'post',
    data,
  });
}

/**
 * 商户通道状态查询
 * @return { Promise }
 */
export function queryMerchState(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/multi/queryMerchState',
    method: 'post',
    data,
  });
}

/**
 * 支付宝实名认证信息查询
 * POST /ali/auth/queryApplyInfo
 * @return Promise
 */
export function queryApplyInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/ali/auth/queryApplyInfo',
    method: 'post',
    data,
  });
}

/**
 * 支付宝准入加白申请提交
 * POST /p/alipay/applyAliRegWhiteInfo
 * @param {*} data
 * @returns
 */
export function applyAliRegWhiteInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/alipay/applyAliRegWhiteInfo',
    method: 'post',
    data,
  });
}

/**
 * 划拨商户列表
 * POST /merchant/transfer/queryMerList
 * @param {*} data
 * @returns
 */
export function queryMerSaleDispatcherList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer/queryMerList',
    method: 'post',
    data,
  });
}

/**
 * 查询渠道商下挂所有渠道商BD信息
 * POST /merchant/transfer/queryMerList
 * @param {*} data
 * @returns
 */
export function queryChannelBdList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer/queryChannelBd',
    method: 'post',
    data,
  });
}

/**
 * 导出划拨商户列表
 * POST /merchant/transfer/downMerList
 * @param {*} data
 * @returns
 */
export function downMerList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer/downMerList',
    method: 'post',
    data,
  });
}

/**
 * 下属自建组织查询
 * POST /merchant/transfer/queryChildrenOrg
 * @param {*} data
 * @returns
 */
export function queryChildrenOrg(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer/queryChildrenOrg',
    method: 'post',
    data,
  });
}

/**
 * 商户归属划拨
 * POST /merchant/transfer
 * @param {*} data
 * @returns
 */
export function transfer(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer',
    method: 'post',
    data,
  });
}

/**
 * 批量商户归属划拨
 * POST /merchant/transfer/bat
 * @param {*} data
 * @returns
 */
export function transferBat(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer/bat',
    method: 'post',
    data,
  });
}

/**
 * 批量商户归属划拨列表查询
 * POST /merchant/transfer/query
 * @param {*} data
 * @returns
 */
export function transferSearch(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/transfer/query',
    method: 'post',
    data,
  });
}

/**
 * 批量更新银联商户状态
 * @param {Object} data
 * @returns { Promise }
 */
export function batchUpdUnionMerStatus(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/batchUpdUnionMerStatus',
    method: 'post',
    data,
  });
}

/**
 * 批量更新银联商户状态列表查询
 * @param {Object} data
 * @returns { Promise }
 */
export function queryBatchUpdUnionMerStatLogs(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryBatchUpdUnionMerStatLogs',
    method: 'post',
    data,
  });
}

/**
 * 微信行业类目查询
 * @param {Object} data
 * @returns
 */
export function queryModifyWxCategory(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/cls/queryModifyWxCategory',
    method: 'post',
    data,
  });
}

/**
 * 微信行业类目变更
 * @param {Object} data
 * @returns
 */
export function updateModifyWxCategory(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/cls/modifyWxCategory',
    method: 'post',
    data,
  });
}

/**
 * 商户税优签约列表查询
 * @param {*} data
 * @returns
 */
export function queryTaxHycContractList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/hyc/queryTaxHycContractList',
    method: 'post',
    data,
  });
}

/**
 * 税优机构入驻
 * @param {*} data
 * @returns
 */
export function hycInstIn(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/hyc/hycInstIn',
    method: 'post',
    data,
  });
}

/**
 * 余额支付出入金规则查询
 * @param {Object} data
 * @returns
 */
export function queryBpRulelDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/vinaya/queryBpRulelDetail',
    method: 'post',
    data,
  });
}

/**
 * 商户AT通道解绑
 * @param {*} data
 * @returns
 */
export function unBindMerAtReg(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/atu/unBindMerAtReg',
    method: 'post',
    data,
  });
}

/**
 * 查询微信支付分配置
 * @param {*} data
 * @returns
 */
export function queryWxPaySplitConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryWxPaySplitConfig',
    method: 'post',
    data,
  });
}

/**
 * 微信支付分配置
 * @param {*} data
 * @returns
 */
export function wxPaySplitConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/wxPaySplitConfig',
    method: 'post',
    data,
  });
}

/**
 * 先享后付配置
 * @param {*} data
 * @returns
 */
export function aliBnplConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/aliBnplConfig',
    method: 'post',
    data,
  });
}

/**
 * 查询先享后付配置
 * @param {*} data
 * @returns
 */
export function queryAliBnplConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryAliBnplConfig',
    method: 'post',
    data,
  });
}

/**
 * 商户结算失败挂账配置
 * @param {*} data
 * @returns
 */
export function merchantHoldAcctConf(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/holdAcctConf',
    method: 'post',
    data,
  });
}

/**
 * 批量商户身份切换
 * @param {*} data
 * @returns
 */
export function changeideBat(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/merchant/changeide/bat',
    method: 'post',
    data,
  });
}
