<template>
  <div>
    <h2 class="header-title">基础支付权限配置</h2>
    <el-form :model="form">
      <template v-for="item in permissionBasePayConfList">
        <normal-form-item v-if="item.authConfig" :key="item.name" :prop="item.prop" class="wrapper-form-item">
          <el-checkbox v-model="permissionCheckList" :label="item.name" @change="(e) => selectedChange(e, item)">
            {{ item.label }}
          </el-checkbox>
        </normal-form-item>
      </template>
    </el-form>
    <el-collapse v-model="activeName" accordion>
      <PermissionPayConfItems ref="permissionBasePayConfItems" :permission-pay-conf-list="permissionBasePayConfList" />
    </el-collapse>
  </div>
</template>
<script>
import PermissionPayConfItems from './PermissionPayConfItems.vue'; // 组件ref列表
import merDefaultForm from '../../../../src/config/default-form/merchant.js'; // 组件ref列表
import { EventBus, mergeEmptyValues } from '../../../../src/utils/comm';
import { syncDefaultFeeRateCheck, syncFeeRateCheck } from '../../../../src/utils/syncPermissionFeeRate';
import { cloneDeep, defaultsDeep, isObject, pull } from 'lodash-es';
import permissionPayConfigs from '../../../../src/config/default-form/permissionPayConfigList';
// import { mapGetters } from 'vuex';

export default {
  name: 'PermissionBasePayConfig',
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
    // 渠道商底价配置
    syncChannelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    flagList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      // 面板展开项
      activeName: '',
      // 基础支付权限配置模块列表
      permissionBasePayConfList: [
        {
          label: '微信支付权限',
          ...permissionPayConfigs.wechatPayConfig,
        },
        {
          label: '支付宝支付权限',
          ...permissionPayConfigs.alipayConfig,
        },
        {
          label: 'POS刷卡支付权限',
          ...permissionPayConfigs.bankcardPaymentConf,
        },
        {
          label: '银联二维码支付权限',
          ...permissionPayConfigs.unionPayQrPaymentConf,
        },
      ],
      permissionCheckList: [],
      form: { ...merDefaultForm.basePayConf },
      channelFloorFeeConfigList: [],
      resultFormData: null, // 模块返回数据
      basePayFlagList: [], // 基础支付业务组件开关
      isPermissionSynced: false, // 是否已经同步过服务返回数据
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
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
        this.permissionBasePayConfList.forEach((item) => {
          // 在开关配置权限里
          item.authConfig = newValue.includes(item.attributeType);
          temFlagList.push(item);
        });
        this.permissionBasePayConfList = temFlagList;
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
          this.permissionBasePayConfList.forEach((item) => {
            const { flag, name, prop, authConfig } = item;
            const payConfigFlag = this.form[flag];
            // 判断已开启的功能
            if (payConfigFlag === 'Y' && authConfig) {
              item.defaultFlag = payConfigFlag;
              // 传递数据
              item.bindConfigs.configData = this.form[prop];
              item.bindConfigs.baseInfo = this.baseInfo;
              item.bindConfigs.businessInfo = this.businessInfo;
              // 银联二维码需要根据渠道商id特判交互
              if (prop === 'unionPayQrPaymentConf') {
                item.bindConfigs.propChannelHuifuId = this.channel_huifu_id;
              }
              // 传递费率
              item.bindConfigs.channelFloorFeeConfigList = this.channelFloorFeeConfigList;
              item.status = true;
              // 同步开关选项
              this.permissionCheckList.push(name);
            } else {
              item.status = false;
            }
            temConfList.push(item);
          });
          this.permissionBasePayConfList = temConfList;
        }
      },
    },
  },
  destroyed() {
    EventBus.$off('businessBasePayHandle');
    EventBus.$off('businessBasePayFlagHandle');
  },
  mounted() {
    // 设置业务组件通信监听事件
    EventBus.$on('businessBasePayHandle', (newVal) => {
      const { name, value } = newVal;
      mergeEmptyValues(this.form[name], value);
      // 设置同步状态标签
      this.form[name].__syncState__ = true;
      // 同步校验费率
      syncFeeRateCheck({
        syncData: newVal,
        permissionPayConfList: this.permissionBasePayConfList,
        payFlagList: this.basePayFlagList,
        channelFloorFeeConfigList: this.channelFloorFeeConfigList,
        syncChannelFloorFeeConfigList: this.syncChannelFloorFeeConfigList,
      });
    });

    // 设置业务组件开关通信监听事件
    EventBus.$on('businessBasePayFlagHandle', (newVal) => {
      this.basePayFlagList = newVal;
      // 还原已经关闭的业务组件费率到上级配置
      syncDefaultFeeRateCheck({
        permissionPayConfList: this.permissionBasePayConfList,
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
      this.permissionBasePayConfList.forEach((v) => {
        // 查找选中的支付权限配置项
        if (v.prop === prop) {
          v.bindConfigs.configData = this.form[prop];
          v.bindConfigs.baseInfo = this.baseInfo;
          v.bindConfigs.businessInfo = this.businessInfo;
          // 银联二维码需要根据渠道商id特判交互
          if (prop === 'unionPayQrPaymentConf') {
            v.bindConfigs.propChannelHuifuId = this.channel_huifu_id;
          }
          // 传递费率
          v.bindConfigs.channelFloorFeeConfigList = this.channelFloorFeeConfigList;
          v.status = e;
        }
        temConfList.push(v);
      });
      this.permissionBasePayConfList = temConfList;
      // 点击开启时展开当前项
      if (e) {
        this.activeName = prop;
      } else {
        pull(this.permissionCheckList, name);
      }
    },
    // 获取基础支付权限配置数据
    getFormData() {
      return this.resultFormData;
    },

    // 校验
    validateForm() {
      const validateFormData = this.$refs?.permissionBasePayConfItems?.validateFormData();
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
</style>
