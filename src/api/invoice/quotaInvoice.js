import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 开票额度分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageQuotaList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageQuotaList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/**
 * 暂存 开票额度分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageTempQuotaList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageTempQuotaList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/**
 * 日志查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageQuotaImportRecordList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageQuotaImportRecordList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 批量导入
 * data Object 请求参数
 * fn Function
 */
export function importBatchQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/importBatchQuota',
    method: 'post',
    data,
  });
}

/** 销方详情查询
 * data Object 请求参数
 * fn Function
 */
export function querySellerDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/querySellerDetail',
    method: 'post',
    data,
  });
}

/** 开票商品信息
 * data Object 请求参数
 * fn Function
 */
export function queryPageGoodsList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageGoodsList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 商品新增
 * data Object 请求参数
 * fn Function
 */
export function addGoods(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/addGoods',
    method: 'post',
    data,
  });
}

/** 商品编辑
 * data Object 请求参数
 * fn Function
 */
export function modifyGoods(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyGoods',
    method: 'post',
    data,
  });
}

/** 商品详情
 * data Object 请求参数
 * fn Function
 */
export function queryGoodsDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryGoodsDetail',
    method: 'post',
    data,
  });
}

/** 额度开票初始化
 * data Object 请求参数
 * fn Function
 */
export function quotaIssueInit(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/quotaIssueInit',
    method: 'post',
    data,
  });
}

/** 额度开票
 * data Object 请求参数
 * fn Function
 */
export function issueInvoiceQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/issueInvoiceQuota',
    method: 'post',
    data,
  });
}

/** 销方分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageSellerList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageSellerList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 开票额度详情查询
 * data Object 请求参数
 * fn Function
 */
export function queryQuotaDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryQuotaDetail',
    method: 'post',
    data,
  });
}

/** 单据分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageBillList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageBillList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 发票抬头分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageInvoiceTitleList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageInvoiceTitleList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 自动开票配置分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageAutoInvoice(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageAutoInvoice',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 自动开票配置add
 * data Object 请求参数
 * fn Function
 */
export function createAutoInvoice(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/createAutoInvoice',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 购方白名单分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageBuyerWhiteList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageBuyerWhiteList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 数据权限分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageDataPermissions(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageDataPermissions',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 批量开票结果分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageBatchInvResultList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageBatchInvResultList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 开票额度查询下载
 * data Object 请求参数
 * fn Function
 */
export function downloadQuotaList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/downloadQuotaList',
    method: 'post',
    data,
  });
}

/** 开票额度查询下载 暂存
 * data Object 请求参数
 * fn Function
 */
export function downloadTempQuotaList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/downloadTempQuotaList',
    method: 'post',
    data,
  });
}

/** 发票单据详情查询
 * data Object 请求参数
 * fn Function
 */
export function queryBillDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryBillDetail',
    method: 'post',
    data,
  });
}

/** 开票额度（暂存）查询下载
 * data Object 请求参数
 * fn Function
 */
export function downloadTempQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/downloadTempQuota',
    method: 'post',
    data,
  });
}

/** 发票抬头批量导入
 * data Object 请求参数
 * fn Function
 */
export function importBatchInvoiceTitle(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/importBatchInvoiceTitle',
    method: 'post',
    data,
  });
}

/** 自动开票详情查询
 * data Object 请求参数
 * fn Function
 */
export function queryAutoInvoiceDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryAutoInvoiceDetail',
    method: 'post',
    data,
  });
}

/** 自动开票信息修改
 * data Object 请求参数
 * fn Function
 */
export function modifyAutoInvoice(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyAutoInvoice',
    method: 'post',
    data,
  });
}

/** 购方白名单信息新增
 * data Object 请求参数
 * fn Function
 */
export function addBuyerWhite(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/addBuyerWhite',
    method: 'post',
    data,
  });
}

/** 购方白名单信息edit
 * data Object 请求参数
 * fn Function
 */
export function modifyBuyerWhite(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyBuyerWhite',
    method: 'post',
    data,
  });
}

/** 购方白名单信息view
 * data Object 请求参数
 * fn Function
 */
export function queryBuyerWhiteDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryBuyerWhiteDetail',
    method: 'post',
    data,
  });
}

/** 发票邮件推送
 * data Object 请求参数
 * fn Function
 */
export function emailsSend(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/emailsSend',
    method: 'post',
    data,
  });
}

/** 业务类型分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageBizType(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageBizType',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 开票额度信息修改
 * data Object 请求参数
 * fn Function
 */
export function modifyQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyQuota',
    method: 'post',
    data,
  });
}

/** 发票抬头修改
 * data Object 请求参数
 * fn Function
 */
export function modifyInvoiceTitle(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyInvoiceTitle',
    method: 'post',
    data,
  });
}

/** 开票额度（暂存）信息修改
 * data Object 请求参数
 * fn Function
 */
export function modifyTempQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyTempQuota',
    method: 'post',
    data,
  });
}

/** 开票暂存额度确认
 * data Object 请求参数
 * fn Function
 */
export function confirmTempQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/confirmTempQuota',
    method: 'post',
    data,
  });
}

/** 数据权限新增
 * data Object 请求参数
 * fn Function
 */
export function addDataPermissions(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/addDataPermissions',
    method: 'post',
    data,
  });
}

/** 数据权限修改
 * data Object 请求参数
 * fn Function
 */
export function modifyDataPermissions(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyDataPermissions',
    method: 'post',
    data,
  });
}

/** 发票申请 批量开票
 * data Object 请求参数
 * fn Function
 */
export function issueInvQuotaBatch(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/issueInvQuotaBatch',
    method: 'post',
    data,
  });
}

/** 收入类型枚举
 * data Object 请求参数
 * fn Function
 */
export function queryDataPermissionsDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryDataPermissionsDetail',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 发票抬头详情查询
 * data Object 请求参数
 * fn Function
 */
export function queryInvoiceTitleDetail(data, directReturn) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryInvoiceTitleDetail',
    method: 'post',
    data,
    hideLoading: true,
    directReturn,
  });
}

/** 批量导入
 * data Object 请求参数
 * fn Function
 */
export function importBatchAutoInvoice(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/importBatchAutoInvoice',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 业务类型新增
 * data Object 请求参数
 * fn Function
 */
export function addBizType(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/addBizType',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 业务类型修改
 * data Object 请求参数
 * fn Function
 */
export function modifyBizType(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifyBizType',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 销方信息新增
 * data Object 请求参数
 * fn Function
 */
export function addSeller(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/addSeller',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 销方信息修改
 * data Object 请求参数
 * fn Function
 */
export function modifySeller(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/modifySeller',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 批量导入分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageImportRecordList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageImportRecordList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/** 发票详情
 * data Object 请求参数
 * fn Function
 */
export function queryIvcDetail(data, hideLoading, directReturn) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryIvcDetail',
    method: 'post',
    data,
    hideLoading,
    directReturn,
  });
}

/** 发票红冲
 * data Object 请求参数
 * fn Function
 */
export function issueRedInvoice(data, hideLoading) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/issueRedInvoice',
    method: 'post',
    data,
    hideLoading,
  });
}

/** 发票reopen
 * data Object 请求参数
 * fn Function
 */
export function reissueInvoice(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/reissueInvoice',
    method: 'post',
    data,
  });
}

/** 自动开票配置初始化
 * data Object 请求参数
 * fn Function
 */
export function initAutoInvoiceConfig(data, hideLoading) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/initAutoInvoiceConfig',
    method: 'post',
    data,
    hideLoading,
  });
}

/** 商户类型
 * data Object 请求参数
 * fn Function
 */
export function queryMerType(data, hideLoading) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryMerType',
    method: 'post',
    data,
    hideLoading,
  });
}

/** 判断开票状态
 * data Object 请求参数
 * fn Function
 */
export function queryRelationBillDetail(data, hideLoading) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryRelationBillDetail',
    method: 'post',
    data,
    hideLoading,
  });
}

/** 判断开票状态
 * data Object 请求参数
 * fn Function
 */
export function queryRelationBillCheck(data, hideLoading) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryRelationBillCheck',
    method: 'post',
    data,
    hideLoading,
  });
}

/** 商户渠道商层级分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageMerChannelLevel(data, hideLoading) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageMerChannelLevel',
    method: 'post',
    data,
    hideLoading,
  });
}

/**
 * 开票额度冲销关联
 * data Object 请求参数
 * fn Function
 */
export function reverseRelationalQuota(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/reverseRelationalQuota',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/**
 * 存量发票申请分页查询
 * data Object 请求参数
 * fn Function
 */
export function queryPageStockIssueInvList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryPageStockIssueInvList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/**
 * 审批人查询
 * data Object 请求参数
 * fn Function
 */
export function queryApprovalInfoList(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryApprovalInfoList',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/**
 * 提交
 * data Object 请求参数
 * fn Function
 */
export function applyStockIssue(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/applyStockIssue',
    method: 'post',
    data,
    hideLoading: true,
  });
}

/**
 * 申领详情
 * data Object 请求参数
 * fn Function
 */
export function queryStockIssueInvDetail(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/quotainv/queryStockIssueInvDetail',
    method: 'post',
    data,
    hideLoading: true,
  });
}
