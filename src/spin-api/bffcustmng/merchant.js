import request from '../../spin-utils/request';
import { PRE_CONFIG } from '../../global.conf';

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
 * 查询微信直连活动列表
 * @param { Object } data
 * @return { Promise }
 */
export function queryWxZlActivities(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/direct/queryWxZlActivities',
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

/**
 * 总部商户权限方案列表查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryHmauthList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/hmauth/list',
    method: 'post',
    data,
  });
}

/**
 * 总部方案详情查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryHmauthDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/hmauth/detail',
    method: 'post',
    data,
  });
}

/**
 * 总部方案详情查询交集接口
 * @param { Object } data
 * @return { Promise }
 */
export function queryHmauthDetailFilter(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/hmauth/detailWithFilterate',
    method: 'post',
    data,
  });
}

/**
 * 总部商户权限方案新增
 * @param { Object } data
 * @return { Promise }
 */
export function addHmauth(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/hmauth/add',
    method: 'post',
    data,
  });
}

/**
 * 总部商户权限方案修改
 * @param { Object } data
 * @return { Promise }
 */
export function updateHmauth(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/hmauth/update',
    method: 'post',
    data,
  });
}

/**
 * 商户身份切换列表查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryMerchantSwitchLog(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryMerchantSwitchLog',
    method: 'post',
    data,
  });
}

/**
 * 商户身份切换提交
 * @param { Object } data
 * @return { Promise }
 */
export function saveMerchantLevel(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/saveMerchantLevel',
    method: 'post',
    data,
  });
}

/**
 * 外部通道商户账户状态及商户信息查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryMultiMerchantAndAcctInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryMultiMerchantAndAcctInfo',
    method: 'post',
    data,
  });
}

/**
 * 外部通道商户账户状态及商户信息批量查询
 * @param { Object } data
 * @return { Promise }
 */
export function batchMultiMerchantStatusQuery(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/batchMultiMerchantStatus',
    method: 'post',
    data,
  });
}

/**
 * 外部通道商户账户状态及商户信息批量查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryMultiMerchantStatusLogs(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/queryMultiMerchantStatusLogs',
    method: 'post',
    data,
  });
}

/**
 * 外部通道商户华通修改记录查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryHtChangeLogs(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryHtChangeLogs',
    method: 'post',
    data,
  });
}

/**
 * 外部通道-一键同步功能
 * @param { Object } data
 * @return { Promise }
 */
export function syncMultiMerchInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/syncMultiMerchInfo',
    method: 'post',
    data,
  });
}

/**
 * 运营补充材料查询
 * @param { Object } data
 * @return { Promise }
 */
export function queryOperationAdditionalMaterialList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryOperationAdditionalMaterialList',
    method: 'post',
    data,
  });
}

/**
 * 外部通道商户账户状态及商户信息批量查询
 * @param { Object } data
 * @return { Promise }
 */
export function batchDeregisterCloudAcct(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/batchDeregisterCloudAcct',
    method: 'post',
    data,
  });
}

/**
 * 查询云账户 商户列表
 * @param { Object } data
 * @return { Promise }
 */
export function queryClouldAcctMer(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/queryClouldAcctMer',
    method: 'post',
    data,
  });
}

/**
 * 注销账户
 * @param { Object } data
 * @return { Promise }
 */
export function cancelCloudAcct(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/cancelCloudAcct',
    method: 'post',
    data,
  });
}
