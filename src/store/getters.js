const getters = {
  demo_mock_flag: (state) => state.user.demo_mock_flag,
  sidebar: (state) => state.app.sidebar,
  size: (state) => state.app.size,
  device: (state) => state.app.device,
  visitedViews: (state) => state.tagsView.visitedViews,
  cachedViews: (state) => state.tagsView.cachedViews,
  token: (state) => state.user.token,
  avatar: (state) => state.user.avatar,
  name: (state) => state.user.name,
  introduction: (state) => state.user.introduction,
  roles: (state) => state.user.roles,
  menu_lists: (state) => state.user.menu_lists,
  permission_routes: (state) => state.main.mainState.permission_routes,
  errorLogs: (state) => state.errorLog.logs,
  main_state: (state) => state.main.mainState,
  channel_huifu_id: (state) =>
    state.main.mainState.channel_huifu_id || state.user.channel_huifu_id,
  role_tree: (state) => state.main.mainState.role_tree,
  products: (state) => state.main.mainState.products || state.user.products,
  channel_level: (state) =>
    state.main.mainState.channel_level || state.user.channel_level,
  mer_huifu_id: (state) =>
    state.main.mainState.mer_huifu_id || state.user.mer_huifu_id,
  mer_full_name: (state) => state.main.mainState.mer_full_name,
  mer_type: (state) =>
    state.main.mainState.head_office_flag || state.user.head_office_flag,
  mer_short_name: (state) => state.main.mainState.mer_short_name,
  is_third: (state) => state.main.mainState.is_third,
  head_office_flag: (state) =>
    state.main.mainState.head_office_flag || state.user.head_office_flag,
  user_id: (state) => state.main.mainState.user_id || state.user.user_id,
  user_name: (state) => state.main.mainState.name,

  full_name: (state) => state.main.mainState.full_name,
  short_name: (state) => state.main.mainState.short_name,
  market_products: (state) => state.main.mainState.market_products,
  operator_role: (state) => state.main.mainState.operator_role,
  phone: (state) => state.main.mainState.phone,
  uap_sub_user_id: (state) => state.main.mainState.uap_sub_user_id,
  uap_user_id: (state) =>
    state.main.mainState.uap_user_id || state.user.uap_user_id,
  user_type: (state) => state.main.mainState.user_type,
  is_mutli_flag: (state) => state.main.mainState.is_mutli_flag,
  self_register_state: (state) => state.main.mainState.self_register_state,
  chains_id: (state) => state.main.mainState.chains_id,
  top_channel_huifu_id: (state) => state.main.mainState.top_channel_huifu_id,
  gr_branch_huifu_id: (state) => state.main.mainState.gr_branch_huifu_id,
  ai_reminder_show: (state) => state.main.mainState.ai_reminder_show,
  permission_button_routes: (state) => state.main.mainState.buttonRoutes,
  // eslint-disable-next-line consistent-return
  branch_product_id: (state) => {
    // 机构控台-机构只有一个 product，取products第一项返回id
    if (state.main.mainState.gr_branch_huifu_id) {
      return state.main.mainState.products?.[0]?.product_id;
    }
  },
  serviceChargeVisible: (state) => state.config.serviceChargeVisible,
  serviceChargeActiveNames: (state) => state.config.serviceChargeActiveNames,
  serviceChargeFlag: (state) => state.config.serviceChargeFlag,
  subServiceChargeFlag: (state) => state.config.subServiceChargeFlag,
  onlineSceneFlag: (state) => state.config.onlineSceneFlag,
  offlineSceneFlag: (state) => state.config.offlineSceneFlag,
  outOrderFundsDisabled: (state) => state.config.outOrderFundsDisabled,
  channelDetail: (state) => state.channel.channelDetail || {},
  areaInfoTree: (state) => state.areaInfo.areaInfoTree,
  countryInfoList: (state) => state.areaInfo.countryInfoList,
  mer_level: (state) => state.main.mainState.mer_level,
  electRolesInfoTree: (state) => state.areaInfo.electRolesInfoTree,
  customize_flag: (state) =>
    state.main.mainState.customize_flag || state.user.customize_flag,
  login_name: (state) => state.main.mainState.login_name,
};
export default getters;
