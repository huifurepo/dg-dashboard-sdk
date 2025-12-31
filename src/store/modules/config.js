const state = {
  // 手续费抽屉是否显示
  serviceChargeVisible: false,
  // 当前手续费抽屉展开项
  serviceChargeActiveNames: [],
  // 手续费抽屉项显示开关
  serviceChargeFlag: {
    // 结算配置
    settleConfFlag: 'N',
    // 微信支付配置
    wechatPayConfigFlag: 'N',
    // 支付宝支付配置
    alipayConfigFlag: 'N',
    // 银联二维码支付配置
    bankcardPaymentConfigFlag: 'N',
    // Pos刷卡支付配置
    unionPayQrPaymentConfigFlag: 'N',
    // 多方分账配置
    splitConfigFlag: 'N',
    // 快捷支付配置
    quickPayConfigFlag: 'N',
    // 网银支付配置
    onlinePayConfigFlag: 'N',
    // 手动取现配置
    cashConfigFlag: 'N',
    // 手机WAP支付配置
    wapPayConfigFlag: 'N',
    // 余额支付配置
    balancePayConfigFlag: 'N',
    // 补贴支付配置
    combinePayConfigFlag: 'N',
    // 银行大额转账支付配置
    largeTransConfigFlag: 'N',
    // 代发配置
    agentPayConfigFlag: 'N',
    // 全域资金管理配置
    outOrderFundsFlag: 'N',
    // 钱包配置
    walletConfigFlag: 'N',
    // 跨境支付配置
    crossBorderPayConfigFlag: 'N',
    // 银联线上收银台
    uniAppPaymentConfFlag: 'N',
    // 灵工
    flexiblePayFlag: 'N',
  },
  subServiceChargeFlag: {},
  onlineSceneFlag: 'N',
  offlineSceneFlag: 'N',
  outOrderFundsDisabled: false,
};

const mutations = {
  SET_SERVICE_CHARGE_VISIBLE: (state, visible) => {
    state.serviceChargeVisible = visible;
  },
  SET_SERVICE_CHARGE_ACTIVE_NAMES: (state, activeNames) => {
    state.serviceChargeActiveNames = activeNames;
  },
  SET_SERVICE_CHARGE_FLAG: (state, obj) => {
    state.serviceChargeFlag = Object.assign(state.serviceChargeFlag, obj);
  },
  SET_SUB_SERVICE_CHARGE_FLAG: (state, obj) => {
    state.subServiceChargeFlag = Object.assign(state.subServiceChargeFlag, obj);
  },
  ONLINE_SCENE_FLAG: (state, flag) => {
    state.onlineSceneFlag = flag;
  },
  OFFLINE_SCENE_FLAG: (state, flag) => {
    state.offlineSceneFlag = flag;
  },
  SET_OUT_ORDER_FUNDS_DISABLED: (state, flag) => {
    state.outOrderFundsDisabled = flag;
  },
};

export default {
  namespaced: true,
  state,
  mutations,
};
