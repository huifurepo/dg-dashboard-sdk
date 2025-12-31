import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf';

// eslint-disable-next-line @fone/func-annotation
export function login(data) {
  // return request({
  //   url: '/my/login',
  //   method: 'post',
  //   data,
  // });
  return new Promise((resolve, reject) => {
    console.log(data);
    const { loginName, password } = data;
    // eslint-disable-next-line @fone/if-annotation
    if (loginName && password) {
      resolve({ data: { token: 'topConsole' } });
    } else {
      // eslint-disable-next-line prefer-promise-reject-errors
      reject('error');
    }
  });
}



export function logout() {
  return request({
    url: '/my/logout',
    method: 'get',
  });
}

/** 商户自主注册手机验证码生成 */
export function mrSmsSend(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/auth/mrSmsSend',
    method: 'post',
    data,
  });
}
