<template>
  <div ref="baseInfoRef" class="apply-container">
    <div data-section="基础信息" data-istitle></div>
    <!-- 线上线下 -->
    <div class="scene-select-container" data-section="经营场景" data-ismain>
      <normal-scene-select :status.sync="onlineAndOfflineStatus" :step-active="stepActive"
        scene-select-state-key="sceneSelectStateKeyNormal"
        :disabled="$route.query.status && $route.query.status === '02'" />
    </div>
    <!-- 基础信息 -->
    <base-merchant-info-config ref="baseMerchantInfoRef" v-model="baseMerchantInfoForm.custType"
      :props-create-mode="propsCreateMode" :config-data="baseMerchantInfoForm" :props-product-id="propsProductId"
      :props-related-mer-info.sync="relatedMerInfo" @update-change-flag="updateChangeFlag"
      @copyInfoInit="copyInfoInit"></base-merchant-info-config>
    <!-- 企业商户 -->
    <special-merchant-config v-if="baseMerchantInfoForm.custType === '1'" ref="merEntBaseInfoMngFormRef"
      :props-cust-type="baseMerchantInfoForm.custType" :config-data="baseInfo" :props-create-mode="propsCreateMode"
      :props-offline-scene-flag="onlineAndOfflineStatus.offlineSceneFlag"
      :props-online-scene-flag="onlineAndOfflineStatus.onlineSceneFlag" :props-control-flags.sync="propsControlFlags"
      :props-related-mer-info.sync="relatedMerInfo"></special-merchant-config>

    <!-- 小微商户 -->
    <small-micro-businesses v-if="baseMerchantInfoForm.custType !== '1'" ref="merIndvBaseInfoMngFormRef"
      :props-create-mode="propsCreateMode" :config-data="baseInfo"
      :props-offline-scene-flag="onlineAndOfflineStatus.offlineSceneFlag"
      :props-online-scene-flag="onlineAndOfflineStatus.onlineSceneFlag"
      :props-control-flags.sync="propsControlFlags"></small-micro-businesses>
    <!-- 账号信息 -->
    <CommonCard header="账号信息" data-section="账号信息" data-ismain>
      <account-merchant-config ref="merCommBaseInfoMngFormRef" :props-create-mode="propsCreateMode"
        :config-data="baseInfo.accountInfo" sketch-type="A02"></account-merchant-config>
    </CommonCard>
    <!-- 备注 -->
    <CommonCard header="备注" data-section="备注" data-ismain>
      <RemarkConfig ref="remakFormRef" :props-create-mode="propsCreateMode" :config-data="baseInfo" sketch-type="A02">
      </RemarkConfig>
    </CommonCard>
    <div v-if="stepActive === 1">
      <Anchor v-if="pageBlock" ref="anchor" :page-block="pageBlock" :scroll-ref="scrollRef"
        :props-valid-node="validNode" />
    </div>
  </div>
</template>
<script>
import BaseMerchantInfoConfig from './components/BaseMerchantInfoConfig.vue';
// import { mapGetters, mapMutations } from 'vuex';
import SpecialMerchantConfig from './components/SpecialMerchantConfig.vue';
import SmallMicroBusinesses from './components/SmallMicroBusinesses.vue';
import AccountMerchantConfig from './components/AccountMerchantConfig.vue';
import RemarkConfig from './components/RemarkConfig.vue';
import CommonCard from '@/components/CommonCard.vue';
import merDefaultForm from '@/config/default-form/merchant';
import Anchor from '@/components/Anchor';

export default {
  components: {
    AccountMerchantConfig,
    BaseMerchantInfoConfig,
    SmallMicroBusinesses,
    SpecialMerchantConfig,
    CommonCard,
    Anchor,
    RemarkConfig,
  },
  props: {
    propsCreateMode: {
      type: String,
      default: 'create',
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    scrollRef: HTMLElement,
    stepActive: {
      type: Number,
      default: 1,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], licenseCode: '', certNo: '' }),
    },
    // 关联商户信息
    propsRelatedMerInfo: {
      type: Object,
      default: () => ({}),
    },
    propsOptionId: {
      type: String,
      default: '',
    },
    netWorkStateList: {
      type: Object,
      default: () => ({}),
    },
    propsProductId: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      loadingFlag: true,
      merCommBaseInfoMngForm: {
        loginName: '',
        smsSendFlag: '',
        emailSendFlag: '',
      },
      merEntBaseInfoMngForm: {},
      merIndvBaseInfoMngForm: {},
      //基础信息
      baseMerchantInfoForm: {
        custType: '1', //商户身份
      },
      custTypeTips: '有营业执照的公司或个体商户',
      onlineAndOfflineStatus: {
        onlineSceneFlag: this.baseInfo.onlineSceneFlag || merDefaultForm.onlineSceneFlag, // 商户有线上场所标识：Y/N
        offlineSceneFlag: this.baseInfo.offlineSceneFlag || merDefaultForm.offlineSceneFlag, //商户有线下平台标识：Y/N
      },
      // anchor导航获取的页面信息
      pageBlock: null,
      validNode: null,
      // 选择的关联商户的商户信息
      relatedMerInfo: {
        licenseInfo: {}, // 营业执照
        legalCertInfo: {}, // 法人信息
      },
    };
  },
  computed: {
    // ...mapGetters(['products', 'channel_huifu_id', 'mer_huifu_id']),
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    }, mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },

  },
  watch: {
    'baseInfo': {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        //监听propsResData变化，然后做处理
        if (newValue) {
          this.initPropsData(newValue);
        }
      },
    },
    'baseMerchantInfoForm.custType': {
      immediate: true,
      /**
       * 监听商户身份变化
       * @param {String} newValue
       */
      handler(newValue) {
        // 监听商户身份变化，更新anchor的展示项
        if (newValue) {
          this.$nextTick(() => {
            this.pageBlock = this.$refs['baseInfoRef'];
            this.$refs.anchor?.refresh();
          });
        }
      },
    },
    'netWorkStateList': {
      immediate: true,
      deep: true,
      /**
       * 监听商户身份变化
       * @param {String} newValue
       */
      handler(newValue) {
        // 监听商户身份变化，更新anchor的展示项
        if (newValue) {
          this.baseMerchantInfoForm.resStatus = newValue.queryChannelDetail;
        }
      },
    },
  },
  mounted() {
    this.pageBlock = this.$refs['baseInfoRef'];
  },
  methods: {
    // ...mapMutations('config', ['ONLINE_SCENE_FLAG', 'OFFLINE_SCENE_FLAG']),
    //拼接第一步的数据
    getFormData() {
      let applyInfoData = { ...this.onlineAndOfflineStatus };
      const baseCommonData = this.getBaseCommonData();
      const { custType, accountInfo, remarks, ...platformMerConfig } = baseCommonData;
      // 企业商户基本信息
      if (custType === '1') {
        // 获取商户基本信息
        const merEntBaseInfoMngForm = this.$refs.merEntBaseInfoMngFormRef.getFormData();
        applyInfoData = {
          ...applyInfoData,
          entBaseInfo: { remarks, ...merEntBaseInfoMngForm, ...platformMerConfig },
          custType,
          accountInfo,
        };
      }
      // 个人商户基本信息
      if (custType === '2') {
        const merIndvBaseInfoMngForm = this.$refs.merIndvBaseInfoMngFormRef.getFormData();
        applyInfoData = {
          ...applyInfoData,
          indvBaseInfo: { remarks, ...merIndvBaseInfoMngForm, ...platformMerConfig },
          ...baseCommonData,
        };
        // 商户控台小微商户默认商户类型商户关联一个平台商户（当前平台商户）
        // 商户控台，选择入驻商户类型，默认关联登陆的平台商户账号
        if (this.$SYS_ID === '4') {
          applyInfoData.indvBaseInfo.merType = platformMerConfig.merType;
          applyInfoData.indvBaseInfo.relatedHuifuId = platformMerConfig.relatedHuifuId || this.mer_huifu_id;
        }
      }
      return applyInfoData;
    },
    // 全部表单检验
    validateForm() {
      const baseCommonData = this.getBaseCommonData();
      const { custType } = baseCommonData;
      // const flag = false;
      this.validNode = {};
      const validateBaseCommonForm = this.validateBaseCommonForm();
      // 企业
      if (custType === '1') {
        const merEntBaseInfoMngFormRef = this.$refs.merEntBaseInfoMngFormRef.validateForm();
        this.validNode = { 经营场景: true, ...validateBaseCommonForm, ...merEntBaseInfoMngFormRef };
      }
      // 个人商户
      if (custType === '2') {
        const merIndvBaseInfoMngFormRef = this.$refs.merIndvBaseInfoMngFormRef.validateForm();
        this.validNode = { ...validateBaseCommonForm, ...merIndvBaseInfoMngFormRef };
      }
      return !Object.values(this.validNode).includes(false);
    },
    // 获取公共数据
    getBaseCommonData() {
      const baseMerchantInfo = this.$refs.baseMerchantInfoRef.getFormData();
      const merCommBaseInfoMngForm = this.$refs.merCommBaseInfoMngFormRef.getFormData();
      const remarkForm = this.$refs.remakFormRef?.getFormData() || {};
      return { ...baseMerchantInfo, ...merCommBaseInfoMngForm, ...remarkForm };
    },
    // 公共数据表单校验
    validateBaseCommonForm() {
      const baseMerchantInfoFlag = this.$refs.baseMerchantInfoRef.validateForm();
      const merCommBaseInfoMngFormFlag = this.$refs.merCommBaseInfoMngFormRef.validateForm();

      return { 基础信息: baseMerchantInfoFlag, 账号信息: merCommBaseInfoMngFormFlag };
    },
    /**
     * 将父组件调用接口获取的数据传递给子组件，并对数据做处理
     * @param {object} resData 数据
     */
    initPropsData(resData) {
      const { custType = '1', onlineSceneFlag = 'N', offlineSceneFlag = 'Y', entBaseInfo, indvBaseInfo = {} } = resData;
      let merType, relatedHuifuId, useBusinessFlag, useTransFlag;
      // 企业
      if (custType === '1') {
        merType = entBaseInfo?.merType;
        relatedHuifuId = entBaseInfo?.relatedHuifuId;
        useBusinessFlag = entBaseInfo?.useBusinessFlag;
        useTransFlag = entBaseInfo?.useTransFlag;
      } else {
        merType = indvBaseInfo?.merType;
        relatedHuifuId = indvBaseInfo?.relatedHuifuId;
        useBusinessFlag = indvBaseInfo?.useBusinessFlag;
        useTransFlag = indvBaseInfo?.useTransFlag;
      }
      //1:初始化基础信息
      this.baseMerchantInfoForm = {
        custType,
        merType,
        relatedHuifuId,
        useBusinessFlag,
        useTransFlag,
        optionId: this.propsOptionId,
        resStatus: this.netWorkStateList.queryExemptInfo,
      };
      // 给线上线下组件传值
      this.onlineAndOfflineStatus = {
        onlineSceneFlag,
        offlineSceneFlag,
      };
      // 给线上线下store传值
      this.$hfStore.commit('config/ONLINE_SCENE_FLAG',onlineSceneFlag)
      this.$hfStore.commit('config/OFFLINE_SCENE_FLAG',offlineSceneFlag)
      // this.ONLINE_SCENE_FLAG(onlineSceneFlag);
      // this.OFFLINE_SCENE_FLAG(offlineSceneFlag);
    },
    updateChangeFlag(newValue) {
      this.$emit('update-change-flag', newValue);
    },
    /**
     * 一键复制功能
     * @param {*} info
     * @return {*}
     */
    copyInfoInit(info) {
      this.$emit('copyInfoInit', info);
    },
  },
};
</script>
<style scoped lang="scss">
.apply-container {
  .scene-select-container {
    margin: 24px 0;
  }
}

.anchor-wrapper {
  position: fixed;
  z-index: 999;
  top: 262px;
  right: 24px;
  width: 184px;
  height: 300px;
  background: rgba(255, 255, 255, 1);
  border-radius: 12px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
  opacity: 1;
  transform: translate(0, -50%);
}
</style>
