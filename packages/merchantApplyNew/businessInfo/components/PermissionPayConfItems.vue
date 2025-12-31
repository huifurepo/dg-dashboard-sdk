<template>
  <div>
    <template v-for="item in permissionPayConfList">
      <common-collapse-item
        v-if="item.status"
        :key="item.prop"
        :name="item.prop"
        :head-title="item.label"
        :data-section="item.label"
        head-bg-color="grey"
      >
        <component :is="item.name" v-bind="item.bindConfigs"></component>
      </common-collapse-item>
    </template>
  </div>
</template>
<script>
import AgentPayConfig from '../../businessInfo/components/AgentPayConfig.vue';

import AliPayConfig from '../../businessInfo/components/AliPayConfig.vue';
import BalancePayConfig from '../../businessInfo/components/BalancePayConfig.vue';
import CashPayConfig from '../../businessInfo/components/CashPayConfig.vue';
import CombinePayConfig from '../../businessInfo/components/CombinePayConfig.vue';
import CommonCard from '../../../../src/components/CommonCard.vue';
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
import LargeTransConfig from '../../businessInfo/components/LargeTransConfig.vue';
import OnlinePayConfig from '../../businessInfo/components/OnlinePayConfig.vue';
// todo
import OnlineTopupConfig from '../../businessInfo/components/OnlineTopupConfig.vue';
import OtherConfig from '../../businessInfo/components/OtherConfig.vue';
import OutOrderFundsConfig from '../../businessInfo/components/PermissionOutOrderFundsConfig.vue';
import OutOrderFundsConfigNewNet from '../../businessInfo/components/PermissionOutOrderFundsNewNetConfig.vue';
import OutOrderFundsConfigSuShang from '../../businessInfo/components/PermissionOutOrderFundsSuShangConfig.vue';
import OutOrderFundsConfigPayment from '../../businessInfo/components/PermissionOutOrderFundsPaymentConfig.vue';
import OutOrderFundsConfigEncash from '../../businessInfo/components/PermissionOutOrderFundsEncashConfig.vue';
import OutOrderSplitConfigAccount from '../../businessInfo/components/PermissionOutOrderSplitConfigAccount.vue';
import PosCardPaymentConfig from '../../businessInfo/components/PosCardPaymentConfig.vue';
import QuickPayConfig from '../../businessInfo/components/QuickPayConfig.vue';
import SplitPayConfig from '../../businessInfo/components/SplitPayConfig.vue';
import UnionpayQrcodePayementConfig from '../../businessInfo/components/UnionpayQrcodePayementConfig.vue';
import WalletPayConfig from '../../businessInfo/components/WalletPayConfig.vue';
import WapPayConfig from '../../businessInfo/components/WapPayConfig.vue';
import WeChatPayConfig from '../../businessInfo/components/WeChatPayConfig.vue';
import CrossBorderPayConfig from '../../businessInfo/components/CrossBorderPayConfig.vue';
import UniAppPaymentConf from '../../businessInfo/components/UniAppPaymentConf.vue';
import AliBnplConfig from '../../businessInfo/components/AliBnplConfig.vue';
import AliDirectConfig from '../../businessInfo/components/AliDirectConfig.vue';
import WechatDirectConfig from '../../businessInfo/components/WechatDirectConfig.vue';

export default {
  name: 'PermissionPayConfItems',
  components: {
    CommonCard,
    CommonCollapseItem,
    // 基础支付
    AliPayConfig, // 支付宝支付配置
    WeChatPayConfig, // 微信支付配置
    PosCardPaymentConfig, // POS刷卡支付配置
    UnionpayQrcodePayementConfig, // 银联二维码支付配置
    // 其它支付
    AgentPayConfig, // 代发配置
    BalancePayConfig, // 余额支付配置
    CashPayConfig, // 手动取现配置
    CombinePayConfig, // 补贴支付配置
    LargeTransConfig, // 银行大额转账
    OnlinePayConfig, // 网银支付配置
    OtherConfig, // 其他配置
    OutOrderFundsConfig, // 全域资金管理配置(华通)
    OutOrderFundsConfigNewNet, // 全域资金管理配置(新网)
    OutOrderFundsConfigSuShang,
    OutOrderFundsConfigPayment,
    OutOrderFundsConfigEncash,
    QuickPayConfig, // 快捷支付配置
    SplitPayConfig, // 多方分账配置
    WalletPayConfig, // 钱包配置
    WapPayConfig, // 手机WAP支付配置
    CrossBorderPayConfig, // 跨境支付配置
    UniAppPaymentConf, // 跨境支付配置
    AliBnplConfig, // 支付宝先享后付
    AliDirectConfig,
    WechatDirectConfig,
    OutOrderSplitConfigAccount, // 全域资金管理配置(分账账户)
    OnlineTopupConfig, // 网银充值配置
  },
  props: {
    permissionPayConfList: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      refSuffix: 'VueRef', // ref名称后缀
    };
  },
  watch: {
    permissionPayConfList: {
      immediate: true,
      deep: true,
      /**
       * 监听总部商户配置权限数据
       * @param {Array} payConfList
       */
      handler(payConfList) {
        // 存在数据
        if (payConfList && payConfList.length) {
          payConfList.map((confItem) => {
            // 设置各组件的ref名称
            confItem.bindConfigs.ref = confItem.prop + this.refSuffix;
            return confItem;
          });
        }
      },
    },
  },
  methods: {
    // 校验各费率组件且获取值
    validateFormData() {
      const validate = {};
      const validateResult = {
        result: validate,
        formData: null,
      };
      this.permissionPayConfList.forEach((confItem) => {
        const { prop, flag, label, defaultFlag } = confItem;
        const refName = prop + this.refSuffix;
        // 判断是否已经保存过表单值
        if (!validateResult.formData) {
          validateResult.formData = {};
        }
        // 存在对应的费率组件DOM
        if (this.$refs && this.$refs[refName]) {
          const refsObj = this.$refs[refName];
          const validateStatus = refsObj.validateForm();
          validate[label] = validateStatus;

          // 获取form表单值
          const formData = refsObj.getFormData() || {};
          formData[flag] = 'Y';
          Object.assign(validateResult.formData, formData);
          // 之前是开状态
        } else if (defaultFlag === 'Y') {
          const flagData = {};
          flagData[flag] = 'N';
          Object.assign(validateResult.formData, flagData);
        }
      });
      return validateResult;
    },
  },
};
</script>
