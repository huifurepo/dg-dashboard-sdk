import axios from 'axios';
import { MessageBox, Message, Loading } from 'element-ui';
// import store from '@/store';
import { getToken, getSysId, resetToken } from '../../../../src/utils/auth';
import { showFullScreenLoading, tryHideFullScreenLoading } from './loading';

// create an axios instance
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests
  timeout: 30 * 1000, // request timeout
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
    Accept: 'application/json;charset=UTF-8',
    format: 'json',
    charset: 'UTF-8',
    version: '1.0',
  },
});

let loadingInstance = null;
// request interceptor
service.interceptors.request.use(
  (config) => {
    // do something before request is sent
    if (config.url.indexOf('/auth/queryQrCodeState') === '-1') {
      // 扫码轮询的时候 不渲染遮罩层
      loadingInstance = Loading.service({ fullscreen: true, background: 'rgba(0, 0, 0, 0.2)' });
    }
    if (getToken()) {
      config.headers['hf_Token'] = getToken('token');
    }
    if (getToken('remark')) {
      config.headers['remarks'] = getToken('remark');
    }
    if (getToken('app_id')) {
      config.headers['app_id'] = getToken('app_id');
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

    config.data['sys_id'] = getSysId(); //2-服务商
    config.data['sysId'] = getSysId(); //2-服务商-KYC接口 驼峰

    //处理loading标识
    if (config.data.data) {
      const dataObj = JSON.parse(config.data.data);
      // console.log(config.url, dataObj)
      if (dataObj.browserLoadingFlag && dataObj.browserLoadingFlag === true) {
        showFullScreenLoading();
        delete dataObj.browserLoadingFlag;
        config.data.data = JSON.stringify(dataObj);
      }
    }

    return config;
  },
  (error) => {
    tryHideFullScreenLoading();
    loadingInstance.close();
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

    if (response.config.url.indexOf('/auth/queryQrCodeState') === '-1') {
      loadingInstance.close();
    }

    const res = response.data;

    const { resp_code, resp_desc } = res;

    //判断参数是不是字符串类型，如果是再做JSON解析
    const config = typeof response.config.data === 'string' ? JSON.parse(response.config.data) : response.config.data;

    // if the custom code is not 20000, it is judged as an error.
    if (resp_code !== '000000') {
      // 正常校验
      // 正常返回码集合
      const correctCode = ['900000', '800000', '6600014', 'BF0999', '500058', '500059', 'F01005', 'F03005'];
      if (correctCode.includes(resp_code) || (config && config.continue) || response?.config?.continue) {
        // config参数定义continue: true 时，直接返回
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
            resetToken('Token');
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
