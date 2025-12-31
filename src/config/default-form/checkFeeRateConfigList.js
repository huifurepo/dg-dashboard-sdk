// 总部商户权限配置费率校验底价同步字段映射关系
const checkFeeRateConfigList = {
  // 微信支付
  wechatPayConfig: {
    offlineScanPayRate: ['C03'],
    offlineWoaPayRate: ['C04'],
    offlineMiniPayRate: ['C05'],
    onlineWoaPayRate: ['C06'],
    onlineMiniPayRate: ['C07'],
    onlineScanPayRate: ['C23'],
    onlineAppPayRate: ['C30'],
    nonProfitPayRate: ['W103'],
    paymentPayRate: ['W104'],
    insurancePayRate: ['W105'],
    privateSchoolPayRate: ['W108'],
  },
  // 支付宝支付
  alipayConfig: {
    'offlineRateInfo.jsRate': ['D02', 'D03', 'D04'],
    'onlineRateInfo.jsRate': ['D22', 'D23', 'D24'],
  },
  // POS刷卡支付配置
  bankcardPaymentConf: {
    debitFeeRate: { A01: 'debit-rate' },
    debitFeeLimit: { A01: 'debit-topAmt' },
    creditFeeRate: { A01: 'credit-rate' },
    cloudDebitFeeRateDown: { A02: 'debit-rate-0' },
    cloudDebitFeeLimitDown: { A02: 'debit-topAmt-0' },
    cloudCreditFeeRateDown: { A02: 'credit-rate-0' },
    cloudDebitFeeRateUp: { A02: 'debit-rate-1' },
    cloudDebitFeeLimitUp: { A02: 'debit-topAmt-1' },
    cloudCreditFeeRateUp: { A02: 'credit-rate-1' },
  },
  // 银联二维码支付配置
  unionPayQrPaymentConf: {
    'offlineRateInfo.debitFeeRateDown': { B02: 'debit-rate' }, // 线下借记卡手续费率
    'offlineRateInfo.debitFeeLimitDown': { B03: 'debit-topAmt-0' }, // 线下借记卡手续费封顶值
    'offlineRateInfo.creditFeeRateDown': { B04: 'credit-rate-0' }, // 线下贷记卡手续费率
    'offlineRateInfo.debitFeeRateUp': { B02: 'debit-rate-1' }, // 1000以上-线下借记卡手续费率
    'offlineRateInfo.debitFeeLimitUp': { B03: 'debit-topAmt-1' }, // 1000以上-线下借记卡手续费封顶值
    'offlineRateInfo.creditFeeRateUp': { B04: 'credit-rate-1' }, // 1000以上-线下贷记卡手续费率
    'onlineRateInfo.debitFeeRateDown': { B06: 'debit-rate' }, // 线上借记卡手续费率
    'onlineRateInfo.debitFeeLimitDown': { B07: 'debit-topAmt-0' }, // 线上借记卡手续费封顶值
    'onlineRateInfo.creditFeeRateDown': { B08: 'credit-rate-0' }, // 线上贷记卡手续费率
    'onlineRateInfo.debitFeeRateUp': { B06: 'debit-rate-1' }, // 1000以上-线上贷记卡手续费率
    'onlineRateInfo.debitFeeLimitUp': { B07: 'debit-topAmt-1' }, // 1000以上-线上借记卡手续费封顶值
    'onlineRateInfo.creditFeeRateUp': { B08: 'credit-rate-1' }, // 1000以上-线上贷记卡手续费率
  },
  // 多方分账
  splitConfig: {
    feeRate: ['FZ01'],
    feeFixAmt: ['FZ01', '{fixAmt}'],
  },
  // 余额支付
  balancePayConfig: {
    feeRate: ['E01'],
    feeFixAmt: ['E01', '{fixAmt}'],
  },
  // 补贴支付
  combinePayConfig: {
    feeRate: ['CP01'],
    feeFixAmt: ['CP01', '{fixAmt}'],
  },
  // 银行大额支付 - 数据可以指定要匹配的key及val 以[key:val]为例
  largeTransConfig: {
    'largeTransConfigList[businessModel:provisions].feeRate': ['W01'],
    'largeTransConfigList[businessModel:provisions].feeFixAmt': ['W01', '{fixAmt}'],
    'largeTransConfigList[businessModel:bank].feeRate': ['W10'],
    'largeTransConfigList[businessModel:bank].feeFixAmt': ['W10', '{fixAmt}'],
  },
  outOrderFundsConfig: {
    feeRate: ['F101', '{rate}'],
    feeMinAmt: ['F101', '{floorAmt}'],
  },
  // 代发配置
  agentPayConfig: {
    agentPayFeeRateList: ['LL03', 'LL02', 'LL01'],
  },
  // 钱包配置
  walletPayConfig: {
    'userWalletInfo.openAcctFeeRate': ['UW01'],
    openJzbFeeRate: ['UW07'],
    'userWalletInfo.rechargeFeeRateInfo.feeRate': ['UW05'],
    'userWalletInfo.rechargeFeeRateInfo.feeFixRate': ['UW05', '{fixAmt}'],
    'userWalletInfo.withdrawalFeeRateInfo.0.feeRate': ['UW04'],
    'userWalletInfo.withdrawalFeeRateInfo.0.feeFixRate': ['UW04', '{fixAmt}'],
    'userWalletInfo.transferFeeRateInfo.feeRate': ['UW02'],
    'userWalletInfo.transferFeeRateInfo.feeFixRate': ['UW02', '{fixAmt}'],
    'payWalletInfo.feeRate': ['UW06'],
    'payWalletInfo.feeFixRate': ['UW06', '{fixAmt}'],
  },
  // 跨境支付
  crossBorderPayConfig: {
    crossBorderB2bFeeRate: ['CB01'],
    crossBorderB2bFixAmt: ['CB01', '{fixAmt}'],
    crossBorderRmbFeeRate: ['CB02'],
    crossBorderMinSettleFixAmt: ['CB03', '{fixAmt}'],
  },
  // 银联线上收银台
  uniAppPaymentConf: {
    uniAppCredit: { AP01: 'credit-rate' },
    uniAppPay: { AP01: 'debit-rate' },
  },
  // 支付宝先享后付
  aliBnplConf: {
    feeRate: ['WS10'],
  },
  // 支付宝直连
  aliDirectConfig: {
    feeRate: ['AH01'],
  },
  // 微信直连
  wxDirectConfig: {
    creditFeeRate: ['WH01'],
    debitFeeRate: ['WH02'],
  },
};

export default checkFeeRateConfigList;
