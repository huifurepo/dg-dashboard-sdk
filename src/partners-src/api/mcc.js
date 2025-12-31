import request from './utils/request';
import { PRE_CONFIG } from '../../global.conf';

export function queryMcc(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMccCategoryList',
    method: 'post',
    data,
  });
}

export function querySplitMccCategoryList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/querySplitMccCategoryList',
    method: 'post',
    data,
  });
}

export function querySmallArea(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/querySmallArea',
    method: 'post',
    data,
  });
}

export function bizDict(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/zft/bizDict',
    method: 'post',
    data,
  });
}

// 事业部/行业大小类列表查询
export function busi_inst(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/busi-inst-list',
    method: 'post',
    data,
  });
}

// 事业部/行业大小类信息查询
export function busi_inst_info(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/busi-inst-info',
    method: 'post',
    data,
  });
}

/** 地区列表查询 */
export function comm_arealist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/arealist',
    method: 'post',
    data,
  });
}

/** 银行列表查询 */
export function comm_banklist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/banklist',
    method: 'post',
    data,
  });
}

/** 支行列表查询 */
export function comm_branchlist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/branchlist',
    method: 'post',
    data,
  });
}

/** 商户经营类目 */
export function comm_mcclist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/mcclist',
    method: 'post',
    data,
  });
}
