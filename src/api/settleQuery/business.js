import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

export function busi_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/team/list',
    method: 'post',
    data,
  });
}

export function busi_short_list(data) {
  return request({
    url: PRE_CONFIG.VUE_APP_OPPS_BFF_API + '/business/team/short-list',
    method: 'post',
    data,
  });
}

export function busi_add(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/team/add',
    method: 'post',
    data,
  });
}

export function busi_modify(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/team/modify',
    method: 'post',
    data,
  });
}

export function product_list(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/business/product/list',
    method: 'post',
    data,
  });
}

export function product_short_list(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/business/product/short-list',
    method: 'post',
    data,
  });
}

export function product_name_list(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/business/product/name-list',
    method: 'post',
    data,
  });
}

export function product_add(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/product/add',
    method: 'post',
    data,
  });
}

export function product_modify(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/product/modify',
    method: 'post',
    data,
  });
}

export function member_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/teammember/list',
    method: 'post',
    data,
  });
}

export function member_info(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/teammember/search',
    method: 'post',
    data,
  });
}

export function member_add(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/teammember/add',
    method: 'post',
    data,
  });
}

export function member_modify(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/teammember/modify',
    method: 'post',
    data,
  });
}

export function member_delete(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/teammember/delete',
    method: 'post',
    data,
  });
}

export function procmng_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/procmng/list',
    method: 'post',
    data,
  });
}

export function member_short_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/business/teammember/short-search',
    method: 'post',
    data,
  });
}

export function queryMerByLikeSettle(data) {
  return request({
    url: PRE_CONFIG.SETTLE_BFF_PRE + '/trans/queryMerByLike',
    method: 'post',
    data,
  });
}