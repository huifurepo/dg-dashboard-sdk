import axios from 'axios';
import { MessageBox, Message } from 'element-ui';
// import store from '@/store';
import { getToken, getSysId,resetToken } from '../../src/utils/auth.js';

import { showFullScreenLoading, tryHideFullScreenLoading } from './loading';

// create an axios instance
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests
  timeout: 30 * 1000, // request timeout
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
    'Accept': 'application/json;charset=UTF-8',
    'format': 'json',
    'charset': 'UTF-8',
    'version': '1.0',
  },
});

let customApiName = '';
// request interceptor
service.interceptors.request.use(
  (config) => {
    // 扩展指定接口根据状态码自己展示文案
    if (config.__customApiName__) {
      customApiName = config.__customApiName__;
    }
    // do something before request is sent
    if (getToken('token')) {
      // let each request carry token
      // ['X-Token'] is a custom headers key
      // please modify it according to the actual situation
      config.headers['hf_token'] = getToken('token');
    }
    // 添加BFF API Version，仅针对开发和集成环境
    if (process.env.VUE_APP_CONSOLE_PRINT === 'development' || process.env.VUE_APP_CONSOLE_PRINT === 'staging') {
      const bffAPIVersion = localStorage.getItem('bff-api-version');
      if (bffAPIVersion) {
        config.headers['feature_version'] = bffAPIVersion;
      }
      const ccAPIVersion = localStorage.getItem('cc-api-version');
      if (ccAPIVersion) {
        config.headers['group'] = ccAPIVersion;
      }
    }
    // 集成opps-bffcustmng-ser，生产bff/cust 接口字段都变成驼峰了
    if (config.url.includes(process.env.VUE_APP_OPPS_BFF_SER_API)) {
      config.data['sysId'] = getSysId();
    } else {
      config.data['sys_id'] = getSysId(); //'1';
    }

    // 处理loading标识
    if (config.data.browserLoadingFlag && config.data.browserLoadingFlag === true) {
      showFullScreenLoading();
      delete config.data.browserLoadingFlag;
    }

    return config;
  },
  (error) => {
    // do something with request error
    tryHideFullScreenLoading();
    if (process.env.VUE_APP_CONSOLE_PRINT !== 'production') {
      console.error(error); // for debug
    }
    return Promise.reject(error);
  },
);

// response interceptor
service.interceptors.response.use(
  /**
   * If you want to get http information such as headers or status
   * Please return  response => response
   */

  /**
   * Determine the request status by custom code
   * Here is just an example
   * You can also judge the status by HTTP Status Code
   */
  (response) => {
    tryHideFullScreenLoading();

    const res = response.data;
    const { resp_code, resp_desc } = res;

    // if the custom code is not 20000, it is judged as an error.
    if (resp_code !== '000000') {
      if (resp_code === '900000' || resp_code === 'F01005' || resp_code === 'F03005') {
        return res;
      }
      // 根据特定接口，前端自己处理提示文案
      if (customApiName === 'queryExemptInfo') {
        // 批量余额支付
        return res;
      }
      // 异常校验
      if (resp_code === '999993') {
        MessageBox.confirm('操作超时，请手动刷新页面', '提示', {
          confirmButtonText: '确定',
          type: 'warning',
        });
      } else if (
        resp_code === '999994' ||
        resp_code === '999995' ||
        resp_code === '999996' ||
        resp_code === '999997' ||
        resp_code === '999998'
      ) {
        // to re-login
        MessageBox.confirm('登录超时请重新登录', '提示', {
          confirmButtonText: '重新登录',
          type: 'warning',
          showCancelButton: false,
        })
          .then(() => {
            // store.dispatch('user/resetToken').then(() => {
            //   location.reload();
            // });
            resetToken()
            location.reload();
          })
          .catch((err) => {
            console.log(err);
          });
      } else {
        Message({
          message: resp_desc || '请求异常，请稍后重试',
          type: 'error',
          duration: 5 * 1000,
        });
      }

      return Promise.reject(new Error(resp_code + resp_desc || 'Error'));
    }
    return res;
  },
  (error) => {
    tryHideFullScreenLoading();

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
