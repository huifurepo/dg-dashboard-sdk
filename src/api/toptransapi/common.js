import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 地区代码转换文字查询
 * @param {object} data
 * @returns
 */
export function areaToName(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/areastring',
    method: 'post',
    data,
  });
}

/**
 * 所有地区列表查询
 * @param {object} data
 * @returns
 */
export function arealistAll(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/arealistAll',
    method: 'post',
    data,
  });
}
/**
 * @description: 查询系统自定义配置
 * @return {promise<Object>}
 */
export function getSysDefinedConfig(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/getSysDefinedConfig',
    method: 'post',
    data,
  });
}

/**
 * 网银支持的银行列表查询
 * @param {*} data
 * @returns
 */
export function commonOnlineBankList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/onlinebanklist',
    method: 'post',
    data,
  });
}
// 商户/服务商合作产品列表查询
export function busi_auth_product_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/auth-product-list',
    method: 'post',
    data,
  });
}
