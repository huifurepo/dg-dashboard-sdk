import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';
import { requestParameter } from './api-config';
/**
 * 企业商户基本信息变更
 * @param {*} data
 * @returns Promise
 */
export function modifyMerEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/modifyMerEntBaseInfo',
    method: 'post',
    data,
  });
}

/**
 * 商户准入明细查询
 * @param {*} data
 * @returns Promise
 */
export function merDraftDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/merApplyDetail',
    method: 'post',
    data,
  });
}

/**
 * 商户准入
 * @param {*} data
 * @returns Promise
 */
export function merDraftSaveAndApply(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/merApply',
    method: 'post',
    data,
  });
}

/**
 * 查询渠道商&商户产品列表
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerProductList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/queryProductList',
    method: 'post',
    data,
  });
}

/**
 * 查询商户详细信息
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerchDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerDetail',
    method: 'post',
    data,
  });
}

/**
 * 支付业务首次开通时间查询
 * @param { Object } data
 * @return { Promise }
 */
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

// 商户业务入驻变更(总)
export function queryMerBusiStatus(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/busStatus',
    method: 'post',
    data,
  });
}

/**
 * 渠道详情查询
 * @param { Object } data
 * @return { Promise }
 */
export function channelDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/channel/detail',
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

/**
 * @param { Object } data
 * @return { Promise }
 */
// eslint-disable-next-line camelcase
export function merchant_mersplitconfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/mersplitconfig',
    method: 'post',
    data,
  });
}

/**
 * 查看合同明细
 * @param { Object } data
 * @return { Promise }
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

/**
 * 查询商户特殊标签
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
 * 电子合同触发规则比对
 * @param {Object} data 请求参数
 * @return {Object} 返回参数
 */
export function checkTriggerRule(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/checkTriggerRule',
    method: 'post',
    data,
  });
}

/**
 * 签约人信息查询
 * @param {Object} data 请求参数
 * @return {Object} 返回参数
 */
export function querySignUserInfo(data) {
  const params = requestParameter(data, 'sspmOrderServiceFacade', 'querySignUserInfo');
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/call',
    method: 'post',
    data: params,
  });
}

/**
 * 协议规则列表查询
 * @param {Object} data 请求参数
 * @return {Object} 返回参数
 */
export function contractRuleList(data) {
  const params = requestParameter(data, 'ecmsServiceFacade', 'contractRuleList');
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/call',
    method: 'post',
    data: params,
  });
}

/**
 * 个人商户基本信息变更
 * POST /p/merchant/modifyMerIndvBaseInfo
 * @param {*} data
 * @returns Promise
 */
export function modifyMerIndvBaseInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/modifyMerIndvBaseInfo',
    method: 'post',
    data,
  });
}

/**
 * 商户电子合同触发规则比对
 * @param {Object} data 请求参数
 * @return Promise
 */
export function merCheckTriggerRule(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/checkTriggerRule',
    method: 'post',
    data,
  });
}

/**
 * 支付宝实名认证信息查询
 * @param {Object} data 请求参数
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
 * 支付宝实名申请提交
 * POST /ali/auth/commitApplyInfo
 * @param {Object} data 请求参数
 * @return Promise
 */
export function commitApplyInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/ali/auth/commitApplyInfo',
    method: 'post',
    data,
  });
}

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
 * @description: 商户线上费率查询
 * @return {Promise<Object>}
 */
export function queryOnlineConfigList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryOnlineConfigList',
    method: 'post',
    data,
  });
}

/**
 * 渠道商/商户业务状态变更
 * @param {Object} data 请求参数
 * @return {Object} 返回参数
 */
export function modifyBusiStatus(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/modifyBusiStatus',
    method: 'post',
    data,
  });
}

/**
 * 查询商户变更记录列表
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
 * 斗拱操作员号重复性校验
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function loginNmExistInsp(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/users/member/loginNmExistInsp',
    method: 'post',
    data,
  });
}

/**
 * 查询商户分账配置
 * POST /p/merchant/queryMerSplitConfig
 * @param {*} data
 * @returns
 */
export function queryMerSplitConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerSplitConfig',
    method: 'post',
    data,
  });
}

/**
 * 保存商户分账配置
 * POST /p/merchant/saveMerSplitConfig
 * @param {*} data
 * @returns
 */
export function saveMerSplitConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/saveMerSplitConfig',
    method: 'post',
    data,
  });
}
/**
 * 查询退出地区
 * POST /mer/check/queryExitArea
 * @param {*} data
 * @returns
 */
export function queryExitArea(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/mer/check/queryExitArea',
    method: 'post',
    data,
  });
}
//商户级联选择查询
export function queryMerchantCascading(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/mer-cascade',
    method: 'post',
    data,
  });
}

//商户模糊查询
export function queryMerchantInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/mer-name-search',
    method: 'post',
    data,
  });
}

/**
 * 服务商查询下属直属商户信息查询（统一查询平台数据）
 * @param {Object} data
 * @returns
 */
export function getDirectMerchant(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/direct-mer',
    method: 'post',
    data,
  });
}

/**
 * 平台商户查询下属直属商户信息查询（统一查询平台数据）
 * @param {Object} data
 * @returns
 */
export function getDirectMerForPlatform(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/direct-mer-for-platform',
    method: 'post',
    data,
  });
}

/**
 * 查询商户列表-商户控台用（统一查询平台数据）
 * @param {Object} data
 * @returns
 */
export function getMerListForMer(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/uqp-mer-list-for-mer',
    method: 'post',
    data,
  });
}

/** 商户详情查询 */
export function merchant_detail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/detail',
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
 * 商户通道状态查询
 * @descriptions
 * @param {Object} data
 * @returns
 */
export function queryMerchState(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/multi/queryMerchState',
    method: 'post',
    data,
  });
}

/**
 * 商户微信支付分配置查询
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
 * 客户最新一条指定类型审核单查询
 * POST /common/order/queryCustLastOrder
 * @param {*} data
 * @returns
 */
export function queryCustLastOrder(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/order/queryCustLastOrder',
    method: 'post',
    data,
  });
}
