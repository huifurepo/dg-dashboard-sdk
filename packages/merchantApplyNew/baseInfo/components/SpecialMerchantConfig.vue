<template>
  <div ref="merEntBaseInfoMngFormRef">
    <common-card header="营业执照" data-section="营业执照" data-ismain>
      <license-config
        ref="licenseRef"
        :config-data="configData.entBaseInfo.licenseInfo"
        :props-create-mode="propsCreateMode"
        :props-control-flags.sync="propsControlFlags"
        :props-related-mer-info.sync="propsRelatedMerInfo"
        @getSyncModuleData="getSyncModuleData"
      />
    </common-card>
    <common-card header="法人信息" data-section="法人信息" tooltip="个体工商户请填经营者信息" data-ismain>
      <legal-config
        ref="legalRef"
        :config-data="configData.entBaseInfo.legalCertInfo"
        :props-create-mode="propsCreateMode"
        :props-cust-type="propsCustType"
        :props-control-flags.sync="propsControlFlags"
        :props-related-mer-info.sync="propsRelatedMerInfo"
        @syncContactName="syncContactName"
      />
    </common-card>
    <common-card header="经营信息" data-section="经营信息" data-ismain>
      <business-info-config
        ref="businessInformationRef"
        :props-create-mode="propsCreateMode"
        :config-data="configData.entBaseInfo.businessInfo"
        :props-is-exit-area-flag.sync="isExitAreaFlag"
        props-cust-type="1"
        :props-offline-scene-flag="propsOfflineSceneFlag"
        :props-online-scene-flag="propsOnlineSceneFlag"
        :props-control-flags.sync="propsControlFlags"
        @getSyncModuleData="getSyncModuleData"
      />
    </common-card>
    <common-card header="管理员信息" data-section="管理员信息" data-ismain>
      <div slot="left" class="warn-tips">
        <span
          ><img
            class="extension-img"
            src="@/assets/icons/question-circle.png"
          />手机号、电子邮箱用于接收超级管理员账号密码等重要信息，请您按要求谨慎填写。</span
        >
      </div>
      <contact-config
        ref="contactRef"
        :config-data="configData.entBaseInfo.contactInfo"
        :props-create-mode="propsCreateMode"
        :sync-contact-name="syncLegalName"
      />
    </common-card>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex';
import LicenseConfig from './LicenseConfig.vue';
import LegalConfig from './LegalConfig.vue';
import BusinessInfoConfig from './BusinessInfoConfig.vue';
import ContactConfig from './ContactConfig.vue'; // import { licenseTypeList } from '@/utils/licenseTypeComm';
import CommonCard from '@/components/CommonCard.vue';
import { isEmpty } from 'lodash-es';

export default {
  name: 'SpecialMerchantConfig',
  components: {
    LicenseConfig,
    LegalConfig,
    BusinessInfoConfig,
    ContactConfig,
    CommonCard,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsIsExitAreaFlag: {
      type: String,
      default: 'N',
    },
    propsCreateMode: { type: String, default: 'create' },
    propsProductId: {
      type: String,
      default: '',
    },
    platformMerInfo: {
      type: Object,
      default: () => ({}),
    },
    propsCustType: {
      type: String,
      default: '1',
    },
    // 线上标识
    propsOnlineSceneFlag: { type: String, default: 'N' },
    // 线下标识
    propsOfflineSceneFlag: { type: String, default: 'Y' },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [] }),
    },
    // 关联商户信息
    propsRelatedMerInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      form: {},
      reg_area_default: [],
      // 营业执照类型
      // licenseTypeList,
      // 营业执照模块配置信息
      licenseConfig: {},
      // 法人信息模块配置信息
      legalConfig: {},
      // 经营信息模块配置信息
      busiConfig: {},
      // 管理员模块配置信息
      contactConfig: {},
      isExitAreaFlag: this.propsIsExitAreaFlag,
      syncLegalName: '', // 同步的法人姓名
    };
  },
  computed: {
    // ...mapGetters(['products', 'channel_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },
  },
  watch: {
    configData: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 拆分基础信息对象到各个模块对象
        this.form = newValue;
      },
      deep: true,
      immediate: true,
    },
  },

  methods: {
    // 表单校验
    validateForm() {
      // 调用其他子组件的相关校验（标准）
      // 营业执照
      const licenseRef = this.$refs.licenseRef.validateForm();
      // 法人信息
      const legalRef = this.$refs.legalRef.validateForm();
      // 经营信息
      const busiRef = this.$refs.businessInformationRef.validateForm();
      // 管理员信息
      const contactRef = this.$refs.contactRef.validateForm();
      const validate = {
        营业执照: licenseRef,
        法人信息: legalRef,
        经营信息: busiRef,
        管理员信息: contactRef,
      };
      return validate;
    },

    // 合并子模块信息
    getFormData() {
      const licenseConfig = this.$refs.licenseRef.getFormData();
      const legalConfig = this.$refs.legalRef.getFormData();
      const busiConfig = this.$refs.businessInformationRef.getFormData();
      const contactConfig = this.$refs.contactRef.getFormData();
      const { businessInfo } = busiConfig || {};
      const { contactInfo } = contactConfig || {};
      // 如果经营信息客服电话没有填写，则默认使用管理员手机号
      if (isEmpty(businessInfo?.servicePhone)) {
        busiConfig.businessInfo.servicePhone = contactInfo?.contactMobileNo || '';
      }
      return { ...licenseConfig, ...legalConfig, ...busiConfig, ...contactConfig };
    },
    /**
     * 拆分子模块信息
     * @param {Object} baseInfo
     */
    splitModuleConfig(baseInfo) {
      this.licenseConfig = this.getLicenseConfig(baseInfo);
      this.legalConfig = this.getLegalConfig(baseInfo);
      this.busiConfig = this.getBusiConfig(baseInfo);
      this.contactConfig = this.getContactConfig(baseInfo);
    },
    /**
     * 获取营业执照信息
     * @param {Object} baseInfo
     */
    getLicenseConfig(baseInfo) {
      const {
        licensePic, //商户营业执照附件
        regName, // 商户注册名称
        licenseCode, // 营业执照编号
        license_type,
        licenseValidityType,
        licenseBeginDate,
        licenseEndDate,
        regProvId,
        regAreaId,
        regDistrictId,
        regDetail,
      } = baseInfo;
      return {
        licensePic,
        regName,
        licenseCode,
        license_type,
        licenseValidityType,
        licenseBeginDate,
        licenseEndDate,
        regProvId,
        regAreaId,
        regDistrictId,
        regDetail,
      };
    },
    /**
     * 获取法人信息
     * @param {Object} baseInfo
     */
    getLegalConfig(baseInfo) {
      const {
        legalCertAvatarPicIdF02,
        legalCertNationalEmblemPicIdF03,
        legalPassportPicIdF30,
        legalHmtPassportPicIdF31,
        legalOtherPicIdF32,
        legalPicIdF511,
        legalPicIdF512,
        legalCertType,
        legalName,
        legalCertNo,
        legalCertBeginDate,
        legalCertValidityType,
        legalCertEndDate,
        legalPhone,
        legalCertAddress,
        isBenefitPerson = 'N',
        beneficiaryInfoList = [{}],
      } = baseInfo;
      return {
        legalCertAvatarPicIdF02,
        legalCertNationalEmblemPicIdF03,
        legalPassportPicIdF30,
        legalHmtPassportPicIdF31,
        legalOtherPicIdF32,
        legalPicIdF511,
        legalPicIdF512,
        legalCertType,
        legalName,
        legalCertNo,
        legalCertBeginDate,
        legalCertValidityType,
        legalCertEndDate,
        legalPhone,
        legalCertAddress,
        isBenefitPerson,
        beneficiaryInfoList,
      };
    },

    /**
     * 获取经营信息
     * @param {Object} baseInfo
     */
    getBusiConfig(baseInfo) {
      const {
        entType, //公司类型
        shortName, //商户简称
        enName, //英文名称
        receiptName, //小票名称
        servicePhone, //客服电话
        provId,
        areaId,
        districtId,
        detailAddr, // 详细经营地址
        onlineType, //线上行业
        offlineType, //线下行业
        companyReceptionPicIdF478, //公司前台照
        companyWorkspacePicIdF371, //工作区域照
        shopFrontDoorPicIdF22, //店铺门头照
        shopInnerPicIdF24, //店铺内景照
        shopCheckoutCounterPicIdF105, //店铺收银台照
      } = baseInfo;
      return {
        entType,
        shortName,
        enName,
        receiptName,
        servicePhone,
        provId,
        areaId,
        districtId,
        detailAddr,
        onlineType,
        offlineType,
        companyReceptionPicIdF478,
        companyWorkspacePicIdF371,
        shopFrontDoorPicIdF22,
        shopInnerPicIdF24,
        shopCheckoutCounterPicIdF105,
      };
    },

    /**
     * 获取管理员信息
     * @param {Object} baseInfo
     */
    getContactConfig(baseInfo) {
      const { contactName, contactMobileNo, contactEmail } = baseInfo;
      return {
        contactName,
        contactMobileNo,
        contactEmail,
      };
    },
    /**
     * 同组件关联数据获取
     * @param {Function} callBack
     */
    getSyncModuleData(callBack) {
      const currentBaseInfo = this.getFormData();
      return callBack(currentBaseInfo);
    },
    /**
     * 同步管理员姓名默认值为法人姓名
     * @param {String} name
     */
    syncContactName(name) {
      // 判断是否空值
      if (name) {
        this.syncLegalName = name;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

.wrapper {
  padding: 24px 24px 10px;
  background: #fff;

  .el-form {
    overflow: inherit;
    padding: 0;
  }

  .card-cls {
    padding: 0;
  }
}

::v-deep {
  .el-autocomplete,
  .el-select {
    width: 100%;
  }

  .el-date-editor.el-input,
  .el-date-editor.el-input__inner {
    width: 100% !important;
  }

  .el-input {
    width: 100% !important;
  }
}

.warn-tips {
  color: $--color-warning;
  font-size: 14px;
  font-weight: normal;

  .extension-img {
    position: relative;
    top: 2px;
    width: 14px;
    height: 14px;
    margin: 0 5px 0 25px;
  }
}
</style>
