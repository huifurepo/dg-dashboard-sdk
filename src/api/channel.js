import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf.js';

// eslint-disable-next-line @fone/func-annotation
export function queryChannelDetail(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryChannelDetail',
    method: 'post',
    data,
  });
}
// eslint-disable-next-line @fone/func-annotation
export function modifyChannelEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyChannelEntBaseInfo',
    method: 'post',
    data,
  });
}
// eslint-disable-next-line @fone/func-annotation
export function modifyChannelIndvBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyChannelIndvBaseInfo',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function modifyChannelBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyChannelBusiInfo',
    method: 'post',
    data,
  });
}

//直联终端交易渠道类型配置 xuecheng.zhang 2020/07/15
export function addDeviceTransConfig(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/addDeviceTransConfig',
    method: 'post',
    data,
  });
}

//直联支付宝 查询申请状态 xuecheng.zhang 2020/07/15
export function queryApplyOrderStatus(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryApplyOrderStatus',
    method: 'post',
    data,
  });
}

//直联支付宝 应用授权URL拼接 xuecheng.zhang 2020/07/15
export function genAliAppAuthUrl(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/genAliAppAuthUrl',
    method: 'post',
    data,
  });
}

//直联支付宝 申请当面付代签约 xuecheng.zhang 2020/07/15
export function applyFaceToFaceSign(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/applyFaceToFaceSign',
    method: 'post',
    data,
  });
}

//直联支付宝 商户交易渠道配置列表 xuecheng.zhang 2020/07/15
export function queryDeviceTransBusiConfigList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryDeviceTransBusiConfigList',
    method: 'post',
    data,
  });
}

//直联支付宝 支付宝直连页面路由 xuecheng.zhang 2020/07/15
export function queryAliDirectRouterInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryAliDirectRouterInfo',
    method: 'post',
    data,
  });
}

//直联支付宝 申请单详情 xuecheng.zhang 2020/07/15
export function queryDirectAliSignApplyInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryDirectAliSignApplyInfo',
    method: 'post',
    data,
  });
}

//直联支付宝 申请单列表 xuecheng.zhang 2020/07/15
export function queryDirectAliSignApplyList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryDirectAliSignApplyList',
    method: 'post',
    data,
  });
}

//直联支付宝 当面付代签约查询 xuecheng.zhang 2020/07/15
export function queryApplyFaceToFaceSign(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryApplyFaceToFaceSign',
    method: 'post',
    data,
  });
}

//渠道商列表查询 xuecheng.zhang 2020/08/27
export function queryChannelList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryChannelList',
    method: 'post',
    data,
  });
}

//获取代理商的产品 xuecheng.zhang 2020/08/27
export function queryMerProductList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMerProductList',
    method: 'post',
    data,
  });
}

//代理商注册-业务信息 xuecheng.zhang 2020/08/31
export function regChannelBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regChannelBusiInfo',
    method: 'post',
    data,
  });
}

//代理商注册--基本信息-企业信息 xuecheng.zhang 2020/08/31
export function regChannelEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regChannelEntBaseInfo',
    method: 'post',
    data,
  });
}
//代理商注册--基本信息-个人信息 xuecheng.zhang 2020/08/31
export function regChannelIndvBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regChannelIndvBaseInfo',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function querySubChannelList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/querySubChannelList',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryAgentList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryAgentList',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryChannelLevel(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryChannelLevel',
    method: 'post',
    data,
  });
}
//重置密码
export function commonResetPwdAndSendSMS(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auth/commonResetPwdAndSendSMS',
    method: 'post',
    data,
  });
}
//线上开通状态查询
export function queryOpenInf(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/online/openInf',
    method: 'post',
    data,
  });
}
//线上开通
export function openMerchant(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/online/open',
    method: 'post',
    data,
  });
}

//校验线上支付底价费率
export function checkOnlinePayFloorFee(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/checkOnlinePayFloorFee',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function channel_ecms_template_conf(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/channel/elec-template/conf',
    method: 'post',
    data,
  });
}

/**
 * 渠道商电子协议模板配置查询
 * @param {object} data
 * @returns Promise
 */
export function channel_ecms_template_info(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/channel/elec-template',
    method: 'post',
    data,
  });
}

//配置费率模板
export function configFeeTemplate(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/channel/configFeeTemplate',
    method: 'post',
    data,
  });
}

//查询费率模板
export function queryFeeTemplate(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/channel/queryFeeTemplate',
    method: 'post',
    data,
  });
}
