import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';
import store from '@/store'; // 此处是给kyc保存草稿箱、入驻、入驻变更提供的上级服务商号和材料免除传的渠道商/平台商户号一致
// 此处是给kyc保存草稿箱、入驻、入驻变更提供的上级服务商号和材料免除传的渠道商/平台商户号一致
const operatorHuifuId = store.getters.mer_huifu_id || store.getters.channel_huifu_id;

/**
 * 商户退出地区判断
 * @param {object} data
 * @return {promise}
 */
export function queryExitArea(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryExitArea',
    method: 'post',
    data,
  });
}

/**
 * 查询商户详细信息
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerchantDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/detail',
    method: 'post',
    data,
  });
}

/**
 * 查询商户允許分账方
 * @param { Object } data
 * @return { Promise }
 */
export function queryAllowSplit(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryAllowSplit',
    method: 'post',
    data,
  });
}

/**
 * 查询商户配置权限
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerchantAuthAndPrice(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryMerchantAuthAndPrice',
    method: 'post',
    data,
  });
}

/**
 * 设置商户配置权限
 * @param { Object } data
 * @return { Promise }
 */
export function addMerchantAuthAndPrice(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/addMerchantAuthAndPrice',
    method: 'post',
    data: { operatorHuifuId, ...data },
  });
}

/**
 * 可扩业务查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryExpandableBusiInfos(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryExpandableBusiInfos',
    method: 'post',
    data,
  });
}

/**
 * 商户入驻变更
 * @param { Object } data
 * @return { Promise }
 */
export function modifyMerBusInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/modify',
    method: 'post',
    data: { operatorHuifuId, ...data },
  });
}

/**
 * 电子协议重发
 * @param { Object } data
 * @return { Promise }
 */
export function contractRepeat(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/contractRepeat',
    method: 'post',
    data,
  });
}

/**
 * 服务商查询下属直属商户信息查询（统一查询平台数据）
 * @param { Object } data
 * @return { Promise }
 */
export function queryDirectMerchant(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/direct-mer',
    method: 'post',
    data,
  });
}

/**
 * 平台商户查询下属直属商户信息查询（统一查询平台数据）
 * @param { Object } data
 * @return { Promise }
 */
export function queryDirectMerForPlatform(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/direct-mer-for-platform',
    method: 'post',
    data,
  });
}

/**
 * 材料免除白名单配置查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryExemptInfo(data) {
  return request({
    // url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/exempt/queryExemptInfo', // 历史接口
    url: PRE_CONFIG.SSP_SUPPORT_API + '/exempt/queryExemptInfo',
    method: 'post',
    data,
  });
}

/**
 * 材料免除白名单配置及材料后补配置查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryExemptAndSupplement(data) {
  return request({
    // url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/exempt/queryExemptInfo', // 历史接口
    url: PRE_CONFIG.SSP_SUPPORT_API + '/exempt/queryExemptAndFilsInfo',
    method: 'post',
    data,
  });
}

/**
 * 查询商户/账户名称
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerAcctInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryMerAcctInfo',
    method: 'post',
    data,
  });
}

/**
 * @description: 账户列表查询(基本户、现金户、充值户)
 * @param {*} data
 * @return {*}
 */
export function queryAcctInfoList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryAcctInfoList',
    method: 'post',
    data,
  });
}

/*
 * 调用realme接口校验商户四要素
 * @param {object} data
 * @return {promise}
 */
export function checkFourFactor(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/checkCardAndIDInfo',
    method: 'post',
    data,
  });
}

/*
 * 调用接口判断全域资金云账户是否可关闭
 * @param {object} data
 * @return {promise}
 */
export function closeOutOrderConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/closeOutOrderConfig',
    method: 'post',
    data,
  });
}

/*
 * 开通微信直连配置
 * @param {object} data
 * @return {promise}
 */
export function openWxDirect(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/openWxDirect',
    method: 'post',
    data,
  });
}

/*
 * 查询微信直连配置详情
 * @param {object} data
 * @return {promise}
 */
export function queryWxDirect(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryWxDirect',
    method: 'post',
    data,
  });
}

/*
 * 开通支付宝直连配置
 * @param {object} data
 * @return {promise}
 */
export function openAliDirect(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/openAliDirect',
    method: 'post',
    data,
  });
}

/*
 * 查询支付宝直连配置详情
 * @param {object} data
 * @return {promise}
 */
export function queryAliDirect(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryAliDirect',
    method: 'post',
    data,
  });
}

/*
 * 查询AT类目信息
 * @param {object} data
 * @return {promise}
 */
export function queryAtCategory(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryAtCategory',
    method: 'post',
    data,
  });
}

/*
 * 配置子商户品牌名称
 * @param {object} data
 * @return {promise}
 */
export function setBrandName(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/brand/config/brandName',
    method: 'post',
    data,
  });
}

/*
 * 查询平台商户ID
 * @param {object} data
 * @return {promise}
 */
export function queryPlatFormHuifuId(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/common/queryPlatFormHuifuId',
    method: 'post',
    data,
  });
}

/**
 * 商户批量进件任务列表查询
 * @param {*} data
 * @return {*}
 */
export function queryBatchTaskList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/batch/task/list',
    method: 'post',
    data,
  });
}

/**
 * 批量任务列表查询(运营控台)
 * @param {*} data
 * @return {*}
 */
export function queryBatchTaskListForOperation(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/batch/task/list_for_operation',
    method: 'post',
    data,
  });
}

/**
 * 批处理结果文件下载（有异步业务的需要查询业务状态后重新生成结果文件--交易路由变更）
 * @param {*} data
 * @return {*}
 */
export function getBatchResultFileUrl(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/batch/task/result',
    method: 'post',
    data,
  });
}

/**
 * 商户批量进件任务删除
 * @param {*} data
 * @return {*}
 */
export function deleteBatchTask(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/batch/task/delete',
    method: 'post',
    data,
  });
}

/*
 * 查看商户所属关系
 * @param {object} data
 * @return {promise}
 */
export function queryMerLevelList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/merLevelList',
    method: 'post',
    data,
  });
}

/**
 * 商户批量进件任务创建
 * @param {*} data
 * @return {*}
 */
export function createBatchTask(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/batch/task/new',
    method: 'post',
    data,
  });
}

/*
 * 查询商户列表-服务商控台用（统一查询数据中心）
 * @param {object} data
 * @return {promise}
 */
export function queryMerchantList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/datacenter-mer-list',
    method: 'post',
    data,
  });
}

/**
 * 商户批量进件任务提交执行
 * @param {*} data
 * @return {*}
 */
export function submitBatchTask(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/batch/task/submit',
    method: 'post',
    data,
  });
}

/*
 * 查询商户列表-服务商控台用（统一查询数据中心）
 * @param {object} data
 * @return {promise}
 */
export function queryReusedMerAuthStat(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryReusedMerAuthStat',
    method: 'post',
    data,
  });
}

/*
 * 电子账户解绑
 * @param {object} data
 * @return {promise}
 */
export function elecCardUnBind(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/elecCardUnBind',
    method: 'post',
    data,
  });
}

/*
 * 获取签约方式
 * @param {object} data
 * @return {promise}
 */
export function getsignatory(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/queryGateSigningMode',
    method: 'post',
    data,
  });
}
/*
 * 商户补报备处理
 * @param {object} data
 * @return {promise}
 */
export function doModifyMerSign(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/doModifyMerSign',
    method: 'post',
    data,
  });
}

/*
 * 修改支付宝商户等级
 * @param {object} data
 * @return {promise}
 */
export function modifyMerAliLeve(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/modifyMerAliLeve',
    method: 'post',
    data,
  });
}

/**
 * 查询绑卡权限配置列表
 * @param {object} data
 * @return {*}
 */
export function queryBindCardAuthList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryBindCardAuthList',
    method: 'post',
    data,
  });
}
/**
 * 配置绑卡权限
 * @param {object} data
 * @return {*}
 */
export function confBindCardAuth(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/confBindCardAuth',
    method: 'post',
    data,
  });
}

/**
 * 后补协议比对
 * @param {*} data
 * @returns
 */
export function queryMerFilsInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/queryMerFilsInfo',
    method: 'post',
    data,
  });
}
/**
 * 提交商户先进后补
 * @param {*} data
 * @returns
 */
export function submitMerFils(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/submitMerFils',
    method: 'post',
    data,
  });
}
/**
 * 商户批量进件继续执行
 * @param {*} data
 * @returns
 */
export function continueExecute(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/batch/task/continueExecute',
    method: 'post',
    data,
  });
}
/**
 * 始商户（同法人证件号码）支付宝加白申请情况查询
 * @param {*} data
 * @returns
 */
export function queryAliWhiteApplyInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/queryAliWhiteApplyInfo',
    method: 'post',
    data,
  });
}

/**
 * 查询防止申请列表
 *
 * @param {Object} data 请求参数
 * @returns {Promise<any>} 返回请求结果
 */
export function queryPreventAuthConfigList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/at/prevent/queryAuthConfigList',
    method: 'post',
    data,
  });
}

/**
 * 发送防篡改认证配置请求
 *
 * @param data 配置数据
 * @returns Promise<void> 返回Promise对象
 */
export function postPreventAuthConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/at/prevent/authConfig',
    method: 'post',
    data,
  });
}

/**
 * 获取预防认证申请列表
 *
 * 该函数通过发送POST请求到预防认证管理服务接口，查询预防认证的申请列表
 * 主要用于在前端界面上展示预防认证的申请信息
 *
 * @param {Object} data - 请求体数据，包含查询预防认证申请列表所需的参数
 * @returns {Promise} - 返回一个Promise对象，包含请求结果
 */
export function getPreventAuthApplyList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/at/prevent/queryApplyList',
    method: 'post',
    data,
  });
}

/**
 * 提交预防认证申请
 *
 * 该函数通过POST请求提交预防认证申请到指定的API接口
 * 主要用于在预防认证系统中提交用户的认证申请，包含用户的相关数据
 *
 * @param {Object} data - 提交申请所需的数据对象，包含用户的各种信息和申请详情
 * @returns {Promise} 返回一个Promise对象，表示异步操作的结果
 *
 * 注意：该函数依赖于外部的request函数实现网络请求，以及PRE_CONFIG对象中的API配置
 */
export function postPreventAuthApply(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/at/prevent/apply',
    method: 'post',
    data,
  });
}

/**
 * 查询预防失败日志列表
 *
 * 该函数用于请求查询预防措施失败的日志列表通过POST请求发送到指定的API端点
 * 主要用途是对预防措施的执行效果进行监控和分析提供数据支持
 *
 * @param {Object} data - 请求失败日志列表的数据对象
 * @returns {Promise} - 返回一个Promise对象，代表发送的HTTP请求
 */
export function queryPreventFailLog(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/at/prevent/queryFailLogList',
    method: 'post',
    data,
  });
}
/**
 * 多通道结算配置查询
 * @param {*} data
 * @returns
 */
export function queryMultiSettleConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/queryMultiSettleConfig',
    method: 'post',
    data,
  });
}

/**
 * 多通道结算配置查询
 * @param {*} data
 * @returns
 */
export function modifyMultiSettleConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/modifyMultiSettleConfig',
    method: 'post',
    data,
  });
}

/**
 * 查询银联商户详情
 * @param {*} data
 * @returns
 */
export function queryUnionMerList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/queryUnionMerList',
    method: 'post',
    data,
  });
}

/**
 * 查询商户复开申请列表
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerReplyApplicationInfoList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryMerReplyApplicationInfoList',
    method: 'post',
    data,
  });
}

/**
 * 商户复开申请详情
 * @param { Object } data
 * @return { Promise }
 */
export function detailMerReplyApplicationInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/detailMerReplyApplicationInfo',
    method: 'post',
    data,
  });
}

/**
 * 商户复开原因
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerReplyApplicationSwitch(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryMerReplyApplicationSwitch',
    method: 'post',
    data,
  });
}

/**
 * 保存复开申请信息
 * @param { Object } data
 * @return { Promise }
 */
export function addMerReplyApplicationInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/addMerReplyApplicationInfo',
    method: 'post',
    data,
  });
}
