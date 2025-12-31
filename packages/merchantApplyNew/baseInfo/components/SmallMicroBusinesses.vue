<template>
  <div ref="smallMicroBusinessesFormRef">
    <common-card header="个人信息" data-section="个人信息" data-ismain>
      <person-merchant-config
        ref="personMerchantConfigRef"
        :props-create-mode="propsCreateMode"
        :config-data="personMerchantConfigForm"
        :props-is-exit-area-flag.sync="propsIsExitAreaFlag"
        :props-control-flags.sync="propsControlFlags"
      />
    </common-card>
    <common-card header="经营信息" data-section="经营信息" data-ismain>
      <business-info-config
        ref="businessInformationRef"
        :props-create-mode="propsCreateMode"
        :config-data="businessInformationForm"
        :props-is-exit-area-flag.sync="propsIsExitAreaFlag"
        props-cust-type="2"
        :props-offline-scene-flag="propsOfflineSceneFlag"
        :props-online-scene-flag="propsOnlineSceneFlag"
        :props-control-flags.sync="propsControlFlags"
      />
    </common-card>
  </div>
</template>
<script>
import PersonMerchantConfig from './PersonMerchantConfig.vue';
import BusinessInfoConfig from './BusinessInfoConfig.vue';
import CommonCard from '@/components/CommonCard.vue';

export default {
  name: 'SmallMicroBusinesses',
  components: { PersonMerchantConfig, BusinessInfoConfig, CommonCard },
  props: {
    propsCreateMode: { type: String, default: 'create' },
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsIsExitAreaFlag: {
      type: String,
      default: 'N',
    },
    // 线上标识
    propsOnlineSceneFlag: { type: String, default: 'N' },
    // 线下标识
    propsOfflineSceneFlag: { type: String, default: 'Y' },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [] }),
    },
  },
  data() {
    return {
      form: {},
      // isExitAreaFlag: this.propsIsExitAreaFlag,
      personMerchantConfigForm: {}, // 个人信息
      businessInformationForm: {}, // 经营信息
    };
  },
  watch: {
    configData: {
      /**
       * 监听propsMerIndvBaseInfoMngForm
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 拆分基础信息对象到各个模块对象
        this.splitModuleConfig(newValue);
        this.form = newValue;
        this.businessInformationForm = newValue?.indvBaseInfo?.businessInfo || {};
      },
      deep: true,
      immediate: true,
    },
  },

  methods: {
    // 表单校验
    validateForm() {
      // 调用其他子组件的相关校验（标准）
      // 经营信息
      const businessInformationRef = this.$refs.businessInformationRef.validateForm();
      const personMerchantConfigRef = this.$refs.personMerchantConfigRef.validateForm();
      return { 经营信息: businessInformationRef, 个人信息: personMerchantConfigRef };
    },
    // 合并子模块信息
    getFormData() {
      const businessInformationInfo = this.$refs.businessInformationRef.getFormData();
      const personMerchantConfigInfo = this.$refs.personMerchantConfigRef.getFormData();
      return { ...businessInformationInfo, ...personMerchantConfigInfo };
    },
    /**
     * 拆分子模块信息
     * @param {Object} baseInfo
     */
    splitModuleConfig(baseInfo) {
      // this.businessInformationForm = this.businessInformationConfig(baseInfo);
      this.personMerchantConfigForm = this.personMerchantConfig(baseInfo);
    },
    /**
     * 获取营业执照信息
     * @param {Object} baseInfo
     */
    businessInformationConfig(baseInfo) {
      const {
        shortName, //商户简称
        provId,
        areaId,
        districtId,
        detailAddr, // 详细经营地址
        onlineType, //线上行业
        offlineType, //线下行业
        companyReceptionPicIdF478, //公司前台照
        companyWorkspacePicIdF371, //工作区域照
        shopFrontDoorPicIdF22, //店铺门头照
        shopInnerPicIdF49, //店铺内景照
        shopCheckoutCounterPicIdF105, //店铺收银台照
      } = baseInfo;
      return {
        shortName,
        provId,
        areaId,
        districtId,
        detailAddr,
        onlineType,
        offlineType,
        companyReceptionPicIdF478,
        companyWorkspacePicIdF371,
        shopFrontDoorPicIdF22,
        shopInnerPicIdF49,
        shopCheckoutCounterPicIdF105,
      };
    },
    /**
     * 获取个人信息
     * @param {Object} baseInfo
     */
    personMerchantConfig(baseInfo) {
      // eslint-disable-next-line no-unused-vars
      const { businessInfo, ...personInfoConfig } = baseInfo.indvBaseInfo || {};
      return personInfoConfig;
    },
  },
};
</script>
