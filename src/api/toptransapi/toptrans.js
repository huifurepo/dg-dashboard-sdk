import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * @description: 查询交易数据
 * @param {object} data
 * @return {promise}
 */
export function queryTransDetail(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/queryConsumDetail',
    method: 'post',
    data,
  });
}

/**
 * @description: 查询交易数据
 * @param {object} data
 * @return {promise}
 */
export function transRefund(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/trans/transRefund',
    method: 'post',
    data,
  });
}

/* 根据huifu_id产品列表查询 */
export function query_mer_product_list(data) {
  return request({
    url: PRE_CONFIG.OPPS_TOP_TRANS_SER_API + '/api/comm/product-list',
    method: 'post',
    data,
  });
}
