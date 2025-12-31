import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf.js';

/**
 * @description: 查询银行列表
 * @param {object} data
 * @return {promise}
 */
export function queryBankList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryBankList',
    method: 'post',
    data,
  });
}

/**
 * @description: 查询分支列表
 * @param {object} data
 * @return {promise}
 */
export function queryBranchList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryBranchList',
    method: 'post',
    data,
  });
}
