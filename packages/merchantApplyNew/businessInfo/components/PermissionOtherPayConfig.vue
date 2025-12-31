<template>
  <div>
    <div class="group-split-line"></div>
    <h2 class="header-title">其它支付权限配置</h2>
    <el-form :model="form">
      <template v-for="item in permissionOtherPayConfList">
        <normal-form-item v-if="item.authConfig" :key="item.name" :prop="item.prop" class="wrapper-form-item">
          <el-checkbox v-model="permissionCheckList" :label="item.name" @change="(e) => selectedChange(e, item)">
            {{ item.label }}
          </el-checkbox>
        </normal-form-item>
      </template>
    </el-form>
    <el-collapse v-model="activeName" accordion>
      <PermissionPayConfItems
        ref="permissionOtherPayConfItems"
        :permission-pay-conf-list="permissionOtherPayConfList"
      />
    </el-collapse>
  </div>
</template>
<script>
import PermissionPayConfItems from './PermissionPayConfItems.vue'; // 组件ref列表
import merDefaultForm from '@/config/default-form/merchant.js'; // 组件ref列表
import { EventBus, mergeEmptyValues } from '@/utils/comm';
import { cloneDeep, defaultsDeep, isEmpty, isObject, pull } from 'lodash-es';
import { syncDefaultFeeRateCheck, syncFeeRateCheck } from '@/utils/syncPermissionFeeRate';
import permissionPayConfigs from '@/config/default-form/permissionPayConfigList';

export default {
  name: 'PermissionOtherPayConfig',
  components: {
    PermissionPayConfItems,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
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
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    // 渠道商底价配置
    syncChannelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    // 渠道商权限
    syncTopChannelDetail: {
      type: Object,
      default: () => ({}),
    },
    flagList: {
      type: Array,
      default: () => [],
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      // 面板展开项
      activeName: '',
      // 需要同步的银行费率
      syncPaymentRate: {},
      // 基础支付权限配置模块列表
      permissionOtherPayConfList: [
        {
          label: '多方分账权限',
          ...permissionPayConfigs.splitConfig,
        },
        {
          label: '快捷支付权限',
          ...permissionPayConfigs.quickPayConfig,
        },
        {
          label: '网银支付权限',
          ...permissionPayConfigs.onlinePayConfig,
        },
        {
          label: '网银充值权限',
          ...permissionPayConfigs.onlineRechargeConfig,
        },
        {
          label: '手机WAP支付权限',
          ...permissionPayConfigs.wapPayConfig,
        },
        {
          label: '余额支付权限',
          ...permissionPayConfigs.balancePayConfig,
        },
        {
          label: '补贴支付权限',
          ...permissionPayConfigs.combinePayConfig,
        },
        {
          label: '银行大额支付权限',
          ...permissionPayConfigs.largeTransConfig,
        },
        {
          label: '代发配置权限',
          ...permissionPayConfigs.agentPayConfig,
        },
        {
          label: '全域资金(华通)管理权限',
          ...permissionPayConfigs.outOrderFundsConfig,
        },
        {
          label: '全域资金(新网)管理权限',
          ...permissionPayConfigs.outOrderFundsXinConfig,
        },
        {
          label: '全域资金(苏商)管理权限',
          ...permissionPayConfigs.outOrderFundsSuConfig,
        },
        {
          label: '全域资金付款收费权限',
          ...permissionPayConfigs.outOrderFundsPaymentConfig,
        },
        {
          label: '全域资金提现收费权限',
          ...permissionPayConfigs.outOrderFundsEncashConfig,
        },
        {
          label: '钱包权限',
          ...permissionPayConfigs.walletPayConfig,
        },
        {
          label: '跨境支付权限',
          ...permissionPayConfigs.crossBorderPayConfig,
        },
        {
          label: '银联线上收银台',
          ...permissionPayConfigs.uniAppPaymentConf,
        },
        {
          label: '支付宝先享后付',
          ...permissionPayConfigs.aliBnplConfig,
        },
        {
          label: '微信直连',
          ...permissionPayConfigs.wxDirectConfig,
        },
        {
          label: '支付宝直连当面付',
          ...permissionPayConfigs.aliDirectConfig,
        },
        {
          label: '全域资金分账权限',
          ...permissionPayConfigs.outOrderSplitAccountConfig,
        },
      ],
      permissionCheckList: [],
      needSyncFeeList: ['quickPayConfig', 'onlinePayConfig', 'onlineRechargeConfig'],
      form: { ...merDefaultForm.otherPayConf },
      channelFloorFeeConfigList: [],
      resultFormData: null, // 模块返回数据
      otherPayFlagList: [], // 基础支付业务组件开关
      topChannelDetail: {}, // 上级详情
      isPermissionSynced: false, // 是否已经同步过服务返回数据
    };
  },
  watch: {
    flagList: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue = []) {
        const temFlagList = [];
        this.permissionOtherPayConfList.forEach((item) => {
          // 在开关配置权限里
          item.authConfig = newValue.includes(item.attributeType);
          temFlagList.push(item);
        });
        this.permissionOtherPayConfList = temFlagList;
      },
    },
    syncChannelFloorFeeConfigList: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //
        if (newValue.length) {
          this.channelFloorFeeConfigList = cloneDeep(newValue);
        }
      },
    },
    syncTopChannelDetail: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //
        if (!isEmpty(newValue)) {
          this.topChannelDetail = cloneDeep(newValue);
        }
      },
    },
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 存在传入数据
        if (newValue) {
          const resData = cloneDeep(newValue);
          // 只有初始化时才合并一次数据，保证数组完整性
          if (!this.isPermissionSynced) {
            this.isPermissionSynced = true;
            mergeEmptyValues(resData, this.form);
          }
          this.form = defaultsDeep(resData, this.form);
          // 编辑状态下，以服务下发数据为准
          if (this.$route.query.type === 'edit') {
            const resFormDataKeys = Object.keys(this.form);
            resFormDataKeys.forEach((key) => {
              const syncData = this.form[key];
              // 判断是否是对象
              if (isObject(syncData)) {
                this.form[key].__syncState__ = false;
              }
            });
          }

          // 同步已经开启的功能
          const temConfList = [];
          this.permissionOtherPayConfList.forEach((item) => {
            const { flag, name, prop, authConfig } = item;
            const payConfigFlag = this.form[flag];
            // 判断已开启的功能
            if (payConfigFlag === 'Y' && authConfig) {
              item.defaultFlag = payConfigFlag;
              // 全域资金处理
              if (prop === 'outOrderFundsConfig') {
                const { outOrderFundsConfig, outOrderAcctOpenFees } = this.form;
                item.bindConfigs.configData = {
                  outOrderFundsConfig,
                  outOrderAcctOpenFees,
                };
              } else {
                item.bindConfigs.configData = this.form[prop];
              }
              item.bindConfigs.productId = this.productId;
              item.bindConfigs.baseInfo = this.baseInfo;
              item.bindConfigs.businessInfo = this.businessInfo;
              // 传递费率
              item.bindConfigs.channelFloorFeeConfigList = this.channelFloorFeeConfigList;
              // 同步更新银行费率
              if (this.needSyncFeeList.includes(prop)) {
                item.bindConfigs.syncPaymentRate = this.syncPaymentRate;
              }
              // 传递上级权限
              item.bindConfigs.topChannelInfo = this.topChannelDetail;
              item.status = true;
              // 同步开关选项
              this.permissionCheckList.push(name);
            } else {
              item.status = false;
            }
            temConfList.push(item);
          });
          this.permissionOtherPayConfList = temConfList;
        }
      },
    },
  },
  destroyed() {
    EventBus.$off('businessOtherPayHandle');
    EventBus.$off('businessOtherPayFlagHandle');
  },
  mounted() {
    // 设置组件通信监听事件
    EventBus.$on('businessOtherPayHandle', (newVal) => {
      const { name, value } = newVal;
      const syncArrayList = {
        walletConfig: {
          arrName: 'withdrawalFeeRateInfo',
          prop: 'cashType',
        },
        // agentPayConfig: {
        //   arrName: 'agentPayFeeRateList',
        //   prop: 'agentPayType',
        //   filterProp: ['switchState'],
        // },
      };
      // 全域资金处理
      if (name === 'outOrderFundsConfig') {
        this.form.outOrderFundsConfig = Object.assign(this.form.outOrderFundsConfig, value.outOrderFundsConfig);
        this.form.outOrderAcctOpenFees = Object.assign(this.form.outOrderAcctOpenFees, value.outOrderAcctOpenFees);
        // 代发
      } else {
        mergeEmptyValues(this.form[name], value, syncArrayList[name]);
      }
      // 设置同步状态标签
      this.form[name].__syncState__ = true;
      // 同步校验费率
      syncFeeRateCheck({
        syncData: newVal,
        permissionPayConfList: this.permissionOtherPayConfList,
        payFlagList: this.otherPayFlagList,
        channelFloorFeeConfigList: this.channelFloorFeeConfigList,
        syncChannelFloorFeeConfigList: this.syncChannelFloorFeeConfigList,
      });
    });

    // 设置业务组件开关通信监听事件
    EventBus.$on('businessOtherPayFlagHandle', (newVal) => {
      this.otherPayFlagList = newVal;
      // 还原已经关闭的业务组件费率到上级配置
      syncDefaultFeeRateCheck({
        permissionPayConfList: this.permissionOtherPayConfList,
        payFlagList: newVal,
        channelFloorFeeConfigList: this.channelFloorFeeConfigList,
        syncChannelFloorFeeConfigList: this.syncChannelFloorFeeConfigList,
      });
    });
  },
  methods: {
    /**
     * 获取选择的支付权限配置项
     * @param {String} e
     * @param {Object} item
     */
    selectedChange(e, item) {
      const temConfList = [];
      const { prop, flag, name } = item;
      // 同步配置开关
      this.form[flag] = e ? 'Y' : 'N';
      // 同步展示配置组件
      this.permissionOtherPayConfList.forEach((v) => {
        // 查找选中的支付权限配置项
        if (v.prop === prop) {
          // 全域资金处理
          if (prop === 'outOrderFundsConfig') {
            const { outOrderFundsConfig, outOrderAcctOpenFees } = this.form;
            v.bindConfigs.configData = {
              outOrderFundsConfig,
              outOrderAcctOpenFees,
            };
          } else {
            v.bindConfigs.configData = this.form[prop];
          }
          // v.bindConfigs.configData = this.form[prop];
          v.bindConfigs.productId = this.productId;
          // 传递费率
          v.bindConfigs.channelFloorFeeConfigList = this.channelFloorFeeConfigList;

          v.bindConfigs.baseInfo = this.baseInfo;
          v.bindConfigs.businessInfo = this.businessInfo;
          // 同步更新银行费率
          if (this.needSyncFeeList.includes(prop)) {
            v.bindConfigs.syncPaymentRate = this.syncPaymentRate;
          }

          // 传递上级权限
          v.bindConfigs.topChannelInfo = this.topChannelDetail;
          v.status = e;
        }
        temConfList.push(v);
      });
      this.permissionOtherPayConfList = temConfList;
      // 点击开启时展开当前项
      if (e) {
        this.activeName = prop;
      } else {
        pull(this.permissionCheckList, name);
      }
    },
    // 获取其它支付权限配置数据
    getFormData() {
      // 代发关闭时，需要把之前开通的数据带给bff
      if (this.resultFormData?.agentPayConfigFlag && this.resultFormData.agentPayConfigFlag === 'N') {
        this.resultFormData.agentPayConfig =
          { agentPayFeeRateList: this.form?.agentPayConfig?.agentPayFeeRateList } || {};
      }
      return this.resultFormData;
    },

    // 校验
    validateForm() {
      const validateFormData = this.$refs?.permissionOtherPayConfItems?.validateFormData();
      const { formData, result } = validateFormData || {};
      this.resultFormData = formData;
      return result;
    },
  },
};
</script>
<style lang="scss" scoped>
.header-title {
  color: #333;
  font-size: 16px;
}

.group-split-line {
  border-top: 1px dashed #ccc;
  margin: 20px 0 30px;
}
</style>
