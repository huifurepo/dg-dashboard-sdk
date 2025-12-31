<template>
  <div>
    <el-form ref="contactRef" label-position="top" size="small" label-width="100px" :rules="rules" :model="form">
      <el-row :gutter="24">
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="管理员姓名" prop="contactName">
            <el-input
              v-model="form.contactName"
              placeholder="请输入管理员姓名"
              :maxlength="10"
              :disabled="propsCreateMode === 'detail'"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="商户管理员手机号" prop="contactMobileNo" tooltip="接收登录信息">
            <el-input
              v-model.trim="form.contactMobileNo"
              placeholder="请输入商户管理员手机号"
              :maxlength="11"
              :disabled="propsCreateMode === 'detail'"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="商户管理员邮箱" prop="contactEmail" tooltip="接收登录信息">
            <el-input
              v-model="form.contactEmail"
              placeholder="请输入商户管理员邮箱"
              :disabled="propsCreateMode === 'detail'"
              :maxlength="32"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import { validateEmail, validateMpNew, validateName4 } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { notEmpty } from '@/utils/comm';

export default {
  name: 'ContactConfig',
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsCreateMode: {
      type: String,
      default: 'create',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    syncContactName: {
      type: String,
      default: '',
    },
    propsRequiredState: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    const contactNameRequired = this.propsRequiredState;
    return {
      form: {
        ...merDefaultForm.entBaseInfo.contactInfo,
      },
      rules: {
        contactName: [
          {
            required: contactNameRequired,
            message: '请输入管理员账号',
            trigger: 'blur',
          },
          {
            validator: validateName4,
            trigger: 'blur',
          },
        ],
        contactMobileNo: [
          {
            required: true,
            message: '请输入商户管理员手机号',
            trigger: 'blur',
          },
          {
            validator: (rule, value, callback) => {
              validateMpNew(rule, value, callback, '管理员手机号码不符合要求');
            },
            trigger: 'blur',
          },
        ],
        contactEmail: [
          {
            required: true,
            message: '请输入管理员邮箱',
            trigger: 'blur',
          },
          {
            validator: (rule, value, callback) => {
              if(value.length>32){
                callback(new Error('联系人电子邮箱格长度不符合要求'));
              }else{
                validateEmail(rule, value, callback, '管理员手机号码不符合要求');
              }
            },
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
       * @param {*} newValue
       */
      handler: function (newValue) {
        this.form = { ...this.form, ...newValue };
      },
    },
    syncContactName: {
      /**
       * 监听传入数据，回显页面
       * @param {*} newValue
       */
      handler: function (newValue) {
        //
        if (notEmpty(newValue)) {
          this.form.contactName = newValue;
        }
      },
    },
  },
  methods: {
    // 表单校验
    validateForm() {
      let flag = false;
      this.$refs.contactRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      return { contactInfo: { ...this.form } };
    },
  },
};
</script>
