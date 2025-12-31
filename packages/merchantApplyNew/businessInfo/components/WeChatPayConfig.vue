<template>
  <el-form ref="weChatPayConfigRef" :rules="rules" :model="form" :disabled="disabled">
    <template v-if="showPay('off')">
      <div class="subtitle">微信线下支付</div>
      <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
      <el-row>
        <el-col v-if="channelDetail.allowWechatpayOfflineMicroPayFlag === 'Y'">
          <normal-form-item label="开通微信线下反扫支付">
            <el-switch v-model="form.offlineScanPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item
            v-if="form.offlineScanPayFlag === 'Y'"
            label="微信线下反扫支付手续费率"
            prop="offlineScanPayRate"
          >
            <!-- onkeyup="value=value.replace(/[^\d.]/g,'')" -->
            <el-input
              v-model="form.offlineScanPayRate"
              placeholder="请输入微信线下反扫支付手续费率"
              type="text"
              maxlength="9"
              @input="handleInput($event, 'offlineScanPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col v-if="channelDetail.allowWechatpayOfflineJsapiPayFlag === 'Y'">
          <normal-form-item label="开通微信线下公众号支付">
            <el-switch v-model="form.offlineWoaPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item
            v-if="form.offlineWoaPayFlag === 'Y'"
            label="微信线下公众号支付手续费率"
            prop="offlineWoaPayRate"
          >
            <el-input
              v-model="form.offlineWoaPayRate"
              placeholder="请输入微信线下公众号支付手续费率"
              :disabled="form.offlineWoaCustomizeFeeRateFlag !== 'Y'"
              maxlength="9"
              @input="handleInput($event, 'offlineWoaPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
            <el-checkbox
              v-if="form.offlineScanPayFlag === 'Y'"
              v-model="form.offlineWoaCustomizeFeeRateFlag"
              :disabled="form.offlineWoaPayFlag !== 'Y'"
              true-label="Y"
              false-label="N"
            >
              自定义费率
            </el-checkbox>
          </normal-form-item>
        </el-col>
        <el-col v-if="channelDetail.allowWechatpayOfflineMiniappPayFlag === 'Y'">
          <normal-form-item label="开通微信线下小程序支付">
            <el-switch v-model="form.offlineMiniPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item
            v-if="form.offlineMiniPayFlag === 'Y'"
            label="微信线下小程序支付手续费率"
            prop="offlineMiniPayRate"
          >
            <el-input
              v-model="form.offlineMiniPayRate"
              placeholder="请输入微信线下小程序支付手续费率"
              :disabled="form.offlineMiniAppCustomizeFeeRateFlag !== 'Y'"
              maxlength="9"
              @input="handleInput($event, 'offlineMiniPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
            <el-checkbox
              v-if="form.offlineScanPayFlag === 'Y'"
              v-model="form.offlineMiniAppCustomizeFeeRateFlag"
              :disabled="form.offlineMiniPayFlag !== 'Y'"
              true-label="Y"
              false-label="N"
            >
              自定义费率
            </el-checkbox>
          </normal-form-item>
        </el-col>
      </el-row>
    </template>
    <template v-if="showPay('on')">
      <div class="subtitle">微信线上支付</div>
      <el-row>
        <el-col v-if="channelDetail.allowWechatpayOnlineJsapiPayFlag === 'Y'">
          <normal-form-item label="开通微信线上公众号支付">
            <el-switch v-model="form.onlineWoaPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item
            v-if="form.onlineWoaPayFlag === 'Y'"
            label="微信线上公众号支付手续费率"
            prop="onlineWoaPayRate"
          >
            <el-input
              v-model="form.onlineWoaPayRate"
              placeholder="请输入微信线上公众号支付手续费率"
              maxlength="9"
              @input="handleInput($event, 'onlineWoaPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col v-if="channelDetail.allowWechatpayOnlineMiniappPayFlag === 'Y'">
          <normal-form-item label="开通微信线上小程序支付">
            <el-switch v-model="form.onlineMiniPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item
            v-if="form.onlineMiniPayFlag === 'Y'"
            label="微信线上小程序支付手续费率"
            prop="onlineMiniPayRate"
          >
            <el-input
              v-model="form.onlineMiniPayRate"
              placeholder="请输入微信线上小程序支付手续费率"
              :disabled="form.onlineMiniAppCustomizeFeeRateFlag !== 'Y'"
              maxlength="9"
              @input="handleInput($event, 'onlineMiniPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
            <el-checkbox
              v-if="form.onlineWoaPayFlag === 'Y'"
              v-model="form.onlineMiniAppCustomizeFeeRateFlag"
              :disabled="form.onlineMiniPayFlag !== 'Y'"
              true-label="Y"
              false-label="N"
            >
              自定义费率
            </el-checkbox>
          </normal-form-item>
        </el-col>
        <el-col v-if="channelDetail.allowWechatpayOnlineMicroPayFlag === 'Y'">
          <normal-form-item label="开通微信线上反扫支付">
            <el-switch v-model="form.onlineScanPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item
            v-if="form.onlineScanPayFlag === 'Y'"
            label="微信线上反扫支付手续费率"
            prop="onlineScanPayRate"
          >
            <el-input
              v-model="form.onlineScanPayRate"
              placeholder="请输入微信线上反扫支付手续费率"
              :disabled="form.onlineScanCustomizeFeeRateFlag !== 'Y'"
              maxlength="9"
              @input="handleInput($event, 'onlineScanPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
            <el-checkbox
              v-if="form.onlineWoaPayFlag === 'Y'"
              v-model="form.onlineScanCustomizeFeeRateFlag"
              :disabled="form.onlineScanPayFlag !== 'Y'"
              true-label="Y"
              false-label="N"
            >
              自定义费率
            </el-checkbox>
          </normal-form-item>
        </el-col>
        <el-col v-if="channelDetail.allowWechatpayOnlineAppPayFlag === 'Y'">
          <normal-form-item label="开通微信APP支付">
            <el-switch v-model="form.onlineAppPayFlag" active-value="Y" inactive-value="N" />
          </normal-form-item>
          <normal-form-item v-if="form.onlineAppPayFlag === 'Y'" label="微信APP支付手续费率" prop="onlineAppPayRate">
            <el-input
              v-model="form.onlineAppPayRate"
              placeholder="请输入微信APP支付手续费率"
              :disabled="form.onlineAppCustomizeFeeRateFlag !== 'Y'"
              maxlength="9"
              @input="handleInput($event, 'onlineAppPayRate')"
            >
              <span slot="suffix">%</span>
            </el-input>
            <el-checkbox
              v-if="form.onlineWoaPayFlag === 'Y'"
              v-model="form.onlineAppCustomizeFeeRateFlag"
              :disabled="form.onlineAppPayFlag !== 'Y'"
              true-label="Y"
              false-label="N"
            >
              自定义费率
            </el-checkbox>
          </normal-form-item>
        </el-col>
      </el-row>
    </template>
    <div class="dashed-divider"></div>
    <el-row>
      <!-- 是否允许商户微信预授权开通 -->
      <el-col v-if="preAuthFlag">
        <normal-form-item :tooltip="getTips()" label="开通微信预授权">
          <el-switch
            v-model="form.wechatPayPreAuthFlag"
            active-value="Y"
            inactive-value="N"
            :disabled="weChatPreDisabled"
            @change="wechatPayPreAuthFlagChange"
          />
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="是否仅支持借记卡" prop="sustainDebit">
          <el-switch v-model="form.sustainDebit" active-value="1" inactive-value="0" />
        </normal-form-item>
      </el-col>
    </el-row>
    <!-- 微信保底手续费 -->
    <el-row>
      <el-col
        v-if="
          (form.offlineScanPayFlag === 'Y' ||
            form.offlineWoaPayFlag === 'Y' ||
            form.offlineMiniPayFlag === 'Y' ||
            form.onlineWoaPayFlag === 'Y' ||
            form.onlineMiniPayFlag === 'Y' ||
            form.onlineScanPayFlag === 'Y' ||
            form.onlineAppPayFlag === 'Y') &&
          channelDetail.wechatFeeMinAmtFlag === 'Y'
        "
      >
        <normal-form-item
          label="最低收取手续费"
          prop="feeMinAmt"
          tooltip="当交易实时计算费率小于配置的最低收取手续费时，该笔交易将会按照最低收取手续费的固定值收取。"
        >
          <el-input
            v-model.trim="form.feeMinAmt"
            placeholder="请输入微信最低收取手续费"
            oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');"
          >
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <!-- 手续费配置 -->
    <template v-if="!sourceName">
      <ServiceChargeBtn :active-names="['微信支付']" />
    </template>
  </el-form>
</template>

<script>
// import { mapGetters } from 'vuex';
import { validateFeeRate } from '@/utils/validate.js';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import merDefaultForm from '@/config/default-form/merchant.js';
import { queryHuifuMccListByBizType } from '@/api/bffcustmng/common';
import { EventBus, formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep, isEmpty } from 'lodash-es';

export default {
  name: 'WeChatPayConfig',
  components: {
    ServiceChargeBtn,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ entType: '', mcc: '', kycFlag: 'Y' }),
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    // 是否开启底价校验
    needFloorFeeCheck: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    /** 校验微信线下反扫手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOfflineScanPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.offlineScanPayRate, '微信线下反扫');
    };
    /** 校验微信线下公众号手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOfflineWoaPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.offlineWoaPayRate, '微信线下公众号');
    };
    /** 校验微信线下小程序手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOfflineMiniPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.offlineMiniPayRate, '微信线下小程序');
    };
    /** 校验微信线上公众号手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOnlineWoaPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.onlineWoaPayRate, '微信线上公众号');
    };
    /** 校验微信线上小程序手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOnlineMiniPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.onlineMiniPayRate, '微信线上小程序');
    };
    /** 校验微信线上小程序手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOnlineScanPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.onlineScanPayRate, '微信线上反扫');
    };
    /** 校验微信线上小程序手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOnlineAppPayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.onlineAppPayRate, '微信APP');
    };

    /** 校验微信保底手续费率
     * @param {String} newValue
     */
    var validateMinFeeAmt = (rule, value, callback) => {
      this.validMinfeeRate(value, callback, this.minFeeAmtVal, '微信保底');
    };
    return {
      syncState: false, // 数据同步状态
      form: {
        ...merDefaultForm.basePayConf.wechatPayConfig,
      },
      rules: {
        offlineScanPayRate: [
          { required: true, message: '请输入微信线下反扫手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOfflineScanPayRate, trigger: ['blur', 'change'] },
        ],
        offlineWoaPayRate: [
          { required: true, message: '请输入微信线下公众号手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOfflineWoaPayRate, trigger: ['blur', 'change'] },
        ],
        offlineMiniPayRate: [
          { required: true, message: '请输入微信线下小程序手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOfflineMiniPayRate, trigger: ['blur', 'change'] },
        ],
        onlineMiniPayRate: [
          { required: true, message: '请输入微信线上小程序手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOnlineMiniPayRate, trigger: ['blur', 'change'] },
        ],
        onlineWoaPayRate: [
          { required: true, message: '请输入微信线上公众号手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOnlineWoaPayRate, trigger: ['blur', 'change'] },
        ],
        onlineScanPayRate: [
          { required: true, message: '请输入微信线上反扫手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOnlineScanPayRate, trigger: ['blur', 'change'] },
        ],
        onlineAppPayRate: [
          { required: true, message: '请输入微信线上反扫手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOnlineAppPayRate, trigger: ['blur', 'change'] },
        ],
        feeMinAmt: [
          { required: true, message: '请输入微信最低收取手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateMinFeeAmt, trigger: ['blur', 'change'] },
        ],
      },
      weChatPreDisabled: true, // 微信线下微信预授权是否禁用
      tips: '预授权功能仅支持：7011-住宿服务、7512-汽车出租、7296-服装出租行业',
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //微信线下反扫底价
    offlineScanPayRate() {
      return this.getFeeRate('C03');
    },
    //微信线下公众号底价
    offlineWoaPayRate() {
      return this.getFeeRate('C04');
    },
    //微信线下小程序底价
    offlineMiniPayRate() {
      return this.getFeeRate('C05');
    },
    //微信线上小程序底价
    onlineMiniPayRate() {
      return this.getFeeRate('C07');
    },
    //微信线上公众号底价
    onlineWoaPayRate() {
      return this.getFeeRate('C06');
    },
    //微信线上反扫底价
    onlineScanPayRate() {
      return this.getFeeRate('C23');
    },
    //微信app底价
    onlineAppPayRate() {
      return this.getFeeRate('C30');
    },
    //判断是否所有的业务都没开通
    errorTip() {
      const {
        offlineScanPayFlag,
        offlineWoaPayFlag,
        offlineMiniPayFlag,
        onlineScanPayFlag,
        onlineWoaPayFlag,
        onlineMiniPayFlag,
        onlineAppPayFlag,
      } = this.form;
      const flagList = [
        offlineScanPayFlag,
        offlineWoaPayFlag,
        offlineMiniPayFlag,
        onlineScanPayFlag,
        onlineWoaPayFlag,
        onlineMiniPayFlag,
        onlineAppPayFlag,
      ];
      //判断是否所有的微信支付都未开启
      if (!flagList.includes('Y')) {
        return '您已选择开通微信支付，请至少开启一种支付方式';
      }
      return '';
    },
    // 是否是非kyc老商户做变更不区分线上、线下场景，不区分MCC。仅开关。老客户如果开通预授权，默认回显，支持再提交
    isNotKycFlagEdit() {
      const { propsControlFlags, isEdit } = this;
      return propsControlFlags?.kycFlag !== 'Y' && isEdit;
    },
    // 预授权开关是否显示
    preAuthFlag() {
      const { channelDetail, baseInfo } = this;
      const flag = channelDetail?.allowWechatpayPreAuthFlag === 'Y';
      // 非kyc老商户变更或者商户控台权限配置
      if (this.isNotKycFlagEdit || this.sourceName) {
        this.weChatPreDisabled = false;
        return flag;
      }
      return flag && baseInfo?.offlineSceneFlag === 'Y' && baseInfo?.custType === '1';
    },
    // 保底手续费校验
    minFeeAmtVal() {
      return this.getMinFeeRate();
    },
  },
  watch: {
    'configData': {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 存在传入数据
        if (!isEmpty(newValue)) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, [
              'offlineMiniPayRate',
              'offlineScanPayRate',
              'offlineWoaPayRate',
              'onlineMiniPayRate',
              'onlineScanPayRate',
              'onlineWoaPayRate',
              'onlineAppPayRate',
              'feeMinAmt',
            ]);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = { ...this.form, ...newValue };
          }
        }
      },
    },
    'form.offlineWoaPayFlag': {
      /** 监听微信线下公众号开通标记
       * @param {String} newValue
       */
      handler: function (newValue) {
        //微信线下公众号支付开通，微信线下反扫支付未开通或渠道商不允许开通微信线下反扫支付，微信线下公众号支付需要自定义费率
        if (
          newValue === 'Y' &&
          (this.form.offlineScanPayFlag !== 'Y' || this.channelDetail.allowWechatpayOfflineMicroPayFlag !== 'Y')
        ) {
          this.form.offlineWoaCustomizeFeeRateFlag = 'Y';
          // 默认跟微信线下反扫费率一致
        } else if (
          newValue === 'Y' &&
          this.form.offlineScanPayFlag === 'Y' &&
          this.form.offlineWoaCustomizeFeeRateFlag !== 'Y'
        ) {
          this.form.offlineWoaPayRate = this.form.offlineScanPayRate;
          // 关闭初始值置为空
        }
        // else if (newValue === 'N') {
        //   this.form.offlineWoaPayRate = '';
        // }
      },
    },
    'form.offlineMiniPayFlag': {
      /** 监听微信线下小程序开通标记
       * @param {String} newValue
       */
      handler: function (newValue) {
        //微信线下公众号支付开通，微信线下反扫支付未开通或渠道商不允许开通微信线下反扫支付，微信线下公众号支付需要自定义费率
        if (
          newValue === 'Y' &&
          (this.form.offlineScanPayFlag !== 'Y' || this.channelDetail.allowWechatpayOfflineMicroPayFlag !== 'Y')
        ) {
          this.form.offlineMiniAppCustomizeFeeRateFlag = 'Y';
          // 默认跟微信线下反扫费率一致
        } else if (
          newValue === 'Y' &&
          this.form.offlineScanPayFlag === 'Y' &&
          this.form.offlineMiniAppCustomizeFeeRateFlag !== 'Y'
        ) {
          this.form.offlineMiniPayRate = this.form.offlineScanPayRate;
          // 关闭初始值置为空
        }
        // else if (newValue === 'N') {
        //   this.form.offlineMiniPayRate = '';
        // }
      },
    },
    'form.onlineMiniPayFlag': {
      /** 监听微信线上小程序开通标记，微信线上公众号开通标记关闭时默认自定义费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        //微信线上小程序支付开通，微信线上公众号支付未开通或渠道商不允许开通微信线上公众号支付，微信线上小程序支付需要自定义费率
        if (
          newValue === 'Y' &&
          (this.form.onlineWoaPayFlag !== 'Y' || this.channelDetail.allowWechatpayOnlineJsapiPayFlag !== 'Y')
        ) {
          this.form.onlineMiniAppCustomizeFeeRateFlag = 'Y';
          // 默认跟微信线上公众号费率一致
        } else if (
          newValue === 'Y' &&
          this.form.onlineWoaPayFlag === 'Y' &&
          this.form.onlineMiniAppCustomizeFeeRateFlag !== 'Y'
        ) {
          this.form.onlineMiniPayRate = this.form.onlineWoaPayRate;
          // 关闭初始值置为空
        }
        // else if (newValue === 'N') {
        //   this.form.onlineMiniPayRate = '';
        // }
      },
    },
    'form.onlineScanPayFlag': {
      /** 监听微信线上反扫开通标记，微信线上公众号开通标记关闭时默认自定义费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        //微信线上反扫支付开通，微信线上公众号支付未开通或渠道商不允许开通微信线上公众号支付，微信线上反扫支付需要自定义费率
        if (
          newValue === 'Y' &&
          (this.form.onlineWoaPayFlag !== 'Y' || this.channelDetail.allowWechatpayOnlineJsapiPayFlag !== 'Y')
        ) {
          this.form.onlineScanCustomizeFeeRateFlag = 'Y';
          // 默认跟微信线上公众号费率一致
        } else if (
          newValue === 'Y' &&
          this.form.onlineWoaPayFlag === 'Y' &&
          this.form.onlineScanCustomizeFeeRateFlag !== 'Y'
        ) {
          this.form.onlineScanPayRate = this.form.onlineWoaPayRate;
          // 关闭初始值置为空
        }
        // else if (newValue === 'N') {
        //   this.form.onlineScanPayRate = '';
        // }
      },
    },
    'form.onlineAppPayFlag': {
      /** 监听微信app开通标记，微信线上公众号开通标记关闭时默认自定义费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        //微信app支付开通，微信线上公众号支付未开通或渠道商不允许开通微信线上公众号支付，微信app支付需要自定义费率
        if (
          newValue === 'Y' &&
          (this.form.onlineWoaPayFlag !== 'Y' || this.channelDetail.allowWechatpayOnlineJsapiPayFlag !== 'Y')
        ) {
          this.form.onlineAppCustomizeFeeRateFlag = 'Y';
          // 默认跟微信线上公众号费率一致
        } else if (
          newValue === 'Y' &&
          this.form.onlineWoaPayFlag === 'Y' &&
          this.form.onlineAppCustomizeFeeRateFlag !== 'Y'
        ) {
          this.form.onlineAppPayRate = this.form.onlineWoaPayRate;
        }
      },
    },
    'form.offlineScanPayRate': {
      /** 监听微信线下反扫支付费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        const { offlineWoaCustomizeFeeRateFlag = 'N', offlineMiniAppCustomizeFeeRateFlag = 'N' } = this.form;
        // 微信线下公众号支付手续费率没有自定义，同步微信线下反扫支付费率
        if (newValue && offlineWoaCustomizeFeeRateFlag === 'N') {
          this.form.offlineWoaPayRate = newValue;
        }
        // 微信线下小程序支付手续费率没有自定义，同步微信线下反扫支付费率
        if (newValue && offlineMiniAppCustomizeFeeRateFlag === 'N') {
          this.form.offlineMiniPayRate = newValue;
        }
      },
    },
    'form.onlineWoaPayRate': {
      /** 监听微信线上公众号支付费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        const {
          onlineMiniAppCustomizeFeeRateFlag = 'N',
          onlineScanCustomizeFeeRateFlag = 'N',
          onlineAppCustomizeFeeRateFlag = 'N',
        } = this.form;
        // 微信线上公众号支付手续费率，同步微信线上小程序支付费率
        if (newValue && onlineMiniAppCustomizeFeeRateFlag === 'N') {
          this.form.onlineMiniPayRate = newValue;
        }
        // 微信线上公众号支付手续费率，微信线上反扫手续费率
        if (newValue && onlineScanCustomizeFeeRateFlag === 'N') {
          this.form.onlineScanPayRate = newValue;
        }
        // 微信app
        if (newValue && onlineAppCustomizeFeeRateFlag === 'N') {
          this.form.onlineAppPayRate = newValue;
        }
      },
    },
    'form.offlineScanPayFlag': {
      /** 监听微信线下反扫支付费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        const { offlineWoaPayRate, offlineScanPayRate, offlineMiniPayRate } = this.form;
        //
        if (!this.isEdit && newValue === 'Y') {
          //
          if (this.channelDetail.allowWechatpayOfflineJsapiPayFlag === 'Y') {
            this.form.offlineWoaPayFlag = 'Y';
            this.form.offlineWoaCustomizeFeeRateFlag = 'N';
            //如果微信线下公众号支付手续费率有值而且不等于微信线下反扫支付费率，打开自定义费率开关
            if (offlineWoaPayRate && offlineWoaPayRate !== offlineScanPayRate) {
              this.form.offlineWoaCustomizeFeeRateFlag = 'Y';
            }
          }
          //
          if (this.channelDetail.allowWechatpayOfflineMiniappPayFlag === 'Y') {
            this.form.offlineMiniPayFlag = 'Y';
            this.form.offlineMiniAppCustomizeFeeRateFlag = 'N';
            //如果微信线下公众号支付手续费率有值而且不等于微信线下反扫支付费率，打开自定义费率开关
            if (offlineMiniPayRate && offlineMiniPayRate !== offlineScanPayRate) {
              this.form.offlineMiniAppCustomizeFeeRateFlag = 'Y';
            }
          }
          //
        } else if (newValue === 'N') {
          //关闭微信线下反扫支付，不清空微信线下公众号支付和微信线下小程序支付手续费率
          // this.form.offlineWoaPayRate = '';
          // this.form.offlineMiniPayRate = '';
          this.form.offlineWoaCustomizeFeeRateFlag = 'Y';
          this.form.offlineMiniAppCustomizeFeeRateFlag = 'Y';
        }
      },
    },
    'form.onlineWoaPayFlag': {
      /** 监听微信线上公众号支付费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        const { onlineWoaPayRate, onlineMiniPayRate, onlineScanPayRate, onlineAppPayRate } = this.form;
        //
        if (!this.isEdit && newValue === 'Y') {
          //
          if (this.channelDetail.allowWechatpayOnlineMiniappPayFlag === 'Y') {
            this.form.onlineMiniPayFlag = 'Y';
            this.form.onlineMiniAppCustomizeFeeRateFlag = 'N';
            //如果微信线上小程序支付有值而且不等于微信线上公众号支付费率，勾选自定义费率开关
            if (onlineMiniPayRate && onlineMiniPayRate !== onlineWoaPayRate) {
              this.form.onlineMiniAppCustomizeFeeRateFlag = 'Y';
            }
          }
          //
          if (this.channelDetail.allowWechatpayOnlineMicroPayFlag === 'Y') {
            this.form.onlineScanPayFlag = 'Y';
            this.form.onlineScanCustomizeFeeRateFlag = 'N';
            //如果微信线上反扫支付有值而且不等于微信线上公众号支付费率，勾选自定义费率开关
            if (onlineScanPayRate && onlineScanPayRate !== onlineWoaPayRate) {
              this.form.onlineScanCustomizeFeeRateFlag = 'Y';
            }
          }
          //
          if (this.channelDetail.allowWechatpayOnlineAppPayFlag === 'Y') {
            this.form.onlineAppPayFlag = 'Y';
            this.form.onlineAppCustomizeFeeRateFlag = 'N';
            //如果微信线上反扫支付有值而且不等于微信线上公众号支付费率，勾选自定义费率开关
            if (onlineAppPayRate && onlineAppPayRate !== onlineWoaPayRate) {
              this.form.onlineAppCustomizeFeeRateFlag = 'Y';
            }
          }
          //
        } else if (newValue === 'N') {
          //关闭微信线上公众号支付，不清空微信线上小程序支付和微信线上反扫支付手续费率
          // this.form.onlineMiniPayRate = '';
          // this.form.onlineScanPayRate = '';
          this.form.onlineMiniAppCustomizeFeeRateFlag = 'Y';
          this.form.onlineScanCustomizeFeeRateFlag = 'Y';
          this.form.onlineAppCustomizeFeeRateFlag = 'Y';
        }
      },
    },
    'form.offlineWoaCustomizeFeeRateFlag': {
      /** 监听微信线下公众号支付手续费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        // 同步费率
        if (newValue === 'N') {
          this.form.offlineWoaPayRate = this.form.offlineScanPayFlag === 'Y' ? this.form.offlineScanPayRate : '';
        }
      },
    },
    'form.offlineMiniAppCustomizeFeeRateFlag': {
      /** 监听微信线下小程序支付手续费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        // 同步费率
        if (newValue === 'N') {
          this.form.offlineMiniPayRate = this.form.offlineScanPayFlag === 'Y' ? this.form.offlineScanPayRate : '';
        }
      },
    },
    'form.onlineMiniAppCustomizeFeeRateFlag': {
      /** 监听微信线上小程序支付手续费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        // 同步费率
        if (newValue === 'N') {
          this.form.onlineMiniPayRate = this.form.onlineWoaPayFlag === 'Y' ? this.form.onlineWoaPayRate : '';
        }
      },
    },
    'form.onlineScanCustomizeFeeRateFlag': {
      /** 监听微信线上反扫支付手续费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        // 同步费率
        if (newValue === 'N') {
          this.form.onlineScanPayRate = this.form.onlineWoaPayFlag === 'Y' ? this.form.onlineWoaPayRate : '';
        }
      },
    },
    'form.onlineAppCustomizeFeeRateFlag': {
      /** 监听微信APP支付手续费率
       * @param {String} newValue
       */
      handler: function (newValue) {
        // 同步费率
        if (newValue === 'N') {
          this.form.onlineAppPayRate = this.form.onlineWoaPayFlag === 'Y' ? this.form.onlineWoaPayRate : '';
        }
      },
    },
    'baseInfo': {
      /** 基础信息判断微信预授权是否禁用
       * @param {Object} newValue
       */
      handler(newValue) {
        //预设商户，根据propsControlFlags判断微信预授权是否禁用
        //非kyc老商户做变更不区分线上、线下场景，不区分MCC。仅开关。老客户如果开通预授权，默认回显，支持再提交
        if (this.propsSketchType === 'A12' || this.isNotKycFlagEdit) {
          return;
        }
        const { offlineSceneFlag, custType, entBaseInfo = {}, indvBaseInfo = {} } = newValue;
        // 微信线下
        if (offlineSceneFlag === 'Y') {
          const mcc = custType === '1' ? entBaseInfo?.businessInfo?.mcc : indvBaseInfo?.businessInfo?.mcc;
          // const entType = entBaseInfo?.businessInfo?.entType;
          // 当商户场景【微信线下】时，显示微信预授权功能。当微信线下经营场所所属行业命中”7011-住宿服务、7512-汽车出租、7296-服装出租”时，允许开通。反之禁用。
          // const mccList = ['7011', '7512', '7296'];
          //企业商户必须先选公司类型再校验MCC,产品要求写死私营3写死
          if (custType === '1') {
            this.getMccList(mcc);
          }
          //小微商户不校验公司类型，直接校验MCC
          if (custType === '2') {
            this.getMccList(mcc);
          }
        }
      },
      deep: true,
      immediate: true,
    },
    //预设商户选择公司类型和MCC，判断微信预授权是否禁用
    'propsControlFlags': {
      /** 基础信息判断微信预授权是否禁用
       * @param {Object} newValue
       */
      handler(newValue) {
        const { mcc, entType, offlineSceneFlag, custType, wechatPayPreAuthFlag } = newValue;
        //如果不是变更或者详情，才修改预授权开关
        if (!this.isEdit && !this.disabled && wechatPayPreAuthFlag) {
          this.form.wechatPayPreAuthFlag = wechatPayPreAuthFlag;
        }
        //不是预设商户，根据baseInfo判断微信预授权是否禁用
        if (this.propsSketchType !== 'A12') {
          return;
        }
        //mcc未选择，或者商户场景为微信线上时，不显示微信预授权功能
        if (!mcc || offlineSceneFlag !== 'Y') {
          this.weChatPreDisabled = true;
          return;
        }
        // 当商户场景【微信线下】时，显示微信预授权功能。当微信线下经营场所所属行业命中”7011-住宿服务、7512-汽车出租、7296-服装出租”时，允许开通。反之禁用。
        //企业商户必须先选公司类型再校验MCC
        if (custType === '1' && entType) {
          this.getMccList(mcc);
        }
        //小微商户不校验公司类型，直接校验MCC
        if (custType === '2') {
          this.getMccList(mcc);
        }
      },
      deep: true,
      immediate: true,
    },
    'form': {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 非同步状态
        if (!this.syncState) {
          const syncDataResult = {
            name: 'wechatPayConfig',
            value: newValue,
          };
          // 业务配置修改时，则同步到权限数据模块
          if (!this.sourceName) {
            EventBus.$emit('businessBasePayHandle', syncDataResult);
          }
        }
        this.syncState = false;
      },
    },
  },
  methods: {
    /**
     * 获取预授权提示文案
     */
    getTips() {
      let showTips = this.tips;
      //
      if (this.sourceName) {
        showTips = '';
      }
      return showTips;
    },
    /**
     * @description: 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type) {
      this.form[type] = formatFeeRate(val, 100);
    },
    /**
     * 获取mcc List
     * @param {String}  businessType 微信线上微信线下类型：online-微信线上，offline-微信线下，all-微信线上微信线下（不传查全部）
     * @param {String}  custType 商户类型：1:企业 2:个人
     * @param {String}  mcc 经营信息里边选的mccCode
     * @param {String}  entType 公司类型，企业商户必填，1-政府机构 2-国营企业 3-私营企业 4-外资企业 5-个体工商户 6：其他组织 7-事业单位
     */
    async getMccList(mcc) {
      const { data } = await queryHuifuMccListByBizType({ bizType: 'WECHAT_PRE_AUTH' });
      const mccList = data.resultList || [];
      let tips = '预授权功能仅支持：';
      mccList.forEach((mcc) => {
        const { mccCode, mccName } = mcc;
        tips += `${mccCode}-${mccName}、`;
      });
      this.tips = tips;
      // mcc
      if (mcc && !this.sourceName) {
        this.weChatPreDisabled = !tips.includes(mcc);
      }
    },
    /**
     * 微信线上/微信线下模块是否展示
     * @param {string} type on微信线上，off微信线下
     */
    showPay(type) {
      const {
        // 是否允许商户开通微信线下反扫支付
        allowWechatpayOfflineMicroPayFlag,
        // 是否允许商户开通微信线下公众号支付
        allowWechatpayOfflineJsapiPayFlag,
        // 是否允许商户开通微信线下小程序支付
        allowWechatpayOfflineMiniappPayFlag,
        // 是否允许商户开通微信线上反扫支付
        allowWechatpayOnlineMicroPayFlag,
        // 是否允许商户开通微信线上公众号支付
        allowWechatpayOnlineJsapiPayFlag,
        // 是否允许商户开通微信线上小程序支付
        allowWechatpayOnlineMiniappPayFlag,
      } = this.channelDetail;
      //
      if (type === 'off') {
        return [
          allowWechatpayOfflineMicroPayFlag,
          allowWechatpayOfflineJsapiPayFlag,
          allowWechatpayOfflineMiniappPayFlag,
        ].includes('Y');
      }
      return [
        allowWechatpayOnlineMicroPayFlag,
        allowWechatpayOnlineJsapiPayFlag,
        allowWechatpayOnlineMiniappPayFlag,
      ].includes('Y');
    },
    // 校验
    validateForm() {
      let flag = false;
      this.$refs.weChatPayConfigRef.validate((valid) => {
        flag = Boolean(valid);
      });
      //判断是否所有的微信支付都未开启
      if (this.errorTip) {
        return false;
      }
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const {
        // 是否允许商户开通微信线下反扫支付
        allowWechatpayOfflineMicroPayFlag,
        // 是否允许商户开通微信线下公众号支付
        allowWechatpayOfflineJsapiPayFlag,
        // 是否允许商户开通微信线下小程序支付
        allowWechatpayOfflineMiniappPayFlag,
        // 是否允许商户开通微信线上反扫支付
        allowWechatpayOnlineMicroPayFlag,
        // 是否允许商户开通微信线上公众号支付
        allowWechatpayOnlineJsapiPayFlag,
        // 是否允许商户开通微信线上小程序支付
        allowWechatpayOnlineMiniappPayFlag,
        allowWechatpayOnlineAppPayFlag,
      } = this.channelDetail;
      const {
        offlineScanPayFlag,
        offlineWoaPayFlag,
        offlineMiniPayFlag,
        onlineScanPayFlag,
        onlineWoaPayFlag,
        onlineMiniPayFlag,
        onlineAppPayFlag,
      } = this.form;
      //如果渠道商不允许商户配置某个支付，对应的开关字段传null或者空字符串
      this.form.offlineScanPayFlag = allowWechatpayOfflineMicroPayFlag === 'Y' ? offlineScanPayFlag : '';
      this.form.offlineWoaPayFlag = allowWechatpayOfflineJsapiPayFlag === 'Y' ? offlineWoaPayFlag : '';
      this.form.offlineMiniPayFlag = allowWechatpayOfflineMiniappPayFlag === 'Y' ? offlineMiniPayFlag : '';
      this.form.onlineScanPayFlag = allowWechatpayOnlineMicroPayFlag === 'Y' ? onlineScanPayFlag : '';
      this.form.onlineWoaPayFlag = allowWechatpayOnlineJsapiPayFlag === 'Y' ? onlineWoaPayFlag : '';
      this.form.onlineMiniPayFlag = allowWechatpayOnlineMiniappPayFlag === 'Y' ? onlineMiniPayFlag : '';
      this.form.onlineAppPayFlag = allowWechatpayOnlineAppPayFlag === 'Y' ? onlineAppPayFlag : '';
      return {
        wechatPayConfig: this.form,
      };
    },
    /**
     * 微信预授权开关变化
     * @param {string} e Y开庭，N关闭
     */
    wechatPayPreAuthFlagChange(e) {
      this.propsControlFlags.wechatPayPreAuthFlag = e;
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate, feeType) {
      let validMsg = feeType + '支付手续费率不能低于渠道商底价' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '支付手续费率不能低于上级配置价格' + feeRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '支付手续费率不能低于商户业务价格' + feeRate + '%';
      }
      // 是否强制开启底价校验
      if (this.needFloorFeeCheck) {
        // 低于底价
        if (Number(value) < feeRate) {
          callback(new Error(validMsg));
          return;
        }
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      // if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
      //   callback(new Error(feeType + '支付手续费率不能低于渠道商底价' + feeRate + '%'));
      //   //费率为100
      // } else
      if (Number(value) > 100) {
        callback(new Error(feeType + '支付手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验保底费率
     * @param {string} value
     * @param {string} feeRate
     */
    validMinfeeRate(value, callback, feeRate, feeType) {
      let validMsg = feeType + '支付手续费率不能低于渠道商底价' + feeRate + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '支付手续费率不能低于上级配置价格' + feeRate + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '支付手续费率不能低于商户业务价格' + feeRate + '元';
      }
      // 不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType) {
      //从底价费率列表获取
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === feeType);
      const { rate = '' } = configItem?.feeFormulaDescDetail || {};
      return rate;
    },
    /**
     * 获取保底手续费
     * @description:
     * @return {*} rate
     */
    getMinFeeRate() {
      let returnMinAmt = 0;
      const feeTypes = ['C03', 'C04', 'C05', 'C06', 'C07', 'C23'];
      for (let i = 0; i < this.channelFloorFeeConfigList.length; i++) {
        const item = this.channelFloorFeeConfigList[i];
        //
        if (feeTypes.includes(item.busiType)) {
          //
          if (item?.feeFormulaDescDetail?.floorAmt) {
            returnMinAmt = item.feeFormulaDescDetail.floorAmt;
            break;
          }
        }
      }
      return returnMinAmt;
    },
  },
};
</script>
<style lang="scss" scoped>
.subtitle {
  margin-bottom: 24px;
  font-size: 16px;
  font-weight: bold;
}

.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}
</style>
