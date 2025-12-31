import store from "@/store";
import axios from "axios";
import { cloneDeep, isArray, remove } from "lodash-es";
import Vue from "vue";

export const getToken = () => {
  return localStorage.getItem("hfToken") || "";
};

export const resetToken = () => localStorage.setItem("hfToken", "");
export const removeToken = () => localStorage.setItem("hfToken", "");
export const setToken = (token) => localStorage.setItem("hfToken", token);

export const getSysId = () => {
  return localStorage.getItem("sysId") || "2";
};
export const getChannelLevel = () => {
  return localStorage.getItem("channel_level") || "";
};

export const getProducts = () => {
  return localStorage.getItem("products") || [];
};

export const getUserId = () => {
  return localStorage.getItem("userId") || "";
};

export const getChannelHuifuId = () => {
  return localStorage.getItem("channel_huifu_id") || "";
};

export const getMerHuifuId = () => {
  return localStorage.getItem("mer_huifu_id") || "";
};

export const getChannelDetail = () => {
  return localStorage.getItem("channelDetail") || {};
};

export const setMerId = (merId) => {
  return localStorage.setItem("mer_huifu_id", merId);
};

/**
 * 根据当前url地址和特定的用户信息来判断组件展示权限
 * @param { Array } configData
 * @param { String } propName
 */
export const checkPermissionsAuth = async function (
  configData,
  propName = "prop"
) {
  let checkResult = true;
  // 获取特定用户信息状态
  const customizeFlag = store.getters.customize_flag;
  // 处理列表数据
  let handleConfig = function (permissionsAuthConfig) {
    // 处理列表展示项
    if (isArray(configData) && configData.length) {
      const routePath = Vue.prototype.$route.path || "";
      const configKey = routePath.substring(1, routePath.length);
      const permissionsConfig = permissionsAuthConfig[configKey];
      // 读取对应的配置项
      if (permissionsConfig) {
        const cloneConfigData = cloneDeep(configData);
        cloneConfigData.forEach((item) => {
          const itemProp = item[propName];
          // 查找是否存在配置项中
          if (itemProp && !permissionsConfig.includes(itemProp)) {
            const delProp = {};
            delProp[propName] = itemProp;
            remove(configData, delProp);
          }
        });
      }
    }
    handleConfig = null;
  };

  // 获取配置文件
  const getConfigJson = async function () {
    const PERMISSIONS_CONFIG_DATA = Vue.prototype.$PERMISSIONS_CONFIG_DATA;
    // 判断是否已经缓存了配置文件
    if (!PERMISSIONS_CONFIG_DATA) {
      const { PERMISSIONS_CHECK_CONFIG } = Vue.prototype.$URL_OSS_CONFIG;
      console.log('-log- ~ PERMISSIONS_CHECK_CONFIG:', PERMISSIONS_CHECK_CONFIG);
      const nowTime = Number(new Date());
      const permissionsUrl = PERMISSIONS_CHECK_CONFIG + `?v=${nowTime}`;
      const { data } = await axios.get(permissionsUrl);
      // eslint-disable-next-line require-atomic-updates
      Vue.prototype.$PERMISSIONS_CONFIG_DATA = data;
      handleConfig(data);
    } else {
      handleConfig(PERMISSIONS_CONFIG_DATA);
    }
  };

  // 判断是否是特定用户,特定用户不展示判断组件
  if (customizeFlag === "1") {
    checkResult = false;
    await getConfigJson();
  }
  return checkResult;
};
