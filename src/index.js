import ElementUI from 'element-ui';
import './styles/index.scss';
import AsyncComputed from 'vue-async-computed';
import HMerchantList from '../packages/merchantList/index';
import HMerchantDetail from '../packages/merchantDetail/index';
import HTradeList from '../packages/tradeInfo/list.js';
import HTradeSummary from '../packages/tradeInfo/summary.js';
import HRevenueDetail from '../packages/tradeInfo/revenue.js';
import HMerRevenue from '../packages/tradeInfo/merRevenue.js';
import HSettleQuery from '../packages/tradeInfo/settleQuery.js';
import HRecordList from '../packages/invoice/recordList.js';
import store from './store';
import moment from 'moment';
import { getSysId, checkPermissionsAuth } from './utils/auth';
import NormalComponents from './components/NormalComponents';
import service from './utils/request';

// 外部链接常量
import URL_EXTERNAL_CONFIG from '@/config/url-external';
// oss链接常量
import URL_OSS_CONFIG from '@/config/url-oss';
import URL_OSS_CONFIG_SPIN from '@/spin-config/url-oss';
import URL_OSS_CONFIG_MERCON from '@/mercon-src/config/url-oss';
import URL_OSS_CONFIG_PARTNERS from '@/partners-src/config/url-oss';
// ID编号
import IDS_CONFIG from '@/config/ids';
// jfile链接常量
import URL_JFILE_CONFIG from '@/config/url-jfile';

// 组件列表
const components = [
  HMerchantList,
  HMerchantDetail,
  HTradeList,
  HTradeSummary,
  HRevenueDetail,
  HMerRevenue,
  HSettleQuery,
  HRecordList,
];
// 安装函数
const install = function (Vue, options = {}) {
  const hfToken = options.hfToken;
  // const failCallBack = options.fail;
  const demoMockFlag = options.demoMockFlag || true;
  // mock数据标记存在，缓存
  if (demoMockFlag) {
    store.commit('user/SET_MOCK_FLAG', demoMockFlag);
  } else {
    // 清空
    store.commit('user/SET_MOCK_FLAG', '');
  }

  // 在 install 阶段设置 axios baseURL
  if (demoMockFlag) {
    service.defaults.baseURL = 'https://mock.apipost.net/mock/506edadff87e000';
  } else {
    service.defaults.baseURL = 'your server';
  }

  //鉴权
  if (!hfToken && !demoMockFlag) {
    store.commit('user/SET_TOKEN', '');
    return;
  } else {
    const localToken = localStorage.getItem('hfToken');
    // 本地与传入的token不一致，刷新store数据
    if (localToken !== hfToken) {
      // 重置channel_huifu_id
      store.commit('user/SET_CHANNEL_HUIFU_ID', '');
    }
    store.commit('user/SET_TOKEN', hfToken);
    // 注册所有 HfElement 组件
    components.forEach((component) => {
      Vue.component(component.name, component);
    });
    Vue.use(AsyncComputed);
    Vue.use(ElementUI, options.elementUI || {});
    // 控台公共组件
    NormalComponents.forEach((component) => {
      Vue.component(component.name, component);
    });
    Vue.prototype.$hfStore = store;
    Vue.prototype.$moment = moment;
    Vue.prototype.$SYS_ID = getSysId();

    // 常量赋值
    Vue.prototype.$URL_OSS_CONFIG = URL_OSS_CONFIG;
    Vue.prototype.$URL_EXTERNAL_CONFIG = URL_EXTERNAL_CONFIG;
    Vue.prototype.$URL_OSS_CONFIG_SPIN = URL_OSS_CONFIG_SPIN;
    Vue.prototype.$URL_OSS_CONFIG_MERCON = URL_OSS_CONFIG_MERCON;
    Vue.prototype.$URL_OSS_CONFIG_PARTNERS = URL_OSS_CONFIG_PARTNERS;
    Vue.prototype.$IDS_CONFIG = IDS_CONFIG;
    Vue.prototype.$URL_JFILE_CONFIG = URL_JFILE_CONFIG;
    // 挂载校验特定用户函数到全局(有校验参数,可校验传参是否在配置文件中)
    Vue.prototype.$checkPermissionsAuth = checkPermissionsAuth;
    // 挂载校验特定用户函数到全局(无校验参数，只校验权限)
    checkPermissionsAuth().then((result) => {
      Vue.prototype.$checkPermissionsAuthWithoutConfig = result;
    });
  }
};
// 自动安装
if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue);
}

export default {
  install,
  HMerchantList,
  HMerchantDetail,
  HTradeList,
  HTradeSummary,
  HRevenueDetail,
  HMerRevenue,
  HSettleQuery,
  HRecordList,
};
