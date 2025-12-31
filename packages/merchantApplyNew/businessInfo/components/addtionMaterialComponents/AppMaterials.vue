<template>
  <el-form
    ref="onlineAppBusiFlagRef"
    label-position="top"
    :rules="formRule"
    :model="form"
    label-width="100px"
    :disabled="disabled"
  >
    <el-row :gutter="72">
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="App名称" prop="onlineAppName">
          <el-input
            v-model="form.onlineAppName"
            type="text"
            :maxlength="20"
            show-word-limit
            placeholder="请输入App名称"
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item
          label="App下载地址"
          prop="onlineAppDownloadUrl"
          tooltip="APP下载地址【选填】【若无法通过主流应用市场（IOS&安卓）下载，请提供有效下载链接】"
        >
          <el-input
            v-model="form.onlineAppDownloadUrl"
            type="text"
            placeholder="请输入App下载地址"
            :maxlength="200"
            show-word-limit
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="测试账号" prop="onlineAppTestAccount" tooltip="请在此处填写对应的测试账号和密码。">
          <el-input
            v-model="form.onlineAppTestAccount"
            type="text"
            :maxlength="20"
            show-word-limit
            placeholder="请输入测试账号"
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="测试账号对应密码" prop="onlineAppTestPassword">
          <el-input
            v-model="form.onlineAppTestPassword"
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
          label="App主体是否与商户主体一致"
          prop="onlineAppMatchMerchFlag"
          tooltip="若不一致，则需提供ICP备案/APP/微信公众号/小程序主体与商户的使用授权或开发证明材料，至少提供一份。"
          style="height: 36px"
        >
          <el-radio-group v-model="form.onlineAppMatchMerchFlag" :disabled="propsCreateMode !== 'create'">
            <el-radio label="Y">是</el-radio>
            <el-radio label="N">否</el-radio>
          </el-radio-group>
        </normal-form-item>
      </el-col>
      <template v-if="onlineAppBusiFlagDisabled">
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <normal-form-item
            label="AppID"
            prop="onlineAppId"
            tooltip="请填写已认证的应用AppID，AppID主体应与商户主体/渠道商主体任一保持一致，并承诺该AppID的使用已取得授权。"
          >
            <el-input
              v-model="form.onlineAppId"
              type="text"
              placeholder="请输入AppID"
              :disabled="propsCreateMode !== 'create'"
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <normal-form-item label="AppID认证主体名称" prop="onlineAppIdName">
            <el-input
              v-model="form.onlineAppIdName"
              type="text"
              placeholder="请输入AppID认证主体名称"
              :disabled="propsCreateMode !== 'create'"
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <normal-form-item label="补充说明" tooltip="App经营内容，建议文字描述清晰，请填写补充说明，512字以内。">
            <el-input
              v-model="form.onlineAppSupplement"
              type="text"
              placeholder="请输入补充说明"
              :maxlength="512"
              show-word-limit
              :disabled="propsCreateMode !== 'create'"
            ></el-input>
          </normal-form-item>
        </el-col>
      </template>
    </el-row>
    <el-row style="padding-left: 12px">
      <template v-if="isNeedOnlineMaterial">
        <normal-form-item
          v-for="item in appFileList"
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
        v-if="form.onlineAppMatchMerchFlag === 'N'"
        label="使用授权函，开发证明材料"
        :rules="{ required: isMaterialExempWork, message: '请上传使用授权函，开发证明材料', trigger: 'change' }"
        class="file-wrapper"
        prop="onlineAppAuthorizationLetters"
        tooltip="支持文件上传，最大支持10M。"
      >
        <normal-upload v-model="form.onlineAppAuthorizationLetters" type="doc" :disabled="uploadDisabled" />
        <el-input v-show="false" v-model="form.onlineAppAuthorizationLetters" />
      </normal-form-item>
      <normal-form-item v-if="onlineAppBusiFlagDisabled" label="补充材料" class="file-wrapper">
        <div slot="tooltip">
          1）若特约商户为国有企业（国资控股超67%）或从业机构的同集团企业，请提供股权关系证明（如股权关系图、外部渠道查询截图等）；<br />
          2）若特约商户与政府机构合作项目，请提供合作协议，协议内容需体现合作双方信息、app经营内容信息及双方盖章页；<br />
          3）支持文件上传，最大10M
        </div>
        <normal-upload v-model="form.onlineAppOtherMaterial" type="doc" :disabled="uploadDisabled" />
        <el-input v-show="false" v-model="form.onlineAppOtherMaterial" />
      </normal-form-item>
    </el-row>
  </el-form>
</template>
<script>
export default {
  name: 'AppMaterials',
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
    // 微信开通了app支付
    onlineAppBusiFlagDisabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        onlineAppAuthorizationLetters: '', //线上APP使用授权函或开发证明材料（线上APP与商户主体不一致时需要）
        onlineAppName: '', //APP名称
        onlineAppDownloadUrl: '', //App下载地址
        onlineAppTestAccount: '', //测试账号
        onlineAppTestPassword: '', //测试账号对应密码
        onlineAppMatchMerchFlag: 'Y', //微信公众号主体是否与商户主体一致
        onlineAppId: '',
        onlineAppIdName: '',
        onlineAppSupplement: '',
        onlineAppFunctionHomePicture: '', //功能首页
        onlineAppProductDetailPage: '', //服务/商品明细页面
        onlineAppOrderScenarioPage: '', //下单场景页面
        onlineAppPaymentPage: '', //支付页面
        onlineAppOtherMaterial: '',
      },
      appFileList: [
        // {
        //   prop: 'onlineAppFunctionHomePicture',
        //   label: '	功能首页',
        // },
        // {
        //   prop: 'onlineAppProductDetailPage',
        //   label: '服务/商品明细页面',
        // },
        // {
        //   prop: 'onlineAppOrderScenarioPage',
        //   label: '下单场景页面',
        // },
        // {
        //   prop: 'onlineAppPaymentPage',
        //   label: '支付页面',
        // },
      ],
      //app校验规则
      formRule: {
        onlineAppName: [
          {
            required: true,
            message: '请输入App名称',
            trigger: 'blur',
          },
        ],
        onlineAppDownloadUrl: [
          {
            required: true,
            message: '请输入App下载地址',
            trigger: 'blur',
          },
        ],
        onlineAppTestAccount: [
          {
            required: false,
            message: '请输入测试账号',
            trigger: 'blur',
          },
        ],
        onlineAppTestPassword: [
          {
            required: false,
            message: '请输入测试账号对应密码',
            trigger: 'blur',
          },
        ],
        onlineAppId: [{ required: true, message: '请输入AppID', trigger: 'blur' }],
        onlineAppIdName: [{ required: true, message: '请输入AppID认证主体名称', trigger: 'blur' }],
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
        this.form.onlineAppAuthorizationLetters = '';
      }
    },
    // 表单验证
    validateForm() {
      let flag = false;
      this.$refs.onlineAppBusiFlagRef.validate((valid) => {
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
