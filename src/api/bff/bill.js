import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 批量下载电子小票事前统计
 * @param {Object} data
 * @returns
 */
export function preDownBill(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/bill/preDown',
    method: 'post',
    data,
  });
}

/**
 * 批量下载电子小票下载
 * @param {Object} data
 * @returns
 */
export function downBill(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/bill/list/down',
    method: 'post',
    data,
  });
}
