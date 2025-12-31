import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf';

/**
 * @description: 查询MCC
 * @param {object} data
 * @return {promise}
 */
export function queryMcc(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMccCategoryList',
    method: 'post',
    data,
  });
}

/**
 * @description: 查询MCC类别
 * @param {object} data
 * @return {promise}
 */
export function querySplitMccCategoryList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/querySplitMccCategoryList',
    method: 'post',
    data,
  });
}
/**
 * @description: 查询
 * @param {object} data
 * @return {promise}
 */
export function querySmallArea(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/querySmallArea',
    method: 'post',
    data,
  });
}
/**
 * @description: 查询MCC
 * @param {object} data
 * @return {promise}
 */
export function bizDict(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/zft/bizDict',
    method: 'post',
    data,
  });
}

/**
 * @description: 事业部/行业大小类列表查询
 * @param {object} data
 * @return {promise}
 */
export function busi_inst(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/busi-inst-list',
    method: 'post',
    data,
  });
}
/**
 * @description: 事业部/行业大小类信息查询
 * @param {object} data
 * @return {promise}
 **/
export function busi_inst_info(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/busi-inst-info',
    method: 'post',
    data,
  });
}
/** 地区列表查询 */
export function comm_arealist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/arealist',
    method: 'post',
    data,
  });
}

/** 银行列表查询 */
export function comm_banklist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/banklist',
    method: 'post',
    data,
  });
}

/**
 * @description: 支行列表查询
 * @param {object} data
 * @return {promise}
 */
export function comm_branchlist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/branchlist',
    method: 'post',
    data,
  });
}
/**
 * @description: 商户经营类目
 * @param {object} data
 * @return {promise}
 */
export function comm_mcclist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/mcclist',
    method: 'post',
    data,
  });
}
