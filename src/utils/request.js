import axios from 'axios';
import { Message } from 'element-ui';
import { getToken } from './auth';
import { showFullScreenLoading, tryHideFullScreenLoading } from './loading'; //
const service = axios.create({
  // apifox : "https://m1.apifoxmock.com/m1/7110862-6833332-default"
  // apipost : "https://mock.apipost.net/mock/506edadff87e000"
  timeout: 30 * 1000, // request timeout
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
    Accept: 'application/json;charset=UTF-8',
    format: 'json',
    charset: 'UTF-8',
    version: '1.0',
  },
});

// request interceptor
service.interceptors.request.use(
  (config) => {
    if (getToken()) {
      config.headers['hf_token'] = getToken();
    }

    // 处理loading标识
    if (config.data.browserLoadingFlag && config.data.browserLoadingFlag === true) {
      showFullScreenLoading();
      delete config.data.browserLoadingFlag;
    }

    return config;
  },
  (error) => {
    tryHideFullScreenLoading();
    // 非生产环境
    if (process.env.VUE_APP_CONSOLE_PRINT !== 'production') {
      console.error(error); // for debug
    }
    return Promise.reject(error);
  },
);

// response interceptor
service.interceptors.response.use(
  (response) => {
    tryHideFullScreenLoading();
    const res = response.data;
    const { resp_code, resp_desc } = res;
    const config = typeof response.config.data === 'string' ? JSON.parse(response.config.data) : response.config.data;
    // if the custom code is not 20000, it is judged as an error.
    if (resp_code !== '000000') {
      // 正常校验
      // 正常返回码集合
      const correctCode = [
        '900000',
        '800000',
        '6600014',
        'BF0999',
        '500058',
        '500059',
        'F03005',
        'F01005',
        '300011',
        '900000',
        '800000',
        '6600014',
        'BF0999',
        '500058',
        '500059',
        'F03005',
        'F01005',
        '300011',
        'SUP999',
        '000010',
        'SSPM000017',
        'SSPM000018',
        'SSPM000101',
        'SSPM000102',
        'SSPM000103',
        'SSPM000104',
      ];
      if (correctCode.includes(resp_code) || (config && config.continue) || response?.config?.continue) {
        // config参数定义continue: true 时，直接返回
        return res;
      }
      Message({
        message: resp_desc || '请求异常，请稍后重试',
        type: 'error',
        duration: 5 * 1000,
      });
      return Promise.reject(new Error(resp_code + resp_desc || 'Error'));
    }
    return res;
  },
  (error) => {
    tryHideFullScreenLoading();
    // 非生产环境
    if (process.env.VUE_APP_CONSOLE_PRINT !== 'production') {
      console.error(error); // for debug
    }

    Message({
      message: error.message,
      type: 'error',
      duration: 5 * 1000,
    });
    return Promise.reject(error);
  },
);

export default service;
