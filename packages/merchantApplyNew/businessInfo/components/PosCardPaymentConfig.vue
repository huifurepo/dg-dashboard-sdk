<template>
  <div>
    <el-form
      ref="posCardPaymentConfigFormRef"
      :rules="posCardPaymentConfigFormRules"
      :model="form"
      label-position="top"
      :disabled="disabled"
    >
      <!-- <p class="rate-desc">费率区间0-1000元（包含1000元）交易费率配置</p> -->
      <p class="rate-desc">交易费率配置</p>
      <el-row :gutter="24">
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="POS刷卡支付借记卡手续费率" prop="debitFeeRate">
            <el-input
              v-model="form.debitFeeRate"
              placeholder="请输入POS刷卡支付借记卡手续费率"
              maxlength="9"
              @input="handleInput($event, 'debitFeeRate', 100)"
            >
              <span slot="suffix">%</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="POS刷卡支付借记卡手续费封顶值" prop="debitFeeLimit">
            <el-input
              v-model="form.debitFeeLimit"
              placeholder="请输入POS刷卡支付借记卡手续费封顶值"
              maxlength="9"
              @input="handleInput($event, 'debitFeeLimit', 100000)"
              ><span slot="suffix">元</span></el-input
            >
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="POS刷卡支付贷记卡手续费率" prop="creditFeeRate">
            <el-input
              v-model="form.creditFeeRate"
              placeholder="请输入POS刷卡支付贷记卡手续费率"
              maxlength="6"
              @input="handleInput($event, 'creditFeeRate', 100)"
              ><span slot="suffix">%</span></el-input
            >
          </normal-form-item>
        </el-col>
      </el-row>
      <template v-if="unionpayFlashFlag === 'Y'">
        <div class="dashed-divider"></div>
        <el-row>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <div class="switch-box">
              <span class="label">开通云闪付</span>
              <el-switch v-model="form.isOpenCloudFlag" inactive-value="N" active-value="Y"></el-switch>
              同POS刷卡费率
            </div>
          </el-col>
        </el-row>
      </template>
      <!--      <template v-if="unionpayFlashFlag === 'Y' && form.isOpenCloudFlag === 'Y'">-->
      <template v-if="false">
        <p class="rate-desc">费率区间0-1000元（包含1000元）交易费率配置</p>
        <el-row :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="云闪付借记卡手续费率" prop="cloudDebitFeeRateDown">
              <el-input
                v-model="form.cloudDebitFeeRateDown"
                placeholder="请输入云闪付借记卡手续费率"
                maxlength="6"
                @input="handleInput($event, 'cloudDebitFeeRateDown', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="云闪付借记卡手续费封顶值" prop="cloudDebitFeeLimitDown">
              <el-input
                v-model="form.cloudDebitFeeLimitDown"
                placeholder="请输入云闪付借记卡手续费封顶值"
                maxlength="9"
                @input="handleInput($event, 'cloudDebitFeeLimitDown', 100000)"
                ><span slot="suffix">元</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="云闪付贷记卡手续费率" prop="cloudCreditFeeRateDown">
              <el-input
                v-model="form.cloudCreditFeeRateDown"
                placeholder="请输入云闪付贷记卡手续费率"
                maxlength="6"
                @input="handleInput($event, 'cloudCreditFeeRateDown', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
        </el-row>
        <p class="rate-desc">
          费率区间1000元以上（不包含1000元）交易费率配置，与POS刷卡支付费率一致。
          <el-checkbox v-model="cloudDebitFeeRateUpDisabled" style="margin-left: 8px" :disabled="disabled"
            >同银行卡费率
          </el-checkbox>
        </p>
        <el-row :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="云闪付借记卡手续费率" prop="cloudDebitFeeRateUp">
              <el-input
                v-model="form.cloudDebitFeeRateUp"
                placeholder="请输入云闪付借记卡手续费率"
                maxlength="6"
                :disabled="cloudDebitFeeRateUpDisabled"
                @input="handleInput($event, 'cloudDebitFeeRateUp', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="云闪付借记卡手续费封顶值" prop="cloudDebitFeeLimitUp">
              <el-input
                v-model="form.cloudDebitFeeLimitUp"
                placeholder="请输入云闪付借记卡手续费封顶值"
                maxlength="9"
                :disabled="cloudDebitFeeRateUpDisabled"
                @input="handleInput($event, 'cloudDebitFeeLimitUp', 100000)"
                ><span slot="suffix">元</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="云闪付贷记卡手续费率" prop="cloudCreditFeeRateUp">
              <el-input
                v-model="form.cloudCreditFeeRateUp"
                placeholder="请输入云闪付贷记卡手续费率"
                maxlength="6"
                :disabled="cloudDebitFeeRateUpDisabled"
                @input="handleInput($event, 'cloudCreditFeeRateUp', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
        </el-row>
      </template>
    </el-form>
    <div v-if="(isNeedAddCorporateBankInfo && propsSketchType !== 'A12') || isShowSettleAuth">
      <div class="rate-desc switch-box">
        {{ custType === '1' ? '补充材料' : '补充材料' }}
        <el-tooltip
          :offset="8"
          effect="light"
          content="当注册地址或经营地址为如下地区时此字段为必填；涉及地区：浙江,
海南,重庆,河南,江苏,宁波市,黑龙江,吉林,湖南,贵州,陕西,湖北。"
          popper-class="normal-tooltips"
          placement="top-start"
        >
          <span class="switch-tooltip"><svg-icon icon-class="question" /></span>
        </el-tooltip>
      </div>
      <div style="display: flex">
        <pos-card-payment-config-sup-materials
          v-if="isNeedAddCorporateBankInfo && propsSketchType !== 'A12'"
          ref="posOpenlicenceRef"
          style="margin-right: 24px"
          :config-data="form.openLicenceF08"
          :disabled="disabled"
          :props-control-flags.sync="propsControlFlags"
          :is-edit="isEdit"
        ></pos-card-payment-config-sup-materials>
        <pos-card-payment-config-settle-auth
          v-if="isShowSettleAuth"
          ref="settleAuthRef"
          style="margin-left: 24px"
          :config-data="form.authorizationF15"
          :disabled="disabled"
          :props-control-flags.sync="propsControlFlags"
          :is-edit="isEdit"
          :exit-flag="exitFlag"
        ></pos-card-payment-config-settle-auth>
      </div>
    </div>
    <template v-if="!sourceName">
      <div class="dashed-divider"></div>
      <el-row>
        <el-col v-if="preAuthFlag" :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <div class="switch-box">
            <span class="label"
              >开通POS刷卡预授权<el-tooltip
                :offset="8"
                effect="light"
                :content="tips"
                popper-class="normal-tooltips"
                placement="top-start"
              >
                <span class="switch-tooltip"><svg-icon icon-class="question" /></span> </el-tooltip
            ></span>
            <el-switch
              v-model="form.preAuthorization"
              inactive-value="N"
              active-value="Y"
              :disabled="posPreAuthorizationDisabled"
              @change="preAuthorizationChange"
            ></el-switch>
          </div>
        </el-col>
      </el-row>
      <ServiceChargeBtn :active-names="['POS刷卡支付']" />
    </template>
  </div>
</template>

<script>
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import PosCardPaymentConfigSupMaterials from './PosCardPaymentConfigSupMaterials.vue';
import PosCardPaymentConfigSettleAuth from './PosCardPaymentConfigSettleAuth.vue';
import merDefaultForm from '@/config/default-form/merchant';
import { queryHuifuMccListByBizType } from '@/api/bffcustmng/common';
import { EventBus, formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep } from 'lodash-es';
// import { mapGetters } from 'vuex';

export default {
  name: 'PosCardPaymentConfig',
  components: { ServiceChargeBtn, PosCardPaymentConfigSupMaterials, PosCardPaymentConfigSettleAuth },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    propsFeeRateVisible: {
      type: Boolean,
      default: false,
    },
    exitFlag: {
      type: String,
      default: 'N',
    },

    custType: {
      type: String,
      default: '',
    },
    cardType: {
      type: String,
      default: '',
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        cardType: '',
        openLicenceF08: '',
        authorizationF15: '',
        kycFlag: 'Y',
      }),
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
    propsPosCardPaymentConf: {
      type: Object,
      default: () => {
        return { debitFeeRate: '', debitFeeLimit: '', creditFeeRate: '' };
      },
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    /** 校验POS刷卡支付借记卡手续费率
     * @param {String} newValue
     */
    var validateFloorFeeDebitFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.debitFeeRate, 'POS刷卡支付借记卡');
    };
    /** 校验POS刷卡支付借记卡手续费封顶值
     * @param {String} newValue
     */
    var validateFloorFeeDebitTopAmt = (rule, value, callback) => {
      const { topAmt } = this.debitFeeRate;
      this.validTopAmt(value, callback, topAmt, 'POS刷卡支付借记卡');
    };
    /** 校验POS刷卡支付贷记卡手续费率
     * @param {String} newValue
     */
    var validateFlooFeeCreditFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.creditFeeRate, 'POS刷卡支付贷记卡');
    };
    /** 校验云闪付支付借记卡手续费率（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeCloudDebitFeeRateUp = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.cloudDebitFeeRateUp, '云闪付借记卡');
    };
    /** 校验云闪付支付借记卡手续费封顶值（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeCloudDebitTopAmtUp = (rule, value, callback) => {
      const { topAmt } = this.cloudDebitFeeRateUp;
      this.validTopAmt(value, callback, topAmt, '云闪付借记卡');
    };
    /** 校验云闪付支付贷记卡手续费率（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeCloudCreditFeeRateUp = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.cloudCreditFeeRateUp, '云闪付贷记卡');
    };
    return {
      syncState: false, // 数据同步状态
      // 银联二维码配置
      form: {
        ...merDefaultForm.basePayConf.bankcardPaymentConf,
        openLicenceF08: '',
        authorizationF15: '',
      },
      merBankcardPaymentConfigFormRules: [],
      posCardPaymentConfigFormRules: {
        debitFeeRate: [
          { required: true, message: '请输入借记卡手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeDebitFeeRate, trigger: ['blur', 'change'] },
        ],
        debitFeeLimit: [
          { required: true, message: '请输入借记卡手续费封顶值', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeDebitTopAmt, trigger: ['blur', 'change'] },
        ],
        creditFeeRate: [
          { required: true, message: '请输入贷记卡手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFlooFeeCreditFeeRate, trigger: ['blur', 'change'] },
        ],
        cloudDebitFeeRateUp: [
          { required: true, message: '请输入借记卡手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeCloudDebitFeeRateUp, trigger: ['blur', 'change'] },
        ],
        cloudDebitFeeLimitUp: [
          { required: true, message: '请输入借记卡手续费封顶值', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeCloudDebitTopAmtUp, trigger: ['blur', 'change'] },
        ],
        cloudCreditFeeRateUp: [
          { required: true, message: '请输入贷记卡手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeCloudCreditFeeRateUp, trigger: ['blur', 'change'] },
        ],
      },
      posPreAuthorizationDisabled: true,
      tips: '预授权功能仅支持：7011-住宿服务、7512-汽车出租、7296-服装出租行业、8061-民营医院、8050-医疗护理和看护服务',
      cloudDebitFeeRateUpDisabled: true,
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 判断是否需要补充对公材料
    isNeedAddCorporateBankInfo: function () {
      const { custType, exitFlag, propsControlFlags, baseInfo } = this;
      // 编辑状态下初始状态为开通时不需要补充材料
      if (this.isEdit && baseInfo?.basePayConf?.bankcardPaymentConfigFlag === 'Y') {
        return false;
      }
      // 企业 & 退出地区 & 对私结算 & 开通POS刷卡：需要补充对公材料
      let judgeCardType = false;
      // 变更的时候拿不到卡信息不校验卡类型
      if (this.isEdit) {
        judgeCardType = true;
      } else {
        judgeCardType = ['1', '2'].includes(propsControlFlags?.cardType);
      }
      // cardType 0:对公结算 1:对私法人结算 2:对私非法人结算
      if (custType === '1' && judgeCardType && exitFlag === 'Y') {
        // 对私法人或对私非法人结算若企业类型是个体工商户时不需要补充
        if (baseInfo.entBaseInfo?.businessInfo?.entType === '5') {
          return false;
        }
        return true;
      }
      return false;
    },
    // 判断退出地区的对私非法人，且不是A13-客户旅程H5入驻展示授权函
    isShowSettleAuth() {
      return this.propsControlFlags?.cardType === '2' && this.exitFlag === 'Y' && this.propsSketchType !== 'A13';
    },
    // 是否是合利宝入网
    isHelibao() {
      const { custType, exitFlag } = this;
      // 合利宝入网指：注册或经营地址一退出地区&& 企业用户 && 开通银行卡功能
      if (custType === '1' && exitFlag === 'Y') {
        return true;
      }
      return false;
    },
    //借记卡费率区间渠道商底价配置
    debitFeeRate() {
      return this.getFeeRate('A01', 'debit', 'up');
    },
    //贷记卡费率区间渠道商底价配置
    creditFeeRate() {
      return this.getFeeRate('A01', 'credit', 'up');
    },
    //云闪付借记卡费率区间0-1000渠道商底价配置
    cloudDebitFeeRateDown() {
      return this.getFeeRate('A02', 'debit', 'down');
    },
    //云闪付贷记卡费率区间0-1000渠道商底价配置
    cloudCreditFeeRateDown() {
      return this.getFeeRate('A02', 'credit', 'down');
    },
    //云闪付借记卡费率区间大于1000渠道商底价配置
    cloudDebitFeeRateUp() {
      return this.getFeeRate('A02', 'debit', 'up');
    },
    //云闪付贷记卡费率区间大于1000渠道商底价配置
    cloudCreditFeeRateUp() {
      return this.getFeeRate('A02', 'credit', 'up');
    },
    // 是否是非kyc老商户做变更不区分线上、线下场景，不区分MCC。仅开关。老客户如果开通预授权，默认回显，支持再提交
    isNotKycFlagEdit() {
      const { propsControlFlags, isEdit } = this;
      return propsControlFlags?.kycFlag !== 'Y' && isEdit;
    },
    // 预授权开关是否显示
    preAuthFlag() {
      const { baseInfo } = this;
      // 非kyc老商户变更
      if (this.isNotKycFlagEdit) {
        this.posPreAuthorizationDisabled = false;
        return true;
      }
      return baseInfo?.offlineSceneFlag === 'Y' && baseInfo?.custType === '1';
    },
    // 云闪付开关
    unionpayFlashFlag() {
      return this.channelDetail?.unionpayFlashFlag;
    },
  },
  watch: {
    configData: {
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 监听值存在
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, [
              'debitFeeRate',
              'debitFeeLimit',
              'creditFeeRate',
              'cloudDebitFeeLimitDown',
              'cloudCreditFeeRateDown',
              'cloudDebitFeeRateUp',
              'cloudDebitFeeLimitUp',
              'cloudCreditFeeRateUp',
              'cloudDebitFeeRateDown',
            ]);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = { ...this.form, ...newValue };
            const { isOpenCloudFlag } = this.form;
            //云闪付开通
            if (isOpenCloudFlag === 'Y') {
              this.posCardPaymentConfigFormRules.cloudDebitFeeRateDown = [
                { required: true, message: '请输入云闪付借记卡手续费率', trigger: ['blur', 'change'] },
                { validator: validateFeeRate, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    this.validfeeRate(value, callback, this.cloudDebitFeeRateDown, '云闪付借记卡');
                  },
                  trigger: ['blur', 'change'],
                },
              ];
              this.posCardPaymentConfigFormRules.cloudDebitFeeLimitDown = [
                { required: true, message: '请输入云闪付借记卡手续费封顶值', trigger: ['blur', 'change'] },
                { validator: validateFeeAmount, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    const { topAmt } = this.cloudDebitFeeRateDown;
                    this.validTopAmt(value, callback, topAmt, '云闪付借记卡');
                  },
                  trigger: ['blur', 'change'],
                },
              ];
              this.posCardPaymentConfigFormRules.cloudCreditFeeRateDown = [
                { required: true, message: '请输入云闪付贷记卡手续费率', trigger: ['blur', 'change'] },
                { validator: validateFeeRate, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    this.validfeeRate(value, callback, this.cloudCreditFeeRateDown, '云闪付贷记卡');
                  },
                  trigger: ['blur', 'change'],
                },
              ];
            }
          }

          // 判断用户是否手动解除了同银行卡费率
          const {
            debitFeeRate,
            debitFeeLimit,
            creditFeeRate,
            cloudDebitFeeRateUp,
            cloudDebitFeeLimitUp,
            cloudCreditFeeRateUp,
          } = this.form;
          const cloudBankFeeRate = String(String(debitFeeRate) + debitFeeLimit) + creditFeeRate;
          const syncCloudBankFeeRate =
            String(String(cloudDebitFeeRateUp) + cloudDebitFeeLimitUp) + cloudCreditFeeRateUp;
          // 两不相同，则用户手动解除了同银行卡费率
          if (cloudBankFeeRate !== syncCloudBankFeeRate) {
            this.cloudDebitFeeRateUpDisabled = false;
          }
        }
      },
      immediate: true,
    },
    baseInfo: {
      /**
       * 监听传入经营信息
       * @param {Object} newValue
       */
      handler(newValue) {
        // 监听值存在
        if (newValue) {
          //预设商户，根据propsControlFlags判断POS刷卡预授权是否禁用
          //非kyc老商户做变更不区分线上、线下场景，不区分MCC。仅开关。老客户如果开通预授权，默认回显，支持再提交
          if (this.propsSketchType === 'A12' || this.isNotKycFlagEdit) {
            return;
          }
          const { offlineSceneFlag, custType, entBaseInfo = {}, indvBaseInfo = {} } = newValue;
          // 线下
          if (offlineSceneFlag === 'Y') {
            const mcc = custType === '1' ? entBaseInfo?.businessInfo?.mcc : indvBaseInfo?.businessInfo?.mcc;
            // const entType = entBaseInfo?.businessInfo?.entType;
            // 当商户场景【线下】时，显示pos刷卡预授权功能。当线下经营场所所属行业命中”7011-住宿服务、7512-汽车出租、7296-服装出租”时，允许开通。反之禁用。
            //企业商户必须先选公司类型再校验MCC,产品要求写死私营3写死
            if (custType === '1') {
              this.getMccList(mcc);
            }
            //小微商户不校验公司类型，直接校验MCC
            if (custType === '2') {
              this.getMccList(mcc);
            }
          }
        }
      },
      immediate: true,
      deep: true,
    },
    /**
     * 监听bankcardPaymentConfig.switchState
     * @param {Object} newValue 更新的值
     */
    // 'form.switchState'(newValue) {
    //   // pos刷卡支付关闭
    //   if (newValue === '0') {
    //     this.form.debitFeeRate = '';
    //     this.form.debitFeeLimit = '';
    //     this.form.creditFeeRate = '';
    //   }
    // },
    /**
     * 监听bankcardPaymentConfig.isOpenCloudFlag
     * @param {Object} newValue 更新的值
     */
    'form.isOpenCloudFlag'(newValue) {
      // 开通云闪付
      if (newValue === 'Y') {
        this.posCardPaymentConfigFormRules.cloudDebitFeeRateDown = [
          { required: true, message: '请输入云闪付借记卡手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              this.validfeeRate(value, callback, this.cloudDebitFeeRateDown, '云闪付借记卡');
            },
            trigger: ['blur', 'change'],
          },
        ];
        this.posCardPaymentConfigFormRules.cloudDebitFeeLimitDown = [
          { required: true, message: '请输入云闪付借记卡手续费封顶值', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              const { topAmt } = this.cloudDebitFeeRateDown;
              this.validTopAmt(value, callback, topAmt, '云闪付借记卡');
            },
            trigger: ['blur', 'change'],
          },
        ];
        this.posCardPaymentConfigFormRules.cloudCreditFeeRateDown = [
          { required: true, message: '请输入云闪付贷记卡手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              this.validfeeRate(value, callback, this.cloudCreditFeeRateDown, '云闪付贷记卡');
            },
            trigger: ['blur', 'change'],
          },
        ];
        //同银行卡费率勾选
        if (this.cloudDebitFeeRateUpDisabled) {
          this.form.cloudDebitFeeRateUp = this.form.debitFeeRate;
          this.form.cloudDebitFeeLimitUp = this.form.debitFeeLimit;
          this.form.cloudCreditFeeRateUp = this.form.creditFeeRate;
        }
      }
      // 测试说不清空
      // else {
      //   this.form.cloudDebitFeeRateDown = '';
      //   this.form.cloudDebitFeeLimitDown = '';
      //   this.form.cloudCreditFeeRateDown = '';
      //   this.form.cloudDebitFeeRateUp = '';
      //   this.form.cloudDebitFeeLimitUp = '';
      //   this.form.cloudCreditFeeRateUp = '';
      // }
    },
    //预设商户选择公司类型和MCC，判断POS刷卡预授权是否禁用
    propsControlFlags: {
      /** 基础信息判断POS刷卡预授权是否禁用
       * @param {Object} newValue
       */
      handler(newValue) {
        const { mcc, entType, offlineSceneFlag, custType, preAuthorization, openLicenceF08, authorizationF15 } =
          newValue;
        //如果不是变更或者详情，才修改预授权开关
        if (!this.isEdit && !this.disabled) {
          this.form.preAuthorization = preAuthorization;
        }
        this.form.openLicenceF08 = openLicenceF08;
        this.form.authorizationF15 = authorizationF15;
        //不是预设商户，根据baseInfo判断POS刷卡预授权是否禁用
        if (this.propsSketchType !== 'A12') {
          return;
        }

        //mcc未选择，或者商户场景为线上时，不显示POS刷卡预授权功能
        if (!mcc || offlineSceneFlag !== 'Y') {
          this.posPreAuthorizationDisabled = true;
          return;
        }
        // 当商户场景【线下】时，显示POS刷卡预授权功能。当线下经营场所所属行业命中”7011-住宿服务、7512-汽车出租、7296-服装出租”时，允许开通。反之禁用。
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
    'form.debitFeeRate': {
      /** 1000以上费率同步给银联二维码
       * @param {Object} newValue
       */
      handler(newValue) {
        //勾选了同银行卡费率按钮云闪付费率才同步
        if (this.cloudDebitFeeRateUpDisabled && this.form.isOpenCloudFlag === 'Y') {
          this.form.cloudDebitFeeRateUp = newValue;
        }
        // 借记卡费率
        this.propsPosCardPaymentConf.debitFeeRate = newValue;
      },
      immediate: true,
    },
    'form.debitFeeLimit': {
      /** 1000以上费率同步给银联二维码
       * @param {Object} newValue
       */
      handler(newValue) {
        //勾选了同银行卡费率按钮云闪付费率才同步
        if (this.cloudDebitFeeRateUpDisabled && this.form.isOpenCloudFlag === 'Y') {
          this.form.cloudDebitFeeLimitUp = newValue;
        }
        // 借记卡费率封顶值
        this.propsPosCardPaymentConf.debitFeeLimit = newValue;
      },
      immediate: true,
    },
    'form.creditFeeRate': {
      /** 1000以上费率同步给银联二维码
       * @param {Object} newValue
       */
      handler(newValue) {
        //勾选了同银行卡费率按钮云闪付费率才同步
        if (this.cloudDebitFeeRateUpDisabled && this.form.isOpenCloudFlag === 'Y') {
          this.form.cloudCreditFeeRateUp = newValue;
        }
        // 贷记卡费率
        this.propsPosCardPaymentConf.creditFeeRate = newValue;
      },
      immediate: true,
    },
    cloudDebitFeeRateUpDisabled: {
      // eslint-disable-next-line @fone/func-annotation
      handler: function (newValue) {
        //
        if (newValue) {
          this.form.cloudDebitFeeRateUp = this.form.debitFeeRate;
          // eslint-disable-next-line @fone/duplicate
          this.form.cloudDebitFeeLimitUp = this.form.debitFeeLimit;
          // eslint-disable-next-line @fone/duplicate
          this.form.cloudCreditFeeRateUp = this.form.creditFeeRate;
        }
      },
    },
    form: {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 非正在通知同步时同步
        if (!this.syncState) {
          const syncDataResult = {
            name: 'bankcardPaymentConf',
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
     * @description: 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type, max) {
      this.form[type] = formatFeeRate(val, max);
    },
    /**
     * 获取mcc List
     * @param {String}  mcc 经营信息里边选的mccCode
     */
    async getMccList(mcc) {
      const { data } = await queryHuifuMccListByBizType({ bizType: 'UNION_PRE_AUTH' });
      const mccList = data.resultList || [];
      let tips = '预授权功能仅支持：';
      mccList.forEach((mcc) => {
        const { mccCode, mccName } = mcc;
        tips += `${mccCode}-${mccName}、`;
      });
      this.tips = tips;
      // mcc
      if (mcc) {
        this.posPreAuthorizationDisabled = !tips.includes(mcc);
      }
    },
    // 手续费配置
    handleServiceChargeConfig() {
      this.$emit('update:propsFeeRateVisible', true);
    },
    // 表单验证
    validateForm() {
      let posCardPaymentConfigFormRefFlag = false;
      this.$refs.posCardPaymentConfigFormRef.validate((valid) => {
        posCardPaymentConfigFormRefFlag = valid;
      });
      // 企业 & 退出地区 & 对私结算 & 开通POS刷卡：需要补充对公材料
      // 此处判断逻辑待完善
      if (this.isNeedAddCorporateBankInfo) {
        const posOpenlicenceRefFlag = this.$refs.posOpenlicenceRef.validateForm();
        return posCardPaymentConfigFormRefFlag && posOpenlicenceRefFlag;
      }
      // 此处判断逻辑待完善
      if (this.isShowSettleAuth) {
        const settleAuthRefFlag = this.$refs.settleAuthRef.validateForm();
        return settleAuthRefFlag;
      }
      return posCardPaymentConfigFormRefFlag;
    },
    // 获取表单数据
    getFormData() {
      let openLicenceF08 = '';
      let authorizationF15 = '';
      const bankcardPaymentConf = { ...this.form };
      const newData = { bankcardPaymentConf: { ...bankcardPaymentConf } };
      // 需要补充材料
      if (this.isNeedAddCorporateBankInfo) {
        openLicenceF08 = this.$refs?.posOpenlicenceRef?.getFormData() || '';
        newData.openLicenceF08 = openLicenceF08;
        // 接口要求不需要此字段时不能传addCorporateBankInfo这个字段
      } else {
        delete newData.openLicenceF08;
      }
      // 判断授权函
      if (this.isShowSettleAuth) {
        authorizationF15 = this.$refs?.settleAuthRef?.getFormData() || '';
        newData.authorizationF15 = authorizationF15;
      } else {
        delete newData.authorizationF15;
      }
      return newData;
    },
    //POS刷卡预授权开关变化
    preAuthorizationChange() {
      this.propsControlFlags.preAuthorization = this.form.preAuthorization;
    },
    /**
     *获取渠道商底价
     *@param {string} cardType 卡类型，'debit' 或 'credit'
     *@param {string} range 费率区间，'up' 或 'down'
     *@returns {object|string} 返回费率配置对象或空字符串
     */
    getFeeRate(busiType, cardType, range) {
      //POS云闪付支付
      if (busiType === 'A02') {
        const ladderFeeRateList = this.getRateConfig(busiType, cardType);
        const rate = range === 'down' ? ladderFeeRateList[0]?.rate : ladderFeeRateList[1]?.rate;
        const topAmt = range === 'down' ? ladderFeeRateList[0]?.topAmt : ladderFeeRateList[1]?.topAmt;
        return { rate, topAmt };
      }
      // 获取POS刷卡费率配置和POS云闪付支付费率配置
      const rateConfig1 = this.getRateConfig(busiType, cardType);
      const ladderFeeRateListA02 = this.getRateConfig('A02', cardType);

      // 获取POS刷卡支付和云闪付支付费率配置中最小的费率,0-1000
      if (range === 'down') {
        const rateConfig2 = ladderFeeRateListA02[0];
        return { rate: this.getMaxRate(rateConfig1, rateConfig2), topAmt: this.getMaxTopAmt(rateConfig1, rateConfig2) };
      }
      // 获取POS刷卡支付和云闪付支付费率配置中最小的费率,大于1000
      if (range === 'up') {
        // pos刷卡不比较两个费率值
        if (busiType === 'A01') {
          return rateConfig1;
        }
        const rateConfig2 = ladderFeeRateListA02[1];
        return {
          rate: this.getMaxRate(rateConfig1, rateConfig2),
          topAmt: this.getMaxTopAmt(rateConfig1, rateConfig2),
        };
      }
      // 未匹配到费率区间，返回空字符串
      return {};
    },

    /**
     *获取费率配置列表
     *@param {string} busiType 业务类型，'B02' 或 'B03'
     *@param {string} cardType 卡类型，'debit' 或 'credit'
     *@returns {array} 返回费率配置列表
     */
    getRateConfig(busiType, cardType) {
      // 根据业务类型获取费率配置项
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === busiType);
      // 获取借记卡和贷记卡的费率配置详情
      const { debitFeeFormulaDescDetail, creditFeeFormulaDescDetail } = configItem || {};
      // 根据卡类型获取对应的费率列表
      const ladderFeeRateList =
        cardType === 'credit'
          ? creditFeeFormulaDescDetail?.ladderFeeRateList
          : debitFeeFormulaDescDetail?.ladderFeeRateList;
      const detail = cardType === 'credit' ? creditFeeFormulaDescDetail : debitFeeFormulaDescDetail;
      return ladderFeeRateList && ladderFeeRateList.length ? ladderFeeRateList : detail || [];
    },
    /**获取两个费率配置中最大的费率
     *@param {object} rateConfig1 费率配置1对象
     *@param {object} rateConfig2 费率配置2对象
     *@returns {string} 返回两个费率中最大的费率
     */
    getMaxRate(rateConfig1, rateConfig2) {
      const { rate: rate1 = '' } = rateConfig1 || {};
      const { rate: rate2 = '' } = rateConfig2 || {};
      return rate1 > rate2 ? rate1 : rate2;
    },
    /**获取两个费率配置中最大的封顶值
     *@param {object} rateConfig1 费率配置1对象
     *@param {object} rateConfig2 费率配置2对象
     *@returns {string} 返回两个费率中最大的费率
     */
    getMaxTopAmt(rateConfig1, rateConfig2) {
      const { topAmt: topAmt1 = '' } = rateConfig1 || {};
      const { topAmt: topAmt2 = '' } = rateConfig2 || {};
      return topAmt1 > topAmt2 ? topAmt1 : topAmt2;
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate, feeType) {
      const { rate } = feeRate;
      let validMsg = feeType + '手续费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '手续费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '手续费率不能低于商户业务价格' + rate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验封顶值
     * @param {string} value
     * @param {string} topAmt
     */
    validTopAmt(value, callback, topAmt, feeType) {
      let validMsg = feeType + '手续费封顶值不能小于渠道商底价' + topAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeType + '手续费封顶值不能低于上级配置价格' + topAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeType + '手续费封顶值不能低于商户业务价格' + topAmt + '元';
      }

      //不允许商户费率低签，且商户输入的封顶值大于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < topAmt) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

.rate-desc {
  margin-bottom: 24px;
  color: $--color-text-regular;
  font-size: 14px;
  font-weight: 500;
}

.ser-charge-config {
  color: $--color-primary;
  cursor: pointer;
  font-size: 14px;
  font-weight: normal;
}

.switch-box {
  margin-bottom: 22px;

  .label {
    margin-right: 24px;
    font-size: 14px;
  }

  .switch-tooltip {
    margin-left: 4px;
  }
}
</style>
