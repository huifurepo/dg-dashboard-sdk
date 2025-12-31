import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';
/**
 * 渠道商详情查询
 * @param {object} data
 * @return {promise}
 */
export function queryChannelDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/channel/queryChannelDetail',
    method: 'post',
    data,
  });
}
