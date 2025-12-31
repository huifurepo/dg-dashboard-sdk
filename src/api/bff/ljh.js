import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 乐接活商户税源地配置列表查询
 * @param {object} data
 * @return {promise}
 */
export function queryLjhEntTaxAreaConfList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/queryLjhEntTaxAreaConfList',
    method: 'post',
    data,
  });
}

/**
 * 乐接活合同列表查询
 * @param {object} data
 * @return {promise}
 */
export function queryContractList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/queryContractList',
    method: 'post',
    data,
  });
}

/**
 * 乐接活签约短信发送
 * @param {object} data
 * @return {promise}
 */
export function sendSignUrl(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/sendSignUrl',
    method: 'post',
    data,
  });
}

/**
 * 乐接活合同详情查询
 * @param {object} data
 * @return {promise}
 */
export function queryContractDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/queryContractDetail',
    method: 'post',
    data,
  });
}

/**
 * 乐接活合同创建
 * @param {object} data
 * @return {promise}
 */
export function createContract(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/createContract',
    method: 'post',
    data,
  });
}

/**
 * 乐接活商户详情查询
 * @param {object} data
 * @return {promise}
 */
export function queryLjhEntTaxAreaConfDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/ljh/queryLjhEntTaxAreaConfDetail',
    method: 'post',
    data,
  });
}
