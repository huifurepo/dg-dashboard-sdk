import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';
/**
 * 获取文件URL
 * @param {object} data
 * @return {promise}
 */
export function getFileUrl(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/file/getFileUrl',
    method: 'post',
    data,
  });
}
