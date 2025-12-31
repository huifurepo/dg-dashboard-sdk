import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf';

export function dc_filelist(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/dc/filelist',
    method: 'post',
    data,
  });
}

export function dc_applyfile(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/api/dc/applyfile',
    method: 'post',
    data,
  });
}

export function queryChnlStateFileList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/napi/queryChnlStateFileList',
    method: 'post',
    data,
  });
}

export function queryPageChnlStateFileList(data) {
  return request({
    url: PRE_CONFIG.TOP_TRANS_API_PRE + '/napi/queryPageChnlStateFileList',
    method: 'post',
    data,
  });
}
