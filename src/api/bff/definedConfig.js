import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/** 查询自定义配置 */
export function getDefinedConfig(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/comm/getDefinedConfig',
    method: 'post',
    data,
  });
}

/** 保存自定义配置 */
export function setDefinedConfig(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/comm/setDefinedConfig',
    method: 'post',
    data,
  });
}
