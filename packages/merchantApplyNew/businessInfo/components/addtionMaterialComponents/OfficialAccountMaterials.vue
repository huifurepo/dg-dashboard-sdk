<template>
  <el-form
    ref="onlineWoaBusiFlagRef"
    label-position="top"
    :rules="formRule"
    :model="form"
    label-width="100px"
    :disabled="disabled"
  >
    <el-row :gutter="72">
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="公众号名称" prop="onlineWoaName">
          <el-input
            v-model="form.onlineWoaName"
            type="text"
            :maxlength="20"
            show-word-limit
            placeholder="请输入公众号名称"
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="测试账号" prop="onlineWoaTestAccount" tooltip="请在此处填写对应的测试账号和密码。">
          <el-input
            v-model="form.onlineWoaTestAccount"
            type="text"
            :maxlength="20"
            show-word-limit
            placeholder="请输入测试账号"
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="测试账号对应密码" prop="onlineWoaTestPassword">
          <el-input
            v-model="form.onlineWoaTestPassword"
            type="text"
            placeholder="请输入测试账号对应密码"
            :maxlength="20"
            show-word-limit
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item
          label="微信公众号主体是否与商户主体一致"
          prop="onlineWoaMatchMerchFlag"
          tooltip="若不一致，则需提供ICP备案/APP/微信公众号/小程序主体与商户的使用授权或开发证明材料，至少提供一份。"
        >
          <el-radio-group
            v-model="form.onlineWoaMatchMerchFlag"
            :disabled="propsCreateMode !== 'create'"
            @input="matchMerchFlagChange"
          >
            <el-radio label="Y">是</el-radio>
            <el-radio label="N">否</el-radio>
          </el-radio-group>
        </normal-form-item>
      </el-col>
    </el-row>
    <el-row style="padding-left: 12px">
      <template v-if="isNeedOnlineMaterial">
        <normal-form-item
          v-for="item in officialAccountFileList"
          :key="item.prop"
          :label="item.label"
          :rules="{ required: isMaterialExempWork, message: `请上传${item.label}`, trigger: 'change' }"
          class="file-wrapper"
          :prop="item.prop"
          tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
        >
          <normal-upload v-model="form[item.prop]" :disabled="uploadDisabled" />
          <el-input v-show="false" v-model="form[item.prop]" />
        </normal-form-item>
      </template>
      <normal-form-item
        v-if="form.onlineWoaMatchMerchFlag === 'N'"
        label="使用授权函，开发证明材料"
        :rules="{ required: isMaterialExempWork, message: '请上传使用授权函，开发证明材料', trigger: 'change' }"
        class="file-wrapper"
        prop="onlineWoaAuthorizationLetters"
        tooltip="支持文件上传，最大支持10M。"
      >
        <normal-upload v-model="form.onlineWoaAuthorizationLetters" type="doc" :disabled="uploadDisabled" />
        <el-input v-show="false" v-model="form.onlineWoaAuthorizationLetters" />
      </normal-form-item>
    </el-row>
  </el-form>
</template>
<script>
export default {
  name: 'OfficialAccountMaterials',
  components: {},
  props: {
    propsCreateMode: { type: String, default: 'create' },
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 是否需要材料
    isNeedOnlineMaterial: {
      type: Boolean,
      default: true,
    },
    // 材料是否必填
    isMaterialExempWork: {
      type: Boolean,
      default: true,
    },
    // 图片上传是否支持编辑
    uploadDisabled: {
      type: Boolean,
      default: false,
    },
    // 非kyc老商户字段免除
    notKycFlagEditExemp: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      form: {
        // onlineWoaBusiFlag: 'Y', //线上公众号业务标识：Y/N
        onlineWoaAuthorizationLetters: '', //线上公众号使用授权函或开发证明材料（线上公众号与商户主体不一致时需要）
        onlineWoaName: '', //公众号名称
        onlineWoaTestAccount: '', //测试账号
        onlineWoaTestPassword: '', //测试账号对应密码
        onlineWoaMatchMerchFlag: '', //微信公众号主体是否与商户主体一致
        onlineWoaFunctionHomePicture: '', //功能首页
        onlineWoaProductDetailPage: '', //服务/商品明细页面
        onlineWoaOrderScenarioPage: '', //下单场景页面
        onlineWoaPaymentPage: '', //支付页面
      },
      officialAccountFileList: [
        // {
        //   prop: 'onlineWoaFunctionHomePicture',
        //   label: '	功能首页',
        // },
        // {
        //   prop: 'onlineWoaProductDetailPage',
        //   label: '服务/商品明细页面',
        // },
        // {
        //   prop: 'onlineWoaOrderScenarioPage',
        //   label: '下单场景页面',
        // },
        // {
        //   prop: 'onlineWoaPaymentPage',
        //   label: '支付页面',
        // },
      ],
      //公众号校验规则
      formRule: {
        onlineWoaName: [
          {
            required: true,
            message: '请输入公众号名称',
            trigger: 'blur',
          },
        ],
        onlineWoaTestAccount: [
          {
            required: false,
            message: '请输入测试账号',
            trigger: 'blur',
          },
        ],
        onlineWoaTestPassword: [
          {
            required: false,
            message: '请输入测试账号对应密码',
            trigger: 'blur',
          },
        ],
      },
    };
  },
  watch: {
    configData: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.form = Object.assign(this.form, newValue);
      },
      immediate: true,
    },
    notKycFlagEditExemp: {
      /**
       * 监听非kyc商户免除字段必填
       * @param {Object} newValue
       */
      handler(newValue) {
        // 非必填是时表单字段校验为非必填
        if (!newValue) {
          for (const key in this.formRule) {
            this.formRule[key][0].required = newValue;
          }
        }
      },
      immediate: true,
    },
  },
  methods: {
    /**
     * 主体是否与商户主体一致
     * @param {String} value 值
     */
    matchMerchFlagChange(value) {
      // 如果不一致清空数据
      if (value === 'Y') {
        this.form.onlineWoaAuthorizationLetters = '';
      }
    },
    // 表单验证
    validateForm() {
      let flag = false;
      this.$refs.onlineWoaBusiFlagRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      return { ...this.form };
    },
  },
};
</script>
<style lang="scss" scoped>
.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}
</style>
