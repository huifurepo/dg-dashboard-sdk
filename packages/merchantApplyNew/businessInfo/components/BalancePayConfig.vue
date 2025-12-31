<template>
  <el-form ref="balancePayConfigRef" :model="form" :rules="rules" :disabled="disabled" label-position="top">
    <el-row>
      <el-col>
        <normal-form-item label="余额支付手续费率" prop="feeRate">
          <el-input
            v-model="form.feeRate"
            placeholder="请输入余额支付手续费率"
            maxlength="9"
            :disabled="sourcePage === 'filsSubmitForm'"
            @input="handleInput($event, 'feeRate', 100)"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="余额支付固定手续费" prop="feeFixAmt">
          <el-input
            v-model="form.feeFixAmt"
            placeholder="请输入余额支付固定手续费"
            maxlength="9"
            :disabled="sourcePage === 'filsSubmitForm'"
            @input="handleInput($event, 'feeFixAmt', 100000)"
          >
            <span slot="suffix">元</span>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col v-if="!sourceName">
        <normal-form-item label="余额支付模式" prop="balanceModel">
          <el-select
            v-model="form.balanceModel"
            :disabled="sourcePage === 'filsSubmitForm'"
            placeholder="请选择余额支付模式"
          >
            <el-option v-for="item in modeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </normal-form-item>
      </el-col>
    </el-row>
    <template v-if="!sourceName">
      <BusinessMaterial
        v-if="propsIsNeedMaterials"
        ref="businessMaterialRef"
        material-type="balancePay"
        :config-data="form"
        :disabled="disabled"
        :props-file-list="fileList"
        :props-use-supplement-exempt="propsIsUseSupplementExempt"
        :props-control-flags.sync="propsControlFlags"
      />
      <div class="dashed-divider"></div>
      <!-- 手续费配置 -->
      <ServiceChargeBtn v-if="sourcePage !== 'filsSubmitForm'" :active-names="['余额支付']" />
    </template>
  </el-form>
</template>
<script>
import BusinessMaterial from './BusinessMaterial.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeAmount, validateFeeRate } from '../../../../src/utils/validate.js';
import merDefaultForm from '../../../../src/config/default-form/merchant';
import { BALANCE_MATERIALS_MAP } from '../../../../src/config/enum-map/business-info-enum';
import { EventBus, formatFeeRate, getDefineAttrsData } from '../../../../src/utils/comm';
import { defaultsDeep } from 'lodash-es';
// import { mapGetters } from 'vuex';

export default {
  name: 'BalancePayConfig',
  components: {
    BusinessMaterial,
    ServiceChargeBtn,
  },
  props: {
    configData: { type: Object, default: () => ({}) },
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        supplementList: [],
        kycFlag: 'Y',
      }),
    },
    // 自助入驻不需要材料
    propsIsNeedMaterials: {
      type: Boolean,
      default: true,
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
    isEdit: {
      type: Boolean,
      default: false,
    },
    // 余额支付是否已经开通
    balancePayConfigFlag: {
      type: String,
      default: 'N',
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    propsIsUseSupplementExempt: {
      type: Boolean,
      default: true,
    },
    // 调用来源页面
    sourcePage: {
      type: String,
      default: '',
    },
  },
  data() {
    /** 校验微信线下反扫手续费率
     * @param {String} newValue
     */
    var validateFloorFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.feeRate);
    };
    /**
     * 校验余额支付固定手续费
     */
    var validateFloorFeeFixAmt = (rule, value, callback) => {
      this.validFixAmt(value, callback, this.feeRate);
    };
    return {
      syncState: false, // 数据同步状态
      form: { ...merDefaultForm.otherPayConf.balancePayConfig },
      rules: {
        feeRate: [
          { required: true, message: '请输入余额支付手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeRate, trigger: ['blur', 'change'] },
        ],
        feeFixAmt: [
          { required: true, message: '请输入余额支付固定手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateFloorFeeFixAmt, trigger: ['blur', 'change'] },
        ],
        balanceModel: [{ required: true, message: '请选择余额支付模式', trigger: 'change' }],
      },
      modeOptions: [
        {
          label: '入驻商户货款（周期性结算）',
          value: '2',
        },
        {
          label: '营销补贴（周期性结算）',
          value: '3',
        },
        {
          label: '推广方（渠道/代理/个人）的服务佣金/抽成',
          value: '4',
        },
        {
          label: '红包发放',
          value: '5',
        },
        {
          label: '钱包功能',
          value: '6',
        },
        {
          label: '其它模式',
          value: '7',
        },
      ],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 计算上传的材料列表
    fileList: function () {
      const { balanceModel } = this.form;
      let sceneFileList = [];
      sceneFileList = BALANCE_MATERIALS_MAP.onOffLine[balanceModel]?.fileList || [];
      return sceneFileList;
    },
    //余额支付渠道商底价费率
    feeRate() {
      return this.getFeeRate('E01');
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
        // 监听值存在
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, ['feeRate', 'feeFixAmt']);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = { ...this.form, ...newValue };
            // 变更状态下如果是非kyc老商户已经开通余额支付模式默认为其他模式
            if (this.propsControlFlags?.kycFlag !== 'Y' && this.isEdit && this.balancePayConfigFlag === 'Y') {
              this.form.balanceModel = '7';
            }
          }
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
        //
        if (!this.syncState) {
          const syncDataResult = {
            name: 'balancePayConfig',
            value: newValue,
          };
          // 业务配置修改时，则同步到权限数据模块
          if (!this.sourceName) {
            EventBus.$emit('businessOtherPayHandle', syncDataResult);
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
    // 校验表单
    validateForm() {
      let flag = false;
      // 此处为了兼容自主入驻不需要传材料的情况
      if (this.propsIsNeedMaterials) {
        flag = this.$refs.businessMaterialRef?.validateForm();
      } else {
        flag = true;
      }
      this.$refs.balancePayConfigRef.validate((valid) => {
        flag = flag && valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      return {
        balancePayConfig: {
          ...this.form,
          ...businessMaterialData,
        },
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate) {
      const { rate } = feeRate;
      let validMsg = '余额支付手续费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '余额支付手续费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '余额支付手续费率不能低于商户业务价格' + rate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('余额支付手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validFixAmt(value, callback, feeRate) {
      const { fixAmt } = feeRate;
      let validMsg = '余额支付固定手续费不能低于渠道商底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '余额支付固定手续费不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '余额支付固定手续费不能低于商户业务价格' + fixAmt + '元';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType) {
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === feeType);
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
  },
};
</script>
