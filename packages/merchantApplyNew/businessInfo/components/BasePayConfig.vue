<template>
  <component :is="containerNodeName" header="基础支付配置" data-section="基础支付配置" data-ismain>
    <el-form :model="form" :disabled="disabled">
      <template v-for="item in switchList">
        <normal-form-item v-if="showConfigMap[item.prop]" :key="item.prop" :prop="item.prop" class="wrapper-form-item">
          <el-checkbox
            v-model="form[item.prop]"
            true-label="Y"
            false-label="N"
            @click.native="(e) => selectedChange(e, item.prop)"
          >
            {{ item.label }}
          </el-checkbox>
        </normal-form-item>
      </template>
    </el-form>
    <el-collapse v-model="checkList">
      <!-- 微信支付配置 -->
      <common-collapse-item
        v-if="form.wechatPayConfigFlag === 'Y' && showConfigMap['wechatPayConfigFlag']"
        head-title="微信支付配置"
        head-bg-color="grey"
        data-section="微信支付配置"
        name="wechatPayConfigFlag"
      >
        <div slot="header" class="item-header-slot">
          <div class="header-txt">
            微信支付配置
            <el-tooltip :offset="8" effect="light" popper-class="normal-tooltips" placement="top-start">
              <div slot="content">
                反扫支付：用户展示微信钱包内的“刷卡条码/二维码”给商户系统扫描后直接完成支付的模式<br />公众号支付：用户在微信中打开商户的H5页面,商户在H5页面通过调用微信支付提供的JSAPI接口调起微信支付模块来完成支付。<br />小程序支付：小程序支付是专门被定义使用在小程序中的支付产品。目前在小程序中能且只能使用小程序支付的方式来唤起微信支付。
              </div>
              <span class="switch-tooltip"><svg-icon icon-class="question" /></span>
            </el-tooltip>
          </div>
        </div>
        <TransWechatConfig
          ref="weChatPayConfigRef"
          :config-data="form.wechatPayConfig"
          :disabled="disabled"
          :base-info="baseInfo"
          :props-sketch-type="propsSketchType"
          :props-control-flags.sync="propsControlFlags"
          :is-edit="isEdit"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :event-bus="EventBus"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :show-prevent-open-count="showWxPreventOpenCount"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>

      <!-- 支付宝支付配置 -->
      <common-collapse-item
        v-if="form.alipayConfigFlag === 'Y' && showConfigMap['alipayConfigFlag']"
        head-title="支付宝支付配置"
        head-bg-color="grey"
        data-section="支付宝支付配置"
        name="alipayConfigFlag"
      >
        <div slot="header" class="item-header-slot">
          <div class="header-txt"> 支付宝支付配置</div>
        </div>
        <TransAliConfig
          ref="aliPayConfigRef"
          :config-data="form.alipayConfig"
          :disabled="disabled"
          :base-info="baseInfo"
          :props-sketch-type="propsSketchType"
          :props-control-flags.sync="propsControlFlags"
          :is-edit="isEdit"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          :show-prevent-open-count="showAliPreventOpenCount"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- POS刷卡支付配置 -->
      <common-collapse-item
        v-if="form.bankcardPaymentConfigFlag === 'Y' && showConfigMap['bankcardPaymentConfigFlag']"
        head-title="POS刷卡支付配置"
        head-bg-color="grey"
        data-section="POS刷卡支付配置"
        name="bankcardPaymentConfigFlag"
      >
        <TransPosCardConfig
          ref="bankcardPaymentConfRef"
          :config-data="form.bankcardPaymentConf"
          :cust-type="custType"
          :exit-flag="exitFlag"
          :card-type="cardType"
          :disabled="disabled"
          :props-control-flags.sync="propsControlFlags"
          :base-info="baseInfo"
          :props-sketch-type="propsSketchType"
          :props-pos-card-payment-conf.sync="propsPosCardPaymentConf"
          :is-edit="isEdit"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :event-bus="EventBus"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
      <!-- 银联二维码支付配置 -->
      <common-collapse-item
        v-if="form.unionPayQrPaymentConfigFlag === 'Y' && showConfigMap['unionPayQrPaymentConfigFlag']"
        head-title="银联二维码支付配置"
        head-bg-color="grey"
        data-section="银联二维码支付配置"
        name="unionPayQrPaymentConfigFlag"
      >
        <TransUnionCodeConfig
          ref="unionPayQrPaymentConfRef"
          :config-data="form.unionPayQrPaymentConf"
          :cust-type="custType"
          :disabled="disabled"
          :base-info="baseInfo"
          :channel-floor-fee-config-list="channelFloorFeeConfigList"
          :allow-mer-rate-low-sign-flag="allowMerRateLowSignFlag()"
          :props-pos-card-open-flag="form.bankcardPaymentConfigFlag"
          :props-pos-card-payment-conf.sync="propsPosCardPaymentConf"
          :exit-flag="exitFlag"
          :card-type="cardType"
          :is-edit="isEdit"
          :props-control-flags.sync="propsControlFlags"
          :props-sketch-type="propsSketchType"
          :event-bus="EventBus"
          :prop-channel-huifu-id="channel_huifu_id"
          @getModuleStaticeDataById="getModuleStaticeDataById"
        />
      </common-collapse-item>
    </el-collapse>
  </component>
</template>
<script>
// import { mapGetters, mapMutations } from 'vuex';
import CommonCard from '@/components/CommonCard.vue';
import AliPayConfig from './AliPayConfig.vue';
import WeChatPayConfig from './WeChatPayConfig.vue';
import PosCardPaymentConfig from './PosCardPaymentConfig.vue';
import UnionpayQrcodePayementConfig from './UnionpayQrcodePayementConfig.vue';
import CommonCollapseItem from '@/components/Common/CollapseItem';
import merDefaultForm from '@/config/default-form/merchant.js';
import { cloneDeep, defaultsDeep, isEmpty } from 'lodash-es';
import { EventBus } from '@/utils/comm'; // 组件ref列表

// 组件ref列表
const refList = {
  aliPayConfigRef: '支付宝支付配置',
  weChatPayConfigRef: '微信支付配置',
  unionPayQrPaymentConfRef: '银联二维码支付配置',
  bankcardPaymentConfRef: 'POS刷卡支付配置',
};

export default {
  name: 'BasePayConfig',
  components: {
    CommonCard,
    AliPayConfig,
    WeChatPayConfig,
    PosCardPaymentConfig,
    UnionpayQrcodePayementConfig,
    CommonCollapseItem,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 商户类型
    custType: {
      type: String,
      default: '1',
    },
    // 退出地区标识
    exitAreaBusiness: {
      type: Array,
      default: () => [],
    },
    // 是否是退出地区
    exitFlag: {
      type: String,
      default: 'N',
    },
    // 银行账户类型
    cardType: {
      type: String,
      default: '',
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 是否使用CommonCard
    containerNodeName: {
      type: String,
      default: 'CommonCard',
    },
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], cardType: '', mcc: '', openLicenceF08: '', authorizationF15: '' }),
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    setSelectWxAli: {
      type: Boolean,
      default: false,
    },
    propsActiveName: {
      type: Array,
      default: () => [],
    },
    showWxPreventOpenCount: {
      type: Boolean,
      default: false,
    },
    showAliPreventOpenCount: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      EventBus: EventBus,
      form: { ...merDefaultForm.basePayConf },
      switchList: [
        {
          label: '微信支付配置',
          prop: 'wechatPayConfigFlag',
        },
        {
          label: '支付宝支付配置',
          prop: 'alipayConfigFlag',
        },
        {
          label: 'POS刷卡支付配置',
          prop: 'bankcardPaymentConfigFlag',
        },
        {
          label: '银联二维码支付配置',
          prop: 'unionPayQrPaymentConfigFlag',
        },
      ],
      defaultConfigData: {},
      checkList: [
        'wechatPayConfigFlag',
        'alipayConfigFlag',
        'unionPayQrPaymentConfigFlag',
        'bankcardPaymentConfigFlag',
      ],
      // pos刷卡的费率配置用来给银联配置同步用的
      propsPosCardPaymentConf: {
        debitFeeRate: '',
        debitFeeLimit: '',
        creditFeeRate: '',
      },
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
    // 配置显示判断
    showConfigMap() {
      // 存在上级渠道商信息
      if (this.channelDetail) {
        const {
          wechatpayFlag,
          alipayFlag,
          allowAlipayOnlineFlag,
          unionpayQrcodeFlag,
          unionpayBankcardFlag,
          allowUnionpayOnlineFlag,
        } = this.channelDetail;
        // 微信支付配置显示-根据上级渠道商权限及退出地区
        const wechatPayConfigFlag = wechatpayFlag === 'Y' && this.exitAreaBusiness.includes('W');
        // 支付宝支付配置显示-根据上级渠道商权限及退出地区
        const alipayConfigFlag =
          (alipayFlag === 'Y' || allowAlipayOnlineFlag === 'Y') && this.exitAreaBusiness.includes('A');
        this.defaultConfigData = {
          wechatPayConfigFlag,
          alipayConfigFlag,
          // 银联二维码支付配置显示-根据上级渠道商权限及退出地区
          unionPayQrPaymentConfigFlag:
            (unionpayQrcodeFlag === 'Y' || (allowUnionpayOnlineFlag === 'Y' && this.exitFlag !== 'Y')) &&
            this.exitAreaBusiness.includes('U'),
          // POS刷卡支付配置显示-根据上级渠道商权限、退出地区及商户类型为 企业商户
          bankcardPaymentConfigFlag:
            unionpayBankcardFlag === 'Y' &&
            this.exitAreaBusiness.includes('B') &&
            this.baseInfo.offlineSceneFlag === 'Y' &&
            this.baseInfo.custType === '1',
        };
        const unionPayQrPaymentConfigFlag =
          (unionpayQrcodeFlag === 'Y' || allowUnionpayOnlineFlag === 'Y') &&
          this.exitAreaBusiness.includes('U') &&
          (this.baseInfo.custType === '1' || (this.baseInfo.custType !== '1' && this.exitFlag !== 'Y'));
        return {
          wechatPayConfigFlag,
          alipayConfigFlag,
          // 银联二维码支付配置显示-根据上级渠道商权限及退出地区
          unionPayQrPaymentConfigFlag,
          // POS刷卡支付配置显示-根据上级渠道商权限、退出地区及商户类型为 企业商户
          bankcardPaymentConfigFlag:
            unionpayBankcardFlag === 'Y' &&
            this.exitAreaBusiness.includes('B') &&
            this.baseInfo.offlineSceneFlag === 'Y' &&
            this.baseInfo.custType === '1',
        };
      }
      return {};
    },
    //渠道商底价费率
    channelFloorFeeConfigList() {
      return this.channelDetail?.floorFeeConfigList || [];
    },
    // 开关项组成的计算属性
    flagConfig() {
      const { wechatPayConfigFlag, alipayConfigFlag, unionPayQrPaymentConfigFlag, bankcardPaymentConfigFlag } =
        this.form;
      return {
        wechatPayConfigFlag,
        alipayConfigFlag,
        unionPayQrPaymentConfigFlag,
        bankcardPaymentConfigFlag,
      };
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
        // 存在传入数据
        if (!isEmpty(newValue)) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form);
          this.form = Object.assign({}, newFormData);
          this.defaultConfigData = this.configData;
        }
      },
    },
    flagConfig: {
      immediate: true,
      deep: true,
      /**
       * 监听开关项组成的计算属性，同步给手续费抽屉使用
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // this.SET_SERVICE_CHARGE_FLAG(newValue);
       this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG',newValue)

        // 支付配置开关变化，更新anchor列表
        setTimeout(() => {
          this.$emit('refreshAnchor');
        }, 500);
      },
    },
    propsActiveName: {
      immediate: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //有值才更新
        if (newValue && newValue.length > 0) {
          this.checkList = newValue;
        }
      },
    },
    form: {
      deep: true,
      immediate: true,
      /** 模块开关
       * @param {Object} newValue
       */
      handler(newValue) {
        //
        if (!isEmpty(newValue)) {
          EventBus.$emit('businessBasePayFlagHandle', newValue);
          // 只回传开关状态到主控制
          const sphereModuleConfigs = cloneDeep(merDefaultForm.sphereModuleConfigs);
          const syncSphereFlag = {};
          sphereModuleConfigs.forEach((item) => {
            const { prop } = item;
            // 查找form对应值
            if (newValue[prop]) {
              syncSphereFlag[prop] = newValue[prop];
            }
          });
          this.$emit('syncBusinessFlag', syncSphereFlag);
        }
      },
    },
    // setSelectWxAli: {
    //   /** 模块开关
    //    * @param {Object} newValue
    //    */
    //   handler() {
    //     // 入驻时默认勾选(但是也要判断是否有权限，没权限不能勾选)
    //     if (!this.isEdit && this.showConfigMap) {
    //       const { wechatpayFlag, alipayFlag } = this.channelDetail;
    //       this.form.wechatPayConfigFlag = wechatpayFlag === 'Y' ? 'Y' : 'N';
    //       this.form.alipayConfigFlag = alipayFlag === 'Y' ? 'Y' : 'N';
    //     }
    //   },
    // },
  },
  beforeDestroy() {
    this.form = this.$options.data().form;
  },
  methods: {
    // ...mapMutations('config', ['SET_SERVICE_CHARGE_FLAG']),
    //是否允许商户费率低设
    allowMerRateLowSignFlag() {
      // 下级商户无低签
      if (this.channelDetail?.isSubMerchant) {
        return 'N';
      }
      return this.channelDetail?.allowMerRateLowSignFlag || 'N';
    },
    // 下级商户，微信需要校验
    getCheckStatus() {
      return this.channelDetail?.isSubMerchant;
    },
    // 获取基础支付数据
    // eslint-disable-next-line complexity
    getFormData() {
      this.switchList.forEach((item) => {
        //未显示基础支付配置项开关表示没有权限，需要将开关状态置为空
        if (!this.showConfigMap[item.prop]) {
          this.flagConfig[item.prop] = '';
          this.form[item.prop] = '';
        }
      });
      const resData = this.flagConfig;
      // 新增组件拆分json字段
      // resData.baseBusiConfJson = {
      //   wechatPayConfJson: '',
      // };
      for (const key in refList) {
        // 存在
        if (this.$refs[key]) {
          const formData = this.$refs[key].getFormData() || {};
          // 暂时隐藏拆分字段json
          // for (const key in formData) {
          //   // 存在组件拆分上送json数据
          //   if (key.includes('Json')) {
          //     resData.baseBusiConfJson[key] = formData[key] || '';
          //     delete formData[key];
          //   }
          // }
          Object.assign(resData, formData);
        } else {
          //支付开关配置不存在，表示没权限，需要清空配置
          switch (key) {
            case 'aliPayConfigRef':
              //支付宝支付配置开关不显示，清空对应的支付宝配置
              if (this.configData.alipayConfigFlag === 'Y' && resData.alipayConfigFlag === 'N') {
                Object.assign(resData, { alipayConfig: this.form.alipayConfig });
              } else {
                Object.assign(resData, { alipayConfig: null });
              }
              break;
            case 'weChatPayConfigRef':
              //微信支付配置开关未显示，清空对应的微信配置
              if (this.configData.wechatPayConfigFlag === 'Y' && resData.wechatPayConfigFlag === 'N') {
                Object.assign(resData, { wechatPayConfig: this.form.wechatPayConfig });
              } else {
                Object.assign(resData, { wechatPayConfig: null });
              }
              break;
            case 'unionPayQrPaymentConfRef':
              //银联二维码支付配置开关未显示，清空对应的银联二维码配置
              if (this.configData.unionPayQrPaymentConfigFlag === 'Y' && resData.unionPayQrPaymentConfigFlag === 'N') {
                const { unionPayQrPaymentOfflineFlag = '', unionPayQrPaymentOnlineFlag = '' } =
                  this.form.unionPayQrPaymentConf;
                //关闭线下支付开关
                // eslint-disable-next-line max-depth
                if (unionPayQrPaymentOfflineFlag === 'Y') {
                  this.form.unionPayQrPaymentConf.unionPayQrPaymentOfflineFlag = 'N';
                }
                //关闭线上支付开关
                // eslint-disable-next-line max-depth
                if (unionPayQrPaymentOnlineFlag === 'Y') {
                  this.form.unionPayQrPaymentConf.unionPayQrPaymentOnlineFlag = 'N';
                }
                // eslint-disable-next-line max-depth
                if (!this.form.unionPayQrPaymentConf.offlineRateInfo) {
                  delete this.form.unionPayQrPaymentConf.unionPayQrPaymentOfflineFlag;
                }
                // eslint-disable-next-line max-depth
                if (!this.form.unionPayQrPaymentConf.onlineRateInfo) {
                  delete this.form.unionPayQrPaymentConf.unionPayQrPaymentOnlineFlag;
                }
                Object.assign(resData, { unionPayQrPaymentConf: this.form.unionPayQrPaymentConf });
              } else {
                Object.assign(resData, { unionPayQrPaymentConf: null });
              }
              break;
            case 'bankcardPaymentConfRef':
              //POS刷卡支付配置开关未显示，清空对应的POS刷卡配置
              if (this.configData.bankcardPaymentConfigFlag === 'Y' && resData.bankcardPaymentConfigFlag === 'N') {
                Object.assign(resData, { bankcardPaymentConf: this.form.bankcardPaymentConf });
              } else {
                Object.assign(resData, { bankcardPaymentConf: null });
              }
              break;
            default:
              break;
          }
        }
      }
      // resData.baseBusiConfJson = JSON.stringify(resData.baseBusiConfJson);
      return {
        basePayConf: resData,
      };
    },

    // 校验
    validateForm() {
      const validate = {};
      for (const key in refList) {
        // 存在
        if (this.$refs[key]) {
          const flag = this.$refs[key]?.validateForm();
          validate[refList[key]] = flag;
        }
      }
      return validate;
    },

    /**
     * 选择框改变事件
     * @param {String} e
     * @param {String} prop
     */
    selectedChange(e, prop) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const syncVal = this.form[prop] === 'Y' ? 'N' : 'Y';
      //关闭功能
      if (syncVal === 'N') {
        this.$confirm('是否关闭当前功能?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.form[prop] = syncVal;
          })
          .catch(() => {
            this.form[prop] = 'Y';
            this.checkList = [prop];
          });
      } else {
        this.form[prop] = syncVal;
        this.checkList = [prop];
      }
    },
    /**
     * 根据ID名称获取对应组件的静态数据
     * @param {String} moduleId
     * @param {Function} callBack
     */
    getModuleStaticeDataById(moduleId, callBack) {
      this.$emit('getModuleStaticeDataById', moduleId, (staticData) => {
        callBack(staticData);
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.item-header-slot {
  display: flex;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;

  .slot-right {
    margin-left: auto;
    color: red;
  }

  .slot-left {
    flex: 1;
    padding-left: 10px;
    color: red;
  }
}
</style>
