import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf.js';

/**
 * @description: 查询地址名称
 * @param {object} data
 * @return {promise}
 */
export function queryAddressName(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryAreaInfoList',
    method: 'post',
    data,
  });
}

/**
 * @description: 查询地址列表
 * @param {object} data
 * @return {promise}
 */
export function queryAreaList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryAreaList',
    method: 'post',
    data,
  });
}

/**
 * @description: 查询地址
 * @param {object} data
 * @return {promise}
 */
export function queryAreaString(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryAreaString',
    method: 'post',
    data,
  });
}

/**
 * @description: 查询所有地址列表
 * @param {object} data
 * @return {promise}
 */
export function arealistAll(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/arealistAll',
    method: 'post',
    data,
  });
}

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
