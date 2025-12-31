<!-- 总部商户权限方案配置 -->
<template>
  <div class="content">
    <el-form ref="formRef" :model="form" :rules="fromRules">
      <el-descriptions title="" :colon="false" class="descriptions-form cut-line">
        <el-descriptions-item>
          <normal-form-item label="允许创建商户" prop="allowMerRegFlag" tooltip="默认只允许向下创建一级商户">
            <el-switch v-model="form.allowMerRegFlag" active-value="Y" inactive-value="N" :disabled="loading" />
          </normal-form-item>
        </el-descriptions-item>
        <template v-if="form.allowMerRegFlag === 'Y'">
          <el-descriptions-item v-if="merOpenConfigPermission.allowCreateLowerMer === 'Y'">
            <normal-form-item label="支持创建下级所有商户" prop="allowCreateLowerMer">
              <el-switch v-model="form.allowCreateLowerMer" active-value="Y" inactive-value="N" />
            </normal-form-item>
          </el-descriptions-item>
          <el-descriptions-item v-if="merOpenConfigPermission.allowUseUpperMerAuth === 'Y'">
            <normal-form-item label="允许使用上级商户经营信息" prop="allowUseUpperMerAuth">
              <el-switch v-model="form.allowUseUpperMerAuth" active-value="Y" inactive-value="N" />
            </normal-form-item>
          </el-descriptions-item>
          <el-descriptions-item v-if="merOpenConfigPermission.allowUseUpperMerAtTrans === 'Y'">
            <normal-form-item label="允许使用上级商户号发起AT交易" prop="allowUseUpperMerAtTrans">
              <el-switch v-model="form.allowUseUpperMerAtTrans" active-value="Y" inactive-value="N" />
            </normal-form-item>
          </el-descriptions-item>
        </template>
      </el-descriptions>
      <div v-if="form.allowMerRegFlag === 'Y'" class="common-card">
        <PermissionPayConf
          ref="permissionPayConfRef"
          :product-id="form.productId"
          :config-data="configData"
          :base-info="baseInfo"
          :open-permission-config-flag-list="openPermissionConfigFlagList"
          :merchant-check="channelDetail.custType"
        />
      </div>
    </el-form>
    <div class="drawer-footer">
      <el-button class="btn-plain" :loading="buttonLoading" @click="closeDrawer"> 取消</el-button>
      <el-button type="primary" :loading="buttonLoading" @click="submit"> 确定</el-button>
    </div>
  </div>
</template>
<script>
// vuex
// import { mapGetters } from 'vuex';

import PermissionPayConf from './PermissionPayConf.vue'; // 组件ref列表
import { addMerchantAuthAndPrice, queryMerchantAuthAndPrice, queryMerLevelList } from '../../../src/api/bffcustmng/merchant.js';
import {
  syncAgentPayConfigFeeRateList,
  syncCashPayConfigFeeRateList,
  syncOutOrderConfigFeeRateList,
  syncOutOrderNewNetConfigFeeRateList,
  syncOutOrderSuShangConfigFeeRateList,
  syncPermissionDetail,
  syncPermissionDetailToChannelDetail,
} from '../../../src/utils/syncPermissionFeeRate.js';
import { EventBus } from '../../../src/utils/comm.js';

export default {
  name: 'PermissionConfig',
  components: { PermissionPayConf },
  filters: {},
  props: {
    drawerVisible: {
      type: Boolean,
      default: false,
    },
    propsHeadInfo: {
      type: Object,
      default: () => ({}),
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      form: {
        allowMerRegFlag: '', // 是否允许商户进件
        allowCreateLowerMer: '', // 支持创建下级所有商户
        allowUseUpperMerAuth: '', // 允许使用上级商户经营信息
        allowUseUpperMerAtTrans: '', // 允许使用上级商户号发起AT交易
      },
      fromRules: {
        optionName: { required: true, message: '请输入方案名称', trigger: 'blur' },
      },
      confirmDisable: false,
      feeRateDisable: false,
      configData: '',
      upperHuifuId: '',
      merOpenConfigPermission: {
        allowMerRegFlag: '', // 是否允许商户进件
        allowCreateLowerMer: '', // 支持创建下级所有商户
        allowUseUpperMerAuth: '', // 允许使用上级商户经营信息
        allowUseUpperMerAtTrans: '', // 允许使用上级商户号发起AT交易
      },
      buttonLoading: false,
      syncSettleConfigData: '', // 清结算数据回调通知数据
      loading: true, // 网络加载中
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
    propsHeadInfo: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          this.getPermissionConfig();
        }
      },
    },
  },
  beforeDestroy() {
    this.channelDetail.__relatedHuifuId__ = '';
  },
  methods: {
    /**
     * 查询上级商户id
     */
    async viewMerconRelation() {
      const { huifuId, productId } = this.propsHeadInfo;
      const { data } = await queryMerLevelList({ huifuId, productId });
      // 结果存在
      if (data?.resultList?.length) {
        const list = data?.resultList;
        const length = list?.length;
        this.upperHuifuId = list[length - 2]?.huifuId || '';
        // 保存上级关联的huifuId
        this.channelDetail.__relatedHuifuId__ = this.upperHuifuId;
      }
    },
    // 查询当前商户的权限配置详情
    async getConfigData() {
      const { huifuId, productId } = this.propsHeadInfo;
      // huifuId productId
      if (huifuId && productId) {
        const { data } = await queryMerchantAuthAndPrice({ huifuId, productId });
        const { allowMerRegFlag, allowCreateLowerMer, allowUseUpperMerAuth, allowUseUpperMerAtTrans } =
          data?.permissionPayConf?.merOpenConf;
        this.form.allowMerRegFlag = allowMerRegFlag;
        this.form.allowCreateLowerMer = allowCreateLowerMer;
        this.form.allowUseUpperMerAuth = allowUseUpperMerAuth;
        this.form.allowUseUpperMerAtTrans = allowUseUpperMerAtTrans;
        this.form.huifuId = huifuId;
        this.form.productId = productId;
        this.configData = data?.permissionPayConf;
        // 全域资金数据回显
        if (data?.permissionPayConf?.otherPayConf?.outOrderAcctOpenFees) {
          const { feeFixAmt, feeRate } = data?.permissionPayConf?.otherPayConf?.outOrderAcctOpenFees;
          this.configData.otherPayConf.outOrderFundsConfig = {
            feeMinAmt: feeFixAmt,
            feeRate,
          };
        }
        //
        if (this.configData) {
          this.configData.isSubMerchantConfig = true;
        }
        this.$nextTick(() => {
          // 存在清结算数据
          if (this.syncSettleConfigData) {
            EventBus.$emit('businessSettlementPayHandle', this.syncSettleConfigData);
          }
        });
      }
    },
    /**
     * 查询上级商户权限配置
     * @description:
     * @param {*} newValue
     * @return {*}
     */
    async getPermissionConfig() {
      try {
        const { productId } = this.propsHeadInfo;
        await this.viewMerconRelation();
        // huifuId productId
        if (this.upperHuifuId && productId) {
          this.openPermissionConfigFlagList = [];
          const { data } = await queryMerchantAuthAndPrice({ huifuId: this.upperHuifuId, productId });
          const resData = data?.permissionPayConf;
          this.openPermissionConfigFlagList = syncPermissionDetail(resData);
          this.merOpenConfigPermission = { ...resData?.merOpenConf };
          // 清洗代发数据结算
          if (resData?.otherPayConf?.agentPayConfigFlag === 'Y' && resData?.otherPayConf?.agentPayConfig) {
            syncAgentPayConfigFeeRateList(resData.otherPayConf.agentPayConfig);
          }
          // 清洗清结算配置费率校验数据
          if (resData.settleConfig?.settleFloorFeeInfos && resData.settleConfig?.settleFloorFeeInfos.length) {
            syncCashPayConfigFeeRateList(resData.settleConfig.settleFloorFeeInfos, this.channelDetail);
          }
          // 清洗全域资金数据结算
          if (resData?.otherPayConf?.outOrderFundsFlag === 'Y' && resData?.otherPayConf?.outOrderAcctOpenFees) {
            syncOutOrderConfigFeeRateList(resData.otherPayConf.outOrderAcctOpenFees, this.channelDetail);
          }
          // 清洗全域资金(新网)数据结算
          if (
            resData?.otherPayConf?.outOrderFundsNewNetFlag === 'Y' &&
            resData?.otherPayConf?.outOrderAcctOpenNewNetFees
          ) {
            syncOutOrderNewNetConfigFeeRateList(resData.otherPayConf.outOrderAcctOpenNewNetFees, this.channelDetail);
          }
          // 清洗全域资金(苏商)数据结算
          if (
            resData?.otherPayConf?.outOrderFundsSuShangFlag === 'Y' &&
            resData?.otherPayConf?.outOrderAcctOpenSuShangFees
          ) {
            syncOutOrderSuShangConfigFeeRateList(resData.otherPayConf.outOrderAcctOpenSuShangFees, this.channelDetail);
          }
          this.syncSettleConfigData = syncPermissionDetailToChannelDetail(resData, this.channelDetail, true);
          await this.getConfigData();
          this.loading = false;
        }
      } catch (error) {
        console.log('查询上级商户权限报错', error);
      }
    },

    // 提交数据
    async submit() {
      // 权限配置存在
      if (this.$refs.permissionPayConfRef) {
        const permissionPayConfRef = this.$refs.permissionPayConfRef.validateForm();
        // 表单校验通过
        if (Object.values(permissionPayConfRef).includes(false)) {
          this.$message.warning('表单未填写完整，请检查');
          return;
        }
      }
      this.confirmDisable = true;
      try {
        this.buttonLoading = true;
        const reqData = this.getSubmitData();
        await addMerchantAuthAndPrice(reqData);
        this.confirmDisable = false;
        this.buttonLoading = false;
        this.closeDrawer();
      } catch (error) {
        console.warn(error);
        this.buttonLoading = false;
        this.confirmDisable = false;
      }
    },
    // 获取提交数据
    getSubmitData() {
      const { huifuId, productId } = this.propsHeadInfo;
      const reqData = {
        huifuId,
        productId,
        upperHuifuId: this.channel_huifu_id,
        permissionPayConf: {},
      };
      // 权限配置存在
      if (this.$refs.permissionPayConfRef) {
        const permissionData = this.$refs.permissionPayConfRef.getFormData();
        reqData.permissionPayConf = JSON.parse(JSON.stringify(permissionData?.permissionPayConf));
      }
      reqData.permissionPayConf.merOpenConf = {};
      const { allowMerRegFlag, allowCreateLowerMer, allowUseUpperMerAuth, allowUseUpperMerAtTrans } =
        this.merOpenConfigPermission;
      // 有权限才送数据
      if (allowMerRegFlag === 'Y') {
        reqData.permissionPayConf.merOpenConf.allowMerRegFlag = this.form.allowMerRegFlag;
      }
      // 有权限才送数据
      if (allowCreateLowerMer === 'Y') {
        reqData.permissionPayConf.merOpenConf.allowCreateLowerMer = this.form.allowCreateLowerMer;
      }
      // 有权限才送数据
      if (allowUseUpperMerAuth === 'Y') {
        reqData.permissionPayConf.merOpenConf.allowUseUpperMerAuth = this.form.allowUseUpperMerAuth;
      }
      // 有权限才送数据
      if (allowUseUpperMerAtTrans === 'Y') {
        reqData.permissionPayConf.merOpenConf.allowUseUpperMerAtTrans = this.form.allowUseUpperMerAtTrans;
      }
      // 组件拆分新的数据格式 permissionBusinessPayConfig
      const { basePayConf, otherPayConf, settleConfig } = reqData.permissionPayConf;
      const permissionBusinessPayConfig = {
        ...basePayConf,
        ...otherPayConf,
        settleConfig,
      };
      const permissionBusinessPayConfigStr = JSON.stringify(permissionBusinessPayConfig);
      reqData.permissionBusinessPayConfig = this.splitConfigStrFormat(permissionBusinessPayConfigStr);
      return reqData;
    },
    /**
     * 组件拆分上送数据字段名称 映射
     * @param {*} str
     * @return {*}
     */
    splitConfigStrFormat(str) {
      let chars = str;
      chars = chars.replace('"wechatPayConfig"', '"wxPayConfig"');
      chars = chars.replace('"bankcardPaymentConf"', '"posPayConfig"');
      chars = chars.replace('"unionPayQrPaymentConf"', '"unionQrPayConfig"');
      chars = chars.replace('"agentPayConfig"', '"surrogateConfig"');
      chars = chars.replace('"combinePayConfig"', '"subsidyPayConfig"');
      chars = chars.replace('"largeTransConfigInfo"', '"largeAmtPayBankConfig"');
      chars = chars.replace('"fundCollectionConfig"', '"collectionConfig"');
      return chars;
    },
    // 关闭抽屉
    closeDrawer() {
      this.$emit('closeDrawer');
      this.getConfigData();
      // this.$refs.formRef.resetFields();
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.content {
  padding: 24px 24px 90px 24px;
  background: #fff;
  border-radius: 12px;
}

::v-deep.descriptions-form {
  .el-descriptions-item__content {
    display: block;

    .el-form-item {
      margin: 0;
    }
  }
}

.cut-line {
  padding-bottom: 16px;
  border-bottom: 1px dashed #e5e6ebff;
}

.drawer-footer {
  position: absolute;
  z-index: 999;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 14px 0;
  border-top: 1px solid #e5e6eb;
  background: #fff;
  text-align: center;
}
</style>
