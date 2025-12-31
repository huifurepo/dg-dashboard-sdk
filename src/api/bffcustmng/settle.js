import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';
import store from '@/store'; // 此处是给kyc保存草稿箱、入驻、入驻变更提供的上级服务商号和材料免除传的渠道商/平台商户号一致

// 此处是给kyc保存草稿箱、入驻、入驻变更提供的上级服务商号和材料免除传的渠道商/平台商户号一致
// const { channel_huifu_id, mer_huifu_id } = store.getters;
// const operatorHuifuId = mer_huifu_id || channel_huifu_id;
const operatorHuifuId = store.getters.mer_huifu_id || store.getters.channel_huifu_id;

/**
 * 已绑定银行卡列表查询
 * @param {object} data
 * @return {promise}
 */
export function queryBindBankList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/queryBindBankList',
    method: 'post',
    data,
  });
}

/**
 * 新增银行卡/编辑银行卡
 * @param {object} data
 * @return {promise}
 */
export function bindCardForCardMng(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/bindCardForCardMng',
    method: 'post',
    data: { operatorHuifuId, ...data },
  });
}

/**
 * 结算账户变更结算卡
 * @param {object} data
 * @return {promise}
 */
export function changeSettleCard(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/changeSettleCard',
    method: 'post',
    data: { operatorHuifuId, ...data },
  });
}

/**
 * 新增结算卡
 * @param {object} data
 * @return {promise}
 */
export function bindCardForSettleCfg(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/bindCardForSettleCfg',
    method: 'post',
    data: { operatorHuifuId, ...data },
  });
}

/**
 * 变更结算人校验：短信发送
 * @param {object} data
 * @return {promise}
 */
export function sendSms(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/sendSms',
    method: 'post',
    data,
  });
}

/**
 * 变更结算人提交
 * @param {object} data
 * @return {promise}
 */
export function changeSettleConfig(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/changeSettleConfig',
    method: 'post',
    data: { operatorHuifuId, ...data },
  });
}

/**
 * 是否存在未完成的结算人变更申请
 * @param {object} data
 * @return {promise}
 */
export function changeSettleRecord(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/isExistsUnfinishedRecord',
    method: 'post',
    data,
  });
}

/**
 * 意愿核实短信连接重新发送
 * @param {object} data
 * @return {promise}
 */
export function changeSettleResendSms(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/resendSettlementCertifUrl',
    method: 'post',
    data,
  });
}

/**
 * 意愿核实撤销接口
 * @param {object} data
 * @return {promise}
 */
export function cancelSettleCertif(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/cannelSettlementCertifInfo',
    method: 'post',
    data,
  });
}

/**
 * 意愿核实变更记录
 * @param {object} data
 * @return {promise}
 */
export function queryChangeLogList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/queryChangeLogList',
    method: 'post',
    data,
  });
}

/**
 * 解绑银行卡
 * @param {object} data
 * @return {promise}
 */
export function unbindcashcard(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/settle/config/unbindcashcard',
    method: 'post',
    data,
  });
}
