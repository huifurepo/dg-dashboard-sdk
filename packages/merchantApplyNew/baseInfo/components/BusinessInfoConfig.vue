<template>
  <el-form
    ref="businessInformationFormRef"
    label-position="top"
    :rules="businessInformationFormRules"
    :model="form"
    label-width="100px"
  >
    <el-row>
      <el-col v-if="propsCustType === '1' && propsSketchType !== 'A12'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="公司类型" prop="entType">
          <!-- 允许修改公司类型-1127 -->
          <el-select v-model="form.entType" placeholder="请选择公司类型">
            <el-option v-for="(val, key) in entTypeOptions" :key="key" :label="val" :value="key" />
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="商户简称" prop="shortName">
          <el-input
            v-model="form.shortName"
            placeholder="请输入商户简称"
            :maxlength="20"
            show-word-limit
            :disabled="propsCreateMode === 'detail'"
            @blur="shortNameChange()"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col v-if="propsCustType === '1'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="英文名称" prop="enName">
          <el-input
            v-model="form.enName"
            placeholder="请输入英文名称"
            :maxlength="124"
            show-word-limit
            :disabled="propsCreateMode === 'detail'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col v-if="propsCustType === '1'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item show-tips tooltip="传统POS的小票最多支持20个汉字" label="小票名称" prop="receiptName">
          <el-input
            v-model="form.receiptName"
            placeholder="请输入小票名称"
            :maxlength="40"
            show-word-limit
            :disabled="propsCreateMode === 'detail'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col v-if="propsCustType === '1'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="客服电话" prop="servicePhone">
          <el-input
            v-model.trim="form.servicePhone"
            placeholder="请输入客服电话"
            :maxlength="32"
            show-word-limit
            :disabled="propsCreateMode === 'detail'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="商户经营地区" prop="provId" tooltip="可输入关键字快速检索">
          <normal-area
            ref="indvAddrRef"
            :required-flag="true"
            :disabled-slef="propsCreateMode === 'detail'"
            :prov-id.sync="form.provId"
            :city-id.sync="form.areaId"
            :area-id.sync="form.districtId"
          >
          </normal-area>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="商户经营详细地址" prop="detailAddr" class="custer-form-item-css">
          <span v-if="propsCustType === '1'" slot="labelEnd">
            <el-checkbox v-model="syncRegDetail" true-label="Y" false-label="N" @change="syncRegDetailData">
              同注册详细地址
            </el-checkbox>
          </span>
          <el-input
            v-model.trim="form.detailAddr"
            placeholder="请输入详细地址"
            :maxlength="256"
            :minlength="4"
            show-word-limit
            :disabled="propsCreateMode === 'detail'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col v-if="propsSketchType !== 'A12' && showMccByPermissionsAuth" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item
          label="所属行业"
          prop="mcc"
          show-tips
          :tooltip="propsCustType === '1' ? '请先选择公司类型' : ''"
        >
          <el-select :value="form.mcc" placeholder="请选择所属行业" :disabled="checkMcc" filterable @change="mccChange">
            <el-option
              v-for="(item, index) in mccList"
              :key="index"
              :label="`${item.mccName}-${item.mccCode}`"
              :value="item.mccCode"
            />
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="外部商户号">
          <el-input
            v-model.trim="form.extMerId"
            placeholder="请输入外部商户号"
            :maxlength="64"
            show-word-limit
            :disabled="propsCreateMode === 'detail'"
          ></el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <el-row style="margin-left: 3px">
      <!-- 线上场景 -->
      <span v-if="propsOnlineSceneFlag === 'Y'">
        <normal-form-item
          v-for="item in onlineFileList"
          :key="item.prop"
          :label="item.label"
          :rules="{ required: isMaterialExemp, message: `请上传${item.label}`, trigger: 'change' }"
          class="file-wrapper"
          :prop="item.prop"
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
        >
          <normal-upload v-model="form[item.prop]" :disabled="uploadDisabled" :need-compress-flag="true" />
          <el-input v-show="false" v-model="form[item.prop]" />
        </normal-form-item>
      </span>
      <!-- 线上线下 -->
      <span>
        <normal-form-item
          v-for="item in onOfflineFileList"
          :key="item.prop"
          :label="item.label"
          :rules="{ required: isMaterialExemp, message: `请上传${item.label}`, trigger: 'change' }"
          class="file-wrapper"
          :prop="item.prop"
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
        >
          <normal-upload v-model="form[item.prop]" :disabled="uploadDisabled" :need-compress-flag="true" />
          <el-input v-show="false" v-model="form[item.prop]" />
        </normal-form-item>
      </span>
    </el-row>
  </el-form>
</template>

<script>
import { ENT_TYPE_ENTER_MAP } from '@/config/enum-map/base-info-enum';
import {
  validateDetailAddrNew,
  validateEnName,
  validateReceiptName,
  validateServicePhone,
  validateShortName,
} from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { queryMccInfoList } from '@/api/bffcustmng/common';
import { notEmpty } from '@/utils/comm';

export default {
  name: 'BusinessInformation',
  components: {},
  props: {
    // 线上标识
    propsOnlineSceneFlag: { type: String, default: 'N' },
    // 线下标识
    propsOfflineSceneFlag: { type: String, default: 'Y' },
    propsCreateMode: { type: String, default: 'create' },
    // 企业/小微标识
    propsCustType: { type: String, default: '1' },
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsIsExitAreaFlag: {
      type: String,
      default: 'N',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    propsAddressData: {
      type: Object,
      default: () => ({
        provId: '',
        areaId: '',
      }),
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [] }),
    },
    propsSketchType: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      mccTips: '', //mcc变更提示语
      form: { ...merDefaultForm.entBaseInfo.businessInfo },
      // 公司类型列表
      entTypeOptions: ENT_TYPE_ENTER_MAP,
      mccList: [],
      businessInformationFormRules: {
        detailAddr: [
          { required: true, message: '请输入商户经营详细地址', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              validateDetailAddrNew(rule, value, callback, '经营详细地址的长度不符合要求，必须为4-256个字符');
            },
            trigger: ['blur', 'change'],
          },
        ],
        provId: [{ required: true, message: '请选择商户经营地区', trigger: 'change' }],
        shortName: [
          { required: true, message: '请输入商户简称', trigger: 'blur' },
          { validator: validateShortName, trigger: 'blur' },
        ],
        mcc: [{ required: true, message: '请选择平台所属行业', trigger: 'change' }],
        entType: [{ required: true, message: '请选择公司类型', trigger: ['change', 'blur'] }],
        enName: [
          { required: false, message: '请输入英文名称', trigger: 'blur' },
          { validator: validateEnName, trigger: ['blur', 'change'] },
        ],
        receiptName: [
          { required: true, message: '请输入小票名称', trigger: ['blur', 'change'] },
          { validator: validateReceiptName, trigger: ['blur', 'change'] },
        ],
        servicePhone: [
          {
            validator: (rule, value, callback) => {
              // 非空数据
              if (notEmpty(value)) {
                validateServicePhone(rule, value, callback);
              } else {
                callback();
              }
            },
            trigger: 'blur',
          },
        ],
      },
      // 仅线上
      onlineFileList: [
        // {
        //   prop: 'companyReceptionPicIdF478',
        //   label: '公司前台照',
        // },
        // {
        //   prop: 'companyWorkspacePicIdF371',
        //   label: '工作区域照',
        // },
      ],
      // 线上线下
      onOfflineFileList: [
        {
          prop: 'shopFrontDoorPicIdF22',
          label: '店铺门头照',
        },
        {
          prop: 'shopInnerPicIdF24',
          label: '店铺内景/工作区域照',
        },
        {
          prop: 'shopCheckoutCounterPicIdF105',
          label: '店铺收银台/公司前台照',
        },
      ],
      hasOldMcc: true, // 用来判断老商户变更初始是否有mcc，没有mcc支持变更
      syncRegDetail: 'N', // 是否同步商户注册详细地址
    };
  },
  computed: {
    // 反洗钱展示判断
    showMccByPermissionsAuth: function () {
      let showFlag = true;
      //
      if (!this.$checkPermissionsAuthWithoutConfig && this.propsCustType !== '1') {
        showFlag = false;
      }
      return showFlag;
    },
    // 材料免除判断\6运营类
    isMaterialExemp: function () {
      return !this.propsControlFlags.materialExemptFlags.includes('12');
    },
    // 审核中和 待签约状态下上传组件不可使用
    uploadDisabled: function () {
      return this.$route.query.status && ['02', '04'].includes(this.$route.query.status);
    },
    //变更MCC时是否提示
    showMccChangeTips() {
      const { wechatPayPreAuthFlag, alipayPreAuthFlag, preAuthorization, balancePayConfigFlag, splitConfigFlag } =
        this.propsControlFlags;
      const flagList = [
        wechatPayPreAuthFlag,
        alipayPreAuthFlag,
        preAuthorization,
        balancePayConfigFlag,
        splitConfigFlag,
      ];
      const tipTitle = {
        splitConfigFlag: '多方分账',
        wechatPayPreAuthFlag: '微信预授权',
        alipayPreAuthFlag: '支付宝预授权',
        preAuthorization: 'POS刷卡预授权',
        balancePayConfigFlag: '余额支付',
      };
      const tipList = [];
      //当MCC从有值切换到其它值时，判断一下当前商户是否开通了多方分账，微信预授权，支付宝预授权，POS刷卡预授权，余额支付。
      if (flagList.includes('Y')) {
        for (const key in tipTitle) {
          //获取开通的功能名称
          if (this.propsControlFlags[key] === 'Y') {
            tipList.push(tipTitle[key]);
          }
        }
        this.mccTips = '变更行业会影响已经开通的' + tipList.join('、') + '功能，确定更改会清空以上配置，请知悉！';
        return true;
      }
      return false;
    },
    // 退回、拒签申请单支持修改公司类型
    checkEntType: function () {
      const { status } = this.$route.query;
      const statusBoolean = ['03', '08'].includes(status);
      return (this.propsCreateMode !== 'create' || this.isEdit) && !statusBoolean;
    },
    // 退回、拒签申请单支持修改所属行业
    checkMcc: function () {
      const { status } = this.$route.query;
      const statusBoolean = ['03', '08'].includes(status);
      return (this.propsCreateMode !== 'create' || (this.isEdit && this.hasOldMcc)) && !statusBoolean;
    },
  },
  watch: {
    'configData': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.form = { ...this.form, ...newValue };
        const { shortName = '', receiptName = '' } = this.form;
        //小票名称同商户简称，如果小票名称有值不随商户简称修改
        if (shortName && !receiptName) {
          this.form.receiptName = shortName;
        }
        // 初始没有mcc
        if (Object.keys(newValue)?.length && !newValue.mcc) {
          this.hasOldMcc = false;
        }
      },
      immediate: true,
      deep: true,
    },
    /**
     * 同步经营地址数据
     * @param {Object} newValue
     */
    'form.areaId': {
      // 监听传入数据
      handler: function () {
        const { provId, areaId } = this.form;
        this.propsAddressData.provId = provId;
        this.propsAddressData.areaId = areaId;
      },
      immediate: true,
    },
    'propsCustType': {
      immediate: true,
      /**
       * 监听mcc参数变化重新获取mccList数据
       * @param {Object} newValue
       */
      handler: function () {
        //预设商户入驻不再查询MCC列表   update:获取MCC列表方法放在此处，解决商户入驻直接进入第二步，返回第一步未获取mcc列表的问题
        if (this.propsSketchType !== 'A12') {
          this.getMccList();
        }
      },
    },
    /**
     * 公司类型变更用来给法人信息特判使用
     * @param {String} newValue
     */
    'form.entType': function (newValue) {
      this.propsControlFlags.entType = newValue;
      //预设商户入驻不再查询MCC列表   update:获取MCC列表方法放在此处，解决商户入驻直接进入第二步，返回第一步未获取mcc列表的问题
      if (this.propsSketchType !== 'A12') {
        this.getMccList();
      }
    },
  },
  created() {
    // 反洗钱
    if (!this.$checkPermissionsAuthWithoutConfig) {
      this.form.mcc = 'H5311L';
    }
  },
  methods: {
    /**
     * mcc变更（变更需要）
     * @param {Object} newValue
     */
    mccChange(e) {
      // 修改为不提示直接变更
      this.form.mcc = e;
      this.propsControlFlags.mcc = e;
      this.propsControlFlags.wechatPayPreAuthFlag = 'N';
      this.propsControlFlags.alipayPreAuthFlag = 'N';
      this.propsControlFlags.preAuthorization = 'N';
    },
    // 获取mcc List
    async getMccList() {
      this.mccList = [];
      const { entType } = this.form;
      // 没有选择公司类型 不请求接口
      if (!entType && this.propsCustType === '1') return;
      const params = { custType: this.propsCustType };
      // 企业商户 添加公司类型参数
      params.entType = entType && this.propsCustType === '1' ? entType : '';
      const { data } = await queryMccInfoList(params).catch(() => {
        return {};
      });
      this.mccList = data?.resultList || [];
    },
    // 表单校验
    validateForm() {
      let flag = false;
      this.$refs.businessInformationFormRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      const businessInfo = { ...this.form };
      return { businessInfo };
    },
    //商户简称输入完成
    shortNameChange() {
      const { shortName = '', receiptName = '' } = this.form;
      //小票名称同商户简称，如果小票名称有值不随商户简称修改
      if (shortName && !receiptName) {
        this.form.receiptName = shortName;
      }
    },
    /**
     * 同步注册详细地址信息
     * @param {String} status
     */
    syncRegDetailData(status) {
      // 勾选状态
      if (status === 'Y') {
        this.$emit('getSyncModuleData', (currentBaseInfo) => {
          // 营业执照信息
          const { licenseInfo } = currentBaseInfo || {};
          const { regDetail } = licenseInfo || {};
          // 存在已经填写的商户注册详细地址
          if (notEmpty(regDetail)) {
            this.form.detailAddr = regDetail;
          }
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}

.custer-form-item-css {
  ::v-deep {
    .el-form-item__label {
      width: 100%;
    }
  }
}
</style>
