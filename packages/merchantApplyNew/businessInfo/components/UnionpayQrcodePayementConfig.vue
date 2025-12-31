<template>
  <el-form
    ref="merUnionpayQrcodePaymentConfigFormRef"
    :rules="merUnionpayQrcodePaymentConfigFormRules"
    :model="form"
    label-position="left"
    :disabled="disabled"
  >
    <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
    <el-row>
      <el-col v-if="showUnionPayQrPaymentOffline">
        <normal-form-item label="银联二维码线下支付">
          <el-switch v-model="form.unionPayQrPaymentOfflineFlag" active-value="Y" inactive-value="N" />
        </normal-form-item>
      </el-col>
      <el-col v-if="showUnionPayQrPaymentOnline">
        <normal-form-item label="银联二维码线上支付">
          <el-switch v-model="form.unionPayQrPaymentOnlineFlag" active-value="Y" inactive-value="N" />
        </normal-form-item>
      </el-col>
    </el-row>
    <el-collapse v-model="checkList" style="margin-top: 20px">
      <!-- 微信支付配置 -->
      <common-collapse-item
        v-if="form.unionPayQrPaymentOfflineFlag === 'Y' && showUnionPayQrPaymentOffline"
        head-title="银联二维码线下交易费率配置"
        head-bg-color="grey"
        name="unionPayQrPaymentOfflineFlag"
      >
        <p class="rate-desc">费率区间0-1000元（包含1000元）交易费率配置</p>
        <el-row :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费率" prop="offlineRateInfo.debitFeeRateDown">
              <el-input
                v-model="form.offlineRateInfo.debitFeeRateDown"
                placeholder="请输入借记卡手续费率"
                maxlength="9"
                @input="handleInputOffline($event, 'debitFeeRateDown', 100)"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费封顶值" prop="offlineRateInfo.debitFeeLimitDown">
              <el-input
                v-model="form.offlineRateInfo.debitFeeLimitDown"
                placeholder="请输入借记卡手续费封顶值"
                maxlength="9"
                @input="handleInputOffline($event, 'debitFeeLimitDown', 100000)"
                ><span slot="suffix">元</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="贷记卡手续费率" prop="offlineRateInfo.creditFeeRateDown">
              <el-input
                v-model="form.offlineRateInfo.creditFeeRateDown"
                placeholder="请输入贷记卡手续费率"
                maxlength="9"
                @input="handleInputOffline($event, 'creditFeeRateDown', 100)"
                ><span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
        </el-row>
        <div class="dashed-divider"></div>
        <div class="rate-desc-box"
          ><p class="rate-desc"> 费率区间1000元以上（不包含1000元）交易费率配置 </p>
          <el-checkbox
            v-if="propsPosCardOpenFlag === 'Y'"
            v-model="syncPosCardOfflineChecked"
            @change="syncPosCardCheckedOfflineChange"
            >同POS刷卡费率
          </el-checkbox>
        </div>
        <el-row :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费率" prop="offlineRateInfo.debitFeeRateUp">
              <el-input
                v-model="form.offlineRateInfo.debitFeeRateUp"
                placeholder="请输入借记卡手续费率"
                maxlength="9"
                :disabled="rateDisabledOffline"
                @input="handleInputOffline($event, 'debitFeeRateUp', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费封顶值" prop="offlineRateInfo.debitFeeLimitUp">
              <el-input
                v-model="form.offlineRateInfo.debitFeeLimitUp"
                placeholder="请输入借记卡手续费封顶值"
                maxlength="9"
                :disabled="rateDisabledOffline"
                @input="handleInputOffline($event, 'debitFeeLimitUp', 100000)"
                ><span slot="suffix">元</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="贷记卡手续费率" prop="offlineRateInfo.creditFeeRateUp">
              <el-input
                v-model="form.offlineRateInfo.creditFeeRateUp"
                placeholder="请输入贷记卡手续费率"
                maxlength="9"
                :disabled="rateDisabledOffline"
                @input="handleInputOffline($event, 'creditFeeRateUp', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
        </el-row>
      </common-collapse-item>
      <common-collapse-item
        v-if="form.unionPayQrPaymentOnlineFlag === 'Y' && showUnionPayQrPaymentOnline"
        head-title="银联二维码线上交易费率配置"
        head-bg-color="grey"
        name="unionPayQrPaymentOnlineFlag"
      >
        <p class="rate-desc">费率区间0-1000元（包含1000元）交易费率配置</p>
        <el-row :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费率" prop="onlineRateInfo.debitFeeRateDown">
              <el-input
                v-model="form.onlineRateInfo.debitFeeRateDown"
                placeholder="请输入借记卡手续费率"
                maxlength="9"
                @input="handleInputOnline($event, 'debitFeeRateDown', 100)"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费封顶值" prop="onlineRateInfo.debitFeeLimitDown">
              <el-input
                v-model="form.onlineRateInfo.debitFeeLimitDown"
                placeholder="请输入借记卡手续费封顶值"
                maxlength="9"
                @input="handleInputOnline($event, 'debitFeeLimitDown', 100000)"
                ><span slot="suffix">元</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="贷记卡手续费率" prop="onlineRateInfo.creditFeeRateDown">
              <el-input
                v-model="form.onlineRateInfo.creditFeeRateDown"
                placeholder="请输入贷记卡手续费率"
                maxlength="9"
                @input="handleInputOnline($event, 'creditFeeRateDown', 100)"
                ><span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
        </el-row>
        <div class="dashed-divider"></div>
        <div class="rate-desc-box"
          ><p class="rate-desc"> 费率区间1000元以上（不包含1000元）交易费率配置 </p>
          <el-checkbox
            v-if="propsPosCardOpenFlag === 'Y'"
            v-model="syncPosCardOnlineChecked"
            @change="syncPosCardCheckedOnlineChange"
            >同POS刷卡费率
          </el-checkbox>
        </div>
        <el-row :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费率" prop="onlineRateInfo.debitFeeRateUp">
              <el-input
                v-model="form.onlineRateInfo.debitFeeRateUp"
                placeholder="请输入借记卡手续费率"
                maxlength="9"
                :disabled="rateDisabledOnline"
                @input="handleInputOnline($event, 'debitFeeRateUp', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="借记卡手续费封顶值" prop="onlineRateInfo.debitFeeLimitUp">
              <el-input
                v-model="form.onlineRateInfo.debitFeeLimitUp"
                placeholder="请输入借记卡手续费封顶值"
                maxlength="9"
                :disabled="rateDisabledOnline"
                @input="handleInputOnline($event, 'debitFeeLimitUp', 100000)"
                ><span slot="suffix">元</span></el-input
              >
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="贷记卡手续费率" prop="onlineRateInfo.creditFeeRateUp">
              <el-input
                v-model="form.onlineRateInfo.creditFeeRateUp"
                placeholder="请输入贷记卡手续费率"
                maxlength="9"
                :disabled="rateDisabledOnline"
                @input="handleInputOnline($event, 'creditFeeRateUp', 100)"
              >
                <span slot="suffix">%</span></el-input
              >
            </normal-form-item>
          </el-col>
        </el-row>
      </common-collapse-item>
    </el-collapse>
    <div v-if="custType === '2'" class="dashed-divider"></div>
    <normal-form-item v-if="custType === '2'" label="银联商户类别" prop="mchntType">
      <el-cascader
        v-model="form.mchntTypeList"
        :options="unionpayMchntTypeList"
        :show-all-levels="false"
        @change="handleMchntTypeChange"
      ></el-cascader>
      <el-input v-show="false" v-model="form.mchntType" type="text"></el-input>
    </normal-form-item>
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
          ref="unionOpenlicenceRef"
          style="margin-right: 24px"
          :config-data="form.openLicenceF08"
          :disabled="disabled"
          :props-control-flags.sync="propsControlFlags"
          :is-edit="isEdit"
        ></pos-card-payment-config-sup-materials>
        <pos-card-payment-config-settle-auth
          v-if="isShowSettleAuth"
          ref="settleAuthRef"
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
      <ServiceChargeBtn
        v-if="form.unionPayQrPaymentOfflineFlag === 'Y' || form.unionPayQrPaymentOnlineFlag === 'Y'"
        :active-names="['银联二维码支付']"
      />
    </template>
  </el-form>
</template>

<script>
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import global from '@/global.conf';
import PosCardPaymentConfigSupMaterials from './PosCardPaymentConfigSupMaterials.vue';
import PosCardPaymentConfigSettleAuth from './PosCardPaymentConfigSettleAuth.vue';
import CommonCollapseItem from '@/components/Common/CollapseItem';
// import { mapGetters } from 'vuex';
import { cutOutNum, EventBus, formatFeeRate, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep } from 'lodash-es';

export default {
  name: 'UnionpayQrcodePayementConfig',
  components: {
    ServiceChargeBtn,
    PosCardPaymentConfigSupMaterials,
    PosCardPaymentConfigSettleAuth,
    CommonCollapseItem,
  },
  props: {
    configData: {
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
    propsFeeRateActiveNames: {
      type: Array,
      default: () => {
        return [];
      },
    },
    // 商户类型
    custType: {
      type: String,
      default: '1',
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
    // 根据是否开通pos刷卡判断是否同步1000以上费率
    propsPosCardOpenFlag: {
      type: String,
      default: 'N',
    },
    // pos刷卡的费率配置用来给银联配置同步用的
    propsPosCardPaymentConf: {
      type: Object,
      default: () => {
        return {
          debitFeeRate: '',
          debitFeeLimit: '',
          creditFeeRate: '',
        };
      },
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    exitFlag: {
      type: String,
      default: 'N',
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    cardType: {
      type: String,
      default: '',
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], cardType: '', openLicenceF08: '', authorizationF15: '' }),
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    /** 校验银联二维码支付借记卡手续费率线上（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitFeeRateDownOnline = (rule, value, callback) => {
      const { rate } = this.debitFeeRateDownOnline;
      this.validfeeRate(value, callback, rate);
    };

    /** 校验银联二维码支付借记卡手续费封顶值线上（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitTopAmtDownOnline = (rule, value, callback) => {
      const { topAmt } = this.debitFeeRateDownOnline;
      this.validTopAmt(value, callback, topAmt);
    };

    /** 校验银联二维码支付贷记卡手续费率线上（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeCreditFeeRateDownOnline = (rule, value, callback) => {
      const { rate } = this.creditFeeRateDownOnline;
      this.validfeeRate(value, callback, rate);
    };
    /** 校验银联二维码支付借记卡手续费率线上（大于1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitFeeRateUpOnline = (rule, value, callback) => {
      const { rate } = this.debitFeeRateUpOnline;
      this.validfeeRate(value, callback, rate);
    };
    /** 校验银联二维码支付借记卡手续费封顶值线上（大于1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitTopAmtUpOnline = (rule, value, callback) => {
      const { topAmt } = this.debitFeeRateUpOnline;
      this.validTopAmt(value, callback, topAmt);
    };
    /** 校验银联二维码支付贷记卡手续费率线上（大于1000）
     * @param {String} newValue
     */
    var validateFloorFeeCreditFeeRateUpOnline = (rule, value, callback) => {
      const { rate } = this.creditFeeRateUpOnline;
      this.validfeeRate(value, callback, rate);
    };

    /** 校验银联二维码支付借记卡手续费率线下（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitFeeRateDown = (rule, value, callback) => {
      const { rate } = this.debitFeeRateDown;
      this.validfeeRate(value, callback, rate);
    };

    /** 校验银联二维码支付借记卡手续费封顶值线下（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitTopAmtDown = (rule, value, callback) => {
      const { topAmt } = this.debitFeeRateDown;
      this.validTopAmt(value, callback, topAmt);
    };

    /** 校验银联二维码支付贷记卡手续费率线下（0-1000）
     * @param {String} newValue
     */
    var validateFloorFeeCreditFeeRateDown = (rule, value, callback) => {
      const { rate } = this.creditFeeRateDown;
      this.validfeeRate(value, callback, rate);
    };
    /** 校验银联二维码支付借记卡手续费率线下（大于1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitFeeRateUp = (rule, value, callback) => {
      const { rate } = this.debitFeeRateUp;
      this.validfeeRate(value, callback, rate);
    };
    /** 校验银联二维码支付借记卡手续费封顶值线下（大于1000）
     * @param {String} newValue
     */
    var validateFloorFeeDebitTopAmtUp = (rule, value, callback) => {
      const { topAmt } = this.debitFeeRateUp;
      this.validTopAmt(value, callback, topAmt);
    };
    /** 校验银联二维码支付贷记卡手续费率线下（大于1000）
     * @param {String} newValue
     */
    var validateFloorFeeCreditFeeRateUp = (rule, value, callback) => {
      const { rate } = this.creditFeeRateUp;
      this.validfeeRate(value, callback, rate);
    };
    return {
      syncState: false, // 数据同步状态
      errorTip: '',
      // 银联二维码配置
      form: {
        ...merDefaultForm.basePayConf.unionPayQrPaymentConf,
        mchntTypeList: [], // 银联商户类别Arr
      },
      checkList: ['unionPayQrPaymentOfflineFlag', 'unionPayQrPaymentOnlineFlag'],
      merUnionpayQrcodePaymentConfigFormRules: {
        onlineRateInfo: {
          debitFeeRateDown: [
            { required: true, message: '请输入借记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitFeeRateDownOnline, trigger: ['blur', 'change'] },
          ],
          debitFeeLimitDown: [
            { required: true, message: '请输入借记卡手续费封顶值', trigger: ['blur', 'change'] },
            { validator: validateFeeAmount, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitTopAmtDownOnline, trigger: ['blur', 'change'] },
          ],
          creditFeeRateDown: [
            { required: true, message: '请输入贷记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeCreditFeeRateDownOnline, trigger: ['blur', 'change'] },
          ],
          debitFeeRateUp: [
            { required: true, message: '请输入借记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitFeeRateUpOnline, trigger: ['blur', 'change'] },
          ],
          debitFeeLimitUp: [
            { required: true, message: '请输入借记卡手续费封顶值', trigger: ['blur', 'change'] },
            { validator: validateFeeAmount, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitTopAmtUpOnline, trigger: ['blur', 'change'] },
          ],
          creditFeeRateUp: [
            { required: true, message: '请输入贷记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeCreditFeeRateUpOnline, trigger: ['blur', 'change'] },
          ],
        },
        offlineRateInfo: {
          debitFeeRateDown: [
            { required: true, message: '请输入借记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitFeeRateDown, trigger: ['blur', 'change'] },
          ],
          debitFeeLimitDown: [
            { required: true, message: '请输入借记卡手续费封顶值', trigger: ['blur', 'change'] },
            { validator: validateFeeAmount, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitTopAmtDown, trigger: ['blur', 'change'] },
          ],
          creditFeeRateDown: [
            { required: true, message: '请输入贷记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeCreditFeeRateDown, trigger: ['blur', 'change'] },
          ],
          debitFeeRateUp: [
            { required: true, message: '请输入借记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitFeeRateUp, trigger: ['blur', 'change'] },
          ],
          debitFeeLimitUp: [
            { required: true, message: '请输入借记卡手续费封顶值', trigger: ['blur', 'change'] },
            { validator: validateFeeAmount, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeDebitTopAmtUp, trigger: ['blur', 'change'] },
          ],
          creditFeeRateUp: [
            { required: true, message: '请输入贷记卡手续费率', trigger: ['blur', 'change'] },
            { validator: validateFeeRate, trigger: ['blur', 'change'] },
            { validator: validateFloorFeeCreditFeeRateUp, trigger: ['blur', 'change'] },
          ],
        },
        mchntType: [{ required: true, message: '请选择银联商户类别', trigger: ['blur', 'change'] }],
      },
      unionpayMchntTypeList: global.unionpay_mchnt_type,
      // 线下是否同步POS刷卡1000以上费率
      syncPosCardOfflineChecked: false,
      // 线上是否同步POS刷卡1000以上费率
      syncPosCardOnlineChecked: false,
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //判断是否显示银联二维码线下开关
    showUnionPayQrPaymentOffline() {
      //渠道商详情存在
      if (this.channelDetail) {
        const { unionpayQrcodeFlag, allowUnionpayOfflineFlag } = this.channelDetail;
        let offLineStatus = unionpayQrcodeFlag === 'Y';
        // 下级商户
        if (this.channelDetail.isSubMerchant) {
          offLineStatus = allowUnionpayOfflineFlag === 'Y';
        }
        return offLineStatus;
      }
      return false;
    },
    //判断是否显示银联二维码线上开关
    showUnionPayQrPaymentOnline() {
      const { exitFlag } = this;
      //退出地区不支持银联二维码线上支付
      if (exitFlag === 'Y') {
        return false;
      }
      //渠道商详情存在
      if (this.channelDetail) {
        const { allowUnionpayOnlineFlag } = this.channelDetail;
        return allowUnionpayOnlineFlag === 'Y';
      }
      return false;
    },
    //线上借记卡费率区间0-1000（包含1000）渠道商底价配置
    debitFeeRateDownOnline() {
      return this.getFeeRate('debit', 'down', 'online');
    },
    //线上贷记卡费率区间0-1000（包含1000）渠道商底价配置
    creditFeeRateDownOnline() {
      return this.getFeeRate('credit', 'down', 'online');
    },
    //线上借记卡费率区间大于1000渠道商底价配置
    debitFeeRateUpOnline() {
      return this.getFeeRate('debit', 'up', 'online');
    },
    //线上贷记卡费率区间大于1000渠道商底价配置
    creditFeeRateUpOnline() {
      return this.getFeeRate('credit', 'up', 'online');
    },

    //线下借记卡费率区间0-1000（包含1000）渠道商底价配置
    debitFeeRateDown() {
      return this.getFeeRate('debit', 'down', 'offline');
    },
    //线下贷记卡费率区间0-1000（包含1000）渠道商底价配置
    creditFeeRateDown() {
      return this.getFeeRate('credit', 'down', 'offline');
    },
    //线下借记卡费率区间大于1000渠道商底价配置
    debitFeeRateUp() {
      return this.getFeeRate('debit', 'up', 'offline');
    },
    //线下贷记卡费率区间大于1000渠道商底价配置
    creditFeeRateUp() {
      return this.getFeeRate('credit', 'up', 'offline');
    },

    // 线下1000以上费率同步pos刷卡禁用
    rateDisabledOffline: function () {
      return this.propsPosCardOpenFlag === 'Y' && this.syncPosCardOfflineChecked;
    },

    // 线上1000以上费率同步pos刷卡禁用
    rateDisabledOnline: function () {
      return this.propsPosCardOpenFlag === 'Y' && this.syncPosCardOnlineChecked;
    },
    // 判断是否需要补充对公材料
    isNeedAddCorporateBankInfo: function () {
      const { custType, exitFlag, propsControlFlags, baseInfo } = this;
      // 编辑状态下初始状态为开通时不需要补充材料
      if (this.isEdit && baseInfo?.basePayConf?.unionPayQrPaymentConfigFlag === 'Y') {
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
        // 对私法人结算若企业类型是个体工商户时不需要补充
        if (baseInfo.entBaseInfo?.businessInfo?.entType === '5') {
          return false;
        }
        //POS刷卡由关闭到开通，不显示补充材料，只在POS刷卡模式显示补充材料
        if (
          (baseInfo?.basePayConf?.bankcardPaymentConfigFlag === 'N' ||
            !baseInfo?.basePayConf?.bankcardPaymentConfigFlag) &&
          this.propsPosCardOpenFlag === 'Y'
        ) {
          return false;
        }
        return true;
      }
      return false;
    },
    // 判断退出地区的对私非法人，且A13-客户旅程H5入驻不是展示授权函
    isShowSettleAuth() {
      const { baseInfo } = this;
      //POS刷卡由关闭到开通，不显示补充材料，只在POS刷卡模式显示补充材料
      if (
        (baseInfo?.basePayConf?.bankcardPaymentConfigFlag === 'N' ||
          !baseInfo?.basePayConf?.bankcardPaymentConfigFlag) &&
        this.propsPosCardOpenFlag === 'Y'
      ) {
        return false;
      }
      return this.propsControlFlags?.cardType === '2' && this.exitFlag === 'Y' && this.propsSketchType !== 'A13';
    },
  },
  watch: {
    'configData': {
      deep: true,
      /**
       * 监听propsBankcardPaymentConfig
       * @param {Object} newValue 更新的值
       */
      handler(newValue) {
        // 监听值存在
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, [
              'offlineRateInfo.debitFeeRateDown',
              'offlineRateInfo.debitFeeLimitDown',
              'offlineRateInfo.creditFeeRateDown',
              'offlineRateInfo.debitFeeRateUp',
              'offlineRateInfo.debitFeeLimitUp',
              'offlineRateInfo.creditFeeRateUp',
              'onlineRateInfo.debitFeeRateDown',
              'onlineRateInfo.debitFeeLimitDown',
              'onlineRateInfo.creditFeeRateDown',
              'onlineRateInfo.debitFeeRateUp',
              'onlineRateInfo.debitFeeLimitUp',
              'onlineRateInfo.creditFeeRateUp',
            ]);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            const { offlineRateInfo, onlineRateInfo } = newValue;
            let newOfflineRateInfo = JSON.parse(JSON.stringify(this.form.offlineRateInfo));
            let newOnlineRateInfo = JSON.parse(JSON.stringify(this.form.onlineRateInfo));
            //合并线下费率信息，避免接口返回了空对象覆盖了默认字段
            if (offlineRateInfo) {
              newOfflineRateInfo = Object.assign(newOfflineRateInfo, offlineRateInfo);
            }
            //合并线上费率信息，避免接口返回了空对象覆盖了默认字段
            if (onlineRateInfo) {
              newOnlineRateInfo = Object.assign(newOnlineRateInfo, onlineRateInfo);
            }
            this.form = {
              ...this.form,
              ...newValue,
              offlineRateInfo: newOfflineRateInfo,
              onlineRateInfo: newOnlineRateInfo,
            };
            // 小微商户银联商户类别提交数据格式修改
            if (this.custType === '2') {
              const { mchntType = '' } = newValue;
              this.form.mchntTypeList = [mchntType.slice(0, 2), mchntType];
            }
            this.errorTip = this.getErrorTip();
          }
        }
      },
      immediate: true,
    },
    'propsPosCardPaymentConf': {
      immediate: true,
      deep: true,
      /**
       * 监听propsPosCardPaymentConf
       * @param {Object} newValue 更新的值
       */
      handler(newValue) {
        const { syncPosCardOfflineChecked, syncPosCardOnlineChecked } = this;
        // 监听值存在&&同步pos刷卡&&非变更线下
        if (newValue && syncPosCardOfflineChecked) {
          const { debitFeeRate, debitFeeLimit, creditFeeRate } = newValue;
          this.form.offlineRateInfo.debitFeeRateUp = debitFeeRate;
          this.form.offlineRateInfo.debitFeeLimitUp = debitFeeLimit;
          this.form.offlineRateInfo.creditFeeRateUp = creditFeeRate;
        }

        // 监听值存在&&同步pos刷卡&&非变更线上
        if (newValue && syncPosCardOnlineChecked) {
          const { debitFeeRate, debitFeeLimit, creditFeeRate } = newValue;
          this.form.onlineRateInfo.debitFeeRateUp = debitFeeRate;
          this.form.onlineRateInfo.debitFeeLimitUp = debitFeeLimit;
          this.form.onlineRateInfo.creditFeeRateUp = creditFeeRate;
        }
      },
    },
    'propsControlFlags': {
      /**
       * 监听传入经营信息
       * @param {Object} newValue
       */
      handler(newValue) {
        // 监听值存在
        if (newValue) {
          //预设商户，根据propsControlFlags判断POS刷卡预授权是否禁用
          if (this.propsSketchType === 'A12') {
            return;
          }
          const { openLicenceF08 = '', authorizationF15 = '' } = newValue;
          this.form.openLicenceF08 = openLicenceF08;
          this.form.authorizationF15 = authorizationF15;
        }
      },
      immediate: true,
      deep: true,
    },
    'form.unionPayQrPaymentOfflineFlag': {
      /**
       * 监听线下支付开关状态
       * @param {Object} newValue
       */
      handler() {
        // 监听值存在
        this.errorTip = this.getErrorTip();
      },
      immediate: true,
      deep: true,
    },
    'form.unionPayQrPaymentOnlineFlag': {
      /**
       * 监听线上支付开关状态
       * @param {Object} newValue
       */
      handler() {
        // 监听值存在
        this.errorTip = this.getErrorTip();
      },
      immediate: true,
      deep: true,
    },
    'form': {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 非同步时
        if (!this.syncState) {
          const syncDataResult = {
            name: 'unionPayQrPaymentConf',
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
     * @description: 线上费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInputOffline(val, type, max) {
      this.form.offlineRateInfo[type] = formatFeeRate(val, max);
    },
    /**
     * @description: 线下费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInputOnline(val, type, max) {
      this.form.onlineRateInfo[type] = formatFeeRate(val, max);
    },
    /**
     * 保持跟pos刷卡1000以上费率一致
     * @param {Object} newValue 更新的值
     */
    syncPosCardCheckedOnlineChange(newValue) {
      // 勾选选中
      if (newValue) {
        const { debitFeeRate, debitFeeLimit, creditFeeRate } = this.propsPosCardPaymentConf;
        this.form.onlineRateInfo.debitFeeRateUp = debitFeeRate;
        this.form.onlineRateInfo.debitFeeLimitUp = debitFeeLimit;
        this.form.onlineRateInfo.creditFeeRateUp = creditFeeRate;
      }
    },
    /**
     * 保持跟pos刷卡1000以上费率一致
     * @param {Object} newValue 更新的值
     */
    syncPosCardCheckedOfflineChange(newValue) {
      // 勾选选中
      if (newValue) {
        const { debitFeeRate, debitFeeLimit, creditFeeRate } = this.propsPosCardPaymentConf;
        this.form.offlineRateInfo.debitFeeRateUp = debitFeeRate;
        this.form.offlineRateInfo.debitFeeLimitUp = debitFeeLimit;
        this.form.offlineRateInfo.creditFeeRateUp = creditFeeRate;
      }
    },
    /**
     * 银联商户类别变更
     * @param {Object} newValue 更新的值
     */
    handleMchntTypeChange(newValue) {
      this.form.mchntType = newValue?.[1];
    },
    // 手续费配置
    handleServiceChargeConfig() {
      this.$emit('update:propsFeeRateVisible', true);
      this.$emit('update:propsFeeRateActiveNames', ['银联二维码支付']);
    },
    // 表单验证
    validateForm() {
      let flag = false;
      this.$refs.merUnionpayQrcodePaymentConfigFormRef.validate((valid) => {
        flag = valid;
      });
      // 企业 & 退出地区 & 对私结算 & 开通POS刷卡：需要补充对公材料
      // 此处判断逻辑待完善
      if (this.isNeedAddCorporateBankInfo) {
        const unionOpenlicenceRefFlag = this.$refs.unionOpenlicenceRef.validateForm();
        return flag && unionOpenlicenceRefFlag;
      }
      // 此处判断逻辑待完善
      if (this.isShowSettleAuth) {
        const settleAuthRefFlag = this.$refs.settleAuthRef.validateForm();
        return settleAuthRefFlag;
      }
      //判断是否开通至少一种支付方式
      if (this.getErrorTip()) {
        return false;
      }
      return flag;
    },
    // 获取表单数据
    getFormData() {
      let openLicenceF08 = '';
      let authorizationF15 = '';
      const unionPayQrPaymentConf = { ...this.form };
      delete unionPayQrPaymentConf.mchntTypeList;
      //如果渠道商不允许开通银联二维码线下支付
      if (this.channelDetail.unionpayQrcodeFlag !== 'Y') {
        delete unionPayQrPaymentConf.offlineRateInfo;
        delete unionPayQrPaymentConf.unionPayQrPaymentOfflineFlag;
      }
      //如果渠道商不允许开通银联二维码线上支付
      if (this.channelDetail.allowUnionpayOnlineFlag !== 'Y') {
        delete unionPayQrPaymentConf.onlineRateInfo;
        delete unionPayQrPaymentConf.unionPayQrPaymentOnlineFlag;
      }

      //如果是商户变更，且关闭银联二维码线下支付，不上送线下费率
      if (this.isEdit && unionPayQrPaymentConf.unionPayQrPaymentOfflineFlag !== 'Y') {
        delete unionPayQrPaymentConf.offlineRateInfo;
      }

      //如果是商户变更，且关闭银联二维码线上支付，不上送线上费率
      if (this.isEdit && unionPayQrPaymentConf.unionPayQrPaymentOnlineFlag !== 'Y') {
        delete unionPayQrPaymentConf.onlineRateInfo;
      }
      const newData = { unionPayQrPaymentConf: { ...unionPayQrPaymentConf } };
      // 需要补充材料
      if (this.isNeedAddCorporateBankInfo) {
        openLicenceF08 = this.$refs?.unionOpenlicenceRef?.getFormData() || '';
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
    /**
     *获取渠道商底价
     *@param {string} cardType 卡类型，'debit' 或 'credit'
     *@param {string} range 费率区间，'up' 或 'down'
     *@param {string} platform 平台，'online' 或 'offline'
     *@returns {object|string} 返回费率配置对象或空字符串
     */
    getFeeRate(cardType, range, platform) {
      // 获取正反扫费率配置列表
      //银联二维码正扫（线上线下费率）
      const ladderFeeRateListB02 =
        platform === 'online' ? this.getRateConfig('B06', cardType) : this.getRateConfig('B02', cardType);
      //银联二维码反扫（线上线下费率）
      const ladderFeeRateListB03 =
        platform === 'online' ? this.getRateConfig('B07', cardType) : this.getRateConfig('B03', cardType);
      //银联二维码JS（线上线下费率）
      const ladderFeeRateListB04 =
        platform === 'online' ? this.getRateConfig('B08', cardType) : this.getRateConfig('B04', cardType);

      // 获取正反扫费率配置中最大的费率,0-1000
      if (range === 'down') {
        const rateConfig1 = ladderFeeRateListB02[0];
        const rateConfig2 = ladderFeeRateListB03[0];
        const rateConfig3 = ladderFeeRateListB04[0];
        return {
          rate: this.getMaxRate(rateConfig1, rateConfig2, rateConfig3),
          topAmt: this.getMaxTopAmt(rateConfig1, rateConfig2, rateConfig3),
        };
      }
      // 获取正反扫费率配置中最大的费率,大于1000
      if (range === 'up') {
        const rateConfig1 = ladderFeeRateListB02[1];
        const rateConfig2 = ladderFeeRateListB03[1];
        const rateConfig3 = ladderFeeRateListB04[1];
        return {
          rate: this.getMaxRate(rateConfig1, rateConfig2, rateConfig3),
          topAmt: this.getMaxTopAmt(rateConfig1, rateConfig2, rateConfig3),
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
      return ladderFeeRateList || [];
    },
    /**获取两个费率配置中最大的费率
     *@param {object} rateConfig1 费率配置1对象
     *@param {object} rateConfig2 费率配置2对象
     *@param {object} rateConfig3 费率配置2对象
     *@returns {string} 返回两个费率中最大的费率
     */
    getMaxRate(rateConfig1, rateConfig2, rateConfig3) {
      const { rate: rate1 = '' } = rateConfig1 || {};
      const { rate: rate2 = '' } = rateConfig2 || {};
      const { rate: rate3 = '' } = rateConfig3 || {};
      return cutOutNum(Math.max(rate1, rate2, rate3));
    },
    /**获取两个费率配置中最大的封顶值
     *@param {object} rateConfig1 费率配置1对象
     *@param {object} rateConfig2 费率配置2对象
     *@returns {string} 返回两个费率中最大的费率
     */
    getMaxTopAmt(rateConfig1, rateConfig2, rateConfig3) {
      const { topAmt: topAmt1 = '' } = rateConfig1 || {};
      const { topAmt: topAmt2 = '' } = rateConfig2 || {};
      const { topAmt: topAmt3 = '' } = rateConfig3 || {};
      return cutOutNum(Math.max(topAmt1, topAmt2, topAmt3));
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate) {
      let validMsg = '费率不能低于渠道商底价' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '费率不能低于上级配置价格' + feeRate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '费率不能低于商户业务价格' + feeRate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('费率不能大于100！'));
      } else {
        callback();
      }
    },

    /**
     * 校验封顶值
     * @param {string} value
     * @param {string} feeRate
     */
    validTopAmt(value, callback, topAmt) {
      let validMsg = '封顶值不能小于渠道商底价' + topAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '封顶值不能小于上级配置价格' + topAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '封顶值不能小于商户业务价格' + topAmt + '元';
      }
      //不允许商户费率低签，且商户输入的封顶值大于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < topAmt) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    //判断是否所有的业务都没开通
    getErrorTip() {
      const { unionPayQrPaymentOfflineFlag, unionPayQrPaymentOnlineFlag } = this.form;
      const flagList = [unionPayQrPaymentOfflineFlag, unionPayQrPaymentOnlineFlag];
      //判断是否所有的微信支付都未开启
      if (!flagList.includes('Y')) {
        return '您已选择开通银联二维码支付，请至少开启一种支付方式';
      }
      return '';
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

.rate-desc-box {
  display: flex;

  .rate-desc {
    margin-right: 20px;
  }
}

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

.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}
</style>
