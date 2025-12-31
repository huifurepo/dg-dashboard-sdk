// import { login } from '@/api/user';
import { getInfo } from "@/api/bff/user";
import Vue from "vue";
import {
  getToken,
  removeToken,
  getChannelHuifuId,
  getMerHuifuId,
  getProducts,
} from "../../../src/utils/auth";

const state = {
  token: localStorage.getItem("hfToken") || "",
  name: "",
  avatar: "",
  introduction: "",
  roles: [],
  user_name: "",
  is_third: "",
  products: localStorage.getItem("hfProducts")
    ? JSON.parse(localStorage.getItem("hfProducts"))
    : [],
  menu_lists: [],
  role_tree: [],
  user_id: localStorage.getItem("hf_user_id"),
  channel_huifu_id: localStorage.getItem("channel_huifu_id"),
  mer_huifu_id: localStorage.getItem("mer_huifu_id") || "",
  channel_level: localStorage.getItem("hf_channel_level") || "",
  head_office_flag: "",
  customize_flag: localStorage.getItem("customize_flag") || "",
  uap_user_id: localStorage.getItem("uap_user_id") || "",
  // mock数据标记
  demo_mock_flag: localStorage.getItem("demo_mock_flag") || "",
};

const mutations = {
  SET_TOKEN: (state, token) => {
    localStorage.setItem("hfToken", token);
    state.token = token;
  },
  SET_MOCK_FLAG: (state, flag) => {
    localStorage.setItem("demo_mock_flag", flag);
    state.demo_mock_flag = flag;
  },
  SET_INTRODUCTION: (state, introduction) => {
    state.introduction = introduction;
  },
  SET_NAME: (state, name) => {
    state.name = name;
  },
  SET_AVATAR: (state, avatar) => {
    state.avatar = avatar;
  },
  SET_ROLES: (state, roles) => {
    state.roles = roles;
  },
  SET_MERID: (state, merId) => {
    state.merId = merId;
  },
  SET_ELEMENT: (state, element) => {
    state.element = element;
  },
  SET_PHONE: (state, phone) => {
    state.phone = phone;
  },
  RESET_STATE: (state) => {
    Object.assign(state, state);
  },
  SET_IS_THIRD: (state, is_third) => {
    state.is_third = is_third;
  },
  SET_USER_ID: (state, user_id) => {
    localStorage.setItem("hf_user_id", user_id);
    state.user_id = user_id;
  },
  SET_USER_NAME: (state, user_name) => {
    state.user_name = user_name;
  },
  SET_PRODUCTS: (state, products) => {
    localStorage.setItem("hfProducts", JSON.stringify(products));
    state.products = products;
  },
  SET_CHANNEL_LEVEL: (state, channel_level) => {
    localStorage.setItem("hf_channel_level", channel_level);
    state.channel_level = channel_level;
  },
  SET_CUSTOMIZE_FLAG: (state, customize_flag) => {
    localStorage.setItem("customize_flag", customize_flag);
    state.customize_flag = customize_flag;
  },
  SET_UAP_USER_ID: (state, uap_user_id) => {
    localStorage.setItem("uap_user_id", uap_user_id);
    state.uap_user_id = uap_user_id;
  },
  SET_MENU_LISTS: (state, menu_lists) => {
    state.menu_lists = menu_lists;
  },
  SET_ROLE_TREE: (state, role_tree) => {
    state.role_tree = role_tree;
  },
  SET_CHANNEL_HUIFU_ID: (state, channel_huifu_id) => {
    localStorage.setItem("channel_huifu_id", channel_huifu_id);
    localStorage.setItem("mer_huifu_id", "");
    state.channel_huifu_id = channel_huifu_id;
    state.mer_huifu_id = "";
    state.head_office_flag = "";
  },
  SET_MER_HUIFU_ID: (state, mer_huifu_id) => {
    localStorage.setItem("channel_huifu_id", "");
    localStorage.setItem("mer_huifu_id", mer_huifu_id);
    state.channel_huifu_id = "";
    state.mer_huifu_id = mer_huifu_id;
    state.head_office_flag = "2";
  },
};

const actions = {
  getUserInfo({ commit }) {
    return new Promise((resolve, reject) => {
      getInfo({})
        .then((response) => {
          // 新接口，调用BFF
          const resData = response.data;
          const {
            user_name,
            // mer_full_name,
            // phone,
            // operator_role,
            product_list,
            // market_products,
            user_id,
            // mer_short_name,
            mer_huifu_id,
            channel_huifu_id,
            channel_level,
            // login_type,
            // uap_sub_user_id,
            uap_user_id,
            customize_flag,
            // login_name,
            // gray_flag,
          } = resData;
          // let { menu_lists } = resData;
          // if (menu_lists === undefined || menu_lists === null) {
          //   menu_lists = [];
          // }
          // const role_tree = getRoleTree(menu_lists);
          // commit("SET_MENU_LISTS", menu_lists);
          // commit("SET_ROLE_TREE", role_tree);
          commit("SET_NAME", user_name);
          // commit("SET_FULL_NAME", mer_full_name);
          // commit("SET_PHONE", phone);
          // commit("SET_SHORT_NAME", mer_short_name);
          commit("SET_PRODUCTS", product_list);
          // commit("SET_MARKET_uap_sub_user_idPRODUCTS", market_products);
          commit("SET_USER_ID", user_id);
          // commit("SET_ROLE", operator_role);
          commit("SET_MER_HUIFU_ID", mer_huifu_id);
          commit("SET_CHANNEL_HUIFU_ID", channel_huifu_id);
          commit("SET_CHANNEL_LEVEL", channel_level);
          // commit("SET_UAP_SUB_USER_ID", uap_sub_user_id);
          commit("SET_UAP_USER_ID", uap_user_id);
          // if (login_type === "2") {
          //   commit("SET_IS_THIRD", "1");
          // }
          commit("SET_CUSTOMIZE_FLAG", customize_flag);
          // Vue.prototype.$SYS_ID = ;

          // commit("SET_LOGIN_NAME", login_name);
          // commit("SET_GRAY_FLAG", gray_flag);
          // 新接口，调用BFF
          resolve(response.data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  // user logout
  // eslint-disable-next-line no-unused-vars
  logout({ commit, state, dispatch }) {
    return new Promise((resolve) => {
      commit("SET_TOKEN", "");
      commit("SET_ROLES", []);
      commit("SET_NAME", "");
      removeToken();
      resolve();
    });
  },

  // remove token
  resetToken({ commit }) {
    return new Promise((resolve) => {
      commit("SET_TOKEN", "");
      // eslint-disable-next-line @fone/duplicate
      commit("SET_ROLES", []);
      removeToken();
      resolve();
    });
  },

  // remove token
  setToken({ commit }, token) {
    return new Promise((resolve) => {
      commit("SET_TOKEN", token);
      resolve();
    });
  },
  setChannelId({ commit }, id) {
    return new Promise((resolve) => {
      commit("SET_CHANNEL_HUIFU_ID", id);
      resolve();
    });
  },
  setMerchantId({ commit }, id) {
    return new Promise((resolve) => {
      commit("SET_MER_HUIFU_ID", id);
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
