import Vue from 'vue';
import Vuex from 'vuex';
import getters from './getters';

// 手动导入所有store模块（rollup兼容）
import user from './modules/user';
import main from './modules/main';
import config from './modules/config';
import channel from './modules/channel';
import areaInfo from './modules/areaInfo';

Vue.use(Vuex);

// 手动注册所有模块
const modules = {
  user,
  main,
  config,
  channel,
  areaInfo
};

const store = new Vuex.Store({
  modules,
  getters,
});

export default store;
