<template>
  <el-form
    ref="onlineOtherBusiFlagRef"
    label-position="top"
    :rules="formRule"
    :model="form"
    label-width="100px"
    :disabled="disabled"
  >
    <el-row :gutter="72">
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="有效信息或链接地址" prop="onlineOtherValidInfo">
          <el-input
            v-model="form.onlineOtherValidInfo"
            type="text"
            :maxlength="200"
            show-word-limit
            placeholder="请输入有效信息或链接地址"
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="测试账号" prop="onlineOtherTestAccount" tooltip="请在此处填写对应的测试账号和密码。">
          <el-input
            v-model="form.onlineOtherTestAccount"
            type="text"
            :maxlength="20"
            show-word-limit
            placeholder="请输入测试账号"
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="测试账号对应密码" prop="onlineOtherTestPassword">
          <el-input
            v-model="form.onlineOtherTestPassword"
            type="text"
            placeholder="请输入测试账号对应密码"
            :maxlength="20"
            show-word-limit
            :disabled="propsCreateMode !== 'create'"
          ></el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <el-row v-if="isNeedOnlineMaterial" style="padding-left: 12px">
      <normal-form-item
        v-for="item in fileList"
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
    </el-row>
  </el-form>
</template>
<script>
export default {
  name: 'OtherConfMaterials',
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
        onlineOtherValidInfo: '', //有效信息或链接地址
        onlineOtherTestAccount: '', //测试账号
        onlineOtherTestPassword: '', //测试账号对应密码
        onlineOtherFunctionHomePicture: '', //功能首页
        onlineOtherProductDetailPage: '', //服务/商品明细页面
        onlineOtherOrderScenarioPage: '', //下单场景页面
        onlineOtherPaymentPage: '', //支付页面
      },
      fileList: [
        // {
        //   prop: 'onlineOtherFunctionHomePicture',
        //   label: '	功能首页',
        // },
        // {
        //   prop: 'onlineOtherProductDetailPage',
        //   label: '服务/商品明细页面',
        // },
        // {
        //   prop: 'onlineOtherOrderScenarioPage',
        //   label: '下单场景页面',
        // },
        // {
        //   prop: 'onlineOtherPaymentPage',
        //   label: '支付页面',
        // },
      ],
      //其他校验规则
      formRule: {
        onlineOtherValidInfo: [
          {
            required: true,
            message: '请输入有效信息或链接地址',
            trigger: 'blur',
          },
        ],
        onlineOtherTestAccount: [
          {
            required: false,
            message: '请输入测试账号',
            trigger: 'blur',
          },
        ],
        onlineOtherTestPassword: [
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
    // 表单验证
    validateForm() {
      let flag = false;
      this.$refs.onlineOtherBusiFlagRef.validate((valid) => {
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
