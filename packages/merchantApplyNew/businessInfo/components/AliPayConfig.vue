<template>
  <el-form ref="merAliPayConfigFormRef" :rules="rules" :model="form" :disabled="disabled">
    <div v-if="errorTip" class="error_tip">{{ errorTip }}</div>
    <el-row>
      <el-col v-if="offlineAuthFlag">
        <normal-form-item
          label="支付宝线下支付"
          prop="offlineRateInfo.jsBusiFlag"
          label-position="right"
          tooltip="开通线下费率，会自动同步支付宝正扫，反扫与JS支付手续费率。"
        >
          <el-switch v-model="form.offlineRateInfo.jsBusiFlag" active-value="Y" inactive-value="N" />
        </normal-form-item>
        <normal-form-item
          v-if="form.offlineRateInfo.jsBusiFlag === 'Y'"
          label="线下支付手续费率"
          prop="offlineRateInfo.jsRate"
        >
          <el-input
            v-model="form.offlineRateInfo.jsRate"
            placeholder="请输入线下支付手续费率"
            maxlength="9"
            @input="handleInput($event, 'offlineRateInfo')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col v-if="onlineAuthFlag">
        <normal-form-item
          label="支付宝线上支付"
          prop="onlineRateInfo.jsBusiFlag"
          tooltip="开通线上费率，会自动同步支付宝正扫，反扫与JS支付手续费率。"
        >
          <el-switch v-model="form.onlineRateInfo.jsBusiFlag" active-value="Y" inactive-value="N" />
        </normal-form-item>
        <normal-form-item
          v-if="form.onlineRateInfo.jsBusiFlag === 'Y'"
          label="线上支付手续费率"
          prop="onlineRateInfo.jsRate"
        >
          <el-input
            v-model="form.onlineRateInfo.jsRate"
            placeholder="请输入线上支付手续费率"
            maxlength="6"
            @input="handleInput($event, 'onlineRateInfo')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <!-- <el-col>
        <normal-form-item label="支付宝经营类目" prop="alipayCategory">
          <el-select v-model="form.alipayCategory" placeholder="请选择支付宝经营类目" filterable clearable>
            <el-option v-for="item in mccList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </normal-form-item>
      </el-col> -->
    </el-row>
    <div class="dashed-divider"></div>
    <!-- 是否允许商户开通支付宝预授权 -->
    <el-row>
      <el-col v-if="preAuthFlag">
        <normal-form-item label="开通支付宝预授权" prop="alipayPreAuthFlag" :tooltip="getTips()">
          <el-switch
            v-model="form.alipayPreAuthFlag"
            active-value="Y"
            inactive-value="N"
            :disabled="aliPreDisabled"
            @change="alipayPreAuthFlagChange"
          />
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="是否仅支持借记卡" prop="sustainDebit">
          <el-switch v-model="form.sustainDebit" active-value="1" inactive-value="0" />
        </normal-form-item>
      </el-col>
    </el-row>

    <!-- 支付宝保底手续费 -->
    <el-row>
      <el-col
        v-if="
          (form.offlineRateInfo.jsBusiFlag === 'Y' || form.onlineRateInfo.jsBusiFlag === 'Y') &&
          channelDetail.alipayFeeMinAmtFlag === 'Y'
        "
      >
        <normal-form-item
          label="最低收取手续费"
          prop="feeMinAmt"
          tooltip="当交易实时计算费率小于配置的最低收取手续费时，该笔交易将会按照最低收取手续费的固定值收取。"
        >
          <el-input
            v-model.trim="form.feeMinAmt"
            placeholder="请输入支付宝最低收取手续费"
            oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');"
          />
        </normal-form-item>
      </el-col>
    </el-row>
    <!-- 手续费配置 -->
    <template v-if="!sourceName">
      <ServiceChargeBtn :active-names="['支付宝支付']" />
    </template>
  </el-form>
</template>

<script>
// import { mapGetters } from 'vuex';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeRate } from '../../../../src/utils/validate.js';
import { querySplitMccCategoryList } from '../../../../src/api/mcc.js';
import merDefaultForm from '../../../../src/config/default-form/merchant';
import { queryHuifuMccListByBizType } from '../../../../src/api/bffcustmng/common';
import { EventBus, formatFeeRate, getDefineAttrsData } from '../../../../src/utils/comm';
import { defaultsDeep } from 'lodash-es';

export default {
  name: 'AliPayConfig',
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
      default: () => ({ mcc: '', entType: '', kycFlag: 'Y' }),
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
  },
  data() {
    /** 校验支付宝线下支付手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOfflineAlipayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.offlineAlipayRate, '支付宝线下');
    };
    /** 校验支付宝JS支付手续费率
     * @param {String} newValue
     */
    var validateFloorFeeOnlineAlipayRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.onlineAlipayRate, '支付宝线上');
    };

    /** 校验支付宝保底手续费率
     * @param {String} newValue
     */
    var validateMinFeeAmt = (rule, value, callback) => {
      this.validMinfeeRate(value, callback, this.minFeeAmtVal, '支付宝保底');
    };
    return {
      syncState: false, // 数据同步状态
      //经营类目列表
      mccList: [],
      form: { ...merDefaultForm.basePayConf.alipayConfig },
      //校验规则
      rules: {
        // alipayCategory: [{ required: false, message: '请选择支付宝经营类目', trigger: 'change' }],
        'offlineRateInfo.jsRate': [
          { required: true, message: '请输入线下支付手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOfflineAlipayRate, trigger: ['blur', 'change'] },
        ],
        'onlineRateInfo.jsRate': [
          { required: true, message: '请输入线上支付手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeOnlineAlipayRate, trigger: ['blur', 'change'] },
        ],
        'feeMinAmt': [
          { required: true, message: '请输入支付宝最低收取手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateMinFeeAmt, trigger: ['blur', 'change'] },
        ],
      },
      aliPreDisabled: true, // 线下支付宝预授权是否禁用
      tips: '预授权功能仅支持：7011-住宿服务、7512-汽车出租、7296-服装出租行业',
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //支付宝线下支付
    offlineAlipayRate() {
      return this.getFeeRate('offline');
    },
    //支付宝线上支付
    onlineAlipayRate() {
      return this.getFeeRate('online');
    },
    //判断是否所有的业务都没开通
    errorTip() {
      const { offlineRateInfo, onlineRateInfo } = this.form;
      const flagList = [offlineRateInfo?.jsBusiFlag, onlineRateInfo?.jsBusiFlag];
      //判断是否所有的微信支付都未开启
      if (!flagList.includes('Y')) {
        return '您已选择开通支付宝支付，请至少开启一种支付方式';
      }
      return '';
    },
    // 是否是非kyc老商户做变更不区分线上、线下场景，不区分MCC。仅开关。老客户如果开通预授权，默认回显，支持再提交
    isNotKycFlagEdit() {
      const { propsControlFlags, isEdit } = this;
      return propsControlFlags?.kycFlag !== 'Y' && isEdit;
    },
    // 线下权限
    offlineAuthFlag() {
      let offlineStatus = this.channelDetail?.alipayFlag === 'Y';
      // 下级商户进件
      if (this.channelDetail?.isSubMerchant) {
        offlineStatus = this.channelDetail?.allowAlipayOfflineFlag === 'Y';
      }
      return offlineStatus;
    },
    // 线上权限
    onlineAuthFlag() {
      return this.channelDetail?.allowAlipayOnlineFlag === 'Y';
    },
    // 预授权开关是否显示
    preAuthFlag() {
      const { channelDetail, baseInfo } = this;
      const flag = channelDetail?.allowAlipayPreAuthFlag === 'Y';
      // 非kyc老商户变更或者商户控台权限配置
      if (this.isNotKycFlagEdit || this.sourceName) {
        this.aliPreDisabled = false;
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
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 存在监听值
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, [
              'offlineRateInfo.jsRate',
              'offlineRateInfo.micropayRate',
              'offlineRateInfo.nativeRate',
              'onlineRateInfo.jsRate',
              'onlineRateInfo.micropayRate',
              'onlineRateInfo.nativeRate',
              'feeMinAmt',
            ]);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            // 线下配置存在
            if (newValue?.offlineRateInfo) {
              const { micropayBusiFlag, nativeBusiFlag, jsBusiFlag, jsRate, micropayRate, nativeRate } =
                newValue?.offlineRateInfo;
              newValue.offlineRateInfo.jsBusiFlag =
                micropayBusiFlag === 'Y' || nativeBusiFlag === 'Y' || jsBusiFlag === 'Y' ? 'Y' : 'N';
              newValue.offlineRateInfo.jsRate = jsRate === micropayRate && jsRate === nativeRate ? micropayRate : '';
              this.$set(this.form, 'offlineRateInfo', { ...newValue.offlineRateInfo });
              this.form.alipayPreAuthFlag = newValue?.alipayPreAuthFlag || 'N';
            }
            // 线上配置存在
            if (newValue?.onlineRateInfo) {
              this.$set(this.form, 'onlineRateInfo', { ...newValue.onlineRateInfo });
            }
            // 是否仅支持借记卡
            if (newValue?.sustainDebit) {
              this.$set(this.form, 'sustainDebit', newValue?.sustainDebit);
            }
          }
          if (newValue?.feeMinAmt) {
            this.$set(this.form, 'feeMinAmt', newValue.feeMinAmt);
          }
        }
      },
    },
    baseInfo: {
      /** 基础信息判断支付宝预授权是否禁用
       * @param {Object} newValue
       */
      handler(newValue) {
        //预设商户，根据propsControlFlags判断支付宝预授权是否禁用
        //非kyc老商户做变更不区分线上、线下场景，不区分MCC。仅开关。老客户如果开通预授权，默认回显，支持再提交
        if (this.propsSketchType === 'A12' || this.isNotKycFlagEdit) {
          return;
        }
        const { offlineSceneFlag, custType, entBaseInfo = {}, indvBaseInfo = {} } = newValue;
        // 线下
        if (offlineSceneFlag === 'Y') {
          const mcc = custType === '1' ? entBaseInfo?.businessInfo?.mcc : indvBaseInfo?.businessInfo?.mcc;
          // const entType = entBaseInfo?.businessInfo?.entType || '';
          // 当商户场景【线下】时，显示支付宝预授权功能。当线下经营场所所属行业命中”7011-住宿服务、7512-汽车出租、7296-服装出租”时，允许开通。反之禁用。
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
    //预设商户选择公司类型和MCC，判断支付宝预授权是否禁用
    propsControlFlags: {
      /** 基础信息判断支付宝预授权是否禁用
       * @param {Object} newValue
       */
      handler(newValue) {
        const { mcc, entType, offlineSceneFlag, custType, alipayPreAuthFlag } = newValue;
        //如果不是变更或者详情，才修改预授权开关
        if (!this.isEdit && !this.disabled && alipayPreAuthFlag) {
          this.form.alipayPreAuthFlag = alipayPreAuthFlag;
        }
        //不是预设商户，根据baseInfo判断支付宝预授权是否禁用
        if (this.propsSketchType !== 'A12') {
          return;
        }
        //mcc未选择，或者商户场景为线上时，不显示支付宝预授权功能
        if (!mcc || offlineSceneFlag !== 'Y') {
          this.alipayPreAuthFlag = true;
          return;
        }
        // 当商户场景【线下】时，显示支付宝预授权功能。当线下经营场所所属行业命中”7011-住宿服务、7512-汽车出租、7296-服装出租”时，允许开通。反之禁用。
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
    form: {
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
            name: 'alipayConfig',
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

  mounted() {
    this.getSplitMccCategoryList();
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
     * 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type) {
      this.form[type].jsRate = formatFeeRate(val, 100);
    },
    /**
     * 获取mcc List
     * @param {String}  mcc 经营信息里边选的mccCode
     */
    async getMccList(mcc) {
      const { data } = await queryHuifuMccListByBizType({ bizType: 'ALIPAY_PRE_AUTH' });
      const mccList = data.resultList || [];
      let tips = '预授权功能仅支持：';
      mccList.forEach((mcc) => {
        const { mccCode, mccName } = mcc;
        tips += `${mccCode}-${mccName}、`;
      });
      this.tips = tips;
      // mcc
      if (mcc && !this.sourceName) {
        this.aliPreDisabled = !tips.includes(mcc);
      }
    },
    // 调接口获取支付宝经营类目
    async getSplitMccCategoryList() {
      const result = await querySplitMccCategoryList({
        data: JSON.stringify({
          pay_way: 'A',
          page_num: '1',
          page_size: '10',
        }),
      });
      const resData = JSON.parse(result.data).result_list;
      // mcc列表有数据
      if (resData?.length > 0) {
        // 取mcc列表的第一条数据中的经营类目
        const alipayMcc = resData[0].alipay_mcc_code_list || [];
        alipayMcc.forEach((item) => {
          this.mccList.push({
            label: `${item.code}-${item.name}`,
            value: item.code,
          });
        });
      }
    },
    // 校验表单
    validateForm() {
      let flag = false;
      this.$refs.merAliPayConfigFormRef.validate((valid) => {
        flag = valid;
      });
      //判断是否所有的支付宝支付都未开启
      if (this.errorTip) {
        return false;
      }
      return flag;
    },

    // 获取表单数据
    getFormData() {
      // 开通了 线上或者线下 支付宝正扫反扫js同步开启
      const resData = JSON.parse(JSON.stringify(this.form));
      const { offlineRateInfo, onlineRateInfo } = resData;
      const { jsBusiFlag, jsRate } = resData?.offlineRateInfo;
      offlineRateInfo.micropayBusiFlag = jsBusiFlag;
      offlineRateInfo.nativeBusiFlag = jsBusiFlag;
      offlineRateInfo.micropayRate = jsRate;
      offlineRateInfo.nativeRate = jsRate;
      const { jsBusiFlag: onlineFlag, jsRate: onlineFlagRate } = resData?.onlineRateInfo;
      onlineRateInfo.micropayBusiFlag = onlineFlag;
      onlineRateInfo.nativeBusiFlag = onlineFlag;
      onlineRateInfo.micropayRate = onlineFlagRate;
      onlineRateInfo.nativeRate = onlineFlagRate;
      return {
        alipayConfig: resData,
      };
    },
    //支付宝预授权开关变化
    alipayPreAuthFlagChange() {
      this.propsControlFlags.alipayPreAuthFlag = this.form.alipayPreAuthFlag;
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
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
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
      //支付宝线下费率
      if (feeType === 'offline') {
        //支付宝正扫
        const rateD02 = this.getChannelFeeForType('D02');
        //支付宝反扫
        const rateD03 = this.getChannelFeeForType('D03');
        // js
        const rateD04 = this.getChannelFeeForType('D04');
        //比较正反扫哪个底价费率最高，以最高费率为标准校验
        return Math.max(rateD02, rateD03, rateD04);
      }
      // 支付宝线上费率
      //支付宝正扫
      const rateD22 = this.getChannelFeeForType('D22');
      //支付宝反扫
      const rateD23 = this.getChannelFeeForType('D23');
      // js
      const rateD24 = this.getChannelFeeForType('D24');
      //比较正反扫哪个底价费率最高，以最高费率为标准校验
      return Math.max(rateD22, rateD23, rateD24);
    },
    /**
     * 获取渠道商支付宝费率
     * @description:
     * @param {*} type
     * @return {*} rate
     */
    getChannelFeeForType(type) {
      const configItem = this.channelFloorFeeConfigList.find(({ busiType }) => busiType === type);
      return configItem?.feeFormulaDescDetail?.rate || 0;
    },
    /**
     * 获取保底手续费
     * @description:
     * @return {*} rate
     */
    getMinFeeRate() {
      let returnMinAmt = 0;
      const feeTypes = ['D02', 'D03', 'D04', 'D22', 'D23', 'D24'];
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
    /**
     * 重要提示：该方法名是一个规定好的，固定的名称，不可修改
     * 获取其它组件数据变动发出的广播数据模型，该方法可以需求的时候添加
     * @param {Object} syncData 以组件ID为键词的json对象
     */
    getEventBusData(syncData) {
      // 例：获取微信配置数据发生变动后的数据
      const weChatSyncData = syncData['weChatPayModule'];
      // 存在微信配置数据
      if (weChatSyncData) {
        console.log(
          '%c DEBUG[ weChatSyncData ]-23',
          'font-size:13px; background:#F0FFF0; color:#800000;',
          weChatSyncData,
        );
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}
</style>
