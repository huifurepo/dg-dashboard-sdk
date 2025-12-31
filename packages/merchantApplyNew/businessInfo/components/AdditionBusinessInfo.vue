<template>
  <common-card header="补充业务信息" data-section="补充业务信息" data-ismain>
    <div class="drawer-container">
      <el-form
        ref="onlinePlatformMaterialsRef"
        label-position="top"
        :rules="formRule"
        :model="form"
        label-width="100px"
        :disabled="disabled"
      >
        <div class="normal-label" data-section="线上平台补充材料">
          <span class="normal-label-txt">线上平台补充材料</span>
          <el-tooltip
            :offset="8"
            popper-class="normal-tooltips"
            effect="light"
            content="用于为企业或个人提供网上交易场所的平台，即为多个经营者提供交易的平台，如京东等。"
            placement="top-start"
          >
            <span style="margin-left: 5px" class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </div>
        <el-row>
          <el-col>
            <normal-form-item
              label="线上业务类型"
              prop="onlineBusiType"
              :rules="{ required: true, message: '请选择线上业务类型', trigger: 'change' }"
            >
              <el-select v-model="form.onlineBusiType" placeholder="请选择平台所属行业" filterable>
                <el-option
                  v-for="(item, index) in mccList"
                  :key="index"
                  :label="`${item.hfMccName}-${item.hfMccCode}`"
                  :value="item.hfMccCode"
                />
              </el-select>
            </normal-form-item>
          </el-col>
        </el-row>
        <!-- 不需要材料不需要展示 -->
        <el-row v-if="isNeedAddMaterial" style="padding-left: 12px">
          <normal-form-item
            v-for="item in onlineAddFileList"
            :key="item.fileType"
            :label="item.refName"
            :rules="{ required: isMaterialExempFlatform, message: `请上传${item.refName}`, trigger: 'change' }"
            class="file-wrapper"
            :prop="`fileMap.${item.fileType}`"
            :label-ellipsis="true"
            :label-ellipsis-title="item.refName"
            tooltip="支持文件上传，最大支持10M。"
          >
            <normal-upload
              v-model="form.fileMap[item.fileType]"
              type="doc"
              :accept="uploadAccept"
              :disabled="uploadDisabled"
            />
            <el-input v-show="false" v-model="form.fileMap[item.fileType]" />
          </normal-form-item>
        </el-row>
        <div v-if="isNeedAddMaterial" class="dashed-divider"></div>
        <normal-form-item prop="business">
          <template #label>
            <span class="online-title">我有哪些线上业务</span>
            <span v-if="onlineValidFlag" class="warning-text">(以下选项必选其一)</span></template
          >
          <el-checkbox-group v-model="onlieCheckList">
            <el-checkbox label="onlineWoaBusiFlag">我有公众号</el-checkbox>
            <el-checkbox label="onlineAppletBusiFlag">我有小程序</el-checkbox>
            <el-checkbox label="onlineAppBusiFlag" :disabled="onlineAppBusiFlagDisabled">我有APP</el-checkbox>
            <el-checkbox label="onlineWebsiteBusiFlag">我有PC网站</el-checkbox>
            <el-checkbox label="onlineOtherBusiFlag">其他</el-checkbox>
          </el-checkbox-group>
        </normal-form-item>
      </el-form>
      <el-collapse v-model="checkList">
        <!-- 公众号 -->
        <common-collapse-item
          v-if="onlieCheckList.includes('onlineWoaBusiFlag')"
          head-title="我有公众号"
          head-bg-color="grey"
          name="onlineWoaBusiFlag"
          data-section="我有公众号"
        >
          <official-account-materials
            ref="onlineWoaBusiFlagRef"
            :config-data="onlineWoaBusiFlagForm"
            :disabled="disabled"
            :upload-disabled="uploadDisabled"
            :is-need-online-material="isNeedAddMaterial"
            :is-material-exemp-work="isMaterialExempWork"
            :not-kyc-flag-edit-exemp="notKycFlagEditExemp"
          />
        </common-collapse-item>
        <!-- 小程序 -->
        <common-collapse-item
          v-if="onlieCheckList.includes('onlineAppletBusiFlag')"
          head-title="我有小程序"
          head-bg-color="grey"
          name="onlineAppletBusiFlag"
          data-section="我有小程序"
        >
          <small-program-materials
            ref="onlineAppletBusiFlagRef"
            :config-data="onlineAppletBusiFlagForm"
            :disabled="disabled"
            :upload-disabled="uploadDisabled"
            :is-need-online-material="isNeedAddMaterial"
            :is-material-exemp-work="isMaterialExempWork"
            :not-kyc-flag-edit-exemp="notKycFlagEditExemp"
          />
        </common-collapse-item>
        <!-- APP -->
        <common-collapse-item
          v-if="onlieCheckList.includes('onlineAppBusiFlag')"
          head-title="我有App"
          head-bg-color="grey"
          name="onlineAppBusiFlag"
          data-section="我有App"
        >
          <app-materials
            ref="onlineAppBusiFlagRef"
            :config-data="onlineAppBusiFlagForm"
            :disabled="disabled"
            :upload-disabled="uploadDisabled"
            :is-need-online-material="isNeedAddMaterial"
            :is-material-exemp-work="isMaterialExempWork"
            :not-kyc-flag-edit-exemp="notKycFlagEditExemp"
            :online-app-busi-flag-disabled="onlineAppBusiFlagDisabled"
          />
        </common-collapse-item>
        <!-- PC网站 -->
        <common-collapse-item
          v-if="onlieCheckList.includes('onlineWebsiteBusiFlag')"
          head-title="我有PC网站"
          head-bg-color="grey"
          name="onlineWebsiteBusiFlag"
          data-section="我有PC网站"
        >
          <pc-materials
            ref="onlineWebsiteBusiFlagRef"
            :config-data="onlineWebsiteBusiFlagForm"
            :disabled="disabled"
            :upload-disabled="uploadDisabled"
            :is-need-online-material="isNeedAddMaterial"
            :is-material-exemp-work="isMaterialExempWork"
            :not-kyc-flag-edit-exemp="notKycFlagEditExemp"
          />
        </common-collapse-item>
        <!-- 其他 -->
        <common-collapse-item
          v-if="onlieCheckList.includes('onlineOtherBusiFlag')"
          head-title="其他"
          head-bg-color="grey"
          name="onlineOtherBusiFlag"
          data-section="其他"
        >
          <other-conf-materials
            ref="onlineOtherBusiFlagRef"
            :config-data="onlineOtherBusiFlagForm"
            :disabled="disabled"
            :upload-disabled="uploadDisabled"
            :is-need-online-material="isNeedAddMaterial"
            :is-material-exemp-work="isMaterialExempWork"
            :not-kyc-flag-edit-exemp="notKycFlagEditExemp"
          />
        </common-collapse-item>
      </el-collapse>
    </div>
  </common-card>
</template>
<script>
import CommonCollapseItem from '@/components/Common/CollapseItem';
import CommonCard from '@/components/CommonCard.vue';
import OfficialAccountMaterials from './addtionMaterialComponents/OfficialAccountMaterials.vue';
import SmallProgramMaterials from './addtionMaterialComponents/SmallProgramMaterials.vue';
import AppMaterials from './addtionMaterialComponents/AppMaterials.vue';
import PcMaterials from './addtionMaterialComponents/PcMaterials.vue';
import OtherConfMaterials from './addtionMaterialComponents/OtherConfMaterials.vue';
import merDefaultForm from '@/config/default-form/merchant';
import { queryHuifuMccRefFile, querySceneMcc } from '@/api/bffcustmng/common';
import { EventBus } from '@/utils/comm';

const refList = {
  onlineWoaBusiFlagRef: '我有公众号',
  onlineAppletBusiFlagRef: '我有小程序',
  onlineAppBusiFlagRef: '我有App',
  onlineWebsiteBusiFlagRef: '我有PC网站',
  onlineOtherBusiFlagRef: '其他',
};
export default {
  name: 'AdditionBusinessInfo',
  components: {
    CommonCollapseItem,
    CommonCard,
    OfficialAccountMaterials,
    SmallProgramMaterials,
    AppMaterials,
    PcMaterials,
    OtherConfMaterials,
  },
  props: {
    propsCreateMode: { type: String, default: 'create' },
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 其他支付配置数据
    otherPayConfig: {
      type: Object,
      default: () => {
        return {};
      },
    },
    basePayConfig: {
      type: Object,
      default: null,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], kycFlag: 'Y' }),
    },
    propsOfflineSceneFlag: {
      type: String,
      default: '',
    },
    propsOnlineSceneFlag: {
      type: String,
      default: '',
    },
  },

  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      addSerActiveNames: [],
      onlieCheckList: [], //线上业务选中列表默认选中公众号最少选一个
      form: {
        ...merDefaultForm.additionalBusiInfoConf,
      },
      onlineAddFileList: [], // mcc线上平台补充材料列表
      onlineWoaBusiFlagForm: {}, //公众号
      onlineAppletBusiFlagForm: {}, //小程序
      onlineAppBusiFlagForm: {}, //app
      onlineWebsiteBusiFlagForm: {}, //PC
      onlineOtherBusiFlagForm: {}, //其他
      formRule: {},
      onlineValidFlag: false,
      checkList: [
        'onlineWoaBusiFlag',
        'onlineAppletBusiFlag',
        'onlineAppBusiFlag',
        'onlineWebsiteBusiFlag',
        'onlineOtherBusiFlag',
      ],
      uploadAccept: '.doc,.docx,.xlsx,.zip,.pdf,.png,.jpg,.jpeg',
      mccList: [],
      notKycFlagEditExemp: true, // 非kyc老商户变更是否需要字段必填
      onlineAppBusiFlagDisabled: false,
    };
  },
  computed: {
    // 是否显示材料的判断
    isNeedAddMaterial: function () {
      // 当商户场景命中线上时，开通【快捷，网银，银行大额转账，余额支付，全域资金】或【多方分账，需要区分企业商户大于20%或个人商户大于10%】，以上命中任何一条需填写线上平台补充材料。
      const { custType } = this.baseInfo;
      let { onlineSceneFlag } = this.baseInfo;
      // 变更状态下因为线上可以在当前切换取值propsOnlineSceneFlag
      if (this.isEdit) {
        onlineSceneFlag = this.propsOnlineSceneFlag;
      }
      const {
        flagConfig: {
          quickPayConfigFlag,
          onlinePayConfigFlag,
          largeTransPayFlag,
          balancePayConfigFlag,
          splitConfigFlag,
          outOrderFundsFlag,
        },
        applyRatio,
      } = this.otherPayConfig;
      const payFlags = [
        quickPayConfigFlag,
        onlinePayConfigFlag,
        largeTransPayFlag,
        balancePayConfigFlag,
        outOrderFundsFlag,
      ];
      let flag1 = false;
      let flag2 = false;
      // 当商户场景命中线上时
      if (onlineSceneFlag === 'Y') {
        // 开通【快捷，网银，银行大额转账，余额支付】
        if (payFlags.includes('Y')) {
          flag1 = true;
        }
        // 多方分账，需要区分企业商户大于等于20%
        if (splitConfigFlag === 'Y' && custType === '1' && applyRatio > 20) {
          flag2 = true;
          // 个人商户大于等于20%
        } else if (splitConfigFlag === 'Y' && custType === '2' && applyRatio > 20) {
          flag2 = true;
        }
      }
      return flag1 || flag2;
    },
    // 线上平台材料补充
    isMaterialExempFlatform: function () {
      // 7-线上场景补充材料类
      const isMaterialExemp = !this.propsControlFlags.materialExemptFlags.includes('7');
      // 当材料免除时线上业务全部材料全部非必填
      return isMaterialExemp;
    },
    // 线上业务材料补充
    isMaterialExempWork: function () {
      // 材料免除判断6-运营材料类
      const isMaterialExemp = !this.propsControlFlags.materialExemptFlags.includes('6');
      // 当材料免除时线上业务全部材料全部非必填
      return isMaterialExemp;
    },
    // 审核中和 待签约状态下上传组件不可使用
    uploadDisabled: function () {
      return this.$route.query.status && ['02', '04'].includes(this.$route.query.status);
    },
  },
  watch: {
    'configData': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.splitModuleConfig(newValue);
      },
      immediate: true,
    },
    'onlieCheckList': {
      immediate: true,
      deep: true,
      /**
       * 支付配置开关变化，更新anchor列表
       * @param {Object} newValue
       */
      handler: function () {
        this.$emit('refreshAnchor');
      },
    },
    // 'baseInfo': {
    //   immediate: true,
    //   deep: true,
    //   /**
    //    * // 根据mcc获取需要上传的资料
    //    * @param {Object} newValue
    //    */
    //   handler: async function () {
    //     const { custType, entBaseInfo = {}, indvBaseInfo = {} } = this.baseInfo;
    //     let huifuMcc = entBaseInfo.businessInfo?.mcc || '';
    //     let fileList = [];
    //     // 企业商户取企业商户的经营信息个人商户取个人商户的经营信息
    //     if (custType === '2') {
    //       huifuMcc = indvBaseInfo.businessInfo?.mcc || '';
    //     }
    //     // huifuMcc存在调用接口查询
    //     if (huifuMcc) {
    //       const { data } = await queryHuifuMccRefFile({ huifuMcc });
    //       fileList = data.mccRefFileList || [];
    //     }
    //     this.onlineAddFileList = fileList;
    //   },
    // },

    'form.onlineBusiType': {
      immediate: true,
      /**
       * 监听mcc参数变化重新获取mccList数据
       * @param {Object} huifuMcc
       */
      handler: async function (huifuMcc) {
        // 存在mcc
        if (huifuMcc) {
          const { data } = await queryHuifuMccRefFile({ huifuMcc });
          this.onlineAddFileList = data.mccRefFileList || [];
        }
      },
    },
    'propsControlFlags.kycFlag': {
      /**
       * 非kyc老商户变更免除法人手机号
       * @param {Object} newValue
       */
      handler(newValue) {
        // 非kyc老商户变更
        if (newValue !== 'Y' && this.isEdit) {
          this.notKycFlagEditExemp = false;
        } else {
          this.notKycFlagEditExemp = true;
        }
      },
      immediate: true,
    },
    'basePayConfig': {
      immediate: true,
      deep: true,
      /**
       * // 根据mcc获取需要上传的资料
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // newValue
        if (newValue) {
          const { wechatPayConfig, wechatPayConfigFlag } = newValue;
          // 微信开通了app支付
          if (wechatPayConfigFlag === 'Y' && wechatPayConfig?.onlineAppPayFlag === 'Y') {
            // 我有app必填
            if (!this.onlieCheckList.includes('onlineAppBusiFlag')) {
              this.onlieCheckList.push('onlineAppBusiFlag');
            }
            this.onlineAppBusiFlagDisabled = true;
          }
        }
      },
    },
  },
  destroyed() {
    EventBus.$off('businessBasePayHandle');
  },
  mounted() {
    // 设置业务组件通信监听事件
    EventBus.$on('businessBasePayHandle', (newVal) => {
      const { name, value } = newVal;
      // 微信
      if (name === 'wechatPayConfig') {
        // 微信开通了app支付
        if (value?.onlineAppPayFlag === 'Y') {
          // 我有app必填
          if (!this.onlieCheckList.includes('onlineAppBusiFlag')) {
            this.onlieCheckList.push('onlineAppBusiFlag');
          }
          this.onlineAppBusiFlagDisabled = true;
        } else {
          this.onlineAppBusiFlagDisabled = false;
        }
      }
    });
    this.getMccList();
  },
  methods: {
    /**
     * 获取mcc List
     */
    async getMccList() {
      const { data } = await querySceneMcc({});
      this.mccList = data || [];
    },
    /**
     * 分发各个线上业务数据
     * @param {Object} formData
     */
    /* eslint-disable */
    splitModuleConfig(formData) {
      const {
        fileMap = {},
        onlineBusiType,
        // 公众号
        onlineWoaBusiFlag = '', //线上公众号业务标识：Y/N
        onlineWoaAuthorizationLetters = '', //线上公众号使用授权函或开发证明材料（线上公众号与商户主体不一致时需要）
        onlineWoaName = '', //公众号名称
        onlineWoaTestAccount = '', //测试账号
        onlineWoaTestPassword = '', //测试账号对应密码
        onlineWoaMatchMerchFlag = 'Y', //微信公众号主体是否与商户主体一致
        onlineWoaFunctionHomePicture = '', //功能首页
        onlineWoaProductDetailPage = '', //服务/商品明细页面
        onlineWoaOrderScenarioPage = '', //下单场景页面
        onlineWoaPaymentPage = '', //支付页面
        // 小程序
        onlineAppletBusiFlag = 'N', //线上小程序业务标识：Y/N
        onlineAppletAuthorizationLetters = '', //线上小程序使用授权函或开发证明材料（线上小程序与商户主体不一致时需要）
        onlineAppletName = '', //小程序名称
        onlineAppletTestAccount = '', //测试账号
        onlineAppletTestPassword = '', //测试账号对应密码
        onlineAppletMatchMerchFlag = 'Y', //微信公众号主体是否与商户主体一致
        onlineAppletFunctionHomePicture = '', //功能首页
        onlineAppletProductDetailPage = '', //服务/商品明细页面
        onlineAppletOrderScenarioPage = '', //下单场景页面
        onlineAppletPaymentPage = '', //支付页面
        // APP
        onlineAppBusiFlag = 'N', //线上APP业务标识：Y/N
        onlineAppAuthorizationLetters = '', //线上APP使用授权函或开发证明材料（线上APP与商户主体不一致时需要）
        onlineAppName = '', //APP名称
        onlineAppDownloadUrl = '', //App下载地址
        onlineAppTestAccount = '', //测试账号
        onlineAppTestPassword = '', //测试账号对应密码
        onlineAppMatchMerchFlag = 'Y', //微信公众号主体是否与商户主体一致
        onlineAppFunctionHomePicture = '', //功能首页
        onlineAppProductDetailPage = '', //服务/商品明细页面
        onlineAppOrderScenarioPage = '', //下单场景页面
        onlineAppPaymentPage = '', //支付页面
        onlineAppId = '',
        onlineAppIdName = '',
        onlineAppSupplement = '',
        onlineAppOtherMaterial = '',
        // PC网站
        onlineWebsiteBusiFlag = 'N', //线上网站业务标识：Y/N
        onlineWebsiteAuthorizationLetters = '', //线上网站使用授权函或开发证明材料（线上网站与商户主体不一致时需要）
        onlineWebsite = '', //PC网站域名
        onlineWebsiteIcpLicenseNum = '', //请输入ICP备案/许可证号
        onlineWebsiteTestAccount = '', //测试账号
        onlineWebsiteTestPassword = '', //测试账号对应密码
        onlineWebsiteMatchMerchFlag = 'Y', //微信公众号主体是否与商户主体一致
        onlineWebsiteFunctionHomePicture = '', //功能首页
        onlineWebsiteProductDetailPage = '', //服务/商品明细页面
        onlineWebsiteOrderScenarioPage = '', //下单场景页面
        onlineWebsitePaymentPage = '', //支付页面
        // 其他
        onlineOtherBusiFlag = 'N', //线上其它业务标识：Y/N
        onlineOtherValidInfo = '', //有效信息或链接地址
        onlineOtherTestAccount = '', //测试账号
        onlineOtherTestPassword = '', //测试账号对应密码
        onlineOtherFunctionHomePicture = '', //功能首页
        onlineOtherProductDetailPage = '', //服务/商品明细页面
        onlineOtherOrderScenarioPage = '', //下单场景页面
        onlineOtherPaymentPage = '', //支付页面
      } = formData;

      this.form = {
        fileMap,
        onlineBusiType,
      };
      this.onlineWoaBusiFlagForm = {
        onlineWoaAuthorizationLetters,
        onlineWoaName,
        onlineWoaTestAccount,
        onlineWoaTestPassword,
        onlineWoaMatchMerchFlag,
        onlineWoaFunctionHomePicture,
        onlineWoaProductDetailPage,
        onlineWoaOrderScenarioPage,
        onlineWoaPaymentPage,
      };
      this.onlineAppletBusiFlagForm = {
        onlineAppletAuthorizationLetters,
        onlineAppletName,
        onlineAppletTestAccount,
        onlineAppletTestPassword,
        onlineAppletMatchMerchFlag,
        onlineAppletFunctionHomePicture,
        onlineAppletProductDetailPage,
        onlineAppletOrderScenarioPage,
        onlineAppletPaymentPage,
      };
      this.onlineAppBusiFlagForm = {
        onlineAppAuthorizationLetters,
        onlineAppName,
        onlineAppDownloadUrl,
        onlineAppTestAccount,
        onlineAppTestPassword,
        onlineAppMatchMerchFlag,
        onlineAppFunctionHomePicture,
        onlineAppProductDetailPage,
        onlineAppOrderScenarioPage,
        onlineAppPaymentPage,
        onlineAppId,
        onlineAppIdName,
        onlineAppSupplement,
        onlineAppOtherMaterial,
      };
      this.onlineWebsiteBusiFlagForm = {
        onlineWebsiteAuthorizationLetters,
        onlineWebsite,
        onlineWebsiteIcpLicenseNum,
        onlineWebsiteTestAccount,
        onlineWebsiteTestPassword,
        onlineWebsiteMatchMerchFlag,
        onlineWebsiteFunctionHomePicture,
        onlineWebsiteProductDetailPage,
        onlineWebsiteOrderScenarioPage,
        onlineWebsitePaymentPage,
      };
      this.onlineOtherBusiFlagForm = {
        onlineOtherValidInfo,
        onlineOtherTestAccount, //测试账号
        onlineOtherTestPassword, //测试账号对应密码
        onlineOtherFunctionHomePicture, //功能首页
        onlineOtherProductDetailPage, //服务/商品明细页面
        onlineOtherOrderScenarioPage, //下单场景页面
        onlineOtherPaymentPage, //支付页面
      };
      const onlineFlagObj = {
        onlineWoaBusiFlag,
        onlineAppletBusiFlag,
        onlineAppBusiFlag,
        onlineWebsiteBusiFlag,
        onlineOtherBusiFlag,
      };
      this.initOnLineFlag(onlineFlagObj);
    },
    /**
     * 初始化开通哪些线上业务数据
     * @param {Object} onlineFlagObj
     */
    initOnLineFlag(onlineFlagObj) {
      let onlieCheckList = [];
      for (const key in onlineFlagObj) {
        if (onlineFlagObj[key] === 'Y') {
          onlieCheckList.push(key);
        }
      }
      const notKycFlagEdit = this.getNotKycEditFlag();
      // 如果数据没有勾选任意一项默认勾选我有公众号
      // 新增逻辑：非kyc老商户变更不做必填要求
      if (!onlieCheckList.length && notKycFlagEdit) {
        onlieCheckList = ['onlineWoaBusiFlag'];
      }
      this.onlieCheckList = onlieCheckList;
    },
    // 获取非kyc老商户变更不做必填要求的flag
    getNotKycEditFlag() {
      const {
        propsControlFlags: { kycFlag },
        isEdit,
      } = this;
      const notKycFlagEdit = kycFlag !== 'Y' && isEdit;
      return !notKycFlagEdit;
    },
    // 表单验证
    validateForm() {
      const validate = {};

      for (const key in refList) {
        // 存在
        if (this.$refs[key]) {
          const flag = this.$refs[key]?.validateForm();
          validate[refList[key]] = flag;
        }
      }
      this.$refs?.onlinePlatformMaterialsRef.validate((valid) => {
        validate['线上平台补充材料'] = valid;
      });
      const notKycFlagEdit = this.getNotKycEditFlag();
      // 先判断线上业务必填其一
      // 新增逻辑：非kyc老商户变更不做必填要求
      if (!this.onlieCheckList.length && notKycFlagEdit) {
        validate['线上平台补充材料'] = false;
        this.onlineValidFlag = true;
        return validate;
      } else {
        this.onlineValidFlag = false;
      }
      return validate;
    },
    // 获取表单数据
    getFormData() {
      let additionalBusiInfo = {
        onlineWoaBusiFlag: 'N',
        onlineAppletBusiFlag: 'N',
        onlineAppBusiFlag: 'N',
        onlineWebsiteBusiFlag: 'N',
        onlineOtherBusiFlag: 'N',
        ...this.form,
      };
      this.onlieCheckList.forEach((itemFormFlag) => {
        additionalBusiInfo[itemFormFlag] = 'Y';
        const itemFormData = this.$refs[`${itemFormFlag}Ref`].getFormData();
        additionalBusiInfo = { ...additionalBusiInfo, ...itemFormData };
      });
      // 我有公众号
      if (this.configData?.onlineWoaBusiFlag === 'Y' && !this.onlieCheckList.includes('onlineWoaBusiFlag')) {
        additionalBusiInfo.onlineWoaBusiFlag = 'N';
        additionalBusiInfo = { ...additionalBusiInfo, ...this.onlineWoaBusiFlagForm };
      }
      //我有小程序
      if (this.configData?.onlineAppletBusiFlag === 'Y' && !this.onlieCheckList.includes('onlineAppletBusiFlag')) {
        additionalBusiInfo.onlineAppletBusiFlag = 'N';
        additionalBusiInfo = { ...additionalBusiInfo, ...this.onlineAppletBusiFlagForm };
      }
      //我有App
      if (this.configData?.onlineAppBusiFlag === 'Y' && !this.onlieCheckList.includes('onlineAppBusiFlag')) {
        additionalBusiInfo.onlineAppBusiFlag = 'N';
        additionalBusiInfo = { ...additionalBusiInfo, ...this.onlineAppBusiFlagForm };
      }
      //我有PC网站
      if (this.configData?.onlineWebsiteBusiFlag === 'Y' && !this.onlieCheckList.includes('onlineWebsiteBusiFlag')) {
        additionalBusiInfo.onlineWebsiteBusiFlag = 'N';
        additionalBusiInfo = { ...additionalBusiInfo, ...this.onlineWebsiteBusiFlagForm };
      }
      //其他
      if (this.configData?.onlineOtherBusiFlag === 'Y' && !this.onlieCheckList.includes('onlineOtherBusiFlag')) {
        additionalBusiInfo.onlineOtherBusiFlag = 'N';
        additionalBusiInfo = { ...additionalBusiInfo, ...this.onlineOtherBusiFlagForm };
      }
      return { additionalBusiInfo };
    },
  },
};
</script>
<style scoped lang="scss">
.normal-label {
  margin-bottom: 20px;
  font-weight: 500;
}

.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}

.warning-text {
  color: #f53f3f;
}

.online-title {
  font-size: 16px;
  font-weight: 500;
}
</style>
