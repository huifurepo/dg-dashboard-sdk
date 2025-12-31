import { queryChannelDetail } from '@/api/bffcustmng/channel.js';

const state = {
  channelDetail: {}, // 商户所属渠道商详情
};

const mutations = {
  SET_CHANNEL_DETAIL: (state, channelDetail) => {
    state.channelDetail = channelDetail;
  },
};

const actions = {
  /**
   * 获取渠道商详情
   * @param {*} commit
   * @param {*} state
   * @return {*}
   */
  getChannelDetail({ commit }, data) {
    return new Promise((resolve, reject) => {
      // 查询商户费率
      const requestData = Object.assign(
        {},
        {
          queryBasePrice: 'Y', // 查询业务底价 传Y时调用计费中心获取底价信息
          custType: 'mer', // 查询业务底价时 对应下级的角色channel:服务商  mer:商户号 user:用户
        },
        data,
      );
      queryChannelDetail(requestData)
        .then((response) => {
          const { data } = response;
          // 存在详情
          if (data) {
            commit('SET_CHANNEL_DETAIL', data);
          }
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  // 移除渠道商详情
  removeChannelDetail({ commit }) {
    return new Promise((resolve) => {
      commit('SET_CHANNEL_DETAIL', {});
      resolve();
    });
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
