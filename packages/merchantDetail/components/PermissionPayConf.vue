<template>
  <div>
    <!--  基础支付权限配置  -->
    <PermissionBasePayConfig
      v-if="showPermissionPayConfig(0)"
      ref="permissionBasePayConfigRef"
      :config-data="form.basePayConf"
      :product-id="productId"
      :sync-channel-floor-fee-config-list="channelFloorFeeConfigList"
      :sync-top-channel-detail="topChannelDetail"
      :flag-list="flagList"
      :is-sub-merchant-config="form.isSubMerchantConfig"
    />
    <!--  其它支付权限配置  -->
    <PermissionOtherPayConfig
      v-if="showPermissionPayConfig(1)"
      ref="permissionOtherPayConfigRef"
      :config-data="form.otherPayConf"
      :product-id="productId"
      :sync-channel-floor-fee-config-list="channelFloorFeeConfigList"
      :sync-top-channel-detail="topChannelDetail"
      :flag-list="flagList"
      :base-info="baseInfo"
    />
    <!--  清结算权限配置  -->
    <PermissionSettlementPayConfig
      v-if="showPermissionPayConfig(2)"
      ref="permissionSettlementPayConfigRef"
      :config-data="form.settleConfig"
      :product-id="productId"
      :sync-channel-floor-fee-config-list="channelFloorFeeConfigList"
      :sync-top-channel-detail="topChannelDetail"
      :flag-list="flagList"
      :merchant-check="merchantCheck"
    />
    <!--  其它开关权限配置  -->
    <PermissionOtherFlagConfig
      v-if="showPermissionPayConfig(3)"
      ref="permissionOtherFlagConfigRef"
      :config-data="form.otherPayConf.otherBusiConfig"
      :flag-list="flagList"
    />
  </div>
</template>

<script>
// import { mapGetters } from 'vuex';

import merDefaultForm from '../../../src/config/default-form/merchant';
import PermissionBasePayConfig from '../../merchantApplyNew/businessInfo/components/PermissionBasePayConfig.vue';

// todo

import PermissionOtherPayConfig from '../../merchantApplyNew/businessInfo/components/PermissionOtherPayConfig.vue';
import PermissionSettlementPayConfig from '../../merchantApplyNew/businessInfo/components/PermissionSettlementPayConfig.vue';
import PermissionOtherFlagConfig from '../../merchantApplyNew/businessInfo/components/PermissionOtherFlagConfig.vue';
import permissionPayConfigs from '../../../src/config/default-form/permissionPayConfigList';
import { defaultsDeep, filter, isEmpty, set } from 'lodash-es';

export default {
  name: 'PermissionPayConf',
  components: {
    PermissionBasePayConfig,
    PermissionOtherPayConfig,
    PermissionSettlementPayConfig,
    PermissionOtherFlagConfig,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    // 业务信息
    businessInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    openPermissionConfigFlagList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    merchantCheck: {
      type: String,
      default: '',
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      form: { ...merDefaultForm },
      flagList: [], // 权限开关列表
      resultFormData: {}, // 模块返回数据
      permissionPayLists: [
        {
          name: '基础支付权限配置',
          refName: 'permissionBasePayConfigRef',
          prop: 'basePayConf',
        },
        {
          name: '其它支付权限配置',
          refName: 'permissionOtherPayConfigRef',
          prop: 'otherPayConf',
        },
        {
          name: '清结算权限配置',
          refName: 'permissionSettlementPayConfigRef',
          prop: 'settleConfig',
        },
        {
          name: '其它配置权限',
          refName: 'permissionOtherFlagConfigRef',
          prop: 'otherPayConf.otherBusiConfig',
        },
      ],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id', 'mer_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.channelDetail;
    },
    //渠道商底价费率
    channelFloorFeeConfigList() {
      return this.channelDetail?.floorFeeConfigList || [];
    },
    //渠道商权限
    topChannelDetail() {
      return this.channelDetail || {};
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 监听值存在
        if (!isEmpty(newValue)) {
          // 重置结算数据结构
          this.form.settleConfig = {
            settleAuthInfo: {},
            settleFloorFeeInfos: [],
          };
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form);
          this.form = Object.assign({}, newFormData);
        }
      },
    },
    openPermissionConfigFlagList: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        const tempFlagList = [];
        // 监听值存在
        if (newValue && newValue.length) {
          newValue.forEach((item) => {
            tempFlagList.push(item.attributeType);
          });
          this.flagList = tempFlagList;
        }
      },
    },
  },
  methods: {
    /**
     * 判断是否有某个分组的配置权限
     * @param {Number} groupId
     */
    showPermissionPayConfig(groupId) {
      let returnStatus = false;
      const checkGroupByIdDatas = filter(permissionPayConfigs, { groupId });
      for (let i = 0; i < checkGroupByIdDatas.length; i++) {
        const checkData = checkGroupByIdDatas[i];
        // 判断是否有开关
        if (this.flagList.includes(checkData.attributeType)) {
          returnStatus = true;
          break;
        }
      }
      return returnStatus;
    },
    // 获取基础支付权限配置数据
    getFormData() {
      this.validateForm();
      const tempResultData = {};
      const resultDataList = Object.keys(this.resultFormData);
      resultDataList.forEach((key) => {
        const keyFormData = this.resultFormData[key];
        // 有配置的数据时返回
        if (keyFormData) {
          tempResultData[key] = keyFormData;
        }
      });
      return {
        permissionPayConf: Object.keys(tempResultData).length ? tempResultData : null,
      };
    },

    // 校验
    validateForm() {
      let validateList = {};
      this.permissionPayLists.forEach((item) => {
        const { refName, prop } = item;
        // 判断是否有权限配置
        if (this.$refs[refName]) {
          validateList = { ...validateList, ...this.$refs[refName].validateForm() };
          const refFormData = this.$refs[refName].getFormData();
          // 先校验，只有校验通过后才有数据
          set(this.resultFormData, prop, refFormData);
          // this.setSplitJson();
        }
      });

      return validateList;
    },
    // 设置代码拆分上送数据json
    setSplitJson() {
      const { basePayConf } = this.resultFormData;
      const wechatPayConfJson = basePayConf?.wechatPayConfig || '';
      this.resultFormData.baseBusiConfJson = JSON.stringify({ wechatPayConfJson });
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

  .wrap-tips {
    margin-left: 50px;
  }
}

.card-right {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
}

.tips-box {
  display: flex;
  box-sizing: content-box;
  padding: 9px;
  margin-bottom: 20px;
  background-color: #fff7e8;

  .tips-box-icon {
    width: 36px;
    text-align: center;

    .el-icon-warning {
      color: #ff7d00;
      font-size: 20px;
    }
  }

  .tips-info {
    color: #1d2129;
    font-size: 14px;
    line-height: 20px;

    .tips-info-important {
      color: #ff7d00;
    }
  }
}
</style>
