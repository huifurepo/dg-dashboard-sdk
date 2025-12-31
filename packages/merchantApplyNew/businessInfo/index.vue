<template>
  <div ref="businessInfoRef" class="business-form">
    <MerFeeRateConfigApply
      v-show="showMerFeeRateConfigApply()"
      :props-option-id="propsOptionId"
      :props-related-huifu-id="propsRelatedHuifuId"
      :apply-id="applyId"
      @syncDataBack="syncMerFeeRateDataBack"
      @syncMerFeeRateApplyBack="syncMerFeeRateApplyBack"
    />
    <div data-section="业务信息" data-istitle></div>
    <!-- 存在多个产品，有产品选择模块，只有一个产品，默认使用，不显示产品选择模块 -->
    <CommonCard v-if="productList.length > 1" header="产品选择" data-section="产品选择" data-ismain>
      <el-form :model="form">
        <el-row>
          <normal-form-item>
            <el-radio-group v-model="form.productId">
              <el-radio v-for="(item, index) in productList" :key="index" :label="item.productId" :disabled="disabled">
                {{ item.productName }}
              </el-radio>
            </el-radio-group>
          </normal-form-item>
        </el-row>
      </el-form>
    </CommonCard>

    <!-- 银行卡绑定 -->
    <CardInfoConfig
      v-if="settleType !== '2' && !propsControlFlags.hideCardInfoConfigModule"
      ref="cardInfoConfRef"
      :config-data="businessInfo.cardInfo"
      :exit-flag="exitFlag"
      :disabled="disabled"
      :base-info="baseInfo"
      :card-type="cardType"
      :cust-type="baseInfo.custType"
      :props-control-flags.sync="propsControlFlags"
      data-section="银行卡绑定"
      data-ismain
      @changeCardType="changeCardType"
    />

    <!-- 自动结算配置 -->
    <SettleDraftSettleConfig
      ref="settleConfRef"
      :config-data="businessInfo.settleConfig"
      :settle-flag="settleConfFlag"
      :exit-flag="exitFlag"
      :disabled="disabled"
      :base-info="baseInfo"
      data-section="自动结算配置"
      :event-bus="EventBus"
      data-ismain
      @settleTypeChange="settleTypeChange"
      @settleChangeCallBack="settleChangeCallBack"
    />

    <!-- 基础支付配置 -->
    <BasePayConfig
      ref="basePayConfigRef"
      :config-data="businessInfo.basePayConf"
      :cust-type="baseInfo.custType"
      :base-info="baseInfo"
      :exit-area-business="exitAreaBusiness"
      :exit-flag="exitFlag"
      :card-type="cardType"
      :disabled="disabled"
      :props-control-flags.sync="propsControlFlags"
      :set-select-wx-ali="setSelectWxAli"
      :show-wx-prevent-open-count="showWxPreventOpenCount || propsShowPrevenCount"
      :show-ali-prevent-open-count="showAliPreventOpenCount || propsShowPrevenCount"
      :props-sketch-type="propsSketchType"
      @getModuleStaticeDataById="getModuleStaticeDataById"
      @refreshAnchor="refreshAnchorList"
      @syncBusinessFlag="syncBusinessFlag"
    />
    <!-- 其他支付配置 -->
    <OtherPayConfig
      ref="otherPayConfigRef"
      :config-data="businessInfo.otherPayConf"
      :disabled="disabled"
      :base-info="baseInfo"
      :business-info="businessInfo"
      :product-id="form.productId"
      :other-pay-config.sync="otherPayConfig"
      :props-control-flags.sync="propsControlFlags"
      :props-offline-scene-flag="baseInfo.offlineSceneFlag"
      :props-online-scene-flag="baseInfo.onlineSceneFlag"
      :step-active="stepActive"
      :settle-type="settleType"
      :mer-type-change-flag="merTypeChangeFlag"
      :props-is-need-materials="propsControlFlags.isNeedMaterialsByFeeRateTemplate"
      :other-pay-visibel.sync="otherPayVisibel"
      :props-related-huifu-id="propsRelatedHuifuId"
      @getModuleStaticeDataById="getModuleStaticeDataById"
      @getCardData="getCardData"
      @refreshAnchor="refreshAnchorList"
      @syncBusinessFlag="syncBusinessFlag"
    />

    <!--  总部商户权限配置  -->
    <PermissionPayConf
      v-if="isPermissionSys"
      ref="permissionPayConfRef"
      :product-id="form.productId"
      :config-data="businessInfo.permissionPayConf"
      :base-info="baseInfo"
      :business-info="businessInfo"
      :open-permission-config-flag-list="openPermissionConfigFlagList"
      :all-permission-config-flag-list="allPermissionConfigFlagList"
    />
    <!-- 其它材料  -->
    <OtherMaterialsConf
      v-if="!propsControlFlags.hideActivationFeeModule"
      ref="otherMaterialsRef"
      :config-data="businessInfo.otherRegBusiFileInfo"
      :props-control-flags.sync="propsControlFlags"
    />

    <!-- 服务费用 -->
    <ActivationFeeComp
      v-if="!propsControlFlags.hideActivationFeeModule"
      ref="activationFeeCompRef"
      :config-data="businessInfo.enterFeeConfig"
    />

    <!-- 补充业务信息 -->
    <MemberAdditionConfig
      v-if="baseInfo.onlineSceneFlag === 'Y' && !propsControlFlags.hideAdditionBusinessInfoModule"
      ref="additionalBusiInfoRef"
      :config-data="businessInfo.additionalBusiInfo"
      :base-info="baseInfo"
      :disabled="disabled"
      :other-pay-config="otherPayConfig"
      :props-control-flags.sync="propsControlFlags"
      :event-bus="EventBus"
      :check-permissions-auth-without-config="$checkPermissionsAuthWithoutConfig"
      @refreshAnchor="refreshAnchorList"
    />

    <!-- 手续费配置 -->
    <ServiceChargeConfig
      ref="serviceChargeConfigRef"
      :config-data="businessInfo.outFeeConfigList"
      :disabled="disabled"
      :props-product-id="form.productId"
    />
    <div v-if="stepActive === 2">
      <Anchor
        v-if="pageBlock"
        ref="anchor"
        :page-block="pageBlock"
        :scroll-ref="scrollRef"
        :props-valid-node="validNode"
      />
    </div>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex';
import { queryMerProductList } from '@/api/bffcustmng/partner.js';
import OtherPayConfig from './components/OtherPayConfig.vue';
import BasePayConfig from './components/BasePayConfig.vue';
import CommonCard from '@/components/CommonCard.vue';
import CardInfoConfig from './components/CardInfoConfig.vue';
// import SettleConfig from './components/SettleConfigForDraft.vue';
// import AdditionBusinessInfo from './components/AdditionBusinessInfo.vue';
import ServiceChargeConfig from './components/ServiceChargeConfig.vue';
import Anchor from '@/components/Anchor';
import ActivationFeeComp from './components/ActivationFee.vue'; // 组件ref列表
import PermissionPayConf from './components/PermissionPayConf.vue';
import { cloneDeep, defaultsDeep, isEmpty } from 'lodash-es'; // 组件ref列表
import OtherMaterialsConf from './components/OtherMaterialsConf.vue'; // 组件ref列表
import merDefaultForm from '@/config/default-form/merchant';
import { EventBus } from '@/utils/comm'; // 组件ref列表
import MerFeeRateConfigApply from './components/MerFeeRateConfigApply.vue';

// 组件ref列表
const refList = [
  'cardInfoConfRef',
  'settleConfRef',
  'basePayConfigRef',
  'otherPayConfigRef',
  'additionalBusiInfoRef',
  'serviceChargeConfigRef',
  'activationFeeCompRef',
  'permissionPayConfRef',
  'otherMaterialsRef',
];

export default {
  name: 'MerchantApplyBusinessInfo',
  components: {
    OtherMaterialsConf,
    ActivationFeeComp,
    OtherPayConfig,
    BasePayConfig,
    CommonCard,
    CardInfoConfig,
    // SettleConfig,
    ServiceChargeConfig,
    // AdditionBusinessInfo,
    Anchor,
    PermissionPayConf,
    MerFeeRateConfigApply,
  },
  props: {
    mode: {
      type: String,
      // 三种状态 create-待提交 detail-审核中 modify-退回待修改
      default: 'create',
    },
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 商户入驻信息
    businessInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 根据退出地区判断基础支付配置项的显示
    exitAreaBusiness: {
      type: Array,
      default: () => {
        return [];
      },
    },
    // 是否是退出地区
    exitFlag: {
      type: String,
      default: 'N',
    },
    scrollRef: HTMLElement,
    stepActive: {
      type: Number,
      default: 1,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        supplementList: [],
        cardType: '',
        certNo: '',
      }),
    },
    openPermissionConfigFlagList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    allPermissionConfigFlagList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    isPermissionSys: {
      type: Boolean,
      default: false,
    },
    merType: {
      type: String,
      default: 'N',
    },
    settleConfFlag: {
      type: String,
      default: 'N',
    },
    merTypeChangeFlag: {
      type: Boolean,
      default: false,
    },
    propsOtherPayVisibel: {
      type: Boolean,
      default: false,
    },
    propsOptionId: {
      type: String,
      default: '',
    },
    propsRelatedHuifuId: {
      type: String,
      default: '',
    },
    applyId: {
      type: String,
      default: '',
    },
    propsShowPrevenCount: {
      type: Boolean,
      default: false,
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
  },

  data() {
    return {
      EventBus: EventBus,
      form: {
        // 选择的产品id
        productId: '',
      },
      // 产品列表
      productList: [],
      // 银行账户类型
      cardType: '',
      // anchor导航获取的页面信息
      pageBlock: null,
      validNode: null,
      otherPayConfig: {
        flagConfig: {}, // 其他支付配置开关集合
        applyRatio: '', // 多方分账最大分账比例数据
      }, // 其他支付配置的数据用来判断
      permissionObj: {},
      channelDetailData: {},
      setSelectWxAli: false,
      settleType: '',
      settleStatus: '',
      // 领域配置项列表
      sphereModuleConfigs: cloneDeep(merDefaultForm.sphereModuleConfigs),
      otherPayVisibel: this.propsOtherPayVisibel,
      hasMerFeeRateConfigApplyList: false, // 存在费率模板列表
      showWxPreventOpenCount: false,
      showAliPreventOpenCount: false,
    };
  },

  computed: {
    // ...mapGetters(['channel_huifu_id', 'mer_type']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_type() {
      return this.$hfStore.getters.mer_type;
    },
    // 是否为详情模式
    disabled() {
      return this.mode === 'detail';
    },
  },

  watch: {
    'form.productId': {
      immediate: true,
      /**
       * 监听产品选择的变化
       * @param {string} id 产品ID
       */
      handler(id) {
        // 产品号存在
        if (id) {
          // 获取渠道商详情，存入store
          this.$hfStore
            .dispatch('channel/getChannelDetail', {
              productId: id,
              huifuId: this.channel_huifu_id,
            })
            .then((resData) => {
              this.$emit('getChannelDetailStatus', id);
              this.channelDetailData = resData;
              this.setSelectWxAli = true;
            });
        }
      },
    },
    'exitFlag': {
      immediate: true,
      deep: true,
      /**
       * 监听退d地区
       * @param {String} val
       */
      handler(newValue) {
        this.exitFlag = newValue;
      },
    },
    'businessInfo.cardInfo.cardType': {
      immediate: true,
      deep: true,
      /**
       * 监听银行账户类型，POS刷卡支付配置中需要
       * @param {String} val
       */
      handler(val) {
        this.cardType = val;
      },
    },
    'businessInfo.productId': {
      immediate: true,
      /**
       * 监听是否存在产品id
       * @param {String} val
       */
      handler(val) {
        // 存在产品id
        if (val) {
          this.form.productId = val;
        }
      },
    },
    'businessInfo.settleConfFlag': {
      immediate: true,
      /**
       * 监听自动结算
       * @param {String} val
       */
      handler(val) {
        //
        if (this.settleStatus) {
          this.businessInfo.settleConfFlag = this.settleStatus;
        }
        //   商户控台默认关闭自动结算功能
        if (val === 'Y' && this.$SYS_ID === '4' && this.mer_type !== '2') {
          // this.businessInfo.settleConfFlag = 'N';
        }
      },
    },
    'businessInfo.otherPayConf': {
      immediate: true,
      /**
       * 监听是否其他支付是否包含全域资金
       * @param {String} val
       */
      handler(val) {
        // 判断全域资金是否打开
        if (val && val.outOrderFundsFlag === 'Y') {
          // 不存在全域资金时
          const bankObj = this.businessInfo.outFeeConfigList.find(
            (item) => JSON.parse(JSON.stringify(item)).payConfType === '15',
          );
          // 不存在全域资金配置
          if (!bankObj) {
            const { outOrderFundsConfig } = val;
            this.businessInfo.outFeeConfigList.push({
              name: '全域资金管理配置',
              outFeeAcctId: outOrderFundsConfig?.outFeeAcctid || '',
              outFeeFlag: outOrderFundsConfig?.outFeeFlag || '',
              outFeeHuifuId: outOrderFundsConfig?.outFeeHuifuid || '',
              payConfType: '15',
              showFlag: 'outOrderFundsFlag',
            });
          }
        }
      },
    },
  },
  destroyed() {
    EventBus.$off('sphereModuleChange');
  },
  mounted() {
    this.getProducts();
    this.pageBlock = this.$refs['businessInfoRef'];
    // 接收所有领域模块数据变动后的广播通知
    EventBus.$on('sphereModuleChange', (newVal) => {
      // sphereModuleId - 领域组件ID名称，会员域规定，不可修改， sphereModuleData - 领域组件最新输出数据
      const { sphereModuleId, sphereModuleData } = newVal;
      // 同步到进件主页面
      this.$emit('syncSphereModuleChange', newVal);
      // 统一批量分发通知
      this.sphereModuleConfigs.forEach((item) => {
        const { id, refName } = item;
        // 非当前领域对象
        if (id !== sphereModuleId) {
          const sphereModuleRefs = this.getSphereModuleRefById(refName);
          // 存在对应的领域组件节点且也配置了接收函数getEventBusData
          if (sphereModuleRefs && sphereModuleRefs.getEventBusData) {
            // 执行接收函数且传值
            const syncModuleData = {};
            // 全拷贝数据做隔离
            syncModuleData[sphereModuleId] = cloneDeep(sphereModuleData);
            sphereModuleRefs.getEventBusData(syncModuleData);
          }
        }
      });
    });
  },

  methods: {
    /**
     *
     * @param {*} val
     * @return {*}
     */
    settleTypeChange(val) {
      this.settleType = val;
    },
    // 结算变更最终状态同步判断
    settleChangeCallBack(status) {
      this.settleStatus = status;
    },
    // 更新anchor展示项列表
    refreshAnchorList() {
      this.$nextTick(() => {
        this.pageBlock = this.$refs['businessInfoRef'];
        this.$refs.anchor?.refresh();
      });
    },
    // 获取产品列表
    async getProducts() {
      const { data = {} } = await queryMerProductList({
        huifuId: this.channel_huifu_id,
      });
      this.productList = data.result || [];
      // 存在产品列表
      if (this.productList.length && !this.form.productId) {
        this.form.productId = this.productList[0].productId;
      }
    },
    /**
     * @description: 获取银行卡绑定信息
     * @return {*}
     */
    getCardData() {
      // 银行卡组件
      if (this.$refs['cardInfoConfRef']) {
        const { cardInfo } = this.$refs['cardInfoConfRef'].getFormData();
        this.businessInfo.cardInfo = { ...cardInfo };
      }
    },
    // 获取业务表单信息
    getFormData() {
      const { productId } = this.form;
      const resData = { productId };
      refList.forEach((item) => {
        // 存在
        if (this.$refs[item]) {
          const formData = this.$refs[item].getFormData();
          Object.assign(resData, formData);
        }
        resData.splitConfig = null;
      });
      // 取手续费配置中 类型是全域资金的值
      const bankObj = resData.outFeeConfigList.find((item) => JSON.parse(JSON.stringify(item)).payConfType === '15');
      // 全域资金接口数据格式不一致 特殊处理 后端不愿意配合修改 0511-后端 chenlijian
      if (bankObj && resData.otherPayConf.outOrderFundsConfig) {
        resData.otherPayConf.outOrderFundsConfig.outFeeAcctid = bankObj.outFeeAcctId;
        resData.otherPayConf.outOrderFundsConfig.outFeeHuifuid = bankObj.outFeeHuifuId;
        resData.otherPayConf.outOrderFundsConfig.outFeeFlag = bankObj.outFeeFlag;
        // 删除费率列表中的全域资金配置
        resData.outFeeConfigList = resData.outFeeConfigList.filter((item) => {
          return JSON.parse(JSON.stringify(item)).payConfType !== '15';
        });
      }

      // 组件拆分新的数据格式 businessPayConfig ，permissionBusinessPayConfig
      const { basePayConf, otherPayConf, settleConfig, outFeeConfigList, settleConfFlag } = resData;
      // const otherPayConfs = cloneDeep(otherPayConf);
      // if (otherPayConfs?.elecAcctConfig?.signSuccessFlag === 'N') {
      //   otherPayConfs.elecAcctConfig = null;
      //   otherPayConfs.elecAcctConfigFlag = 'N';
      // }
      const businessPayConfig = {
        ...basePayConf,
        ...otherPayConf,
        // ...otherPayConfs,
        settlementConfig: { settleConfig, settleConfFlag },
        outFeeConfigList,
      };
      const businessPayConfigStr = JSON.stringify(businessPayConfig);
      resData.businessPayConfig = this.splitConfigStrFormat(businessPayConfigStr);
      // 总部的权限配置存在
      if (resData?.permissionPayConf) {
        const { basePayConf, otherPayConf, settleConfig } = resData.permissionPayConf;
        const permissionBusinessPayConfig = {
          ...basePayConf,
          ...otherPayConf,
          settlementConfig: { settleConfig },
        };
        const permissionBusinessPayConfigStr = JSON.stringify(permissionBusinessPayConfig);
        resData.permissionBusinessPayConfig = this.splitConfigStrFormat(permissionBusinessPayConfigStr);
      }
      return resData;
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

    // 表单校验
    validateForm() {
      this.validNode = {};
      // cardInfoConfRef
      if (this.$refs.cardInfoConfRef) {
        const cardInfoConfRef = this.$refs.cardInfoConfRef.validateForm();
        this.validNode['银行卡绑定'] = cardInfoConfRef;
      }
      // settleConfRef
      if (this.$refs.settleConfRef) {
        const settleConfRef = this.$refs.settleConfRef.validateForm();
        this.validNode['自动结算配置'] = settleConfRef;
      }
      // basePayConfigRef
      if (this.$refs.basePayConfigRef) {
        const basePayConfigRef = this.$refs.basePayConfigRef.validateForm();
        this.validNode = { ...this.validNode, ...basePayConfigRef };
      }
      // otherPayConfigRef
      if (this.$refs.otherPayConfigRef) {
        const otherPayConfigRef = this.$refs.otherPayConfigRef.validateForm();
        this.validNode = { ...this.validNode, ...otherPayConfigRef };
      }
      // permissionPayConfRef
      if (this.$refs.permissionPayConfRef) {
        const permissionPayConfRef = this.$refs.permissionPayConfRef.validateForm();
        this.validNode = { ...this.validNode, ...permissionPayConfRef };
      }
      // additionalBusiInfoRef
      if (this.$refs.additionalBusiInfoRef) {
        const additionalBusiInfoRef = this.$refs.additionalBusiInfoRef.validateForm();
        this.validNode = { ...this.validNode, ...additionalBusiInfoRef };
      }

      // otherMaterialsRef
      if (this.$refs.otherMaterialsRef) {
        this.validNode['其它材料'] = this.$refs.otherMaterialsRef.validateForm();
      }

      // serviceChargeConfigRef
      if (this.$refs.serviceChargeConfigRef) {
        this.validNode['手续费配置'] = this.$refs.serviceChargeConfigRef.validateForm();
      }

      // activationFeeCompRef
      if (this.$refs.activationFeeCompRef) {
        this.validNode['服务费用'] = this.$refs.activationFeeCompRef.validateForm();
      }
      return !Object.values(this.validNode).includes(false);
    },
    /**
     * @description:
     * @param {*} e
     * @return {*}
     */
    changeCardType(e) {
      this.$refs.otherPayConfigRef?.$refs?.outOrderFundsConfigRef?.updateCardType(e);
    },
    /**
     * 根据ID名称获取对应组件的静态数据
     * @param {String} moduleId
     * @param {Function} callBack
     */
    getModuleStaticeDataById(moduleId, callBack) {
      let moduleStaticeData = null;
      // 根据领域ID名称查找对应的组件
      const sphereModuleConfig = this.sphereModuleConfigs.find((item) => item.id === moduleId);
      // 找到对应的领域组件配置
      if (sphereModuleConfig) {
        const moduleRefs = this.getSphereModuleRefById(sphereModuleConfig.refName);
        // 找到对应的领域组件节点
        if (moduleRefs && moduleRefs.getFormData) {
          moduleStaticeData = moduleRefs.getFormData();
          // 获取到了数据
          if (moduleStaticeData) {
            moduleStaticeData = cloneDeep(moduleStaticeData);
          }
        }
      }
      // 全拷贝做数据隔离
      return callBack(moduleStaticeData);
    },
    /**
     * 根据refName获取对应的领域组件节点
     * @param {String} refName
     */
    getSphereModuleRefById(refName) {
      // 基础支付
      const basePayConfRefs = this.$refs?.basePayConfigRef?.$refs || {};
      // 其它支付
      const otherPayConfRefs = this.$refs?.otherPayConfigRef?.$refs || {};
      return basePayConfRefs[refName] || otherPayConfRefs[refName];
    },
    /**
     * 是否展示费率模板配置模块
     */
    showMerFeeRateConfigApply() {
      return !this.propsControlFlags.hideMerFeeRateConfigApplyModule && this.hasMerFeeRateConfigApplyList;
    },
    /**
     * 费率模板服务返回通知回调
     * @param  {Boolean} hasFeeRate
     */
    syncMerFeeRateDataBack(hasFeeRate) {
      this.hasMerFeeRateConfigApplyList = hasFeeRate;
    },
    /**
     * 同步费率模板操作
     * @param {Object} merFeeRateData
     */
    syncMerFeeRateApplyBack(merFeeRateData) {
      // 判断非空数据
      if (!isEmpty(merFeeRateData)) {
        const { basePayConf, otherPayConf, outFeeConfigList, settleConfFlag, settleConfig } = merFeeRateData;
        // 结算状态
        this.businessInfo.settleConfFlag = settleConfFlag || 'Y';
        this.settleConfFlag = settleConfFlag || 'Y';
        this.businessInfo.settleConfig = settleConfig;
        // 基础支付
        this.businessInfo.basePayConf = defaultsDeep(basePayConf, merDefaultForm.basePayConf);
        // 其它支付
        this.businessInfo.otherPayConf = defaultsDeep(otherPayConf, merDefaultForm.otherPayConf);
        // 手续费信息
        this.businessInfo.outFeeConfigList = outFeeConfigList;

        this.propsControlFlags.wechatPayPreAuthFlag = basePayConf?.wechatPayConfig?.wechatPayPreAuthFlag || '';
        this.propsControlFlags.alipayPreAuthFlag = basePayConf?.alipayConfig?.alipayPreAuthFlag || '';
        this.propsControlFlags.preAuthorization = basePayConf?.bankcardPaymentConf?.preAuthorization || '';
        this.propsControlFlags.balancePayConfigFlag = otherPayConf?.balancePayConfigFlag || '';
        this.propsControlFlags.splitConfigFlag = otherPayConf?.splitConfigFlag || '';
        // 是否显示微信支付宝防断链商户号数
        this.showWxPreventOpenCount = this.$SYS_ID === '2' && basePayConf?.wechatPayConfig?.preventOpenCount;
        // 是否显示微信支付宝防断链商户号数
        this.showAliPreventOpenCount = this.$SYS_ID === '2' && basePayConf?.alipayConfig?.preventOpenCount;

        // 同步通知上级
        this.$emit('syncFeeRateTemplateCallBack', merFeeRateData);
      }
    },
    /**
     * 同步通知各业务开关状态
     * @param {*} BusinessFlag
     */
    syncBusinessFlag(BusinessFlag) {
      // 自定义各领域模块开关同步数据key
      const syncBusinessData = {
        sphereModuleId: '_spherePayModuleFlag_',
        sphereModuleData: BusinessFlag,
      };
      // 同步到进件主页面
      this.$emit('syncSphereModuleChange', syncBusinessData);
    },
  },
};
</script>
<style lang="scss" scoped>
.normal-form-item {
  margin-bottom: 0;
}

.business-form {
  margin-top: 24px;
}

.anchor-wrapper {
  position: fixed;
  z-index: 999;
  top: 200px;
  right: 24px;
  width: 184px;
  background: rgba(255, 255, 255, 1);
  border-radius: 12px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
  opacity: 1;
  transform: translate(0, -50%);
}
</style>
