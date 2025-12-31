<template>
  <component :is="containerNodeName" header="其他支付配置" :is-fold="isFold" data-section="其他支付配置" data-ismain>
    <div
      v-if="containerNodeName === 'CommonCard' && !propsControlFlags.hideOtherPaymentHeaderTips"
      slot="left"
      class="warn-tips"
    >
      <i class="el-icon-warning-outline"></i>
      以下功能申请开通会进行人工审核，为避免影响商户进件审核时效，建议后续按需开通.
    </div>

    <el-button v-if="containerNodeName === 'CommonCard'" slot="right" type="text" @click="clickFold">
      {{ isFold ? '展开' : '收起' }}
      <i :class="isFold ? 'el-icon-arrow-down' : 'el-icon-arrow-up'"></i>
    </el-button>
    <el-form :model="form" :disabled="disabled">
      <template v-for="item in configList">
        <normal-form-item v-if="showConfigMap[item] === 'Y'" :key="item" :prop="item" class="wrapper-form-item">
          <template v-if="item !== 'outOrderFundsFlag'">
            <el-checkbox
              v-model="form[item]"
              true-label="Y"
              false-label="N"
              :disabled="configListStatus[item]"
              @click.native="(e) => selectedChange(e, item)"
            >
              {{ configMap[item] }}
            </el-checkbox>
          </template>
          <template v-else>
            <span>
              {{ configMap[item] }}
              <el-tooltip
                :offset="8"
                effect="light"
                content="请至”全域资金管理配置”菜单申请开通业务"
                popper-class="normal-tooltips"
                placement="top"
              >
                <span class="switch-tooltip"><svg-icon icon-class="question" /></span>
              </el-tooltip>
            </span>
          </template>
        </normal-form-item>
      </template>
    </el-form>
    <el-collapse v-model="activeName" accordion>
      <!-- 多方分账配置 -->
      <common-collapse-item
        v-if="showPayItem('splitConfigFlag')"
        name="splitConfigFlag"
        head-title="多方分账配置"
        head-bg-color="grey"
        data-section="多方分账配置"
      >
        <div slot="header" class="item-header-slot">
          <div class="header-txt">多方分账配置</div>
          <div v-if="configListStatus['splitConfigFlag']" class="slot-right" @click="nativeEventHandle"
            >请先完成材料后补再进行变更，前去后补<i class="el-icon-arrow-right"></i
          ></div>
        </div>
        <JhuoSplitConfig
          ref="splitConfigRef"
          :config-data="form.splitConfig"
          :base-info="baseInfo"
          :product-id="productId"
          :huifu-id="huifuId"
          :disabled="disabled || configListStatus['splitConfigFlag']"
          :is-edit="isEdit"
          :other-pay-config.sync="otherPayConfig"
          :props-control-flags.sync="propsControlFlags"
          :props-is-need-materials="propsIsNeedMaterials"
          :props-is-use-supplement-exempt="checkIsUseSupplementExempt('splitPay')"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :mer-type-change-flag="merTypeChangeFlag"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          :source-page="sourcePageFilsName('splitConfigFlag')"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 快捷支付配置 -->
      <common-collapse-item
        v-if="showPayItem('quickPayConfigFlag')"
        name="quickPayConfigFlag"
        head-title="快捷支付配置"
        head-bg-color="grey"
        data-section="快捷支付配置"
      >
        <TransQuickConfig
          ref="quickPayConfigRef"
          :config-data="form.quickPayConfig"
          :disabled="disabled"
          :product-id="productId"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 网银支付配置 -->
      <common-collapse-item
        v-if="showPayItem('onlinePayConfigFlag')"
        name="onlinePayConfigFlag"
        head-title="网银支付配置"
        head-bg-color="grey"
        data-section="网银支付配置"
      >
        <!--  OnlinePayConfig-->
        <TransOnlineConfig
          ref="onlinePayConfigRef"
          :config-data="form.onlinePayConfig"
          :disabled="disabled"
          :product-id="productId"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- 网银充值配置 -->
      <!--         v-if="showPayItem('onlineRechargeConfigFlag')"
 -->
      <common-collapse-item
        v-if="showPayItem('onlineRechargeConfigFlag')"
        name="onlineRechargeConfigFlag"
        head-title="网银充值配置"
        head-bg-color="grey"
        data-section="网银充值配置"
      >
        <!-- OnlineTopupConfig -->
        <TransOnlinerechargeConfig
          ref="onlineRechargeConfigRef"
          :config-data="form.onlineRechargeConfig"
          :disabled="disabled"
          :product-id="productId"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          :request-fun="requestFun"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- 手动取现配置 -->
      <common-collapse-item
        v-if="showPayItem('cashConfigFlag')"
        name="cashConfigFlag"
        head-title="手动取现配置"
        head-bg-color="grey"
        data-section="手动取现配置"
      >
        <SettleCashConfig
          ref="cashConfigRef"
          :config-list="form.cashConfigList"
          :base-info="baseInfo"
          :disabled="disabled"
          :is-edit="isEdit"
          :other-pay-config-flags.sync="form"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          :props-sketch-type="propsSketchType"
        />
      </common-collapse-item>

      <!-- 手机WAP支付配置 -->
      <common-collapse-item
        v-if="showPayItem('wapPayConfigFlag')"
        name="wapPayConfigFlag"
        head-title="手机WAP支付配置"
        head-bg-color="grey"
        data-section="手机WAP支付配置"
      >
        <TransWapConfig
          ref="wapPayConfigRef"
          :config-data="form.wapPayConfig"
          :disabled="disabled"
          :product-id="productId"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 余额支付配置 -->
      <common-collapse-item
        v-if="showPayItem('balancePayConfigFlag')"
        name="balancePayConfigFlag"
        head-title="余额支付配置"
        head-bg-color="grey"
        data-section="余额支付配置"
      >
        <div slot="header" class="item-header-slot">
          <div class="header-txt">余额支付配置</div>
          <div v-if="configListStatus['balancePayConfigFlag']" class="slot-right" @click="nativeEventHandle"
            >请先完成材料后补再进行变更，前去后补<i class="el-icon-arrow-right"></i
          ></div>
        </div>
        <TransBalanceConfig
          ref="balancePayConfigRef"
          :config-data="form.balancePayConfig"
          :disabled="disabled || configListStatus['balancePayConfigFlag']"
          :base-info="baseInfo"
          :props-control-flags.sync="propsControlFlags"
          :props-is-need-materials="propsIsNeedMaterials"
          :props-is-use-supplement-exempt="checkIsUseSupplementExempt('balancePay')"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :is-edit="isEdit"
          :balance-pay-config-flag="oldBalancePayConfigFlag"
          :event-bus="EventBus"
          :source-page="sourcePageFilsName('balancePayConfigFlag')"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 补贴支付配置 -->
      <common-collapse-item
        v-if="showPayItem('combinePayConfigFlag')"
        name="combinePayConfigFlag"
        head-title="补贴支付配置"
        head-bg-color="grey"
        data-section="补贴支付配置"
      >
        <TransCombineConfig
          ref="combinePayConfigRef"
          :config-data="form.combinePayConfig"
          :disabled="disabled"
          :props-control-flags.sync="propsControlFlags"
          :props-is-need-materials="propsIsNeedMaterials"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 银行大额支付 -->
      <common-collapse-item
        v-if="showPayItem('largeTransPayFlag')"
        name="largeTransPayFlag"
        head-title="银行大额支付"
        head-bg-color="grey"
        data-section="银行大额支付"
      >
        <TransLargeTransConfig
          ref="largeTransConfigRef"
          :config-data="form.largeTransConfigInfo"
          :disabled="disabled"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :top-channel-info.sync="topChannelInfo"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 代发配置 -->
      <common-collapse-item
        v-if="showPayItem('agentPayConfigFlag')"
        name="agentPayConfigFlag"
        head-title="代发配置"
        head-bg-color="grey"
        data-section="代发配置"
      >
        <SettleAgentConfig
          ref="agentPayConfigRef"
          :config-data="form.agentPayConfig"
          :disabled="disabled"
          :base-info="baseInfo"
          :props-control-flags.sync="propsControlFlags"
          :props-is-need-materials="propsIsNeedMaterials"
          :props-related-huifu-id="propsRelatedHuifuId"
          :product-id="productId"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          :request-fun="requestFun"
          :subfee-config="subfeeConfig"
        />
      </common-collapse-item>

      <!-- 全域资金管理配置 -->
      <!--      <common-collapse-item-->
      <!--        v-if="showPayItemOfOutOrderFunds"-->
      <!--        name="outOrderFundsFlag"-->
      <!--        head-title="全域资金管理配置"-->
      <!--        head-bg-color="grey"-->
      <!--        data-section="全域资金管理配置"-->
      <!--      >-->
      <!--        <OutOrderFundsConfig-->
      <!--          ref="outOrderFundsConfigRef"-->
      <!--          :out-order-funds-config-data="form.outOrderFundsConfig"-->
      <!--          :out-order-acct-card-data="form.outOrderAcctCard"-->
      <!--          :out-order-acct-open-fees-data="form.outOrderAcctOpenFees"-->
      <!--          :disabled="disabled || outOrderFundsDisableFlag"-->
      <!--          :out-order-funds-flag="showConfigMap.outOrderFundsFlag"-->
      <!--          :huifu-id="huifuId"-->
      <!--          :base-info="baseInfo"-->
      <!--          :business-info="businessInfo"-->
      <!--          :product-id="productId"-->
      <!--          :props-sketch-type="propsSketchType"-->
      <!--          :channel-floor-fee-config-list="channelFloorFeeConfigList"-->
      <!--          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"-->
      <!--          :top-channel-info.sync="topChannelInfo"-->
      <!--          :step-active="stepActive"-->
      <!--          @getCardData="getCardData"-->
      <!--        />-->
      <!--      </common-collapse-item>-->
      <!-- 钱包配置 -->
      <common-collapse-item
        v-if="showPayItem('walletConfigFlag')"
        name="walletConfigFlag"
        head-title="钱包配置"
        head-bg-color="grey"
        data-section="钱包配置"
      >
        <DgappWalletConfig
          ref="walletPayConfigRef"
          :config-data="form.walletConfig"
          :top-channel-info="topChannelInfo"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :product-id="productId"
          :business-info="businessInfo"
          :props-control-flags="propsControlFlags"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- 电子账户配置 -->
      <common-collapse-item
        v-if="showPayItem('elecAcctConfigFlag')"
        name="elecAcctConfigFlag"
        head-title="电子账户配置"
        head-bg-color="grey"
        data-section="电子账户配置"
      >
        <ElecAcctConfig
          ref="elecAcctConfigRef"
          :config-data="form.elecAcctConfig"
          :huifu-id="huifuId"
          :product-id="productId"
          :is-edit="isEdit"
          :disabled="disabled"
          :props-control-flags.sync="propsControlFlags"
          :base-info="baseInfo"
          :business-info="businessInfo"
          @getCardInfo="getCardData"
        />
      </common-collapse-item>
      <!-- 资金归集配置 -->
      <common-collapse-item
        v-if="showPayItem('fundCollectionFlag')"
        :config-data="form.fundCollectionConfig"
        name="fundCollectionFlag"
        head-title="资金归集配置"
        head-bg-color="grey"
        data-section="资金归集配置"
      >
        <FundCollectionConfig ref="fundCollectionConfigRef" :config-data="form.fundCollectionConfig" />
      </common-collapse-item>
      <!-- 跨境支付配置 -->
      <common-collapse-item
        v-if="showPayItem('crossBorderPayConfigFlag')"
        name="crossBorderPayConfigFlag"
        head-title="跨境支付配置"
        head-bg-color="grey"
        data-section="跨境支付配置"
      >
        <TransCrossBorderConfig
          ref="crossBorderPayConfigRef"
          :config-data="form.crossBorderPayConfig"
          :huifu-id="huifuId"
          :is-edit="isEdit"
          :disabled="disabled"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :business-info="businessInfo"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- 银联线上收银台 -->
      <common-collapse-item
        v-if="showPayItem('uniAppPaymentConfFlag')"
        name="uniAppPaymentConfFlag"
        head-title="银联线上收银台"
        head-bg-color="grey"
        data-section="银联线上收银台"
      >
        <TransUnionAppConfig
          ref="uniAppPaymentConfRef"
          :config-data="form.uniAppPaymentConf"
          :huifu-id="huifuId"
          :is-edit="isEdit"
          :disabled="disabled"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :business-info="businessInfo"
          :event-bus="EventBus"
          :props-sketch-type="propsSketchType"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- 多方结算 -->
      <common-collapse-item
        v-if="showPayItem('settleShareConfigFlag') && isEdit"
        name="settleShareConfigFlag"
        head-title="多方结算配置"
        head-bg-color="grey"
        data-section="多方结算配置"
        :show-edit-btn="true"
        edit-btn-txt="配置说明"
        @click="drawerVisible = true"
      >
        <SettleShareSettleConfig
          ref="settleShareConfigRef"
          :config-data="form.settleShareConfig"
          :disabled="disabled"
          :base-info="baseInfo"
          :props-control-flags.sync="propsControlFlags"
          :props-is-need-materials="propsIsNeedMaterials"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :is-edit="isEdit"
          :event-bus="EventBus"
        />
      </common-collapse-item>
      <!-- 其他配置 -->
      <common-collapse-item head-title="其他配置" head-bg-color="grey" name="otherConfigFlag" data-section="其他配置">
        <OtherConfig ref="otherConfigRef" :config-data="form.otherBusiConfig" :disabled="disabled" :is-edit="isEdit" />
      </common-collapse-item>
    </el-collapse>
    <el-drawer title="配置说明" :visible.sync="drawerVisible" :with-header="false">
      <div class="drawer-box">
        <p>1、资金来源：</p>
        <p>公域资金——商户通过小红书、饿了么、美团等外部通道收款的资金</p>
        <p>2、结算出款方式：</p>
        <p>
          业务指定出款：等待业务发起资金出款指令资金结算，自动出款时间业务指令未接收到，则按照商户配置的自动出款时间，根据结算配置定时出款；
        </p>
        <p>定时自动出款：按照商户配置的自动出款时间，根据结算配置定时出款；</p>
        <p>3、是否支持日切前资金退款：</p>
        <p>日切前资金是否可用于当日</p>
        <p>4、自动出款时间设置：</p>
        <p>XXX功能开通后，商户结算出款时间根据当前功能配置出款，出款资金为日切资金</p>
        <p>5、出款方商户设置：</p>
        <p>商户根据实际合作协议，配置对应出款方商户信息；当定时自动出款时，出款方比例配置必填</p>
      </div>
    </el-drawer>
  </component>
</template>

<script>
// import { mapGetters, mapMutations } from 'vuex';
import UniAppPaymentConf from './UniAppPaymentConf';
import CombinePayConfig from './CombinePayConfig.vue';
import CashPayConfig from './CashPayConfig.vue';
import QuickPayConfig from './QuickPayConfig.vue';
import OnlinePayConfig from './OnlinePayConfig.vue';
import OnlineTopupConfig from './OnlineTopupConfig.vue';
import WapPayConfig from './WapPayConfig.vue';
import LargeTransConfig from './LargeTransConfig.vue';
import AgentPayConfig from './AgentPayConfig.vue';
import SplitPayConfig from './SplitPayConfig.vue';
import OtherConfig from './OtherConfig.vue';
import BalancePayConfig from './BalancePayConfig.vue';
import CommonCard from '@/components/CommonCard.vue';
import CommonCollapseItem from '@/components/Common/CollapseItem';
import merDefaultForm from '@/config/default-form/merchant';
import OutOrderFundsConfig from './OutOrderFundsConfig.vue';
import WalletPayConfig from './WalletPayConfig.vue';
import ElecAcctConfig from './ElecAcctConfig';
import FundCollectionConfig from './FundCollectionConfig.vue';
import CrossBorderPayConfig from './CrossBorderPayConfig';
import SettleShareConfig from './SettleShareConfig';
import { closeOutOrderConfig } from '@/api/bffcustmng/merchant.js';
import { queryMerUpChlInfo } from '@/api/bffcustmng/user.js';
import { queryChannelDetail } from '@/api/bffcustmng/channel.js';
import { EventBus, requestFun } from '@/utils/comm';
import { cloneDeep, defaults, isEmpty } from 'lodash-es'; // 组件ref列表

// 组件ref列表
const refList = {
  splitConfigRef: '多方分账配置',
  quickPayConfigRef: '快捷支付配置',
  onlinePayConfigRef: '网银支付配置',
  onlineRechargeConfigRef: '网银充值配置',
  cashConfigRef: '手动取现配置',
  wapPayConfigRef: '手机WAP支付配置',
  balancePayConfigRef: '余额支付配置',
  combinePayConfigRef: '补贴支付配置',
  largeTransConfigRef: '银行大额支付',
  agentPayConfigRef: '代发配置',
  otherConfigRef: '其他配置',
  outOrderFundsConfigRef: '全域资金管理配置',
  walletPayConfigRef: '钱包配置',
  elecAcctConfigRef: '电子账户配置',
  fundCollectionConfigRef: '资金归集配置',
  crossBorderPayConfigRef: '跨境支付配置',
  uniAppPaymentConfRef: '银联线上收银台',
  settleShareConfigRef: '多方结算配置',
};

export default {
  name: 'OtherPayConfig',
  components: {
    UniAppPaymentConf,
    CombinePayConfig,
    CashPayConfig,
    QuickPayConfig,
    OnlinePayConfig,
    OnlineTopupConfig,
    WapPayConfig,
    LargeTransConfig,
    AgentPayConfig,
    SplitPayConfig,
    OutOrderFundsConfig,
    OtherConfig,
    BalancePayConfig,
    CommonCard,
    CommonCollapseItem,
    WalletPayConfig,
    ElecAcctConfig,
    FundCollectionConfig,
    CrossBorderPayConfig,
    SettleShareConfig,
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    otherPayVisibel: {
      type: Boolean,
      default: false,
    },
    propsActiveName: {
      type: String,
      default: '',
    },
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 业务信息
    businessInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 是否使用CommonCard
    containerNodeName: {
      type: String,
      default: 'CommonCard',
    },
    // 其他支付配置数据
    otherPayConfig: {
      type: Object,
      default: () => {
        return {};
      },
    },
    propsOfflineSceneFlag: {
      type: String,
      default: '',
    },
    propsOnlineSceneFlag: {
      type: String,
      default: '',
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        supplementList: [],
      }),
    },
    // 自助入驻不需要材料
    propsIsNeedMaterials: {
      type: Boolean,
      default: true,
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    stepActive: {
      type: Number,
      default: 1,
    },
    settleType: {
      type: String,
      default: '',
    },
    merType: {
      type: String,
      default: '',
    },
    merTypeChangeFlag: {
      type: Boolean,
      default: false,
    },
    propsRelatedHuifuId: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      EventBus: EventBus,
      requestFun: requestFun,
      isFold: this.isEdit ? false : true,
      form: { ...merDefaultForm.otherPayConf },
      configMap: {
        splitConfigFlag: '多方分账配置',
        quickPayConfigFlag: '快捷支付配置',
        onlinePayConfigFlag: '网银支付配置',
        onlineRechargeConfigFlag: '网银充值配置',
        cashConfigFlag: '手动取现配置',
        wapPayConfigFlag: '手机WAP支付配置',
        balancePayConfigFlag: '余额支付配置',
        combinePayConfigFlag: '补贴支付配置',
        largeTransPayFlag: '银行大额支付',
        agentPayConfigFlag: '代发配置',
        outOrderFundsFlag: '全域资金管理配置',
        walletConfigFlag: '钱包配置',
        elecAcctConfigFlag: '电子账户配置',
        fundCollectionFlag: '资金归集配置',
        crossBorderPayConfigFlag: '跨境支付配置',
        settleShareConfigFlag: '多方结算配置',
        uniAppPaymentConfFlag: '银联线上收银台',
        // otherBusiConfigFlag: '其他配置', //其他配置默认选择，隐藏显示
      },
      // 配置支付项列表
      configList: [],
      configListStatus: {}, // 其它支付方式列表可用状态
      // 面板展开项
      activeName: '',
      // 余额支付是否已经开通过
      oldBalancePayConfigFlag: 'N',
      topChannelInfo: {}, // 顶级渠道商
      huifuId: '',
      drawerVisible: false,
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id', 'mer_huifu_id']),
    // 根据上级渠道商显示判断,支付配置的单选框是否展示
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    showConfigMap() {
      // 存在上级渠道商信息
      if (this.channelDetail) {
        const {
          splitOpenFlag,
          allowQuickFlag,
          allowOnlineFlag,
          allowCashOpenFlagD0,
          allowCashOpenFlagD1,
          allowCashOpenFlagDM,
          allowCashOpenFlagT1,
          allowCashOpenFlagDs,
          allowWebFlag,
          allowBalancePayFlag,
          allowMerCombinePayFlag,
          allowOfflineGatewayPayFlag, // 大额支付备付金模式
          allowOfflineGatewayBankPayFlag, // 大额支付银行模式
          allowAgentpayOpenFlagD0,
          allowAgentpayOpenFlagD1,
          allowAgentpayOpenFlagT1,
          allowSettleOpenFlagTs, // ts业务
          allowOutOrderFundsConfigFlag,
          allowMerWalletFlag,
          allowElectronicAcctFlag,
          allowCrossBorderPayFlag,
          allowBankAppFlag,
          allowMerFundCollectionFlag,
          allowOnlineRechargeFlag,
        } = this.channelDetail;
        let merTypeFlag = '';
        // 商户详情
        if (this.baseInfo?.merType) {
          merTypeFlag = this.baseInfo?.merType;
        } else {
          merTypeFlag =
            this.baseInfo?.custType === '1'
              ? this.baseInfo?.entBaseInfo?.merType
              : this.baseInfo?.indvBaseInfo?.merType;
        }
        return {
          splitConfigFlag: splitOpenFlag,
          quickPayConfigFlag: allowQuickFlag,
          onlinePayConfigFlag: allowOnlineFlag,
          onlineRechargeConfigFlag: allowOnlineRechargeFlag,
          cashConfigFlag: [
            allowCashOpenFlagD0,
            allowCashOpenFlagD1,
            allowCashOpenFlagDM,
            allowCashOpenFlagT1,
            allowCashOpenFlagDs,
          ].includes('Y')
            ? 'Y'
            : 'N',
          wapPayConfigFlag: allowWebFlag,
          balancePayConfigFlag: allowBalancePayFlag,
          combinePayConfigFlag: allowMerCombinePayFlag,
          largeTransPayFlag: [allowOfflineGatewayPayFlag, allowOfflineGatewayBankPayFlag].includes('Y') ? 'Y' : 'N',
          agentPayConfigFlag: [allowAgentpayOpenFlagD0, allowAgentpayOpenFlagD1, allowAgentpayOpenFlagT1].includes('Y')
            ? 'Y'
            : 'N',
          settleConfTsFlag: allowSettleOpenFlagTs,
          outOrderFundsFlag: allowOutOrderFundsConfigFlag && !this.propsControlFlags?.hideOutOrderFundsModule,
          otherBusiConfigFlag: 'Y',
          // 钱包配置
          walletConfigFlag: allowMerWalletFlag,
          elecAcctConfigFlag: allowElectronicAcctFlag,
          fundCollectionFlag: allowMerFundCollectionFlag === 'Y' && merTypeFlag !== 'LX' ? 'Y' : 'N',
          crossBorderPayConfigFlag: allowCrossBorderPayFlag,
          settleShareConfigFlag: 'Y',
          uniAppPaymentConfFlag: allowBankAppFlag,
        };
      }
      return {};
    },
    //渠道商底价费率
    channelFloorFeeConfigList() {
      return this.channelDetail?.floorFeeConfigList || [];
    },
    // 开关项组成的计算属性
    flagConfig() {
      const {
        splitConfigFlag,
        quickPayConfigFlag,
        onlinePayConfigFlag,
        onlineRechargeConfigFlag,
        cashConfigFlag,
        wapPayConfigFlag,
        balancePayConfigFlag,
        combinePayConfigFlag,
        largeTransPayFlag,
        agentPayConfigFlag,
        settleConfTsFlag,
        outOrderFundsFlag,
        // 钱包
        walletConfigFlag,
        elecAcctConfigFlag,
        fundCollectionFlag,
        crossBorderPayConfigFlag,
        settleShareConfigFlag,
        uniAppPaymentConfFlag,
      } = this.form;
      return {
        splitConfigFlag,
        quickPayConfigFlag,
        onlinePayConfigFlag,
        onlineRechargeConfigFlag,
        cashConfigFlag,
        wapPayConfigFlag,
        balancePayConfigFlag,
        combinePayConfigFlag,
        largeTransPayFlag,
        agentPayConfigFlag,
        settleConfTsFlag,
        outOrderFundsFlag,
        // 钱包
        walletConfigFlag,
        elecAcctConfigFlag,
        fundCollectionFlag, // 资金归集
        crossBorderPayConfigFlag,
        settleShareConfigFlag,
        uniAppPaymentConfFlag,
      };
    },
    // 全域资金可编辑状态
    outOrderFundsDisableFlag() {
      const { outOrderFundsConfig = {} } = this.configData;
      const channelGateId = this.topChannelInfo?.channelOutFundGateId || 'ht1';
      const merchantGateId = outOrderFundsConfig?.platformMerId === 'ht1' ? 'ht1' : 'zb1';
      // 众邦银行不能编辑
      if (channelGateId === 'zb1') {
        return true;
      }
      // 渠道商 商户的银行通道不一致 并且 商户全域资金已开通状态 不能编辑
      return channelGateId !== merchantGateId && outOrderFundsConfig?.outOrderFundsStatus === 'S';
    },
    // 显示全域资金【判断
    showPayItemOfOutOrderFunds() {
      const channelOutFundGateId = this.topChannelInfo?.channelOutFundGateId || '';
      const { custType } = this.baseInfo;
      // 小微商户 银行通道为众邦 可以开通全域资金
      if (custType === '2' && channelOutFundGateId === 'zb1' && !this.configList.includes('outOrderFundsFlag')) {
        this.configList.push('outOrderFundsFlag');
      }
      // 小微商户 银行通道为华通 不可以开通全域资金
      if (custType === '2' && channelOutFundGateId === 'ht1' && this.configList.includes('outOrderFundsFlag')) {
        const index = this.configList.indexOf('outOrderFundsFlag');
        this.configList.splice(index, 1);
      }
      // 商户没有开通全域资金 众邦银行 不显示全域资金开关
      if (
        channelOutFundGateId === 'zb1' &&
        this.baseInfo?.otherPayConf?.outOrderFundsConfig?.outOrderFundsStatus !== 'S' &&
        this.configList.includes('outOrderFundsFlag')
      ) {
        const index = this.configList.indexOf('outOrderFundsFlag');
        this.configList.splice(index, 1);
      }
      return this.showPayItem('outOrderFundsFlag');
    },
  },
  watch: {
    configData: {
      immediate: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 监听值存在
        if (!isEmpty(newValue)) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaults(cloneValue, this.form);
          const { largeTransConfigInfo } = newValue;
          // 数组无法使用defaultsDeep
          if (largeTransConfigInfo && largeTransConfigInfo.largeTransConfigList) {
            newFormData.largeTransConfigInfo.largeTransConfigList = cloneDeep(
              largeTransConfigInfo.largeTransConfigList,
            );
          }
          // 大额支付单日额度转换为万元
          if (
            largeTransConfigInfo &&
            largeTransConfigInfo.largeTransEveryday &&
            Number(largeTransConfigInfo.largeTransEveryday) > 0
          ) {
            newFormData.largeTransConfigInfo.largeTransEveryday =
              Number(largeTransConfigInfo.largeTransEveryday) / 10000;
          }
          this.form = Object.assign({}, newFormData);
          // 兼容钱包数据
          const { walletConfig } = newValue;
          this.form.walletConfigFlag =
            walletConfig?.openWalletJzb === 'Y' ||
            walletConfig?.openWallet === 'Y' ||
            walletConfig?.openPayWallet === 'Y'
              ? 'Y'
              : 'N';

          const {
            allPayHostFlag,
            allowMerBillPay,
            delayFlag,
            forcedDelayFlag,
            halfPayHostFlag,
            refundMendOpenFlag,
            platformRefundFlag,
            onlineRefundFlag,
            supportRevokeFlag,
            supportDebitFlag,
            refundToDoSurrogateFlag,
            marketCardFlag,
          } = this.form.otherBusiConfig || {};
          // 其它配置没有总开关返回，根据是否有选中的项，判断开关开不开
          this.form.otherBusiConfigFlag = [
            allPayHostFlag,
            allowMerBillPay,
            delayFlag,
            forcedDelayFlag,
            halfPayHostFlag,
            refundMendOpenFlag,
            platformRefundFlag,
            onlineRefundFlag,
            supportRevokeFlag,
            supportDebitFlag,
            refundToDoSurrogateFlag,
            marketCardFlag,
          ].includes('Y')
            ? 'Y'
            : 'N';
          // 记录余额支付初始开通状态
          this.oldBalancePayConfigFlag = this.form?.balancePayConfigFlag || 'N';
        }
      },
    },
    otherPayVisibel: {
      immediate: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.isFold = !newValue;
      },
    },
    propsActiveName: {
      immediate: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.activeName = newValue;
      },
    },
    baseInfo: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 存在基本信息
        if (newValue) {
          this.huifuId = newValue.huifuId;
          this.getConfigList();
        }
      },
    },
    propsOnlineSceneFlag: {
      immediate: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 存在基本信息
        if (newValue) {
          this.getConfigList();
        }
      },
    },
    flagConfig: {
      immediate: true,
      deep: true,
      /**
       * 监听开关项组成的计算属性，同步给手续费抽屉使用
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // this.SET_SERVICE_CHARGE_FLAG(newValue);
        this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG',newValue)

        // 支付配置开关变化，更新anchor列表
        this.$emit('refreshAnchor');
        // 同步开关状态给补充材料的判断使用
        this.otherPayConfig.flagConfig = newValue;
      },
    },
    //预设商户选择公司类型和MCC，判断微信预授权是否禁用
    propsControlFlags: {
      /** 基础信息判断微信预授权是否禁用
       * @param {Object} newValue
       */
      handler(newValue) {
        //
        if (!this.isEdit) {
          const { splitConfigFlag, balancePayConfigFlag } = newValue;
          this.form.splitConfigFlag = splitConfigFlag;
          this.form.balancePayConfigFlag = balancePayConfigFlag;
        }
      },
      deep: true,
      immediate: true,
    },
    productId: {
      // productId
      handler() {
        this.getTopChannelInfo();
      },
      immediate: true,
    },
    form: {
      deep: true,
      immediate: true,
      /** 模块开关
       * @param {Object} newValue
       */
      handler(newValue) {
        //
        if (!isEmpty(newValue)) {
          EventBus.$emit('businessOtherPayFlagHandle', newValue);
          // 只回传开关状态到主控制
          const sphereModuleConfigs = cloneDeep(merDefaultForm.sphereModuleConfigs);
          const syncSphereFlag = {};
          sphereModuleConfigs.forEach((item) => {
            const { prop } = item;
            // 查找form对应值
            if (newValue[prop]) {
              syncSphereFlag[prop] = newValue[prop];
            }
          });
          this.$emit('syncBusinessFlag', syncSphereFlag);
        }
      },
    },
    settleType: {
      /**
       * settleType
       * @param {*} val
       * @return {*}
       */
      handler(val) {
        // e账户结算
        if (val === '2') {
          this.form.elecAcctConfigFlag = 'Y';
        }
      },
      immediate: true,
    },
  },
  beforeDestroy() {
    this.form = this.$options.data().form;
  },
  methods: {
    // ...mapMutations('config', ['SET_SERVICE_CHARGE_FLAG']),
    //是否允许商户费率低设
    allowMerRateLowSignFlag() {
      // 下级商户无低签
      if (this.channelDetail?.isSubMerchant) {
        return 'N';
      }
      return this.channelDetail?.allowMerRateLowSignFlag || 'N';
    },
    // 点击展开/折叠卡片
    clickFold() {
      this.isFold = !this.isFold;
      this.$emit('update:otherPayVisibel', !this.isFold);
    },
    /**
     * 获取顶级渠道商详情
     * @param {*} huifu_id
     * @return {*}
     */
    async getTopChannelInfo() {
      try {
        const huifu_id =
          this.$hfStore.state.main.mainState.channel_huifu_id ||
          this.$hfStore.state.main.mainState.mer_huifu_id ||
          this.huifuId;
        // huifu_id存在
        if (huifu_id && this.productId) {
          const { data } = await queryMerUpChlInfo({ huifu_id });
          const top_huifu_id = data?.top_channel_huifu_id || huifu_id;
          // 顶级渠道商号存在
          if (top_huifu_id) {
            const { data: topChannelInfo } = await queryChannelDetail({
              huifuId: top_huifu_id,
              productId: this.productId,
            });
            this.topChannelInfo = topChannelInfo || {};
          }
        }
      } catch (error) {
        this.topChannelInfo = {};
      }
    },
    // 根据场景和商户类型，判断显示的支付配置
    // 客户单选场景，场景跟客户类型取交集
    // 客户多选场景，先场景取并集，在与客户类型取交集
    // https://thoughts.teambition.com/workspaces/60aef59d7ccb9e0046c6c5de/docs/6384712fce5676000151f96a#638484d9824c840013432b74
    // eslint-disable-next-line max-lines-per-function, complexity
    getConfigList() {
      const { custType, otherBusiConfig = {}, entBaseInfo = {}, indvBaseInfo = {}, merType } = this.baseInfo;
      // 如果是商户变更，取商户信息外层 otherBusiConfig
      if (this.isEdit) {
        this.form.otherBusiConfig = otherBusiConfig || {};
        const {
          allPayHostFlag,
          allowMerBillPay,
          delayFlag,
          forcedDelayFlag,
          halfPayHostFlag,
          refundMendOpenFlag,
          platformRefundFlag,
          onlineRefundFlag,
          supportRevokeFlag,
          supportDebitFlag,
          refundToDoSurrogateFlag,
          marketCardFlag,
        } = this.form.otherBusiConfig || {};
        this.form.otherBusiConfigFlag = [
          allPayHostFlag,
          allowMerBillPay,
          delayFlag,
          forcedDelayFlag,
          halfPayHostFlag,
          refundMendOpenFlag,
          platformRefundFlag,
          onlineRefundFlag,
          supportRevokeFlag,
          supportDebitFlag,
          refundToDoSurrogateFlag,
          marketCardFlag,
        ].includes('Y')
          ? 'Y'
          : 'N';
      }
      let configList = [];
      // 企业商户 可以看到所有其它支付配置
      if (custType === '1') {
        configList = Object.keys(this.configMap).map((item) => item);
        if (flag) {
          const index = configList.indexOf('elecAcctConfigFlag');
          // 去掉电子账户项
          if (index !== -1) {
            configList.splice(index, 1);
          }
        }
      } else {
        // 小微商户只能看到，多方分账，手动取现，补贴支付配置,余额支付配置,其它配置
        configList = [
          'splitConfigFlag',
          'cashConfigFlag',
          'combinePayConfigFlag',
          'balancePayConfigFlag',
          'walletConfigFlag',
          'elecAcctConfigFlag',
        ];
      }
      // 新增：其他配置默认开启，隐藏勾选显示
      // 线上场景可以看到所有配置
      // 仅为线下场景，只能看到 多方分账，手动取现，余额支付，补贴支付，其它配置
      if (this.propsOfflineSceneFlag === 'Y' && this.propsOnlineSceneFlag === 'N') {
        let offLineList = [];
        // 小微商户线下场景不展示多方分账
        if (custType === '2') {
          offLineList = [
            'splitConfigFlag',
            'cashConfigFlag',
            'combinePayConfigFlag',
            'balancePayConfigFlag',
            'walletConfigFlag',
            'elecAcctConfigFlag',
          ];
        } else {
          offLineList = [
            'walletConfigFlag',
            'splitConfigFlag',
            'cashConfigFlag',
            'outOrderFundsFlag',
            'balancePayConfigFlag',
            'combinePayConfigFlag',
            'largeTransPayFlag', //企业线下场景需要添加银行大额支付 https://www.teambition.com/task/64461001271d17c526171204
            // 'otherBusiConfigFlag',
            'walletConfigFlag',
            'elecAcctConfigFlag',
            'fundCollectionFlag',
          ];
        }
        configList = this.getUnionList(configList, offLineList);
      }
      let merTypeFlag;
      // 商户详情
      if (merType) {
        merTypeFlag = merType;
      } else {
        merTypeFlag = custType === '1' ? entBaseInfo?.merType : indvBaseInfo?.merType;
      }
      const flag = !['L0', 'L1', 'L2', 'L3', 'L4'].includes(merTypeFlag) || (!this.isEdit && merTypeFlag === 'L0');
      // 层级商户才能开通电子账户 总部商户准入不能开电子户
      if (flag) {
        const index = configList.indexOf('elecAcctConfigFlag');
        // 去掉电子账户项
        if (index !== -1) {
          configList.splice(index, 1);
        }
      }
      // 编辑添加多方结算
      if (this.isEdit && !configList.includes('settleShareConfigFlag')) {
        configList.push('settleShareConfigFlag');
      }
      // 不是编辑 去掉多方结算
      if (!this.isEdit) {
        const index = configList.indexOf('settleShareConfigFlag');
        // 去掉电子账户项
        if (index !== -1) {
          configList.splice(index, 1);
        }
      }
      this.configList = configList;
      // 编辑时，同步其它后补支付方式可用状态
      if (this.isEdit) {
        this.syncStatusConfigList();
      }
    },

    /**
     *  两个数组取并集
     * @param {array} arr1
     * @param {array} arr2
     */
    getUnionList(arr1, arr2) {
      const arr2Set = new Set(arr2);
      const intersection = arr1.filter((item) => arr2Set.has(item));
      return intersection;
    },

    // 获取表单数据
    getFormData() {
      const { supplementState = {} } = this.propsControlFlags;
      const supplementStateKeys = Object.keys(supplementState);
      const supplementStateConfigKeys = {
        splitConfigFlag: 'splitConfig',
        balancePayConfigFlag: 'balancePayConfig',
      };
      //如果更改了场景或者商户类型导致某些其他支付配置不显示，将未显示的其他支付配置开关置为'N'-关闭
      const configList = Object.keys(this.configMap).map((item) => item); //全部其他支付配置
      configList.forEach((item) => {
        //关闭未显示的其他支付配置
        if (this.showConfigMap[item] === 'N' || !this.configList.includes(item)) {
          this.flagConfig[item] = '';
          this.form[item] = '';
        }
      });
      const resData = this.getResData();
      supplementStateKeys.forEach((key) => {
        // 存在后补完善期外的业务，不上送数据
        if (resData[key] === 'Y') {
          const configKey = supplementStateConfigKeys[key];
          delete resData[key];
          delete resData[configKey];
        }
      });
      return {
        otherPayConf: resData,
      };
    },

    /**
     * 获取新
     */
    // eslint-disable-next-line complexity
    // eslint-disable-next-line max-lines-per-function
    /* eslint-disable */
    getResData() {
      const resData = this.flagConfig;
      for (const key in refList) {
        //存在组件
        if (this.$refs[key]) {
          const formData = this.$refs[key].getFormData() || {};
          Object.assign(resData, formData);
        } else {
          //支付开关配置不存在，表示没权限，需要清空配置
          switch (key) {
            case 'splitConfigRef':
              //多方分账配置开关不显示，清空对应的多方分账配置
              if (this.configData.splitConfigFlag === 'Y' && resData.splitConfigFlag === 'N') {
                // 监听分账规则来源接口动态规则01分账规则来源不传acctSplitBunchList
                if (this.form?.splitConfig?.ruleOrigin === '01') {
                  delete this.form.splitConfig.acctSplitBunchList;
                }
                Object.assign(resData, { splitConfig: this.form.splitConfig });
              } else {
                Object.assign(resData, { splitConfig: null });
              }
              break;
            case 'quickPayConfigRef':
              //快捷支付配置开关未显示，清空对应的快捷支付配置
              if (this.configData.quickPayConfigFlag === 'Y' && resData.quickPayConfigFlag === 'N') {
                Object.assign(resData, { quickPayConfig: this.form.quickPayConfig });
              } else {
                Object.assign(resData, { quickPayConfig: null });
              }
              break;
            case 'onlinePayConfigRef':
              //网银支付配置开关未显示，清空对应的网银支付配置
              if (this.configData.onlinePayConfigFlag === 'Y' && resData.onlinePayConfigFlag === 'N') {
                Object.assign(resData, { onlinePayConfig: this.form.onlinePayConfig });
              } else {
                Object.assign(resData, { onlinePayConfig: null });
              }
              break;
            case 'onlineRechargeConfigRef':
              //网银充值配置开关未显示，清空对应的网银支付配置
              if (this.configData.onlineRechargeConfigFlag === 'Y' && resData.onlineRechargeConfigFlag === 'N') {
                Object.assign(resData, { onlineRechargeConfig: this.form.onlineRechargeConfig });
              } else {
                Object.assign(resData, { onlineRechargeConfig: null });
              }
              break;
            case 'cashConfigRef':
              //手动取现配置开关未显示，清空对应的手动取现配置
              if (this.configData.cashConfigFlag === 'Y' && resData.cashConfigFlag === 'N') {
                Object.assign(resData, { cashConfigList: this.form.cashConfigList });
              } else {
                Object.assign(resData, { cashConfigList: null });
              }
              break;
            case 'wapPayConfigRef':
              //手机WAP支付配置开关不显示，清空对应的手机WAP支付配置
              if (this.configData.wapPayConfigFlag === 'Y' && resData.wapPayConfigFlag === 'N') {
                Object.assign(resData, { wapPayConfig: this.form.wapPayConfig });
              } else {
                Object.assign(resData, { wapPayConfig: null });
              }
              break;
            case 'balancePayConfigRef':
              //余额支付配置开关未显示，清空对应的余额支付配置
              if (this.configData.balancePayConfigFlag === 'Y' && resData.balancePayConfigFlag === 'N') {
                Object.assign(resData, { balancePayConfig: this.form.balancePayConfig });
              } else {
                Object.assign(resData, { balancePayConfig: null });
              }
              break;
            case 'agentPayConfigRef':
              //代发配置开关未显示，清空对应的代发配置
              if (this.configData.agentPayConfigFlag === 'Y' && resData.agentPayConfigFlag === 'N') {
                Object.assign(resData, { agentPayConfig: this.form.agentPayConfig });
              } else {
                Object.assign(resData, { agentPayConfig: null });
              }
              break;
            // 全域资金
            case 'outOrderFundsConfigRef':
              // eslint-disable-next-line @fone/if-annotation
              if (this.configData.outOrderFundsFlag === 'Y' && resData.outOrderFundsFlag === 'N') {
                Object.assign(resData, {
                  // outOrderFundsConfig: this.form.outOrderFundsConfig,
                  outOrderAcctCard: this.form.outOrderAcctCard,
                  outOrderFundsConfig: this.form.outOrderFundsConfig,
                  outOrderAcctOpenFees: this.form.outOrderAcctOpenFees,
                });
              } else {
                Object.assign(resData, { outOrderFundsConfig: null });
              }
              break;
            case 'combinePayConfigRef':
              //补贴支付配置开关未显示，清空对应的补贴支付配置
              if (this.configData.combinePayConfigFlag === 'Y' && resData.combinePayConfigFlag === 'N') {
                Object.assign(resData, { combinePayConfig: this.form.combinePayConfig });
              } else {
                Object.assign(resData, { combinePayConfig: null });
              }
              break;
            case 'largeTransConfigRef':
              //银行大额支付配置开关未显示，清空对应的银行大额支付配置
              if (this.configData.largeTransPayFlag === 'Y' && resData.largeTransPayFlag === 'N') {
                Object.assign(resData, { largeTransConfigInfo: this.form.largeTransConfigInfo });
              } else {
                Object.assign(resData, { largeTransConfigInfo: null });
              }
              break;
            case 'walletPayConfigRef':
              //银行大额支付配置开关未显示，清空对应的银行大额支付配置
              if (this.configData.walletConfigFlag === 'Y' && resData.walletConfigFlag === 'N') {
                Object.assign(resData, { walletConfigFlag: this.form.walletConfigFlag });
              } else {
                Object.assign(resData, { walletConfigFlag: null });
              }
              break;
            case 'elecAcctConfigRef':
              // 电子账户配置开关不显示，清空对应的多方分账配置
              if (this.configData.elecAcctConfigFlag === 'Y' && resData.elecAcctConfigFlag === 'N') {
                Object.assign(resData, { elecAcctConfig: this.form.elecAcctConfig });
              } else {
                Object.assign(resData, { elecAcctConfig: null });
              }
              break;
            case 'fundCollectionConfigRef':
              // 资金归集配置开关不显示，清空对应的多方分账配置
              if (this.configData.fundCollectionConfigFlag === 'Y' && resData.fundCollectionConfigFlag === 'N') {
                Object.assign(resData, { fundCollectionConfig: this.form.fundCollectionConfig });
              } else {
                Object.assign(resData, { fundCollectionConfig: null });
              }
              break;
            case 'crossBorderPayConfigRef':
              // 跨境支付配置开关不显示，清空对应的配置
              if (this.configData.crossBorderPayConfigFlag === 'Y' && resData.crossBorderPayConfigFlag === 'N') {
                Object.assign(resData, { crossBorderPayConfig: this.form.crossBorderPayConfig });
              } else {
                Object.assign(resData, { crossBorderPayConfig: null });
              }
              break;
            case 'settleShareConfigRef':
              // 跨境支付配置开关不显示，清空对应的配置
              if (this.configData.settleShareConfigFlag === 'Y' && resData.settleShareConfigFlag === 'N') {
                Object.assign(resData, { settleShareConfig: this.form.settleShareConfig });
              } else {
                Object.assign(resData, { settleShareConfig: null });
              }
              break;
            case 'uniAppPaymentConfRef':
              // 银联线上收银台开关未显示，清空对应的银联线上收银台配置
              if (this.configData.uniAppPaymentConfFlag === 'Y' && resData.uniAppPaymentConfFlag === 'N') {
                Object.assign(resData, { uniAppPaymentConf: this.form.uniAppPaymentConf });
              } else {
                Object.assign(resData, { uniAppPaymentConf: null });
              }
              break;
            default:
              break;
          }
        }
      }

      // 清洗E帐户开关三态问题
      if (resData.elecAcctConfigFlag) {
        if (this.isEdit) {
          if (!this.configData.elecAcctConfigFlag && resData.elecAcctConfigFlag === 'N') {
            delete resData.elecAcctConfigFlag;
            delete resData.elecAcctConfig;
          }
        } else {
          if (resData.elecAcctConfigFlag === 'N') {
            delete resData.elecAcctConfigFlag;
            delete resData.elecAcctConfig;
          }
        }
      }

      return resData;
    },
    getIsInCompleteAndSupplyName() {
      const supplyNames = [];
      const { supplementState = {} } = this.propsControlFlags;
      const supplementStateKeys = Object.keys(supplementState);
      supplementStateKeys.forEach((key) => {
        const configName = this.configMap[key];
        if (configName) {
          supplyNames.push(configName);
        }
      });
      return supplyNames;
    },
    // 校验
    validateForm() {
      const validate = {};
      const inCompleteAndSupplyNames = this.getIsInCompleteAndSupplyName();
      for (const key in refList) {
        const refName = refList[key];
        // 存在, 且不在后补完善期之外的业务
        if (this.$refs[key] && !inCompleteAndSupplyNames.includes(refName)) {
          const flag = this.$refs[key]?.validateForm();
          validate[refList[key]] = flag;
        }
      }

      // 判断是否有必填项未填
      if (Object.keys(validate).length) {
        this.isFold = false;
        this.$emit('update:otherPayVisibel', false);
      }
      return validate;
    },
    /**
     * 选择框改变事件
     * @param {String} e
     * @param {String} prop
     */
    selectedChange(e, prop) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      // 不可用状态
      if (this.configListStatus[prop]) {
        return;
      }
      const syncVal = this.form[prop] === 'Y' ? 'N' : 'Y';
      //关闭功能
      if (syncVal === 'N') {
        // 全域资金电子户开通中，不允许关闭
        if (
          prop === 'outOrderFundsFlag' &&
          this.baseInfo?.otherPayConf?.outOrderFundsConfig?.outOrderFundsStatus === 'P'
        ) {
          this.$message.error('全域资金电子户开通中，暂无法操作。');
          this.form[prop] = 'Y';
          return;
        }
        let msg = '是否关闭当前功能?';
        // 全域资金特殊判断  已存在云账户
        if (
          prop === 'outOrderFundsFlag' &&
          this.baseInfo?.otherPayConf?.outOrderFundsConfig?.outOrderFundsStatus === 'S'
        ) {
          msg = '是否关闭功能，关闭功能的同时会注销商户的电子户，请谨慎操作';
        }
        if (prop === 'elecAcctConfigFlag' && this.isEdit && this.baseInfo?.otherPayConf?.elecAcctConfigFlag === 'Y') {
          if (this.baseInfo?.merType === 'L0') {
            this.$message.error('总部不支持注销电子账户');
            this.form[prop] = 'Y';
            return;
          }
          msg = '关闭当前功能会注销银行的电子账户，请确认是否注销。';
        }
        this.$confirm(msg, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            // 全域资金调接口判断是否可以关闭云账户
            if (
              prop === 'outOrderFundsFlag' &&
              this.baseInfo?.otherPayConf?.outOrderFundsConfig?.outOrderFundsStatus === 'S'
            ) {
              closeOutOrderConfig({
                huifuId: this.huifuId,
                productId: this.productId,
              }).then((response) => {
                //判断是否关闭成功
                if (response.resp_code !== '000000') {
                  this.$message.error(response.resp_desc);
                } else {
                  // 全域资金云账户关闭 清空数据
                  this.$emit('getChannelDetail');
                  this.form[prop] = syncVal;
                }
              });
              //
            } else if (prop !== 'outOrderFundsFlag') {
              this.form[prop] = syncVal;
            }

            //同步多方分账和余额支付开关配置
            if (prop === 'splitConfigFlag' || prop === 'balancePayConfigFlag') {
              this.propsControlFlags[prop] = syncVal;
            }
          })
          .catch(() => {
            this.form[prop] = 'Y';
          });
      } else {
        this.form[prop] = syncVal;
        //同步多方分账和余额支付开关配置
        if (prop === 'splitConfigFlag' || prop === 'balancePayConfigFlag') {
          this.propsControlFlags[prop] = syncVal;
        }
      }

      // 点击开启时展开当前项
      if (syncVal === 'Y') {
        this.activeName = prop;
        // 全域资金初始化卡信息
        // if (prop === 'outOrderFundsFlag') {
        //   this.$emit('getCardData');
        //   this.$nextTick(() => {
        //     this.$refs.outOrderFundsConfigRef.assignCardForm();
        //   });
        // }
      }
    },
    getCardData() {
      this.$emit('getCardData');
    },
    /**
     * 是否显示其他支付详细配置项
     * @param {String} prop
     */
    showPayItem(prop) {
      //如果prop对应的其他支付开关为开，上级渠道商允许配置，而且配置列表包含，才显示改prop对应的详细配置
      if (this.form[prop] === 'Y' && this.showConfigMap[prop] === 'Y' && this.configList.includes(prop)) {
        return true;
      }
      return false;
    },
    /**
     * 根据ID名称获取对应组件的静态数据
     * @param {String} moduleId
     * @param {Function} callBack
     */
    getModuleStaticeDataById(moduleId, callBack) {
      this.$emit('getModuleStaticeDataById', moduleId, (staticData) => {
        callBack(staticData);
      });
    },
    /**
     * 校验是否还需要材料后补业务启单个材料校验
     * @param {String} name
     */
    checkIsUseSupplementExempt(name) {
      const { isUseBalancePaySupplementExempt, isUseSplitPaySupplementExempt } = this.propsControlFlags;
      // 余额支付
      if (name === 'balancePay') {
        // 命中了后补规则
        if (!isUseBalancePaySupplementExempt) {
          return false;
        } else {
          return true;
        }
      }

      // 分账支付
      if (name === 'splitPay') {
        // 命中了后补规则
        if (!isUseSplitPaySupplementExempt) {
          return false;
        } else {
          return true;
        }
      }

      return true;
    },
    /**
     * 同步其它支付方式可用状态列表
     */
    syncStatusConfigList() {
      this.configList.forEach((item) => {
        this.configListStatus[item] = this.getSupplementState(item);
      });
    },
    /**
     * 获取后补单状态
     * @param {String} supplementName
     */
    getSupplementState(supplementName) {
      let stateFlag = false;
      const { supplementState = {} } = this.propsControlFlags;
      // 测试数据，请忽开启
      // debugger
      // supplementState.balancePayConfigFlag = true;

      // 需要命中规则的业务
      // const supplementRuleList = [
      //   {
      //     name: 'splitConfigFlag', // 同步开关名称
      //     ruleFlag: 'isUseSplitPaySupplementExempt', // 同步后补条件命中名称
      //     ruleFlagVal: false, // 同步后补条件命中名称值
      //   },
      //   {
      //     name: 'balancePayConfigFlag', // 同步开关名称
      //     ruleFlag: 'isUseBalancePaySupplementExempt', // 同步后补条件命中名称
      //     ruleFlagVal: false, // 同步后补条件命中名称值
      //   },
      // ];
      // 打开状态，且在变更完善期外后补截止日期内变更
      if (this.form[supplementName] === 'Y' && supplementState[supplementName]) {
        stateFlag = true;
      }
      return stateFlag;
    },
    /**
     * 后补状态来源名称
     * @param {String} sourceName
     */
    sourcePageFilsName(sourceName) {
      let sourcePageName = '';
      // 后补单状态
      if (this.configListStatus[sourceName]) {
        sourcePageName = 'filsSubmitForm';
      }
      return sourcePageName;
    },
    /**
     * 后补跳转点击事件
     */
    nativeEventHandle(e) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      this.$router.push({
        path: '/merch/fils-submit-form',
        query: {
          huifuId: this.huifuId,
          productId: this.productId,
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.warn-tips {
  i {
    margin: 0 8px 0 24px;
  }

  color: rgba(255, 125, 0, 1);
  font-size: 14px;
  font-weight: normal;
}

.card-right {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
}

.drawer-box {
  padding: 24px;
  line-height: 30px;
}

.item-header-slot {
  display: flex;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;

  .slot-right {
    margin-left: auto;
    color: red;
  }
}
</style>
