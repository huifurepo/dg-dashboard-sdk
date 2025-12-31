import request from '@/utils/request';
import { PRE_CONFIG } from '@/global.conf';

export function file_url(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/mer/file/getFileUrl',
    method: 'post',
    data,
  });
}

/**
 * 获取图片url
 * @returns
 */
export function getFileUrl(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/mer/file/getFileUrl',
    method: 'post',
    data,
  });
}

/**
 * 营业执照OCR识别

 * @returns
 */
export function licenseIdentify(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/common/licenseIdentify',
    method: 'post',
    data,
  });
}

/**
 * 营业执照信息获取

 * @returns
 */
export function queryLicenseInfo(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/common/queryLicenseInfo',
    method: 'post',
    data,
  });
}

/**
 * 身份证OCR识别

 * @returns
 */
export function idCardIdentify(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/common/idCardIdentify',
    method: 'post',
    data,
  });
}

/**
 * 身份证信息获取

 * @returns
 */
export function queryIdCardIdentify(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/common/queryIdCardIdentify',
    method: 'post',
    data,
  });
}

/**
 * 手机号认证
  
 * @returns
 */
export function mobileCheck(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/common/mobileCheck',
    method: 'post',
    data,
  });
}
