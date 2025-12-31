import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';
/**
 * 操作员号重复性校验
 * @param {object} data
 * @return {promise}
 */
export function loginNmExistInsp(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/users/member/loginNmExistInsp',
    method: 'post',
    data,
  });
}

/**
 * 查询商户上级渠道商信息
 * @param {object} data
 * @return {promise}
 */
export function queryMerUpChlInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/queryMerUpChlInfo',
    method: 'post',
    data,
  });
}
// 查询商户计费模式下拉
export function querySubFeeList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/channel/querySubFeeList',
    method: 'post',
    data,
  });
}
