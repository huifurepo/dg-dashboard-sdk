import { queryAreaInfoTree, queryCountryInfoList, queryElecRoleList } from '@/api/bffcustmng/common.js';

const state = {
  areaInfoTree: null, // 地区
  countryInfoList: null,
  electRolesInfoTree: [],
};

const mutations = {
  SET_AREA_INFO_TREE: (state, areaInfoTree) => {
    state.areaInfoTree = areaInfoTree;
  },
  SET_COUNTRY_INFO_LIST: (state, countryInfoList) => {
    state.countryInfoList = countryInfoList;
  },
  SET_ELECT_ROLES_INFO_TREE: (state, electRolesInfoTree) => {
    state.electRolesInfoTree = electRolesInfoTree;
  },
};

const actions = {
  /**
   * 获取地区全量数据
   * @param {*} commit
   * @param {*} state
   * @return {*}
   */
  getAreaInfoTree({ commit }) {
    return new Promise((resolve, reject) => {
      queryAreaInfoTree({})
        .then((response) => {
          const { data } = response;
          // 存在详情
          if (data?.areaInfoList?.length) {
            commit('SET_AREA_INFO_TREE', data?.areaInfoList);
          }
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * 获取国家全量
   * @param {*} commit
   * @param {*} state
   * @return {*}
   */
  getCountryInfoList({ commit }) {
    return new Promise((resolve, reject) => {
      queryCountryInfoList({})
        .then((response) => {
          console.log('-log- queryCountryInfoList~ response:', response);
          const { data } = response;
          // 存在详情
          if (data?.countryInfoList?.length) {
            commit('SET_COUNTRY_INFO_LIST', data?.countryInfoList);
          }
          resolve(data);
        })
        .catch((error) => {
          console.log('-log- ~ error:', error);
          reject(error);
        });
    });
  },
  /**
   * 电子账户场景名称角色类型全量数据查询
   * @param {*} commit
   * @param {*} state
   * @return {*}
   */
  getElectRolesInfoTree({ commit }) {
    return new Promise((resolve, reject) => {
      queryElecRoleList({})
        .then((response) => {
          const { data } = response;
          // 存在详情
          if (data?.elecScenes?.length) {
            commit('SET_ELECT_ROLES_INFO_TREE', data?.elecScenes);
          }
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
