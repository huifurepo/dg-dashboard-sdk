// 所有权限配置信息
import checkFeeRateConfigList from './checkFeeRateConfigList';

const permissionPayConfigs = {
  // 微信支付
  wechatPayConfig: {
    name: 'TransWechatConfig', // 组件名称
    prop: 'wechatPayConfig', // 组件数据名称
    flag: 'wechatPayConfigFlag', // 组件开关名称
    topFlag: ['wechatpayFlag'], // 抹平ChannelDetail服务字段
    // 根据返回值洗小开关
    subFlag: {
      offlineScanPayFlag: ['allowWechatpayOfflineMicroPayFlag'],
      offlineWoaPayFlag: ['allowWechatpayOfflineJsapiPayFlag'],
      offlineMiniPayFlag: ['allowWechatpayOfflineMiniappPayFlag'],
      onlineWoaPayFlag: ['allowWechatpayOnlineJsapiPayFlag'],
      onlineMiniPayFlag: ['allowWechatpayOnlineMiniappPayFlag'],
      onlineScanPayFlag: ['allowWechatpayOnlineMicroPayFlag'],
      onlineAppPayFlag: ['allowWechatpayOnlineAppPayFlag'],
      wechatPayPreAuthFlag: ['allowWechatpayPreAuthFlag'],
      nonProfitFlag: ['allowWechat03Flag'],
      paymentFlag: ['allowWechat04Flag'],
      insuranceFlag: ['allowWechat05Flag'],
      privateSchoolFlag: ['allowWechat08Flag'],
    },
    feeMinAmt: 'feeMinAmt', // 最低收取手续费
    attributeType: 'wxPayFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.wechatPayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
      needFloorFeeCheck: true,
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 0,
  },
  // 支付宝支付
  alipayConfig: {
    name: 'TransAliConfig', // 组件名称
    prop: 'alipayConfig', // 组件数据名称
    flag: 'alipayConfigFlag', // 组件开关名称
    topFlag: ['alipayFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      'onlineRateInfo.jsBusiFlag': ['allowAlipayOnlineFlag'],
      'onlineRateInfo.micropayBusiFlag': ['allowAlipayOnlineFlag'],
      'onlineRateInfo.nativeBusiFlag': ['allowAlipayOnlineFlag'],
      'offlineRateInfo.jsBusiFlag': ['allowAlipayOfflineFlag'],
      'offlineRateInfo.micropayBusiFlag': ['allowAlipayOfflineFlag'],
      'offlineRateInfo.nativeBusiFlag': ['allowAlipayOfflineFlag'],
      alipayPreAuthFlag: ['allowAlipayPreAuthFlag'],
    },
    feeMinAmt: 'feeMinAmt', // 最低收取手续费
    attributeType: 'aliPayFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.alipayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 0,
  },
  // POS刷卡支付配置
  bankcardPaymentConf: {
    name: 'TransPosCardConfig', // 组件名称
    prop: 'bankcardPaymentConf', // 组件数据名称
    flag: 'bankcardPaymentConfigFlag', // 组件开关名称
    topFlag: ['unionpayBankcardFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      isOpenCloudFlag: ['unionpayFlashFlag'],
    },
    attributeType: 'posBankFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.bankcardPaymentConf,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 0,
  },
  // 银联二维码支付配置
  unionPayQrPaymentConf: {
    name: 'TransUnionCodeConfig', // 组件名称
    prop: 'unionPayQrPaymentConf', // 组件数据名称
    flag: 'unionPayQrPaymentConfigFlag', // 组件开关名称
    topFlag: ['unionpayQrcodeFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      unionPayQrPaymentOnlineFlag: ['allowUnionpayOnlineFlag'],
      unionPayQrPaymentOfflineFlag: ['allowUnionpayOfflineFlag'],
    },
    attributeType: 'unionPayFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.unionPayQrPaymentConf,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 0,
  },
  // 多方分账
  splitConfig: {
    name: 'SplitPayConfig', // 组件名称
    prop: 'splitConfig', // 组件数据名称
    flag: 'splitConfigFlag', // 组件开关名称
    topFlag: ['splitOpenFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'splitOpenFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.splitConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 快捷支付
  quickPayConfig: {
    name: 'TransQuickConfig', // 组件名称
    prop: 'quickPayConfig', // 组件数据名称
    flag: 'quickPayConfigFlag', // 组件开关名称
    topFlag: ['allowQuickFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      exemptSmsOpenFlag: ['allowQuickPayExemptSmsFlag'],
      creditOpenFlag: ['qkCreditFeeFlag'],
      debitOpenFlag: ['qkDebitFeeFlag'],
    },
    attributeType: 'fastPayFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 网银支付配置
  onlinePayConfig: {
    name: 'TransOnlineConfig', // 组件名称
    prop: 'onlinePayConfig', // 组件数据名称
    flag: 'onlinePayConfigFlag', // 组件开关名称
    topFlag: ['allowOnlineFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      creditB2cOpenFlag: ['olCreditFeeFlag'],
      debitB2cOpenFlag: ['olDebitFeeFlag'],
      b2bOpenFlag: ['olB2bFeeFlag'],
    },
    attributeType: 'onlineFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 网银充值配置
  onlineRechargeConfig: {
    name: 'TransOnlinerechargeConfig', // 组件名称
    // name: 'OnlineTopupConfig', // 组件名称
    prop: 'onlineRechargeConfig', // 组件数据名称
    flag: 'onlineRechargeConfigFlag', // 组件开关名称
    topFlag: ['allowOnlineRechargeFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'onlineRechargeFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 手机WAP支付配置
  wapPayConfig: {
    name: 'TransWapConfig', // 组件名称
    prop: 'wapPayConfig', // 组件数据名称
    flag: 'wapPayConfigFlag', // 组件开关名称
    topFlag: ['allowWebFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      creditOpenFlag: ['wbCreditFeeFlag'],
      debitOpenFlag: ['wbDebitFeeFlag'],
    },
    attributeType: 'webPayFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 余额支付
  balancePayConfig: {
    name: 'TransBalanceConfig', // 组件名称
    prop: 'balancePayConfig', // 组件数据名称
    flag: 'balancePayConfigFlag', // 组件开关名称
    topFlag: ['allowBalancePayFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'balancePay', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.balancePayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
      propsIsNeedMaterials: false,
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 补贴支付
  combinePayConfig: {
    name: 'TransCombineConfig', // 组件名称
    prop: 'combinePayConfig', // 组件数据名称
    flag: 'combinePayConfigFlag', // 组件开关名称
    topFlag: ['allowMerCombinePayFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'combinePay', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.combinePayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
      propsIsNeedMaterials: false,
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 银行大额支付
  largeTransConfig: {
    name: 'TransLargeTransConfig', // 组件名称
    prop: 'largeTransConfigInfo', // 组件数据名称
    flag: 'largeTransPayFlag', // 组件开关名称
    topFlag: ['allowOfflineGatewayPayFlag', 'allowOfflineGatewayBankPayFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      'largeTransConfigList[businessModel:provisions].switchState': ['allowLargeAmtTransFlag'],
      'largeTransConfigList[businessModel:bank].switchState': ['allowOfflineGatewayBankPayFlag'],
      allowMerPayerCorporateCardFlag: ['allowMerPayerCorporateCardFlag'],
      allowMerPayerPrivateCardFlag: ['allowMerPayerPrivateCardFlag'],
      'largeTransConfigList[businessModel:provisions].provisionsAutoRefundFlag': ['provisionsAutoRefundFlag'],
    },
    attributeType: 'largeTransPay', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.largeTransConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 代发配置
  agentPayConfig: {
    name: 'SettleAgentConfig', // 组件名称
    prop: 'agentPayConfig', // 组件数据名称
    flag: 'agentPayConfigFlag', // 组件开关名称
    topFlag: ['allowAgentpayOpenFlagD0', 'allowAgentpayOpenFlagD1', 'allowAgentpayOpenFlagT1'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      agentPayPrivateFlag: ['allowAgentpayPrivateFlag'],
      'agentPayFeeRateList-agentPayType.D0': ['allowAgentpayOpenFlagD0'],
      'agentPayFeeRateList-agentPayType.D1': ['allowAgentpayOpenFlagD1'],
      'agentPayFeeRateList-agentPayType.T1': ['allowAgentpayOpenFlagT1'],
    },
    attributeType: 'agentPay', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.agentPayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
      propsIsNeedMaterials: false,
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 全域资金华通
  outOrderFundsConfig: {
    name: 'OutOrderFundsConfig', // 组件名称
    prop: 'outOrderFundsConfig', // 组件数据名称
    flag: 'outOrderFundsFlag', // 组件开关名称
    topFlag: ['allowOutOrderFundsConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'outOrderFundsConfigFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 全域资金新网
  outOrderFundsXinConfig: {
    name: 'OutOrderFundsConfigNewNet', // 组件名称
    prop: 'outOrderAcctOpenNewNetFees', // 组件数据名称
    flag: 'outOrderFundsNewNetFlag', // 组件开关名称
    topFlag: ['allowGlobalCapitalXinWangFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'outOrderFundsNewNetFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 全域资金苏商
  outOrderFundsSuConfig: {
    name: 'OutOrderFundsConfigSuShang', // 组件名称
    prop: 'outOrderAcctOpenSuShangFees', // 组件数据名称
    flag: 'outOrderFundsSuShangFlag', // 组件开关名称
    topFlag: ['allowGlobalCapitalSuShangFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowGlobalCapitalSuShangFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 全域资金付款
  outOrderFundsPaymentConfig: {
    name: 'OutOrderFundsConfigPayment', // 组件名称
    prop: 'outOrderPaymentConfig', // 组件数据名称
    flag: 'outOrderPaymentFlag', // 组件开关名称
    topFlag: ['allowEfpPaymentFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowEfpPaymentFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 全域资金提现
  outOrderFundsEncashConfig: {
    name: 'OutOrderFundsConfigEncash', // 组件名称
    prop: 'outOrderEncashConfig', // 组件数据名称
    flag: 'outOrderEncashFlag', // 组件开关名称
    topFlag: ['allowEfpEncashFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowEfpEncashFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 全域资金分账
  outOrderSplitAccountConfig: {
    name: 'OutOrderSplitConfigAccount', // 组件名称
    prop: 'outOrderSplitConfig', // 组件数据名称
    flag: 'outOrderSplitFlag', // 组件开关名称
    topFlag: ['allowEfpSplitFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowEfpSplitFlag', // 权限配置接口抹平处理
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 钱包配置
  walletPayConfig: {
    name: 'DgappWalletConfig', // 组件名称
    prop: 'walletConfig', // 组件数据名称
    flag: 'walletConfigFlag', // 组件开关名称
    topFlag: ['allowMerWalletFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      'userWalletInfo.openRecharge': ['allowMerWalletTransferRechargeFlag'],
      'userWalletInfo.openTransfer': ['allowMerWalletTransferAccountFlag'],
      'userWalletInfo.openWithdrawal': ['allowMerWalletCashWithdrawalD0Flag'],
      'userWalletInfo.openWalletAtRecharge': ['allowMerWalletAtRechargeFlag'],
      openPayWallet: ['allowMerWalletPaymentFlag'],
      openWalletJzb: ['allowMerWalletJzbFlag'],
    },
    attributeType: 'walletPayment', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.walletPayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
      propsIsNeedMaterials: false,
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 跨境支付
  crossBorderPayConfig: {
    name: 'TransCrossBorderConfig', // 组件名称
    prop: 'crossBorderPayConfig', // 组件数据名称
    flag: 'crossBorderPayConfigFlag', // 组件开关名称
    topFlag: ['allowCrossBorderPayFlag'], // 抹平ChannelDetail服务字段
    attributeType: 'allowCrossBorderPayFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.crossBorderPayConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 银联线上收银台
  uniAppPaymentConf: {
    name: 'TransUnionAppConfig', // 组件名称
    prop: 'uniAppPaymentConf', // 组件数据名称
    flag: 'uniAppPaymentConfFlag', // 组件开关名称
    topFlag: ['allowBankAppFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    // 根据返回值洗小开关
    subFlag: {
      cloudQuickPassSecretFreeFlag: ['allowCloudQuickPassSecretFreeFlag'],
    },
    attributeType: 'allowBankAppFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.uniAppPaymentConf,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
      propsIsNeedMaterials: false,
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 支付宝先享后付
  aliBnplConfig: {
    name: 'AliBnplConfig', // 组件名称
    prop: 'aliBnplConfig', // 组件数据名称
    flag: 'aliBnplFlag', // 组件开关名称
    topFlag: ['allowAliBnplFlag'], // 抹平ChannelDetail服务字段
    attributeType: 'allowAliBnplFlag', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.aliBnplConf,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 支付宝直连
  aliDirectConfig: {
    name: 'AliDirectConfig', // 组件名称
    prop: 'aliDirectConfig', // 组件数据名称
    flag: 'aliDirectFlag', // 组件开关名称
    topFlag: ['aliDirectFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'aliZlPay', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.aliDirectConfig,
    },
    // 根据返回值洗小开关
    subFlag: {
      'aliDirectConfig.aliDirectMiniFlag': ['allowAliZlMiniPayFlag'],
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // 微信直连
  wxDirectConfig: {
    name: 'WechatDirectConfig', // 组件名称
    prop: 'wxDirectConfig', // 组件数据名称
    flag: 'wxDirectFlag', // 组件开关名称
    topFlag: ['wxDirectFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'wxZlPay', // 权限配置接口抹平处理
    // 校验业务费率及底价字段配置
    checkFeeRateList: {
      ...checkFeeRateConfigList.wxDirectConfig,
    },
    // 自定义props属性
    bindConfigs: {
      sourceName: 'permission',
    },
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 1,
  },
  // T1结算
  MM01: {
    name: 'MM01', // 组件名称
    prop: 'MM01', // 组件数据名称
    syncProp: 'S_T1', // 需要同步的字段名称
    flag: 'allowSettleOpenFlagT1', // 组件开关名称
    topFlag: ['allowSettleOpenFlagT1', 'settleConfFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowSettleOpenFlagT1', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // D1结算
  MM02: {
    name: 'MM02', // 组件名称
    prop: 'MM02', // 组件数据名称
    syncProp: 'S_D1', // 需要同步的字段名称
    flag: 'allowSettleOpenFlagD1', // 组件开关名称
    topFlag: ['allowSettleOpenFlagD1', 'settleConfFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowSettleOpenFlagD1', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // TS结算
  MM03: {
    name: 'MM03', // 组件名称
    prop: 'MM03', // 组件数据名称
    flag: 'allowSettleOpenFlagTs', // 组件开关名称
    topFlag: ['allowSettleOpenFlagTs', 'settleConfFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowSettleOpenFlagTs', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // 优先结算
  allowMerPriorSettle: {
    name: 'allowMerPriorSettle', // 组件名称
    flag: 'allowMerPriorSettleFlag', // 组件开关名称
    topFlag: ['allowMerPriorSettleFlag', 'settleConfFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerPriorSettleFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // 定时结算
  allowMerTimingSettle: {
    name: 'allowMerTimingSettle', // 组件名称
    flag: 'allowMerTimingSettleFlag', // 组件开关名称
    topFlag: ['allowMerTimingSettleFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerTimingSettleFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // 资金归集
  fundCollectionConfig: {
    name: 'FundCollectionConfig', // 组件名称
    flag: 'allowMerFundCollectionFlag', // 组件开关名称
    topFlag: ['allowMerFundCollectionFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerFundCollectionFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },

  // 结算手续费外扣
  allowSettleOutFee: {
    name: 'allowSettleOutFee', // 组件名称
    flag: 'allowSettleOutFeeFlag', // 组件开关名称
    topFlag: ['allowSettleOutFeeFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowSettleOutFeeFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // D0取现
  NN01: {
    name: 'NN01', // 组件名称
    prop: 'NN01', // 组件数据名称
    syncProp: 'D0', // 需要同步的字段名称
    flag: 'allowCashOpenFlagD0', // 组件开关名称
    topFlag: ['allowCashOpenFlagD0', 'cashConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashOpenFlagD0', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // DM实时取现
  NN04: {
    name: 'NN04', // 组件名称
    prop: 'NN04', // 组件数据名称
    syncProp: 'DM', // 需要同步的字段名称
    flag: 'allowCashFeeFlagDm', // 组件开关名称
    topFlag: ['allowCashOpenFlagDm', 'allowCashOpenFlagDM', 'cashConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashFeeFlagDm', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // D1节假日取现
  NN02: {
    name: 'NN02', // 组件名称
    prop: 'NN02', // 组件数据名称
    syncProp: 'D1', // 需要同步的字段名称
    flag: 'allowCashOpenFlagD1', // 组件开关名称
    topFlag: ['allowCashOpenFlagD1', 'cashConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashOpenFlagD1', // 权限配置接口抹平处理

    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // D1工作日取现
  NN06: {
    name: 'NN06', // 组件名称
    prop: 'NN06', // 组件数据名称
    syncProp: 'D1', // 需要同步的字段名称
    flag: 'allowCashOpenFlagD1', // 组件开关名称
    topFlag: ['allowCashOpenFlagD1', 'cashConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashOpenFlagD1', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // T1取现
  NN03: {
    name: 'NN03', // 组件名称
    prop: 'NN03', // 组件数据名称
    syncProp: 'T1', // 需要同步的字段名称
    flag: 'allowCashOpenFlagT1', // 组件开关名称
    topFlag: ['allowCashOpenFlagT1', 'cashConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashOpenFlagT1', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // 交接班
  NN05: {
    name: 'NN05', // 组件名称
    prop: 'NN05', // 组件数据名称
    syncProp: 'DS', // 需要同步的字段名称
    flag: 'allowCashOpenFlagDs', // 组件开关名称
    topFlag: ['allowCashOpenFlagDs', 'cashConfigFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashOpenFlagDs', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // 取现手续费外扣
  allowCashOutFee: {
    name: 'allowCashOutFee', // 组件名称
    flag: 'allowCashOutFeeFlag', // 组件开关名称
    topFlag: ['allowCashOutFeeFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowCashOutFeeFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 2,
  },
  // 全支付托管
  allPayHost: {
    name: 'allPayHost', // 组件名称
    flag: 'allPayHostFlag', // 组件开关名称
    topFlag: ['allowMerAllPayHostFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerAllPayHostFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 半支付托管
  halfPayHostFlag: {
    name: 'halfPayHostFlag', // 组件名称
    flag: 'halfPayHostFlag', // 组件开关名称
    topFlag: ['allowMerHalfPayHostFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerHalfPayHostFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 账单支付
  allowMerBillPay: {
    name: 'allowMerBillPay', // 组件名称
    flag: 'allowMerBillPay', // 组件开关名称
    topFlag: ['allowMerBillPay'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerBillPayFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 退款垫资
  refundMendOpen: {
    name: 'refundMendOpen', // 组件名称
    flag: 'refundMendOpenFlag', // 组件开关名称
    topFlag: ['allowMerOpenRefundMendFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMerOpenRefundMendFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 交易手续费外扣
  transFeeOut: {
    name: 'transFeeOut', // 组件名称
    flag: 'transFeeOutFlag', // 组件开关名称
    topFlag: ['transFeeOutFlag', 'allowAgentpayOutFeeFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'transFeeOutFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 交易手续费后收
  allowFeeChargeAfter: {
    name: 'allowFeeChargeAfter', // 组件名称
    flag: 'allowFeeChargeAfter', // 组件开关名称
    topFlag: ['allowFeeChargeAfter'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowFeeChargeAfter', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 延迟入账开通标记
  delayFlag: {
    name: 'delayFlag', // 组件名称
    flag: 'delayFlag', // 组件开关名称
    topFlag: ['allowDelayFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'delayFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 强制延迟开通标记
  forcedDelayFlag: {
    name: 'forcedDelayFlag', // 组件名称
    flag: 'forcedDelayFlag', // 组件开关名称
    topFlag: ['allowForcedDelayFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'forcedDelayFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 是否开通营销功能
  marketCardFlag: {
    name: 'marketCardFlag', // 组件名称
    flag: 'marketCardFlag', // 组件开关名称
    topFlag: ['allowMarketCardFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowMarketCardFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 是否仅支持借记卡
  supportDebitFlag: {
    name: 'supportDebitFlag', // 组件名称
    flag: 'supportDebitFlag', // 组件开关名称
    topFlag: ['allowSupportDebitFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowSupportDebitFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 是否支持平台退货
  platformRefundFlag: {
    name: 'platformRefundFlag', // 组件名称
    flag: 'platformRefundFlag', // 组件开关名称
    topFlag: ['allowPlatformRefundFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowPlatformRefundFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 是否支持在线退货（终端）
  onlineRefundFlag: {
    name: 'onlineRefundFlag', // 组件名称
    flag: 'onlineRefundFlag', // 组件开关名称
    topFlag: ['allowOnlineRefundFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowOnlineRefundFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 是否退货失败转代发
  refundToDoSurrogateFlag: {
    name: 'refundToDoSurrogateFlag', // 组件名称
    flag: 'refundToDoSurrogateFlag', // 组件开关名称
    topFlag: ['allowRefundToDoSurrogateFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowRefundToDoSurrogateFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
  // 是否支持撤销交易
  supportRevokeFlag: {
    name: 'supportRevokeFlag', // 组件名称
    flag: 'supportRevokeFlag', // 组件开关名称
    topFlag: ['allowSupportRevokeFlag'], // 抹平ChannelDetail服务字段, 支持小开关
    attributeType: 'allowSupportRevokeFlag', // 权限配置接口抹平处理
    // 是否有权限配置
    authConfig: true,
    // 默认开关状态，解决开关三态问题
    defaultFlag: '',
    groupId: 3,
  },
};

export default permissionPayConfigs;
