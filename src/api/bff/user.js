import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

export function login(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auth/login',
    method: 'post',
    data,
  });
}

export function getSSO(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auth/ssosite',
    method: 'post',
    data,
  });
}

export function getInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/info',
    method: 'post',
    data,
  });
}

export function logout(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auth/logout',
    method: 'post',
    data,
  });
}

/**
 *重置密码
 */
export function commonResetPwd(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/operatorResetPwd',
    method: 'post',
    data,
  });
}

/**
 *登录账户角色权限查询
 */
export function authExternalQueryUserList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/commonQueryRoleListAll',
    method: 'post',
    data,
  });
}

/**
 *服务商登录用户详细信息查询
 */
export function externalQueryUserDetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/extuserdetail',
    method: 'post',
    data,
  });
}

/**
 *服务商登录用户新增or修改
 */
export function externalCommonSaveUser(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auth/externalCommonSaveUser',
    method: 'post',
    data,
  });
}

/**
 * 操作员信息保存
 * @param {*} data
 * @return {*}
 */
export function updateUser(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/extsaveuser',
    method: 'post',
    data,
  });
}

/**
 * 操作员详细信息查询
 * @param {*} data
 * @return {*}
 */
export function extuserdetail(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/extuserdetail',
    method: 'post',
    data,
  });
}

/** 商户自主注册手机验证码生成 */
export function mrSmsSend(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/smsSendCode',
    method: 'post',
    data,
  });
}

/** 商户控台自主注册 */
export function merchantRegister(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/merchantRegister',
    method: 'post',
    data,
  });
}

/**
 * 忘记密码 - 校验服务商商户登录账户是否存在
 */
export function forgetExternalUserIsExist(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/forgetExternalUserIsExist',
    method: 'post',
    data,
  });
}

/**
 * 强制更新密码
 */
export function commonForceUpdatePwd(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/commonForceUpdatePwd',
    method: 'post',
    data,
  });
}

/**
 * 发送短信
 */
export function commonSendSms(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/sendVerifyCode',
    method: 'post',
    data,
  });
}

/**
 * 忘记密码 - 发送短信
 */
export function forgetCommonSendSms(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/forget/sendForgetCode',
    method: 'post',
    data,
  });
}

/**
 * 忘记密码 - 找回密码
 */
export function forgetExternalRetrievePwd(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/forget/forgetExternalRetrievePwd',
    method: 'post',
    data,
  });
}

/** 控台验证码初始化 */
export function auth_getAuthTicket(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/getAuthTicket',
    method: 'post',
    data,
  });
}

/** 登录(控台验证码版) */
export function auth_verCodeLogin(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/verCodeLogin',
    method: 'post',
    data,
  });
}

/** 自定义配置 */
export function getConfig(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/getDefinedConfig',
    method: 'post',
    data,
  });
}

export function setConfig(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/setDefinedConfig',
    method: 'post',
    data,
  });
}

/**
 * 发送手机验证码
 */
export function smsCodeSend(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/smsSendCode',
    method: 'post',
    data,
  });
}

/**
 * 手机号登录
 */
export function doPhoneLogin(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/login',
    method: 'post',
    data,
  });
}

/**
 * 获取子帐户列表
 */
export function getSwitchUser(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/subUserList',
    method: 'post',
    data,
  });
}

/**
 * 获取子帐户列表
 */
export function switchUser(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/switch_login',
    method: 'post',
    data,
  });
}

/**
 * 发送变更手机号验证码
 */
export function sendTelVerifyCode(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/sendUpdPhoneVerifyCode',
    method: 'post',
    data,
  });
}

/**
 * 修改操作员开发者子用户手机号
 */
export function updateSubUserPhone(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/updateSubUserPhone',
    method: 'post',
    data,
  });
}

/**
 * 修改操作员开发者用户手机号
 */
export function updateUserPhone(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/updateUserPhone',
    method: 'post',
    data,
  });
}
/**
 * 刷新token
 * @param {Object} data
 * @return
 */
export function getNewToken(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/refresh',
    method: 'post',
    data,
  });
}
/**
 * 登出
 * @param {Object} data
 * @return
 */
export function bffLogout(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/sso/logout',
    method: 'post',
    data,
  });
}
