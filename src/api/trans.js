import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf';

/** 正向交易查询 */
export function trans_translist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/translist',
    method: 'post',
    data,
  });
}

/** 反向交易查询 */
export function trans_retranslist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/retranslist',
    method: 'post',
    data,
  });
}

/** 结算信息查询 */
export function trans_settlelist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/settlelist',
    method: 'post',
    data,
  });
}

/** 账户信息查询 */
export function trans_acctlist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/acctlist',
    method: 'post',
    data,
  });
}
/** 新增子账户 */
export function acct_addsubacct(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/acct/addsubacct',
    method: 'post',
    data,
  });
}

/** 网银充值 */
export function trans_onlinerecharge(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/onlinerecharge',
    method: 'post',
    data,
  });
}

/** 充值状态查询 */
export function trans_transstat(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/transstat',
    method: 'post',
    data,
  });
}

/**
 * 分期交易列表查询
 * @param {Object} data
 * @returns Promise
 */
export function transFqtranslist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/p/fq/translist',
    method: 'post',
    data,
  });
}

/**
 * 分期交易列表下载
 * @param {Object} data
 * @returns Promise
 */
export function downloadFqtranslist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/p/fq/translist/download',
    method: 'post',
    data,
  });
}

/** 分期交易退货交易列表查询 */
export function trans_fqretranslist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/fqretranslist',
    method: 'post',
    data,
  });
}

/** 分期产品确认退款 */
export function trans_fqrecomfirm(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/fqrecomfirm',
    method: 'post',
    data,
  });
}

/** 正向交易查询 */
export function trans_toptrans(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/toptrans',
    method: 'post',
    data,
  });
}

/** 退款交易列表查询 */
export function trans_refundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/refundList',
    method: 'post',
    data,
  });
}

/** 正向交易详情查询 */
export function trans_transdetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/transdetail',
    method: 'post',
    data,
  });
}
/** 退款交易明细查询 */
export function trans_refundDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/refundDetail',
    method: 'post',
    data,
  });
}
// 当日交易汇总查询
export function trans_queryTranSumTodayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryTodayTranSumList',
    method: 'post',
    data,
  });
}
// 历史交易汇总查询
export function trans_queryTranSumList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list-sum-trans-log',
    method: 'post',
    data,
  });
}
// 当日交易汇总下载
export function trans_downloadTranSumTodayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadTodayTranSumList',
    method: 'post',
    data,
  });
}
// 历史交易汇总下载
export function trans_downloadTranSumList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadTranSumList',
    method: 'post',
    data,
  });
}

export function queryHistoryTransList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryHistoryTransList',
    method: 'post',
    data,
  });
}

export function queryHistoryRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryHistoryRefundList',
    method: 'post',
    data,
  });
}

export function downloadHistoryRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadHistoryRefundList',
    method: 'post',
    data,
  });
}

export function downloadHistoryTransList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadHistoryTransList',
    method: 'post',
    data,
  });
}

export function queryCurrentRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryCurrentRefundList',
    method: 'post',
    data,
  });
}

export function downloadCurrentRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadCurrentRefundList',
    method: 'post',
    data,
  });
}

export function queryCurrentTransList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryCurrentTransList',
    method: 'post',
    data,
  });
}

export function downloadCurrentTransList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadCurrentTransList',
    method: 'post',
    data,
  });
}

export function querySetmtList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/querySetmtList',
    method: 'post',
    data,
  });
}

export function queryMerByLike(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryMerByLike',
    method: 'post',
    data,
  });
}

export function queryMerchantByNameLike(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryMerchantByNameLike',
    method: 'post',
    data,
  });
}
export function getAllLowerMerchant(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/getAllLowerMerchant',
    method: 'post',
    data,
  });
}

export function downloadSetmtList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadSetmtList',
    method: 'post',
    data,
  });
}

/**
 * 交易退款

 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function transRefund(data) {
  //退款按钮
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transRefund',
    method: 'post',
    data,
  });
}

export function queryOrderDetail(data) {
  //订单详情
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryOrderDetail', //
    method: 'post',
    data,
  });
}

export function downloadDataFile(data) {
  //订单详情
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadDataFile', //
    method: 'post',
    data,
  });
}
export function downloadPageDataFile(data) {
  //订单详情
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadPageDataFile',
    method: 'post',
    data,
  });
}

export function queryCurrentTransListCount(data) {
  //订单详情
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryCurrentTransListCount', //
    method: 'post',
    data,
  });
}

export function queryHistoryTransDivDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryHistoryTransDivDetail',
    method: 'post',
    data,
  });
}

export function queryHistoryRefundDivDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryHistoryRefundDivDetail',
    method: 'post',
    data,
  });
}

// 商家分账户列表查询
export function acct_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/foodmarket/queryCloudMerchantAcctList',
    method: 'post',
    data,
  });
}

// 商家分账户列表修改
export function acct_edit(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/foodmarket/modifyCloudMerchantAcct',
    method: 'post',
    data,
  });
}

// 对账单列表查询
export function recon_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/cloudmerchant/recon/query',
    method: 'post',
    data,
  });
}

// 市集商家关系树查询
export function recon_tree(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/cloudmerchant/recon/queryCloudMerchantShopRelation',
    method: 'post',
    data,
  });
}

// 对账单列表下载
export function recon_download(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/cloudmerchant/recon/download',
    method: 'post',
    data,
  });
}

/**
 * 云称商家门店对账单下载
 * @param {Object} data
 * @returns promise
 */
export function reconStoreDownload(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/cloudmerchant/recon/storeDownload',
    method: 'post',
    data,
  });
}

/**
 * 流水差异数据导出
 * 暂时没有接口文档，后序可在cc接口文档查阅，会不会添加
 * @param {Object} data
 * @returns promise
 */
export function differenceStatementDownload(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/chains/cyList/down',
    method: 'post',
    data,
  });
}

/** 菜场 *************************************************************/
//商铺基本信息查询
export function shopList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/foodmarket/shoplist',
    method: 'post',
    data,
  });
}
//商铺基本信息新增
export function addShop(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/api/foodmarket/addshop',
    method: 'post',
    data,
  });
}
//商铺基本信息修改
export function modifyShop(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/foodmarket/modifyshop',
    method: 'post',
    data,
  });
}
//商铺费率信息查询
export function shopFeeRateList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/foodmarket/shopfeeratelist',
    method: 'post',
    data,
  });
}
//商铺费率信息新增
export function addShopFeeRate(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/foodmarket/addshopfeerate',
    method: 'post',
    data,
  });
}
//商铺费率信息修改
export function modifyShopFeeRate(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/foodmarket/modifyshopfeerate',
    method: 'post',
    data,
  });
}

/**
 * 现金记账-查询接口
 * @param {*} data
 * @returns
 */
export function queryMoneyPayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryMoneyPayList',
    method: 'post',
    data,
  });
}
/**
 * 现金记账-下载接口
 * @param {*} data
 * @returns
 */
export function downloadMoneyPayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadMoneyPayList',
    method: 'post',
    data,
  });
}

/**
 * 现金销账-查询接口
 * @param {*} data
 * @returns
 */
export function queryMoneyRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryMoneyRefundList',
    method: 'post',
    data,
  });
}
/**
 * 现金销账-下载接口
 * @param {*} data
 * @returns
 */
export function downloadMoneyRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadMoneyRefundList',
    method: 'post',
    data,
  });
}

//商户控台（商户）交易列表查询
export function trans_merchant_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list',
    method: 'post',
    data,
  });
}
//商户控台（商户）交易列表导出
export function trans_merchant_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list/down',
    method: 'post',
    data,
  });
}

//商户控台（商户）交易汇总查询
export function trans_merchant_list_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list-sum',
    method: 'post',
    data,
  });
}

//商户控台（总部）交易列表查询
export function trans_chains_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/chains/list',
    method: 'post',
    data,
  });
}
//商户控台（总部）交易列表导出
export function trans_chains_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/chains/list/down',
    method: 'post',
    data,
  });
}

//商户控台（总部）交易汇总查询
export function trans_chains_list_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/chains/list-sum',
    method: 'post',
    data,
  });
}

/**
 * 消费交易详情查询
 * @param {object} data 请求参数
 * @returns {Promise} 返回结果
 */
export function queryConsumDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryConsumDetail',
    method: 'post',
    data,
  });
}
//退款交易详情查询
export function queryRefundDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryRefundDetail',
    method: 'post',
    data,
  });
}
//预授权交易详情
export function queryPreauthDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/queryPreauthDetail',
    method: 'post',
    data,
  });
}

//历史数据下载
export function trans_downloadTranSumListHistory(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list-sum-trans-dwon',
    method: 'post',
    data,
  });
}

// 交易对账单查询
export function queryTranSumList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/shouft/trans/queryTranSumList',
    method: 'post',
    data,
  });
}

// 首付通交易对账单下载
export function downloadTranSumList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/shouft/trans/downloadTranSumList',
    method: 'post',
    data,
  });
}

/**
 * 查询平台商户统一退款状态
 */
export function queryUnifyStats(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/white/conf/queryAllowList',
    method: 'post',
    data,
  });
}

/**
 * 更新平台商户统一退款状态
 */
export function updateUnifyStats(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/white/conf/addAllow',
    method: 'post',
    data,
  });
}

export function queryAmountTransList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/napi/dfquery',
    method: 'post',
    data,
  });
}
/**
 *账户查询
 */
export function qryAcct(data) {
  return request({
    // url: PRE_CONFIG.SSPC_PRE + '/qryAcct',
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/qryAcct',
    method: 'post',
    data,
  });
}
/**
 * 分期交易管理列表
 * @param {Object} data
 * @returns Promise
 */
export function queryfqTransList(data) {
  return request({
    // url: PRE_CONFIG.OPPS_BFF_PRE + '/p/fq/translist',
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/p/fq/translist',
    method: 'post',
    data,
  });
}

export function queryfqRefTransList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/napi/queryfqRefTransList',
    method: 'post',
    data,
  });
}

export function comfirmFqRefund(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/napi/comfirmFqRefund',
    method: 'post',
    data,
  });
}

/** 分期正向交易列表查询 */
export function trans_fqtranslist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/fqtranslist',
    method: 'post',
    data,
  });
}

// 市集商家关系树查询
export function reconTree(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/cloudmerchant/recon/queryCloudMerchantShopRelation',
    method: 'post',
    data,
  });
}

// 交易当日汇总查询
export function queryTranSumTodayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryTodayTranSumList',
    method: 'post',
    data,
  });
}

// 当日汇总查询
export function transQueryTranSumTodayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryTodayTranSumList',
    method: 'post',
    data,
  });
}

// 历史汇总查询
export function transQueryTranSumList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryTranSumList',
    method: 'post',
    data,
  });
}

/**
 * 当日交易汇总下载
 * @param {Object} data
 * @returns {Promise}
 */
export function transDownloadTranSumTodayList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/downloadTodayTranSumList',
    method: 'post',
    data,
  });
}

/**
 * 历史交易汇总查询
 * @param {Object} data
 * @returns {Promise}
 */
export function transQueryTranSumListHistory(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list-sum-trans-log',
    method: 'post',
    data,
  });
}

/**
 * 历史数据下载
 * @param {Object} data
 * @returns {Promise}
 */
export function transDownloadTranSumListHistory(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/list-sum-trans-dwon',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryBigAmtTransferList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/queryBigAmtTransferList',
    method: 'post',
    data,
  });
}

//运营控台交易列表查询
export function trans_operator_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/operator/list',
    method: 'post',
    data,
  });
}

//运营控台反洗钱交易列表查询
export function trans_operator_compList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/operator/compList',
    method: 'post',
    data,
  });
}

//运营控台交易列表导出
export function trans_operator_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/operator/list/down',
    method: 'post',
    data,
  });
}

//运营控台交易汇总查询
export function trans_operator_list_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/operator/list-sum',
    method: 'post',
    data,
  });
}

//运营控台反洗钱交易汇总查询
export function trans_operator_compList_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/operator/compList-sum',
    method: 'post',
    data,
  });
}

//服务商控台交易列表查询
export function trans_channel_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/channel/list',
    method: 'post',
    data,
  });
}
//服务商控台交易汇总查询
export function trans_channel_list_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/channel/list-sum',
    method: 'post',
    data,
  });
}
//服务商控台交易列表导出
export function trans_channel_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/channel/list/down',
    method: 'post',
    data,
  });
}
// 退款交易列表查询
export function queryRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/channel/refund-list',
    method: 'post',
    data,
  });
}

/**
 * 商户控台（包含总部商户控台）退款列表查询
 * @param {*} data
 * @returns
 */
export function queryMerRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/merchant/refund-list',
    method: 'post',
    data,
  });
}

export function queryChannelRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/channel/refundList',
    method: 'post',
    data,
  });
}

/**
 * 运营控台退款列表
 * @param {*} data
 * @returns
 */
export function queryOperatorRefundList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/operator/refund-list',
    method: 'post',
    data,
  });
}

//余额支付列表查询
export function transfer_payment_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/list',
    method: 'post',
    data,
  });
}
//余额支付交易列表导出
export function transfer_payment_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/list/down',
    method: 'post',
    data,
  });
}

//余额支付交易汇总查询
export function transfer_payment_list_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/list-sum',
    method: 'post',
    data,
  });
}

//服务商控台余额支付交易列表查询
export function channel_transfer_payment_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/service/list',
    method: 'post',
    data,
  });
}
//服务商控台余额支付交易汇总查询
export function channel_transfer_payment_list_sum(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/service/list-sum',
    method: 'post',
    data,
  });
}
//服务商控台余额支付交易列表导出
export function channel_transfer_payment_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/service/list/down',
    method: 'post',
    data,
  });
}

export function operator_transfer_payment_list(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/operator/list',
    method: 'post',
    data,
  });
}

//运营控台交易列表导出
export function operator_transfer_payment_list_down(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/transferPayment/operator/list/down',
    method: 'post',
    data,
  });
}

export function associationOrderQuery(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/trans/preAuth/associationOrderQuery',
    method: 'post',
    data,
  });
}
