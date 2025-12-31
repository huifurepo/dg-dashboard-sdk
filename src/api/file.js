import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf';

export function getFileUrl(data) {
  return request({
    // url: PRE_CONFIG.SSPC_PRE + '/file/getFileUrl',
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/napi/file/getFileUrl',
    method: 'post',
    data,
  });
}

export function file_url(data) {
  return request({
    // url: PRE_CONFIG.SSPCC_PRE + '/file/url',
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/file/url',
    method: 'post',
    data,
  });
}
