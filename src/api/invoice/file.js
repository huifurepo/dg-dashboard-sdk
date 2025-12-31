import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

export function getFileUrl(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/file/url',
    method: 'post',
    data,
  });
}

export function file_url(data) {
  return request({
    url: PRE_CONFIG.UD_GENERALBFF_API_PRE + '/api/file/url',
    method: 'post',
    data,
  });
}
