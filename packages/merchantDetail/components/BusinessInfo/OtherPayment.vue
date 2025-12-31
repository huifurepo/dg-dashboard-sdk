<!-- 商户详情其他支付信息 -->
<template>
  <CommonCollapseItem head-title="其他支付" head-bg-color="grey" name="otherPayment">
    <el-descriptions title="" direction="vertical" :colon="false">
      <!-- 补贴支付 -->
      <el-descriptions-item v-if="showModuleConfig.merCombinePayFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/combine.svg')" alt="" srcset=""></el-image>
          <span>补贴支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.combinePayConfigFlag === 'Y' }">
            {{ combinePayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.combinePayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('5')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 手动提现 -->
      <el-descriptions-item v-if="showModuleConfig.cashOpenFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/cash.svg')" alt="" srcset=""></el-image>
          <span>手动取现</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.cashConfigFlag === 'Y' }">
            {{ cashPayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.cashConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('6')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 余额支付 -->
      <el-descriptions-item v-if="showModuleConfig.balancePayFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/balance.svg')" alt="" srcset=""></el-image>
          <span>余额支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.balancePayConfigFlag === 'Y' }">
            {{ balancePayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.balancePayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('7')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 快捷支付 -->
      <el-descriptions-item v-if="showModuleConfig.quickFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/quick-pay.svg')" alt="" srcset=""></el-image>
          <span>快捷支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.quickPayConfigFlag === 'Y' }">
            {{ quickPayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.quickPayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('8')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 网银支付 -->
      <el-descriptions-item v-if="showModuleConfig.onlineFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/online-pay.svg')" alt="" srcset=""></el-image>
          <span>网银支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.onlinePayConfigFlag === 'Y' }">
            {{ onlinePayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.onlinePayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('9')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 网银支付 -->
      <el-descriptions-item v-if="showModuleConfig.onlineRechargeFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/online-pay.svg')" alt="" srcset=""></el-image>
          <span>网银充值</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.onlineRechargeConfigFlag === 'Y' }">
            {{ otherPayConfig.onlineRechargeConfigFlag | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.onlineRechargeConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('31')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 手机WAP支付 -->
      <el-descriptions-item v-if="showModuleConfig.webFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/web-pay.svg')" alt="" srcset=""></el-image>
          <span>手机WAP支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.wapPayConfigFlag === 'Y' }">
            {{ wapPayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.wapPayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('10')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 银行大额支付 -->
      <el-descriptions-item v-if="showModuleConfig.largeAmtTransFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/large-pay.svg')" alt="" srcset=""></el-image>
          <span>银行大额支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.largeTransPayFlag === 'Y' }">
            {{ largeTransPayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.largeTransPayFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('11')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 代发 -->
      <el-descriptions-item v-if="showModuleConfig.agentpayOpenFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/agent-pay.svg')" alt="" srcset=""></el-image>
          <span>代发</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.agentPayConfigFlag === 'Y' }">
            {{ agentPayStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.agentPayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('12')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 多方分账 -->
      <el-descriptions-item v-if="showModuleConfig.splitOpenFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/split-pay.svg')" alt="" srcset=""></el-image>
          <span>多方分账</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.splitConfigFlag === 'Y' }">
            {{ splitConfigStatus | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.splitConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('13')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 全域资金管理 -->
      <el-descriptions-item v-if="showModuleConfig.outOrderFundsFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/outfund.svg')" alt="" srcset=""></el-image>
          <span>全域资金管理</span>
        </div>
        <div class="content-box">
          <!--          <span-->
          <!--            :class="{-->
          <!--              active: outOrderFundsStatus === '开通',-->
          <!--              state: outOrderFundsStatus === '处理中',-->
          <!--              failed: outOrderFundsStatus === '失败',-->
          <!--            }"-->
          <!--          >-->
          <!--            {{ outOrderFundsStatus }}-->
          <!--          </span>-->
          <el-button type="text" @click="gotoDetailPage()"> 详情</el-button>
          <!--          <el-button-->
          <!--            v-if="otherPayConfig.outOrderFundsConfig.outOrderFundsStatus === 'F'"-->
          <!--            class="content-box-button"-->
          <!--            type="text"-->
          <!--            @click="gotoEditBusiPage"-->
          <!--          >-->
          <!--            重新开通-->
          <!--          </el-button>-->
        </div>
        <!-- 开通失败显示原因 -->
        <!--        <div v-if="otherPayConfig.outOrderFundsConfig.outOrderFundsStatus === 'F'" class="content-box failed">-->
        <!--          失败原因：<span class="failed">-->
        <!--            {{ otherPayConfig.outOrderFundsConfig.outOrderFundsDesc }}-->
        <!--          </span>-->
        <!--        </div>-->
      </el-descriptions-item>
      <!-- 微信直连 -->
      <el-descriptions-item v-if="showModuleConfig.wechatDirectFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wechat-direct.svg')" alt="" srcset=""></el-image>
          <span>微信直连</span>
        </div>
        <div class="content-box">
          <WechatDirect
            :props-merchant-detail-info="propsMerchantDetailInfo"
            :at-category-info="atCategoryInfo"
            :props-from-my-flag="propsFromMyFlag"
            :permission-config="permissionConfig"
          />
        </div>
      </el-descriptions-item>
      <!-- 支付宝直连 -->
      <el-descriptions-item v-if="showModuleConfig.aliDirectFlag">
        <div slot="label" class="label-box">
          <el-image
            class="image-box"
            :src="require('@/assets/ico/ali-direct.svg')"
            alt=""
            srcset=""
            :props-from-my-flag="propsFromMyFlag"
          ></el-image>
          <span>支付宝直连</span>
        </div>
        <div class="content-box">
          <AliDirect
            :props-merchant-detail-info="propsMerchantDetailInfo"
            :at-category-info="atCategoryInfo"
            :permission-config="permissionConfig"
            :props-ali-direct-mini-flag="showModuleConfig.aliDirectMiniFlag"
          />
        </div>
      </el-descriptions-item>
      <!-- &新增记账簿功能& -->
      <el-descriptions-item v-if="showModuleConfig.allowMerWalletFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wallet.svg')" alt="" srcset=""></el-image>
          <span>钱包</span>
        </div>
        <div class="content-box">
          <span :class="{ active: checkWalletStat }">
            {{ getWalletFlag() | configFlagFormat }}
          </span>
          <el-button v-if="checkWalletStat" class="content-box-button" type="text" @click="showDrawer('15')">
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 电子账户 -->
      <el-descriptions-item v-if="showModuleConfig.elecAcctConfigFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wallet.svg')" alt="" srcset=""></el-image>
          <span>电子账户</span>
        </div>
        <div class="content-box">
          <span v-if="otherPayConfig.elecAcctConfigFlag === 'Y'" :class="{ active: checkElecAcctStat }">
            {{ otherPayConfig.elecAcctConfig.bankStatus | outOrderFundsConfigFlagFormat }}
          </span>
          <span v-else>未开通</span>
          <el-button
            v-if="otherPayConfig.elecAcctConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('16')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 资金归集 -->
      <el-descriptions-item v-if="showModuleConfig.fundCollectionFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/outfundsicon.svg')" alt="" srcset=""></el-image>
          <span>资金归集</span>
        </div>
        <div class="content-box">
          <span v-if="otherPayConfig.fundCollectionFlag === 'Y'" :class="{ active: true }">已开通</span>
          <span v-else>未开通</span>
        </div>
      </el-descriptions-item>
      <!-- 跨境支付 -->
      <el-descriptions-item v-if="showModuleConfig.crossBorderPayConfigFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/cross-pay.svg')" alt="" srcset=""></el-image>
          <span>跨境支付</span>
        </div>
        <div class="content-box">
          <span
            v-if="otherPayConfig.crossBorderPayConfigFlag"
            :class="{ active: otherPayConfig.crossBorderPayConfigFlag === 'Y' }"
          >
            {{ otherPayConfig.crossBorderPayConfigFlag | outOrderFundsConfigFlagFormat }}
          </span>
          <span v-else>未开通</span>
          <el-button
            v-if="otherPayConfig.crossBorderPayConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('22')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <el-descriptions-item v-if="showModuleConfig.uniAppPaymentConfFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/combine.svg')" alt="" srcset=""></el-image>
          <span>银联线上收银台</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.uniAppPaymentConfFlag === 'Y' }">
            {{ otherPayConfig.uniAppPaymentConfFlag | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.uniAppPaymentConfFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('25')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <el-descriptions-item v-if="showModuleConfig.settleShareConfigFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/settle.svg')" alt="" srcset=""></el-image>
          <span>多方结算</span>
        </div>
        <div class="content-box">
          <span
            v-if="otherPayConfig.settleShareConfigFlag"
            :class="{ active: otherPayConfig.settleShareConfigFlag === 'Y' }"
          >
            {{ otherPayConfig.settleShareConfigFlag | outOrderFundsConfigFlagFormat }}
          </span>
          <span v-else>未开通</span>
          <el-button
            v-if="otherPayConfig.settleShareConfigFlag === 'Y'"
            lass="content-box-button"
            type="text"
            @click="showDrawer('24')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 微信支付分 -->
      <el-descriptions-item v-if="showModuleConfig.allowWxPaySplitFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wallet.svg')" alt="" srcset=""></el-image>
          <span>微信支付分</span>
        </div>
        <div class="content-box">
          <span v-if="wxFenStat === 1" :class="{ active: wxFenStat === 1 }">已开通</span>
          <span v-else-if="wxFenStat === 'HP'" :class="{ active: wxFenStat === 1 }">审核中</span>
          <span v-else>未开通</span>
          <el-button v-if="wxFenStat === 1" class="content-box-button" type="text" @click="showDrawer('28')">
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- &新增记账簿功能& 钱包配置 -->
      <!-- <el-descriptions-item v-if="showModuleConfig.purseCombinePayFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wallet.svg')" alt="" srcset=""></el-image>
          <span>钱包配置</span>
        </div>
        <div class="content-box">
          <span v-if="otherPayConfig.walletConfigFlag" :class="{ active: otherPayConfig.walletConfigFlag === 'Y' }">
            {{ otherPayConfig.walletConfigFlag | openWalletPayConfigFlagFormat }}
          </span>
          <span v-else>未开通</span>
          <el-button
            v-if="otherPayConfig.walletConfigFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('23')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item> -->
      <el-descriptions-item>
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/express.svg')" alt="" srcset=""></el-image>
          <span>运通卡支付</span>
        </div>
        <div class="content-box">
          <template v-if="expressStatus === 'S' && otherPayConfig.expressFlag === 'Y'">
            <span class="active">已开通</span>
            <el-button class="content-box-button" type="text" @click="showDrawer('29')">详情</el-button>
          </template>
          <template v-else-if="expressStatus === 'F'">
            <el-tooltip class="item" effect="dark" :content="expressFailReason" placement="top-start">
              <span class="active"><i class="el-icon-question"></i>开通失败</span>
            </el-tooltip>
          </template>
          <template v-else>
            <span>未开通</span>
          </template>
        </div>
      </el-descriptions-item>
      <!-- 支付宝先享后付 -->
      <el-descriptions-item v-if="showModuleConfig.allowAliBnplFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wallet.svg')" alt="" srcset=""></el-image>
          <span>支付宝先享后付</span>
        </div>
        <div class="content-box">
          <span v-if="otherPayConfig.aliBnplFlag" :class="{ active: otherPayConfig.aliBnplFlag === 'Y' }">
            {{ otherPayConfig.aliBnplFlag | outOrderFundsConfigFlagFormat }}
          </span>
          <span v-else>未开通</span>
          <el-button
            v-if="otherPayConfig.aliBnplFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('26')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 国际外卡支付 -->
      <el-descriptions-item v-if="otherPayConfig.hkCardFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/dollar-card.svg')" alt="" srcset=""></el-image>
          <span>国际外卡支付</span>
        </div>
        <div class="content-box">
          <span
            v-if="otherPayConfig.hkCardFlag"
            :class="{ active: otherPayConfig.hkCardFlag === 'S', state: otherPayConfig.hkCardFlag === 'I' }"
          >
            {{ otherPayConfig.hkCardFlag | hkCardFlagFormat }}
          </span>
          <span v-else>未开通</span>
          <el-button
            v-if="otherPayConfig.hkCardFlag === 'S'"
            class="content-box-button"
            type="text"
            @click="showDrawer('27')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
      <!-- 灵工支付 -->
      <el-descriptions-item v-if="showModuleConfig.allowFlexiblePayFlag">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/combine.svg')" alt="" srcset=""></el-image>
          <span>灵工支付</span>
        </div>
        <div class="content-box">
          <span :class="{ active: otherPayConfig.flexiblePayFlag === 'Y' }">
            {{ otherPayConfig.flexiblePayFlag | configFlagFormat }}
          </span>
          <el-button
            v-if="otherPayConfig.flexiblePayFlag === 'Y'"
            class="content-box-button"
            type="text"
            @click="showDrawer('30')"
          >
            详情
          </el-button>
        </div>
      </el-descriptions-item>
    </el-descriptions>
    <el-drawer :title="drawerTitle" :visible.sync="drawerVisible" direction="rtl" size="55%">
      <CombinePayDetail
        v-if="drawerTitle === '补贴支付'"
        ref="combinePayRef"
        :props-out-fee-config="outFeeConfig"
        :props-combine-pay-config="otherPayConfig.combinePayConfig"
      ></CombinePayDetail>
      <EnchashmentDetail
        v-if="drawerTitle === '手动取现'"
        :props-out-fee-config="outFeeConfig"
        :props-cash-config-list="otherPayConfig.cashConfigList"
      ></EnchashmentDetail>
      <BalancePayDetail
        v-if="drawerTitle === '余额支付'"
        ref="balancePayRef"
        :props-out-fee-config="outFeeConfig"
        :props-balance-pay-config="otherPayConfig.balancePayConfig"
      ></BalancePayDetail>
      <QuickPayDetail
        v-if="drawerTitle === '快捷支付'"
        :props-out-fee-config="outFeeConfig"
        :props-quick-pay-config="otherPayConfig.quickPayConfig"
      ></QuickPayDetail>
      <OnlinePayDetail
        v-if="drawerTitle === '网银支付'"
        :props-out-fee-config="outFeeConfig"
        :props-online-pay-config="otherPayConfig.onlinePayConfig"
      ></OnlinePayDetail>
      <OnlineRechargeDetail
        v-if="drawerTitle === '网银充值'"
        :props-out-fee-config="outFeeConfig"
        :props-online-pay-config="otherPayConfig.onlineRechargeConfig"
      ></OnlineRechargeDetail>
      <WapPayDetail
        v-if="drawerTitle === '手机WAP支付'"
        :props-out-fee-config="outFeeConfig"
        :props-wap-pay-config="otherPayConfig.wapPayConfig"
      ></WapPayDetail>
      <LargeTransDetail
        v-if="drawerTitle === '银行大额支付'"
        :props-out-fee-config="outFeeConfig"
        :props-large-trans-config="otherPayConfig.largeTransConfigInfo"
        :props-large-trans-config-flag="otherPayConfig.largeTransConfigFlag"
      ></LargeTransDetail>
      <AgentPayDetail
        v-if="drawerTitle === '代发支付'"
        ref="agentPayRef"
        :props-out-fee-config="outFeeConfig"
        :props-agent-pay-config="otherPayConfig.agentPayConfig"
      ></AgentPayDetail>
      <SplitConfigDetail
        v-if="drawerTitle === '多方分账支付'"
        ref="splitConfigRef"
        :props-cust="propsCust"
        :props-out-fee-config="outFeeConfig"
        :props-split-config="otherPayConfig.splitConfig"
      ></SplitConfigDetail>
      <OutOrderFundsConfigDetail
        v-if="drawerTitle === '全域资金管理'"
        ref="outOrderFundsConfigRef"
        :out-order-funds-config="otherPayConfig.outOrderFundsConfig"
        :out-order-acct-open-fees="otherPayConfig.outOrderAcctOpenFees"
      ></OutOrderFundsConfigDetail>
      <WalletPayDetail
        v-if="drawerTitle === '钱包'"
        ref="walletPayDetailRef"
        :props-wallet-pay-config="otherPayConfig.walletConfig"
        :props-wallet-payment-config="otherPayConfig.walletPaymentConfig"
        :props-out-fee-config="propsOutFeeConfigList"
      ></WalletPayDetail>
      <ElecAcctDetail
        v-if="drawerTitle === '电子账户'"
        ref="elecAcctDetailRef"
        :mer-level="propsMerchantDetailInfo.merLevel"
        :cust-type="propsMerchantDetailInfo.custType"
        :props-elec-acct-config="otherPayConfig.elecAcctConfig"
      ></ElecAcctDetail>
      <CrossBorderPayDetail
        v-if="drawerTitle === '跨境支付'"
        ref="crossBorderPayDetailRef"
        :props-cross-border-pay-config="otherPayConfig.crossBorderPayConfig"
        :props-out-fee-config="outFeeConfig"
      ></CrossBorderPayDetail>
      <SettleSharePayDetail
        v-if="drawerTitle === '多方结算'"
        ref="settleSharePayDetailRef"
        :props-settle-share-config="otherPayConfig.settleShareConfig"
      ></SettleSharePayDetail>
      <WxFenDetail
        v-if="drawerTitle === '微信支付分'"
        ref="wxFenDetailRef"
        :props-wx-fen-detail="wxFenDetail"
      ></WxFenDetail>
      <UniAppPaymentDetail
        v-if="drawerTitle === '银联线上收银台'"
        ref="uniAppPaymentDetailRef"
        :props-uni-app-payment-conf="otherPayConfig.uniAppPaymentConf"
        :props-out-fee-config="outFeeConfig"
      ></UniAppPaymentDetail>
      <ExpressPayDetail
        v-if="drawerTitle === '运通卡支付'"
        ref="expressPayDetailRef"
        :props-express-pay-conf="otherPayConfig.expressPayConfig"
      ></ExpressPayDetail>
      <AliBnplDetail
        v-if="drawerTitle === '支付宝先享后付'"
        ref="wxFenDetailRef"
        :props-out-fee-config="outFeeConfig"
        :props-ali-bnpl-config="otherPayConfig.aliBnplConfig"
      ></AliBnplDetail>
      <HkBossCardDetail
        v-if="drawerTitle === '国际外卡支付'"
        ref="wxFenDetailRef"
        :props-out-fee-config="outFeeConfig"
        :props-hk-card-config="otherPayConfig.hkCardConfig"
      ></HkBossCardDetail>
      <FlexiblePayDetail
        v-if="drawerTitle === '灵工支付'"
        ref="flexibleDetailRef"
        :props-out-fee-config="outFeeConfig"
        :props-flexible-pay-conf="otherPayConfig.flexiblePayConf"
      ></FlexiblePayDetail>
    </el-drawer>
  </CommonCollapseItem>
</template>
<script>
// vuex
// import { mapGetters } from 'vuex'; // 枚举常量
import {
  OPEN_STATUS_FIVE_MAP,
  OPEN_STATUS_MAP,
  OPEND_STATUS_MAP,
} from '../../../../src/config/enum-map/business-info-enum'; // 组件
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';

import CombinePayDetail from './OtherPaymentDetail/CombinePayDetail.vue';
import EnchashmentDetail from './OtherPaymentDetail/EnchashmentDetail.vue';
import BalancePayDetail from './OtherPaymentDetail/BalancePayDetail.vue';
import QuickPayDetail from './OtherPaymentDetail/QuickPayDetail.vue';
import OnlinePayDetail from './OtherPaymentDetail/OnlinePayDetail.vue';
import OnlineRechargeDetail from './OtherPaymentDetail/OnlineRechargeDetail.vue';
import WapPayDetail from './OtherPaymentDetail/WapPayDetail.vue';
import LargeTransDetail from './OtherPaymentDetail/LargeTransDetail.vue';
import AgentPayDetail from './OtherPaymentDetail/AgentPayDetail.vue';
import SplitConfigDetail from './OtherPaymentDetail/SplitConfigDetail.vue';
import OutOrderFundsConfigDetail from './OtherPaymentDetail/OutOrderFundsConfigDetail.vue';
import WechatDirect from './WechatDirect/index.vue';
import AliDirect from './AliDirect/index.vue';
import WalletPayDetail from './OtherPaymentDetail/WalletPayDetail.vue';
import ElecAcctDetail from './OtherPaymentDetail/ElecAcctDetail.vue';
import CrossBorderPayDetail from './OtherPaymentDetail/CrossBorderPayDetail.vue';
import SettleSharePayDetail from './OtherPaymentDetail/SettleSharePayDetail.vue';
import WxFenDetail from './OtherPaymentDetail/WxFenDetail.vue';
import ExpressPayDetail from './OtherPaymentDetail/ExpressPayDetail.vue';
import AliBnplDetail from './OtherPaymentDetail/AliBnplDetail.vue';
import UniAppPaymentDetail from './OtherPaymentDetail/UniAppPaymentDetail.vue';
import HkBossCardDetail from './OtherPaymentDetail/BossCardDetail.vue';

// todo

import { queryAtCategory } from '../../../../src/api/bffcustmng/merchant';
import { queryWxPaySplitConfig } from '../../../../src/spin-api/bff/merchant.js';
import { queryHmauthDetailFilter } from '../../../../src/spin-api/bffcustmng/merchant';
import FlexiblePayDetail from './OtherPaymentDetail/FlexiblePayDetail.vue';

export default {
  name: 'MerchantDetailOtherPayment',
  components: {
    CommonCollapseItem,
    CombinePayDetail,
    EnchashmentDetail,
    BalancePayDetail,
    QuickPayDetail,
    OnlinePayDetail,
    OnlineRechargeDetail,
    WapPayDetail,
    LargeTransDetail,
    AgentPayDetail,
    SplitConfigDetail,
    OutOrderFundsConfigDetail,
    WechatDirect,
    AliDirect,
    WalletPayDetail,
    ElecAcctDetail,
    CrossBorderPayDetail,
    SettleSharePayDetail,
    UniAppPaymentDetail,
    WxFenDetail,
    ExpressPayDetail,
    AliBnplDetail,
    HkBossCardDetail,
    FlexiblePayDetail,
  },
  filters: {
    configFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    outOrderFundsConfigFlagFormat(value) {
      return OPEN_STATUS_FIVE_MAP[value] || '未开通';
    },

    hkCardFlagFormat(value) {
      const map = {
        P: '开通中',
        S: '已开通',
        F: '开通失败',
        I: '开通中',
      };
      return map[value] || '未开通';
    },

    openWalletPayConfigFlagFormat(value) {
      return OPEND_STATUS_MAP[value] || '未开通';
    },
  },
  props: {
    propsMerchantDetailInfo: {
      type: Object,
      default: null,
    },
    propsOutFeeConfigList: {
      type: Array,
      default: () => [],
    },
    propsCust: {
      type: String,
      default: '',
    },
    propsFromMyFlag: {
      type: Boolean,
      default: false,
    },
    permissionConfig: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      drawerTitle: '',
      outFeeConfig: {},
      drawerVisible: false,
      atCategoryInfo: {
        wxSettlementId: '',
        wxIndustryName: '',
        wxFeeRate: '',
        aliShopIndustryCategoryTwoCode: '',
      },
      showModuleConfig: {},
      wxFenStat: 0,
      wxFenDetail: [
        {
          app_id: '', // 商户公众号AppID
          fee_charge_type: '', // 手续费收取类型
          fee_rate: '', // 支付分手续费
          fee_type: '', // 业务类型
          out_fee_acctid: '', // 手续费外扣账户号
          out_fee_flag: '', // 手续费扣收类型
          out_fee_huifuid: '', // 手续费外扣商户号
          service_id: '', // 微信分配的服务ID
          state: '', // 状态
          trade_scene: '', // 交易场景
        },
      ],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    // 补贴状态
    combinePayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('subsidyPay')) {
        return 'HP';
      }
      return this.otherPayConfig.combinePayConfigFlag;
    },
    // 取现状态
    cashPayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('encashment')) {
        return 'HP';
      }
      return this.otherPayConfig.cashConfigFlag;
    },
    // 余额状态
    balancePayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('balancePay')) {
        return 'HP';
      }
      return this.otherPayConfig.balancePayConfigFlag;
    },
    // 快捷状态
    quickPayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('quickPay')) {
        return 'HP';
      }
      return this.otherPayConfig.quickPayConfigFlag;
    },
    // 网银状态
    onlinePayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('onlinePay')) {
        return 'HP';
      }
      return this.otherPayConfig.onlinePayConfigFlag;
    },
    // wap状态
    wapPayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('wapPay')) {
        return 'HP';
      }
      return this.otherPayConfig.wapPayConfigFlag;
    },
    // 大额状态
    largeTransPayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('largeAmtPay')) {
        return 'HP';
      }
      return this.otherPayConfig.largeTransPayFlag;
    },
    // 代发状态
    agentPayStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('surrogate')) {
        return 'HP';
      }
      return this.otherPayConfig.agentPayConfigFlag;
    },
    // 分账状态
    splitConfigStatus() {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('split')) {
        return 'HP';
      }
      return this.otherPayConfig.splitConfigFlag;
    },
    expressStatus() {
      return this.otherPayConfig.expressPayConfig?.expressOpenStatus;
    },
    expressFailReason() {
      return this.otherPayConfig.expressPayConfig?.expressFailReason;
    },
    // 判断钱包状态
    checkWalletStat() {
      let returnStat = false;
      //
      if (
        this.otherPayConfig?.walletConfig?.openWallet === 'Y' ||
        this.otherPayConfig?.walletConfig?.openWalletJzb === 'Y'
      ) {
        returnStat = true;
      }
      return returnStat;
    },
    // 判断电子账户状态
    checkElecAcctStat() {
      return this.otherPayConfig?.elecAcctConfigFlag === 'Y' && this.otherPayConfig?.elecAcctConfig?.bankStatus === 'S';
    },
    // 其他支付配置 &新增记账簿功能&
    otherPayConfig: function () {
      return this.propsMerchantDetailInfo?.otherPayConf || {};
    },
    // 全域资金状态
    outOrderFundsStatus: function () {
      const { outOrderFundsStatus } = this.otherPayConfig?.outOrderFundsConfig;
      const { outOrderFundsFlag } = this.otherPayConfig;
      let returnState = '未开通';
      //
      if (!outOrderFundsStatus && !outOrderFundsFlag) {
        returnState = '未开通';
      }
      //
      if (!outOrderFundsFlag) {
        //
        if (outOrderFundsStatus === 'S') {
          returnState = '处理中';
          //
        } else if (outOrderFundsStatus === 'F') {
          returnState = '失败';
          //
        } else if (outOrderFundsStatus === 'P') {
          returnState = '处理中';
        }
      } else {
        returnState = outOrderFundsFlag === 'N' ? '关闭' : '开通';
      }
      return returnState;
    },
  },
  watch: {
    propsMerchantDetailInfo: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据
       * @param {Object} newValue
       */
      async handler(newValue) {
        // huifuId存在
        if (newValue) {
          const { productInfo, huifuId } = newValue;
          // productId
          if (newValue?.huifuId) {
            await this.getShowModuleConfig();
            const { data } = await queryAtCategory({ productId: productInfo?.productId, huifuId });
            // data
            if (data) {
              this.atCategoryInfo = data;
            }
            // 商户状态关闭 不查询接口
            if (productInfo?.status !== '6') {
              this.queryWxpaySplitConf(huifuId, productInfo?.productId);
            }
          }
        }
      },
    },
    permissionConfig: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据
       * @param {Object} newValue
       */
      async handler(newValue) {
        if (newValue) {
          await this.getShowModuleConfig();
        }
      },
    },
  },
  methods: {
    /**
     * 获取支付方式状态
     * @description:
     * @param {*} regInfo
     * @param {*} flag
     * @return {*}
     */
    getPayStatus(regInfo, flag) {
      /// 开关打开
      if (flag === 'Y') {
        return {
          status: regInfo?.businessStat,
          desc: regInfo?.businessDesc,
        };
      }
      return {
        status: flag,
        desc: '',
      };
    },
    /**
     * 查询微信支付分配置
     */
    queryWxpaySplitConf(huifuId, productId) {
      queryWxPaySplitConfig({
        huifu_id: huifuId,
        product_id: productId,
      }).then((res) => {
        const newData = res.data;
        const { wx_pay_split_config_list } = newData;
        // 判断是否存在数据
        if (wx_pay_split_config_list && wx_pay_split_config_list.length) {
          const list = wx_pay_split_config_list.filter((item) => item.state === '1');
          if (list && list.length) {
            this.wxFenDetail = list;
            this.wxFenStat = 1;
          } else {
            this.wxFenStat = 0;
          }
        } else {
          this.wxFenStat = 0;
        }
        const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
        // 审核状态
        if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('wxFen')) {
          this.wxFenStat = 'HP';
        }
      });
    },
    /**
     * 获取钱包服务状态值
     */
    getWalletFlag() {
      let flagVal = 'N';
      //
      if (
        this.otherPayConfig?.walletConfig?.openWallet === 'Y' ||
        this.otherPayConfig?.walletConfig?.openWalletJzb === 'Y'
      ) {
        flagVal = 'Y';
      }

      return flagVal;
    },
    // 获取业务入口显示权限
    // eslint-disable-next-line max-lines-per-function, complexity
    async getShowModuleConfig() {
      let agentFlag,
        balanceFlag,
        cashFlag,
        combineFlag,
        crossBorderFlag,
        flexibleFlag,
        fundCollectionOpenFlag,
        largeTransPayFlag,
        onlineFlag,
        onlineRechargeFlag,
        outOrderFlag,
        quickFlag,
        splitFlag,
        uniAppFlag,
        walletFlag,
        wapFlag;
      // 上级权限
      if (this.permissionConfig) {
        const {
          combinePayConfigFlag,
          cashConfigFlag,
          balancePayConfigFlag,
          quickPayConfigFlag,
          onlinePayConfigFlag,
          onlineRechargeConfigFlag,
          wapPayConfigFlag,
          largeTransPayFlag: largeTransPay,
          agentPayConfigFlag,
          splitConfigFlag,
          outOrderFundsFlag,
          walletConfigFlag,
          crossBorderPayConfigFlag,
          uniAppPaymentConfFlag,
        } = this.permissionConfig?.otherPayConf || {};
        const { allowMerFundCollectionFlag } = this.permissionConfig?.settleConfig?.settleAuthInfo || {};
        agentFlag = agentPayConfigFlag === 'Y';
        balanceFlag = balancePayConfigFlag === 'Y';
        cashFlag = cashConfigFlag === 'Y';
        combineFlag = combinePayConfigFlag === 'Y';
        // &新增记账簿功能&
        // walletPayFlag = walletConfigFlag === 'Y';
        largeTransPayFlag = largeTransPay === 'Y';
        onlineFlag = onlinePayConfigFlag === 'Y';
        onlineRechargeFlag = onlineRechargeConfigFlag === 'Y';
        outOrderFlag = outOrderFundsFlag === 'Y';
        quickFlag = quickPayConfigFlag === 'Y';
        splitFlag = splitConfigFlag === 'Y';
        wapFlag = wapPayConfigFlag === 'Y';
        walletFlag = walletConfigFlag === 'Y';
        crossBorderFlag = crossBorderPayConfigFlag === 'Y';
        uniAppFlag = uniAppPaymentConfFlag === 'Y';
        fundCollectionOpenFlag = allowMerFundCollectionFlag === 'Y';
      } else {
        const {
          allowMerCombinePayFlag,
          allowBalancePayFlag,
          allowQuickFlag,
          allowOnlineFlag,
          allowOnlineRechargeFlag,
          allowWebFlag,
          allowOfflineGatewayPayFlag,
          allowOfflineGatewayBankPayFlag,
          splitOpenFlag,
          allowCashOpenFlagD0,
          allowCashOpenFlagD1,
          allowCashOpenFlagDM,
          allowCashOpenFlagT1,
          allowAgentpayOpenFlagD0,
          allowAgentpayOpenFlagD1,
          allowAgentpayOpenFlagT1,
          allowOutOrderFundsConfigFlag,
          allowMerWalletFlag,
          allowCrossBorderPayFlag,
          allowBankAppFlag,
          allowMerFundCollectionFlag,
          allowFlexiblePayFlag,
        } = this.channelDetail || {};
        const cashOpenFlag =
          allowCashOpenFlagD0 === 'Y' ||
          allowCashOpenFlagD1 === 'Y' ||
          allowCashOpenFlagDM === 'Y' ||
          allowCashOpenFlagT1 === 'Y';
        // 代发配置开通状态
        const agentpayOpenFlag =
          allowAgentpayOpenFlagD0 === 'Y' || allowAgentpayOpenFlagD1 === 'Y' || allowAgentpayOpenFlagT1 === 'Y';
        agentFlag = agentpayOpenFlag;
        // &新增记账簿功能&
        // walletPayFlag = allowMerCombinePayFlag === 'Y';
        balanceFlag = allowBalancePayFlag === 'Y';
        cashFlag = cashOpenFlag;
        combineFlag = allowMerCombinePayFlag === 'Y';
        largeTransPayFlag = allowOfflineGatewayBankPayFlag === 'Y' || allowOfflineGatewayPayFlag === 'Y';
        onlineFlag = allowOnlineFlag === 'Y';
        onlineRechargeFlag = allowOnlineRechargeFlag === 'Y';
        outOrderFlag = allowOutOrderFundsConfigFlag === 'Y';
        quickFlag = allowQuickFlag === 'Y';
        splitFlag = splitOpenFlag === 'Y';
        wapFlag = allowWebFlag === 'Y';
        walletFlag = allowMerWalletFlag === 'Y';
        crossBorderFlag = allowCrossBorderPayFlag === 'Y';
        uniAppFlag = allowBankAppFlag === 'Y';
        fundCollectionOpenFlag = allowMerFundCollectionFlag === 'Y';
        flexibleFlag = allowFlexiblePayFlag === 'Y';
        // 取现配置开通状态
      }
      const elecAcctFlag = this.channelDetail?.allowElectronicAcctFlag === 'Y';
      const {
        combinePayConfigFlag,
        cashConfigFlag,
        balancePayConfigFlag,
        quickPayConfigFlag,
        onlinePayConfigFlag,
        onlineRechargeConfigFlag,
        wapPayConfigFlag,
        largeTransPay,
        agentPayConfigFlag,
        splitConfigFlag,
        outOrderFundsFlag,
        elecAcctConfigFlag,
        crossBorderPayConfigFlag,
        // walletConfigFlag,
        uniAppPaymentConfFlag,
        flexiblePayFlag,
      } = this.otherPayConfig || {};
      const { wechatDirectFlag, aliDirectFlag, aliDirectMiniFlag } = await this.getATModuleFlag();
      // 所属渠道商支付配置开通或者商户支付配置开通 则显示相应组件
      this.showModuleConfig = {
        merCombinePayFlag: combineFlag || combinePayConfigFlag === 'Y',
        // &新增记账簿功能&
        // purseCombinePayFlag: walletPayFlag || walletConfigFlag === 'Y',
        cashOpenFlag: cashFlag || cashConfigFlag === 'Y',
        balancePayFlag: balanceFlag || balancePayConfigFlag === 'Y',
        quickFlag: quickFlag || quickPayConfigFlag === 'Y',
        onlineFlag: onlineFlag || onlinePayConfigFlag === 'Y',
        onlineRechargeFlag: onlineRechargeFlag || onlineRechargeConfigFlag === 'Y',
        webFlag: wapFlag || wapPayConfigFlag === 'Y',
        largeAmtTransFlag: largeTransPayFlag || largeTransPay === 'Y',
        agentpayOpenFlag: agentFlag || agentPayConfigFlag === 'Y',
        splitOpenFlag: splitFlag || splitConfigFlag === 'Y',
        outOrderFundsFlag: outOrderFlag || outOrderFundsFlag === 'Y',
        wechatDirectFlag,
        aliDirectFlag,
        aliDirectMiniFlag,
        allowMerWalletFlag: walletFlag,
        elecAcctConfigFlag: elecAcctFlag || elecAcctConfigFlag === 'Y',
        fundCollectionFlag: fundCollectionOpenFlag,
        crossBorderPayConfigFlag: crossBorderFlag || crossBorderPayConfigFlag === 'Y',
        settleShareConfigFlag: true,
        uniAppPaymentConfFlag: uniAppFlag || uniAppPaymentConfFlag === 'Y',
        allowWxPaySplitFlag: this.channelDetail?.allowWxPaySplitFlag === 'Y',
        expressFlag: this.channelDetail?.expressFlag === 'Y',
        allowAliBnplFlag: this.channelDetail?.allowAliBnplFlag === 'Y',
        allowFlexiblePayFlag: flexiblePayFlag === 'Y' || flexibleFlag,
      };
    },
    // 获取AT直连入口是否显示
    async getATModuleFlag() {
      const { channelDirectBusiConfs } = this.channelDetail || {};
      const { custType, entBaseInfo, optionId, productInfo, merLevel } = this.propsMerchantDetailInfo;
      let wechatDirectFlag = false;
      let aliDirectFlag = false;
      let aliDirectMiniFlag = false;

      // 小微商户、企事业单位、政府机构暂不支持开通AT直连
      if (custType === '1' && !['1', '6', '7'].includes(entBaseInfo?.businessInfo?.entType)) {
        // 总部商户
        if (optionId && merLevel === 'L0') {
          const { data } = await queryHmauthDetailFilter({
            optionId: optionId,
            huifuId: this.channel_huifu_id,
            productId: productInfo?.productId,
          });
          //
          if (data?.headMerOptionConfigList?.length) {
            aliDirectFlag = data?.headMerOptionConfigList.some(
              (item) => item.attributeType === 'aliZlPay' && item.attributeValue === 'Y',
            );
            // channelDirectBusiConfs有值
            if (channelDirectBusiConfs?.length) {
              const aliObj = channelDirectBusiConfs?.find(({ payWay }) => payWay === 'A');
              aliDirectMiniFlag = aliObj?.allowAliZlMiniPayFlag === 'Y';
            }
            wechatDirectFlag = data?.headMerOptionConfigList.some(
              (item) => item.attributeType === 'wxZlPay' && item.attributeValue === 'Y',
            );
          }
        }
        // 下级权限
        else if (this.permissionConfig) {
          const { wxDirectFlag, aliDirectFlag: aliFlag, aliDirectConfig } = this.permissionConfig?.otherPayConf || {};
          wechatDirectFlag = wxDirectFlag === 'Y';
          aliDirectFlag = aliFlag === 'Y';
          aliDirectMiniFlag = aliDirectConfig?.aliDirectMiniFlag === 'Y';
        } else {
          // channelDirectBusiConfs有值
          if (channelDirectBusiConfs?.length) {
            const wechatObj = channelDirectBusiConfs.find(({ payWay }) => payWay === 'W');
            wechatDirectFlag = wechatObj?.allowPayFlag === 'Y';
            const aliObj = channelDirectBusiConfs.find(({ payWay }) => payWay === 'A');
            aliDirectFlag = aliObj?.allowPayFlag === 'Y';
            aliDirectMiniFlag = aliObj?.allowAliZlMiniPayFlag === 'Y';
          }
        }
      }
      return { wechatDirectFlag, aliDirectFlag, aliDirectMiniFlag };
    },
    /**
     * @description: 跳转至商户变更页面
     * @return {*}
     */
    gotoEditBusiPage() {
      this.$emit('gotoEditBusiPage');
    },
    /**
     * 显示抽屉
     * @param {*} type
     * @return {*}
     */
    showDrawer(type) {
      const typeMap = {
        5: '补贴支付',
        6: '手动取现',
        7: '余额支付',
        8: '快捷支付',
        9: '网银支付',
        10: '手机WAP支付',
        11: '银行大额支付',
        12: '代发支付',
        13: '多方分账支付',
        14: '全域资金管理',
        15: '钱包',
        16: '电子账户',
        22: '跨境支付',
        23: '钱包配置',
        24: '多方结算',
        25: '银联线上收银台',
        28: '微信支付分',
        29: '运通卡支付',
        26: '支付宝先享后付',
        27: '国际外卡支付',
        30: '灵工支付',
        31: '网银充值',
      };
      //  23: '钱包配置' &新增记账簿功能&
      this.drawerTitle = typeMap[type];
      this.drawerVisible = true;
      this.$nextTick(() => {
        this.initData(type);
      });
    },
    /**
     * 初始化drawer数据
     * @param {*} type
     * @return {*}
     */
    initData(type) {
      this.outFeeConfig = this.getOutFeeConfig(type);
      // 补贴数据初始化
      if (type === '5' && this.$refs.combinePayRef) {
        this.$refs.combinePayRef.initData();
      }
      // 余额支付数据初始化
      if (type === '7' && this.$refs.balancePayRef) {
        this.$refs.balancePayRef.initData();
      }
      // 代发数据初始化
      if (type === '12' && this.$refs.agentPayRef) {
        this.$refs.agentPayRef.initData();
      }
      // 分账数据初始化
      if (type === '13' && this.$refs.splitConfigRef) {
        this.$refs.splitConfigRef.initData();
      }
      // 电子账户数据初始化
      if (type === '16' && this.$refs.elecAcctDetailRef) {
        this.$refs.elecAcctDetailRef.initData();
      }
      // 多方结算数据初始化
      if (type === '24' && this.$refs.settleSharePayDetailRef) {
        this.$refs.settleSharePayDetailRef.initData();
      }
      // 灵工数据初始化
      if (type === '30' && this.$refs.flexibleDetailRef) {
        this.$refs.flexibleDetailRef.initData();
      }
    },
    /**
     * 根据支付配置类型查找交易手续费（内外扣）配置
     * @param {*} type
     * @return {*}
     */
    getOutFeeConfig(type) {
      return this.propsOutFeeConfigList.find(({ payConfType }) => payConfType === type) || {};
    },
    /**
     * 全域资金跳转到详情页
     */
    gotoDetailPage() {
      const query = { huifuId: this.propsMerchantDetailInfo.huifuId };
      let path = '/dgapp/out-order-funds/config';
      // 商户控台，我的信息管理
      if (this.propsFromMyFlag) {
        path = '/dgapp/out-order-funds/my-efp';
      }
      this.$mainRouter.push({
        path: path,
        query,
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.label-box {
  display: flex;
  align-items: center;

  .image-box {
    width: 21px;
    height: 21px;
    margin-right: 10px;
  }
}

.content-box {
  padding-left: 31px;

  &-button {
    padding: 0 0 0 10px;
  }

  .active {
    color: #00da9a;
  }

  .failed {
    color: #f53f3f;
  }

  .state {
    color: #ff7d00;
  }
}

.drawer-box {
  padding: 24px;
}

::v-deep .el-drawer__header {
  height: 48px;
  padding: 0 24px;
  border-bottom: 1px solid #e5e6eb;
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  line-height: 48px;
}

.failed {
  overflow: hidden;
  -webkit-box-orient: vertical;
  color: #86909c;
  -webkit-line-clamp: 1;
  text-overflow: ellipsis;
  word-break: break-all;

  span {
    color: #1d2129;
  }
}
</style>
