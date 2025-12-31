const merDefaultForm = {
  // 基础支付配置
  basePayConf: {
    // 支付宝支付配置开关标识：Y/N
    alipayConfigFlag: '',
    // 支付宝支付配置
    alipayConfig: {
      //支付宝线下支付
      offlineRateInfo: {
        jsBusiFlag: '',
        jsRate: '',
        micropayBusiFlag: '',
        micropayRate: '',
        nativeBusiFlag: '',
        nativeRate: '',
      },
      //支付宝线上支付
      onlineRateInfo: {
        jsBusiFlag: '',
        jsRate: '',
        micropayBusiFlag: '',
        micropayRate: '',
        nativeBusiFlag: '',
        nativeRate: '',
      },
      //支付宝经营类目
      alipayCategory: '',
      //是否开通支付宝预授权
      alipayPreAuthFlag: 'N',
      feeMinAmt: '', // 最低收取手续费
      sustainDebit: '0', // 是否仅支持借记卡
    },

    // POS刷卡支付配置开关标识：Y/N
    bankcardPaymentConfigFlag: 'N',
    // POS刷卡支付
    bankcardPaymentConf: {
      debitFeeRate: '', //借记卡手续费率
      debitFeeLimit: '', //借记卡手续费封顶值
      creditFeeRate: '', //贷记卡手续费率
      isOpenCloudFlag: '', //开通云闪付
      cloudDebitFeeLimitDown: '', //云闪付1000以下借记卡手续费封顶值
      cloudCreditFeeRateDown: '', //云闪付1000以下贷记卡手续费率
      cloudDebitFeeRateUp: '', //云闪付1000以上借记卡手续费率
      cloudDebitFeeRateDown: '', // 云闪付借记卡手续费率
      cloudDebitFeeLimitUp: '', //云闪付1000以上借记卡手续费封顶值
      cloudCreditFeeRateUp: '', //云闪付1000以上贷记卡手续费率
      preAuthorization: 'N', // POS刷卡预授权
      //补充对公银行材料
      addCorporateBankInfo: {
        cardName: '', //银行账户名称
        cardNo: '', //银行账户号
        provId: '', //银行开户行地区省ID
        areaId: '', //银行开户行地区市ID
        bankName: '', //银行名称
        bankCode: '', //银行号
        branchName: '', //支行名称
        branchCode: '', //支行联行号
        mp: '', //结算人手机号
        openLicenceNo: '', //开户许可证核准号
        corporateAcctPicIdF12: '', //对公账户材料
        openLicenceF08: '', //开户许可证
      },
    },

    // 银联二维码支付配置开关标识：Y/N
    unionPayQrPaymentConfigFlag: 'N',
    // 银联二维码支付
    unionPayQrPaymentConf: {
      mchntTypeList: [], // 银联商户类别Arr
      offlineRateInfo: {
        debitFeeRateDown: '', //银联二维码支付借记卡1000以下手续费率
        debitFeeLimitDown: '', //银联二维码支付借记卡1000以下手续费封顶值
        creditFeeRateDown: '', //银联二维码支付贷记卡1000以下手续费率
        debitFeeRateUp: '', //银联二维码支付借记卡1000以上手续费率
        debitFeeLimitUp: '', //银联二维码支付借记卡1000以上手续费封顶值
        creditFeeRateUp: '', //银联二维码支付贷记卡1000以上手续费率
      },
      onlineRateInfo: {
        debitFeeRateDown: '', //银联二维码支付借记卡1000以下手续费率
        debitFeeLimitDown: '', //银联二维码支付借记卡1000以下手续费封顶值
        creditFeeRateDown: '', //银联二维码支付贷记卡1000以下手续费率
        debitFeeRateUp: '', //银联二维码支付借记卡1000以上手续费率
        debitFeeLimitUp: '', //银联二维码支付借记卡1000以上手续费封顶值
        creditFeeRateUp: '', //银联二维码支付贷记卡1000以上手续费率
      },
      unionPayQrPaymentOfflineFlag: '',
      unionPayQrPaymentOnlineFlag: '',
      switchState: 'N', //银联二维码支付业务开关标识：Y/N
      mchntType: '', //银联商户类别
      feeMinAmt: '',
    },
    // 微信支付配置开关标识：Y/N
    wechatPayConfigFlag: 'N',
    // 微信支付配置
    wechatPayConfig: {
      // 线下反扫支付开通标识：Y/N
      offlineScanPayFlag: '',
      //线下反扫支付手续费率
      offlineScanPayRate: '',
      //线下公众号支付开通标识：Y/N
      offlineWoaPayFlag: '',
      // 线下公众号支付手续费率
      offlineWoaPayRate: '',
      // 微信线下公众号支付是否自定义手续费率标识：Y/N
      offlineWoaCustomizeFeeRateFlag: 'N',
      // 线下小程序支付开通标识：Y/N
      offlineMiniPayFlag: '',
      // 线下小程序支付手续费率
      offlineMiniPayRate: '',
      // 微信线下小程序支付是否自定义手续费率标识：Y/N
      offlineMiniAppCustomizeFeeRateFlag: 'N',
      // 线上小程序支付开通标识：Y/N
      onlineMiniPayFlag: '',
      // 线上小程序支付手续费率
      onlineMiniPayRate: '',
      // 线上公众号支付开通标识：Y/N
      onlineWoaPayFlag: '',
      // 线上反扫手续费率支付开通标识：Y/N
      onlineScanPayFlag: '',
      // 线上反扫手续费率
      onlineScanPayRate: '',
      // 线上公众号支付手续费率
      onlineWoaPayRate: '',
      onlineAppPayFlag: '',
      onlineAppPayRate: '',
      //开通线上反扫支付
      onlineScanCustomizeFeeRateFlag: 'N',
      // 微信线上小程序支付是否自定义手续费率标识：Y/N
      onlineMiniAppCustomizeFeeRateFlag: 'N',
      onlineAppCustomizeFeeRateFlag: 'N',
      // 非盈利
      nonProfitFlag: '',
      nonProfitPayRate: '',
      // 缴费
      paymentFlag: '',
      paymentPayRate: '',
      // 保险
      insuranceFlag: '',
      insurancePayRate: '',
      // 民办院校
      privateSchoolFlag: '',
      privateSchoolPayRate: '',
      // 微信预授权开关标识：Y/N
      wechatPayPreAuthFlag: 'N',
      feeMinAmt: '', // 最低收取手续费
      sustainDebit: '0', // 是否仅支持借记卡
    },
  },
  // 其它支付配置
  otherPayConf: {
    aliBnplFlag: '',
    aliBnplConfig: {
      feeRate: '',
    },
    // 代发支付配置开关标识：Y/N
    agentPayConfigFlag: '',
    // 代发支付配置
    agentPayConfig: {
      // 代发支付单笔额度
      agentPayEveryDeal: '',
      // 代发支付单笔额度
      agentPayEveryday: '',
      // 是否开通对私代发
      agentPayPrivateFlag: '',
      // 代发费率配置
      agentPayFeeRateList: [],
      // 业务模式说明
      busiInstruction: '',
      // 资金流向说明
      capitalInstruction: '',
      // 功能用途说明
      functionInstruction: '',
      // 代发说明函
      descLetterF471: '',
      // 历史流水证明
      cooperationFlowF475: '',
      // 场景支撑协议或材料
      supportF474: '',
      // 代发业务用途证明材料
      evidenceF473: '',
      // 代发业务开通资质审核表
      openAuditFormF472: '',
    },

    // 余额支付配置开关标识：Y/N
    balancePayConfigFlag: '',
    // 余额支付配置
    balancePayConfig: {
      // 手续费率 （百分比/%）
      feeRate: '',
      // 固定手续费 (固定/元）
      feeFixAmt: '',
      // 余额支付模式
      balanceModel: '',
      // 业务模式说明
      busiInstruction: '',
      // 资金流向说明
      capitalInstruction: '',
      // 功能开通用途说明
      functionInstruction: '',
      // eslint-disable-next-line no-warning-comments
      // TODO: 以下三个是接口还缺少字段，暂时自己定义的，后续接口给了再改
      // 交易双方历史合作项目流水证明
      tradeFile: '',
      // 入驻合作协议
      agreementFile: '',
      // 全渠道订单分账开关
      splitFlag: '',
      // 申请分账最大比例
      splitRatio: '',
    },

    // 钱包支付
    // 钱包支付开关标识：Y/N
    walletConfigFlag: '',
    walletConfig: {
      openPayWallet: 'N', // 是否允许接收用户付款 Y-是 N-否
      openWallet: 'N', // 是否允许开通钱包 Y-是 N-否
      // &新增记账簿功能& 开通记账簿
      openWalletJzb: 'N', // 是否允许开通记账簿 Y-是 N-否
      // 记账簿开户手续费
      openJzbFeeRate: '',
      // 商户收款配置
      payWalletInfo: {
        feeFixRate: '', // 固定手续费(元)
        feeRate: '', // 手续费率(%)
      },
      // 用户钱包配置
      userWalletInfo: {
        busiInstruction: '', // 业务模式说明
        capitalInstruction: '', // 资金流向说明
        functionInstruction: '', // 功能开通用途说明
        openAcctFeeRate: '', // 开户手续费
        openRecharge: 'N', // 是否允许开通转账充值功能 Y-是 N-否
        openWalletAtRecharge: 'N', // 是否允许开通微信支付宝功能 Y-是 N-否
        openTransfer: 'N', // 是否允许开通转账 Y-是 N-否
        openWithdrawal: 'N', // 是否允许开通提现功能 Y-是 N-否
        // 银行卡充值手续费率列表
        rechargeConfigList: [
          {
            // dcFlag: '', // 类型标记：00-B2C借记，01-B2C贷记、02-B2B
            bankList: [], // 银行列表
            feeRate: '', // 手续费率
            fixAmt: '', // 单笔最低收取手续费
          },
        ],
        // 是否允许开通转账充值功能费率配置
        rechargeFeeRateInfo: {
          feeFixRate: '', // 固定手续费(元)
          feeRate: '', // 手续费率(%)
        },
        // 是否允许开通转账费率配置
        transferFeeRateInfo: {
          feeFixRate: '', // 固定手续费(元)
          feeRate: '', // 手续费率(%)
        },
        // 是否允许开通提现功能费率配置
        withdrawalFeeRateInfo: [
          {
            cashType: 'D0',
            feeFixRate: '', // 固定手续费(元)
            feeRate: '', // 手续费率(%)
            switchState: 'Y', // 开通状态 Y-开通 N-关闭
          },
        ],
      },
    },

    // 电子账户
    // 电子账户开关标识：Y/N
    elecAcctConfigFlag: '',
    elecAcctConfig: {
      acctType: '01',
      additionalF518: '',
      additionalF519: '',
      additionalF15: '',
      cashFeeParty: '',
      roleType: '',
      scene: '',
      elecCardList: [],
    },

    // 手动取现配置开关标识：Y/N
    cashConfigFlag: '',
    // 手动取现配置
    cashConfigList: [],

    // 补贴支付配置开关标识：Y/N
    combinePayConfigFlag: '',
    // 补贴支付配置
    combinePayConfig: {
      // 账户出金固定金额
      feeFixAmt: '',
      // 账户出金费率
      feeRate: '',
      // eslint-disable-next-line no-warning-comments
      // TODO: 以下两个是接口还缺少字段，暂时自己定义的，后续接口给了再改
      // 营销补贴协议
      marketingAgreementF476: '',
      // 营销项目相关宣传材料
      advertisingMaterialF477: '',
    },

    // 银联线上收银台开关标识：Y/N
    uniAppPaymentConfFlag: '',
    // 银联线上收银台配置
    uniAppPaymentConf: {
      // 借记卡费率
      uniAppPay: '',
      // 贷记卡费率
      uniAppCredit: '',
    },

    // 银行大额转账支付配置开关标识：Y/N
    largeTransPayFlag: '',
    // 银行大额转账支付配置
    largeTransConfigInfo: {
      // 银行大额转账单笔额度
      largeTransEveryday: '',
      // 银行大额转账单日额度
      largeTransEveryDeal: '',

      // 大额支付模式列表
      largeTransConfigList: [
        {
          businessModel: 'provisions', // 大额转账业务模式 bank：银行模式 provisions：备付金模式
          switchState: '', // 开关标识：Y/N
          // 银行大额转账手续费率
          feeRate: '',
          // 银行大额转账固定收取手续费
          feeFixAmt: '',
          // 调账标识申请类型
          adjustApplyType: '',
          // 同名卡充值
          merSameCardRechargeFlag: '',
          provisionsAutoRefundFlag: '',
          allowUserDepositFlag: '',
          modelName: '备付金模式',
          hasSameCardRecharge: true, // 可配置同名卡充值权限
          disabled: false, // 是否不可用
        },
        {
          businessModel: 'bank', // 大额转账业务模式 bank：银行模式 provisions：备付金模式
          switchState: '', // 开关标识：Y/N
          // 银行大额转账手续费率
          feeRate: '',
          // 银行大额转账固定收取手续费
          feeFixAmt: '',
          // 调账标识申请类型
          adjustApplyType: '',
          // 同名卡充值
          merSameCardRechargeFlag: '',
          allowUserDepositFlag: '',
          modelName: '银行模式',
          hasSameCardRecharge: false, // 可配置同名卡充值权限
          disabled: false, // 是否不可用
        },
      ],
    },

    // 网银支付配置开关标识：Y/N
    onlinePayConfigFlag: '',
    // 网银支付配置
    onlinePayConfig: {
      // 网银支付单笔额度
      onlinePayEveryDeal: '',
      // 网银支付单日额度
      onlinePayEveryday: '',
      // 网银支付B2C贷记开通标识：Y/N
      creditB2cOpenFlag: '',
      // 网银支付B2C借记开通标识：Y/N
      debitB2cOpenFlag: '',
      // 网银支付B2B开通标识：Y/N
      b2bOpenFlag: '',
      // 网银支付手续费率列表
      onlinePayFeeRateList: [],
    },
    // 网银支付配置开关标识：Y/N
    onlineRechargeConfigFlag: '',
    // 网银支付配置
    onlineRechargeConfig: {
      // 网银充值b2c开关
      debitB2cOpenFlag: '',
      // 网银充值b2b开关
      b2bOpenFlag: '',
      // 网银充值返回结果
      onlinePayFeeRateList: [],
    },
    // 其它配置开关标识：Y/N
    otherBusiConfigFlag: '',
    // 其它配置
    otherBusiConfig: {
      // 延迟入账开通标记
      delayFlag: '',
      // 强制延迟开通标记
      forcedDelayFlag: '',
      // 是否开通全支付托管
      allPayHostFlag: '',
      // 是否开通半支付托管
      halfPayHostFlag: '',
      // 是否开通账单支付
      allowMerBillPay: '',
      // 是否开通退款垫资
      refundMendOpenFlag: '',
      marketCardFlag: '',
      onlineRefundFlag: '',
      platformRefundFlag: '',
      supportRevokeFlag: '',
      // 微信灵工代发
      hycWxLssuingConfig: {
        switchState: '',
        feeFixAmt: '',
        outFeeFlag: '', // 外扣标记
        outFeeAcctId: '', // 外扣子账号
        outFeeHuifuId: '', // 外扣HuifuId
        chargeMode: '', // 外扣规则
      },
    },

    // 快捷支付配置开关标识：Y/N
    quickPayConfigFlag: '',
    // 快捷支付配置
    quickPayConfig: {
      // 快捷支付单笔额度
      quickPayEveryDeal: '',
      // 快捷支付单日额度
      quickPayEveryday: '',
      // 开通快捷免短业务
      exemptSmsOpenFlag: '',
      // 免短信验证额度
      exemptSmsMaxAmt: '',
      // 贷记卡费率是否开通
      creditOpenFlag: '',
      // 借记卡费率是否开通
      debitOpenFlag: '',
      // 快捷支付手续费率列表
      quickPayFeeRateList: [],
    },
    // 多方分账支付配置开关标识：Y/N
    splitConfigFlag: '',
    // 多方分账支付配置
    splitConfig: {
      // 分账接收方列表
      acctSplitBunchList: [
        {
          type: '',
          huifuId: '',
          name: '',
          acctId: '',
          acctIdList: [],
          ratio: '',
          nature: '',
        },
      ],
      // 分账规则来源
      ruleOrigin: '',
      // 申请分账最大比例
      applyRatio: '',
      // 被分账方营业执照
      splitBusiLicense: '',
      // 分账模式
      scene: '',
      // 支付固定手续费（元）
      feeFixAmt: '',
      // 支付手续费（%）
      feeRate: '',
      // 业务模式说明
      busiInstruction: '',
      // 资金流向说明
      capitalInstruction: '',
      // 功能用途说明
      functionInstruction: '',
      // 分账是否支持撤销交易
      repealFlag: '',
      // 分账是否支持退货交易
      refundFlag: '',
    },

    // 手机WAP支付配置开关标识：Y/N
    wapPayConfigFlag: '',
    // 手机WAP支付配置
    wapPayConfig: {
      // 手机WAP支付单笔额度
      webPayEveryDeal: '',
      // 手机WAP支付单日额度
      webPayEveryday: '',
      // 贷记卡费率是否开通
      creditOpenFlag: '',
      // 借记卡费率是否开通
      debitOpenFlag: '',
      // 手机网页支付手续费率列表
      wapFeeRateList: [],
    },
    aliDirectFlag: '',
    aliDirectStatus: {
      openStatus: '',
      refuseReason: '',
    },
    wxDirectFlag: '',
    wxDirectStatus: {
      openStatus: '',
      refuseReason: '',
    },

    // TS业务配置开关标识：Y/N
    tsSettleStatus: '', //TS结算配置状态 Y:开通 N:关闭
    // TS业务配置
    tsSettleConfig: {
      category: '0', //结算方式 0:按订单结算(TS) 1:按余额结算(T1 D1只支持余额结算)
      customMode: '', //是否摘要定制模式
      feeChargeType: '1', //交易手续费收取类型 1:实收 2:后收
      feeTypeASettlementList: [], //
      isMonthlyCleared: '0', //是否月末结清 (1：是，0：否) 默认否
      minAmt: '', //起结金额
      outSettleFlag: '2', //手续费外扣标记 1:外扣 2:内扣
      outSettleHuifuid: '', //结算手续费外扣时的ID
      outSettleAcctid: '', //结算手续费外扣时的SPIN子账户号
      period: '', //结算周期 枚举值：D:日结，W:周结，M:月结，S:季结,Y:年结 （默认日结）
      remainedAmt: '0', //留存金额
      settleAbstract: '', //结算摘要
      settleBatchNo: '', //结算批次号
      settleMerLevel: '', //商户等级 枚举值：1，2，3,4中的一种(4：优先结算)
      settleCycle: 'TS', //结算周期 枚举值：自动结算时为：T1或D1； TS结算时为：TS
      settleTime: '', //指定结算时间
      spardaFeeType: 'A', //结算信息手续费类型 枚举值：W:工作日、H：节假日、A：通用、D：手续费垫资 默认通用
      tokenNo: '', //绑卡id
    },
    // 全域资金开关
    outOrderFundsFlag: '',
    outOrderAcctCard: {
      selectCard: 'new',
      areaData: [],
      provId: '', //银行所在省
      areaId: '', // 银行所在市
      bankCode: '', //银行编号
      bankName: '', // 银行名称
      branchCode: '', //支行编号 -对公
      branchName: '', // 支行名称,对公卡必填
      cardName: '', // 卡户名
      cardNo: '', //卡号
      cardType: '0', // 卡类型 0:对公 1:对私法人 2:对私非法人
      mp: '', // 绑定手机号
      openLicenceNo: '', //开户许可证核准号
    },
    outOrderFundsConfig: {
      batchNoList: [],
      batchNo: '', // 批次入账时间
      batchAutoAcctFlag: '0', // 是否开通批次入账
      outOrderAutoAcctFlag: '1', // 是否开通自动入账
      feeChargeType: '1', //手续费收取类型
      feeMinAmt: '', //保底手续费
      feeRate: '', // 手续费率
      platformMerId: '', // 银行平台商账号
      fundsType: '1', // 资金模式
      outFundsGateId: 'ht1', //全域资金银行通道 ht1:华通银行 zb1:众邦银行
      fileF504: '',
    },
    outOrderAcctOpenFees: {
      feeChargeType: '1', //手续费收取类型
      publicFeeFixAmt: '', //对公固定手续费
      privateFeeFixAmt: '', // 对私固定手续费(元)
      outFeeAcctid: '',
      outFeeHuifuid: '',
    }, // 手续费
    // 全域资金（新网）
    outOrderFundsNewNetFlag: '',
    outOrderAcctOpenNewNetFees: {
      batchFeeFixAmt: '',
      batchFeeRate: '',
      minFixAmt: '',
      feeRate: '',
      privateFeeFixAmt: '',
      publicFeeFixAmt: '',
    },
    // 苏商
    outOrderAcctOpenSuShangFees: {
      batchFeeFixAmt: '',
      batchFeeRate: '',
      minFixAmt: '',
      feeRate: '',
      privateFeeFixAmt: '',
      publicFeeFixAmt: '',
    },
    // 资金归集
    // 资金归集开关标识：Y/N
    fundCollectionFlag: '',
    fundCollectionConfig: {
      modelType: '',
      fundCollectionHuifuId: '',
      file525: '',
    },
    // 跨境支付配置
    crossBorderPayConfigFlag: '',
    crossBorderPayConfig: {
      crossBorderB2bFeeRate: '',
      crossBorderB2bFixAmt: '',
      crossBorderRmbFeeRate: '',
      crossBorderMinSettleFixAmt: '',
    },
    settleShareConfigFlag: '',
    settleShareConfig: {
      decMaterialsFileId: '',
      isFreeze: '',
      isPublic: '',
      merType: '',
      settleMode: '',
      settleTime: '',
      shareAccountList: [],
      shareRate: '',
    },
  },
  // 交易手续费（内外扣）配置列表
  outFeeConfigList: [
    {
      outFeeFlag: '1',
      outFeeAcctId: '',
      outFeeHuifuId: '',
      feeChargeType: '1', // 交易手续费收取类型，默认实收
      payConfType: '',
      name: '',
    },
  ],
  // 银行卡绑定
  cardInfo: {
    cardType: '', // 结算卡类型 0-对公 1-对私法人 2-对私非法人
    cardName: '', // 结算卡户名
    cardNo: '', // 结算卡号
    areaData: [], // 结算卡银行所在省市编码列表
    provId: '', // 结算卡银行所在省编码
    areaId: '', // 结算卡银行所在市编码
    bankCode: '', // 结算卡银行号
    bankName: '', // 结算卡银行名称
    branchCode: '', // 结算卡支行联行号
    branchName: '', // 结算卡支行名称
    certType: '00', // 结算卡持卡人证件类型
    certNo: '', // 结算卡持卡人证件号码
    certBeginDate: '', // 结算卡持卡人证件有效期（起始）
    certEndDate: '', // 结算卡持卡人证件有效期（截止）
    certValidityType: '', // 结算卡持卡人证件有效期类型 Y-长期有效 N-非长期有效
    mp: '', // 结算卡绑定手机号
    corporateAcctPicIdF12: '', // 对公账户材料附件ID
    bankcardFrontPicIdF13: '', // 银行卡正面图片ID
    bankcardBackPicIdF14: '', // 银行卡反面图片ID
    proxyFileIdF15: '', // 委托授权书附件ID
    certAvatarPicIdF55: '', // 结算人身份证人像面照片ID
    certNationalEmblemPicIdF56: '', // 结算人身份证国徽面照片ID
    legalPassportPicId: '', // 结算人人像面图片ID
    legalHmtPassportPicId: '', // 结算人港澳台通行证正面图片ID
    legalOtherPicId: '', // 结算人其他证件图片ID
    openLicenceNo: '', // 开户许可证核准号
    openLicenceF08: '', //开户许可证
    noneSameNameSettlementF516: '', //非同名结算证明材料
  },
  // 结算配置开关标识：Y/N
  settleConfFlag: '',
  // 结算配置
  settleConfig: {
    settleCycle: '', //结算周期 T1 D1 TS
    fixedRatio: '', //结算手续费百分比
    constantAmt: '', //结算手续费固定金额
    settleType: '0', //结算方式，默认显示批次结算   0批次结算，1结算时间
    settleTime: '', //结算时间（定时结算有值，24小时制，HH:mm 格式）
    settleBatchNo: '0', //结算批次号 结算批次默认0-24点
    settleAbstract: '', //结算摘要
    minAmt: '', // 起结金额
    remainedAmt: '', // 留存金额
    prioritySettleFlag: '', //是否优先结算标识：Y/N
  },
  // 补充业务信息
  additionalBusiInfoConf: {
    // businessLicense: '', //经营许可证
    // platformOpenAcctContract: '', //平台用户开户协议
    // supplierContract: '', //供应商协议
    // logisticsVoucher: '', //发货记录/物流凭证
    fileMap: {}, //线上平台mcc补充材料
    onlineBusiType: '', //线上业务类型
    // 公众号
    onlineWoaBusiFlag: '', //线上公众号业务标识：Y/N
    onlineWoaAuthorizationLetters: '', //线上公众号使用授权函或开发证明材料（线上公众号与商户主体不一致时需要）
    onlineWoaName: '', //公众号名称
    onlineWoaTestAccount: '', //测试账号
    onlineWoaTestPassword: '', //测试账号对应密码
    onlineWoaMatchMerchFlag: '', //微信公众号主体是否与商户主体一致
    onlineWoaFunctionHomePicture: '', //功能首页
    onlineWoaProductDetailPage: '', //服务/商品明细页面
    onlineWoaOrderScenarioPage: '', //下单场景页面
    onlineWoaPaymentPage: '', //支付页面
    // 小程序
    onlineAppletBusiFlag: 'N', //线上小程序业务标识：Y/N
    onlineAppletAuthorizationLetters: '', //线上小程序使用授权函或开发证明材料（线上小程序与商户主体不一致时需要）
    onlineAppletName: '', //小程序名称
    onlineAppletTestAccount: '', //测试账号
    onlineAppletTestPassword: '', //测试账号对应密码
    onlineAppletMatchMerchFlag: '', //微信公众号主体是否与商户主体一致
    onlineAppletFunctionHomePicture: '', //功能首页
    onlineAppletProductDetailPage: '', //服务/商品明细页面
    onlineAppletOrderScenarioPage: '', //下单场景页面
    onlineAppletPaymentPage: '', //支付页面
    // APP
    onlineAppBusiFlag: 'N', //线上APP业务标识：Y/N
    onlineAppAuthorizationLetters: '', //线上APP使用授权函或开发证明材料（线上APP与商户主体不一致时需要）
    onlineAppName: '', //APP名称
    onlineAppDownloadUrl: '', //App下载地址
    onlineAppTestAccount: '', //测试账号
    onlineAppTestPassword: '', //测试账号对应密码
    onlineAppMatchMerchFlag: '', //微信公众号主体是否与商户主体一致
    onlineAppFunctionHomePicture: '', //功能首页
    onlineAppProductDetailPage: '', //服务/商品明细页面
    onlineAppOrderScenarioPage: '', //下单场景页面
    onlineAppPaymentPage: '', //支付页面
    onlineAppId: '',
    onlineAppIdName: '',
    onlineAppSupplement: '',
    onlineAppOtherMaterial: '',
    // PC网站
    onlineWebsiteBusiFlag: 'N', //线上网站业务标识：Y/N
    onlineWebsiteAuthorizationLetters: '', //线上网站使用授权函或开发证明材料（线上网站与商户主体不一致时需要）
    onlineWebsite: '', //PC网站域名
    onlineWebsiteIcpLicenseNum: '', //请输入ICP备案/许可证号
    onlineWebsiteTestAccount: '', //测试账号
    onlineWebsiteTestPassword: '', //测试账号对应密码
    onlineWebsiteMatchMerchFlag: '', //微信公众号主体是否与商户主体一致
    onlineWebsiteFunctionHomePicture: '', //功能首页
    onlineWebsiteProductDetailPage: '', //服务/商品明细页面
    onlineWebsiteOrderScenarioPage: '', //下单场景页面
    onlineWebsitePaymentPage: '', //支付页面
    // 其他
    onlineOtherBusiFlag: 'Y', //线上其它业务标识：Y/N
    onlineOtherValidInfo: '', //有效信息或链接地址
  },
  // 基础信息
  custType: '2', // 商户身份
  merIdentity: '',
  merLevel: '',
  openDate: '',
  offlineSceneFlag: 'Y', //商户有线下场所标识：Y/N
  onlineSceneFlag: 'N', //商户有线上平台标识：Y/N
  // 账户信息
  accountInfo: {
    loginName: '', //管理员账号
    smsSendFlag: '', //短信
    emailSendFlag: '', //邮箱
  },
  // 小微商户基本信息
  indvBaseInfo: {
    remarks: '',
    // 个人信息
    personInfoConfig: {
      certType: '00', //证件类型
      name: '', //姓名
      certNo: '', //证件号码
      certValidityType: 'N', //是否长期Y/N
      certBeginDate: '', //证照有效期开始
      certEndDate: '', //证照有效期结束
      mobileNo: '', //手机号
      email: '', //电子邮箱
      nation: 'CHN', //国籍
      occupation: '', //职业
      merAddr: '', //地址
      certAvatarPicIdF40: '', //身份证人像面
      certNationalEmblemPicIdF41: '', //身份证国徽面
      passportPicIdF42: '', //护照人像面
      hmtPassportPicIdF43: '', //港澳台通行证正面
      otherPicIdF44: '', //其他证件照片
      sex: '3', //性别，身份证OCR识别返回的结果,默认未知3
    },
    // 经营信息
    businessInfo: {
      shortName: '', //商户简称
      provId: '', //省code
      areaId: '', //市code
      districtId: '', //区code
      detailAddr: '', // 详细经营地址
      extMerId: '', // 外部商户号
      // onlineMcc: '', //线上平台所属业务MCC
      // offlineMcc: '', //线下平台所属业务MCC
      mcc: '', //平台所属业务MCC
      companyReceptionPicIdF478: '', //公司前台照
      companyWorkspacePicIdF371: '', //工作区域照
      shopFrontDoorPicIdF22: '', //店铺门头照
      shopInnerPicIdF24: '', //店铺内景照
      shopCheckoutCounterPicIdF105: '', //店铺收银台照
    },
  },
  // 企业商户
  entBaseInfo: {
    // 平台商户配置
    merType: '1', //商户类型
    relatedHuifuId: '', //关联商户
    useBusinessFlag: 'N', //商户经营资质
    useTransFlag: 'N', //商户交易资质
    remarks: '',
    // 营业执照
    licenseInfo: {
      regName: '', // 商户注册名称
      licenseCode: '', // 营业执照编号
      licenseType: '1', // 营业执照类型：1-营业执照多证合一，2-营业执照，3-事业单位法人证书
      licenseValidityType: 'N', // 营业执照有效期是否长期有效：Y/N
      licenseBeginDate: '', // 营业执照有效期开始日期
      licenseEndDate: '', // 营业执照有效期截止日期
      regProvId: '', // 营业执照注册省ID
      regAreaId: '', // 营业执照注册市ID
      regDistrictId: '', // 营业执照注册区ID
      regDetail: '', // 营业执照注册详细地址
      licensePicIdF07: '', // 营业执照附件
      esDate: '', // 成立日期(开业日期)，取营业执照OCR识别返回的值
      operateScope: '', // 经营范围，取营业执照OCR识别返回的值
      regCap: '', // 注册资本，取营业执照OCR识别返回的值
      licensePicOcrSeqId: '', // 营业执照附件OCR流水号
    },
    // 法人信息
    legalCertInfo: {
      legalNation: '', // 国籍
      legalCertType: '00', //法人证件类型
      legalName: '', //法人姓名
      legalCertNo: '', //证件号码
      legalCertValidityType: 'N', //	法人证件有效期开始日期：Y/N
      legalCertBeginDate: '', //法人证件有效期开始日期
      legalCertEndDate: '', //法人证件有效期截止日期
      legalPhone: '', //法人手机号
      legalCertAddress: '', //法人地址
      isBenefitPerson: 'Y', //法人是否为受益人标识：Y/N
      legalCertAvatarPicIdF02: '', //法人身份证人像面图片ID F02
      legalCertNationalEmblemPicIdF03: '', //法人身份证国徽面图片ID F03
      legalPassportPicIdF30: '', //法人护照人像面图片ID F30
      legalHmtPassportPicIdF31: '', //法人港澳台通行证正面图片ID F31
      legalOtherPicIdF32: '', //法人其他证件图片ID F32
      legalPicIdF511: '',
      legalPicIdF512: '',
      legalCertAvatarPicOcrSeqId: '', //法人身份证人像面OCR流水号
      legalCertNationalEmblemPicOcrSeqId: '', //法人身份证国徽面OCR流水号
      beneficiaryInfoList: [
        {
          uboIdDocName: '', //受益人姓名
          boMobileNo: '', //受益人手机
          finalBeneficiaryMode: '', //受益人方式
          uboIdDocAddress: '', //受益人地址
          uboIdDocType: '00', //受益人证件类型
          uboIdDocNumber: '', //受益人证件号码
          uboValidityType: 'N', //受益人证件有效期是否长期有效：Y/N
          uboPeriodBegin: '',
          uboPeriodEnd: '',
          boCertPicFrontJfileId: '', // 证件人像面
          boCertPicBackJfileId: '', // 证件国徽面
        },
      ], //受益人列表
      removedBeneficiaryInfoList: [], // 删除的受益人ID列表
      removedShareHolderIdList: [], // 删除的股东人Id列表
      // 企业控股股东信息
      shareHolderInfos: [],
      isShareHolderPerson: 'Y', // 股东是否包含法人
    },
    // 经营信息
    businessInfo: {
      entType: '', //公司类型
      shortName: '', //商户简称
      enName: '', //英文名称
      receiptName: '', //小票名称
      servicePhone: '', //客服电话
      provId: '', //省code
      areaId: '', //市code
      districtId: '', //区code
      detailAddr: '', // 详细经营地址
      extMerId: '', // 外部商户号
      // onlineMcc: '', //线上平台所属业务MCC
      // offlineMcc: '', //线下平台所属业务MCC
      mcc: '', //平台所属业务MCC
      companyReceptionPicIdF478: '', //公司前台照
      companyWorkspacePicIdF371: '', //工作区域照
      shopFrontDoorPicIdF22: '', //店铺门头照
      shopInnerPicIdF24: '', //店铺内景照
      shopCheckoutCounterPicIdF105: '', //店铺收银台照
    },
    // 联系人信息
    contactInfo: {
      contactName: '', // 联系人姓名
      contactMobileNo: '', // 联系人手机号
      contactEmail: '', // 联系人电子邮箱
    },
    authorizationVerifyConf: {
      verificationMode: '',
      verifyName: '',
      certNo: '',
      phoneNum: '',
      updateTime: '',
    },
  },
  // 协议信息列表
  contractList: [],
  // 最新协议
  newestContractList: [],
  // 其他业务配置
  otherBusiConfig: {},
  // 产品信息 账户信息
  productInfo: {
    accountInfoList: [],
  },
  // 服务费用
  enterFeeConfig: {
    enterFeeFlag: '',
    enterFee: '',
  },

  // 所有领域开关配置项
  sphereModuleConfigs: [
    {
      label: '微信支付配置',
      prop: 'wechatPayConfigFlag',
      refName: 'wechatPayConfigRef',
      id: 'wxPayModule',
      desc: '',
      order: 1,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [1],
    },
    {
      label: '支付宝支付配置',
      prop: 'alipayConfigFlag',
      refName: 'aliPayConfigRef',
      id: 'aliPayModule',
      desc: '',
      order: 2,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [1],
    },
    {
      label: 'POS刷卡支付配置',
      prop: 'bankcardPaymentConfigFlag',
      refName: 'bankcardPayConfigRef',
      id: 'posPayModule',
      desc: '',
      order: 3,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [1],
    },
    {
      label: '银联二维码支付配置',
      prop: 'unionPayQrPaymentConfigFlag',
      refName: 'unionPayQrPayConfigRef',
      id: 'unionQrPayModule',
      desc: '',
      order: 4,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [1],
    },
    {
      label: '多方分账配置',
      prop: 'splitConfigFlag',
      refName: 'splitConfigRef',
      id: 'splitPayModule',
      desc: '',
      order: 5,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '快捷支付配置',
      prop: 'quickPayConfigFlag',
      refName: 'quickPayConfigRef',
      id: 'quickPayModule',
      desc: '',
      order: 6,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '网银支付配置',
      prop: 'onlinePayConfigFlag',
      refName: 'onlinePayConfigRef',
      id: 'onlinePayModule',
      desc: '',
      order: 7,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '手动取现配置',
      prop: 'cashConfigFlag',
      refName: 'cashConfigRef',
      id: 'encashmentModule',
      desc: '',
      order: 8,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '手机WAP支付配置',
      prop: 'wapPayConfigFlag',
      refName: 'wapPayConfigRef',
      id: 'wapPayModule',
      desc: '',
      order: 9,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '余额支付配置',
      prop: 'balancePayConfigFlag',
      refName: 'balancePayConfigRef',
      id: 'balancePayModule',
      desc: '',
      order: 10,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '补贴支付配置',
      prop: 'combinePayConfigFlag',
      refName: 'combinePayConfigRef',
      id: 'subsidyPayModule',
      desc: '',
      order: 11,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '银行大额转账',
      prop: 'largeTransPayFlag',
      refName: 'largeTransConfigRef',
      id: 'largeAmtPayBankModule',
      desc: '',
      order: 12,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '代发配置',
      prop: 'agentPayConfigFlag',
      refName: 'agentPayConfigRef',
      id: 'surrogateModule',
      desc: '',
      order: 13,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '全域资金管理配置',
      prop: 'outOrderFundsFlag',
      refName: 'outOrderFundsConfigRef',
      id: 'outOrderFundsModule',
      desc: '',
      order: 14,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: true, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '钱包配置',
      prop: 'walletConfigFlag',
      refName: 'walletPayConfigRef',
      id: 'walletConfModule',
      desc: '',
      order: 15,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '电子账户配置',
      prop: 'elecAcctConfigFlag',
      refName: 'elecAcctConfigRef',
      id: 'elecAcctModule',
      desc: '',
      order: 16,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '资金归集配置',
      prop: 'fundCollectionFlag',
      refName: 'fundCollectionConfigRef',
      id: 'fundCollectionModule',
      desc: '',
      order: 17,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '跨境支付配置',
      prop: 'crossBorderPayConfigFlag',
      refName: 'crossBorderPayConfigRef',
      id: 'crossBorderPayModule',
      desc: '',
      order: 18,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '多方结算配置',
      prop: 'settleShareConfigFlag',
      refName: 'settleShareConfigRef',
      id: 'settleShareModule',
      desc: '',
      order: 19,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '银联线上收银台',
      prop: 'uniAppPaymentConfFlag',
      refName: 'uniAppPaymentConfRef',
      id: 'unionAppModule',
      desc: '',
      order: 20,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
    {
      label: '网银充值配置',
      prop: 'onlineRechargeConfigFlag',
      refName: 'onlineRechargeConfigRef',
      id: 'onlineRechargeModule',
      desc: '',
      order: 21,
      status: 1, // 该领域模块是否可用，0 不可用，不展示， 1 可用，展示
      disabled: false, // 不可用状态时，开前交互还展示，但不渲染对应的领域组件
      groupOwner: [2],
    },
  ],
};

export default merDefaultForm;
