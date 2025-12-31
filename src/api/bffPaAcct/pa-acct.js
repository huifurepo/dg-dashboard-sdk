import request from '../../utils/request';
import { PRE_CONFIG } from '../../global.conf';

/**
 * 商户列表导出账务流水
 * @param {*} data
 * @return {*}
 */
export function acctLogFlowList(data) {
  return request({
    url: PRE_CONFIG.PA_ACCT_BFF_PRE + '/p/acct/download/merInfo/acctLogFlowList',
    method: 'post',
    data,
  });
}

/**
 * 商户列表导出账户余额
 * @param {*} data
 * @return {*}
 */
export function acctInfoFlowList(data) {
  return request({
    url: PRE_CONFIG.PA_ACCT_BFF_PRE + '/p/acct/download/merInfo/acctInfoFlowList',
    method: 'post',
    data,
  });
}

/**
 * 商户列表导出账户余额
 * @param {*} data
 * @return {*}
 */
export function acctHistoryInfoFlowList(data) {
  return request({
    url: PRE_CONFIG.PA_ACCT_BFF_PRE + '/p/acct/download/merInfo/acctHistoryInfoFlowList',
    method: 'post',
    data,
  });
}
