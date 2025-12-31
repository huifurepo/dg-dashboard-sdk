<template>
  <div>
    <el-form ref="personalRef" label-position="top" size="small" label-width="100px" :rules="rules" :model="form">
      <el-row :gutter="24">
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="姓名" prop="name">
            <el-input
              v-model="form.name"
              placeholder="请输入姓名"
              :maxlength="20"
              :disabled="propsCreateMode === 'detail'"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="手机号" prop="mobileNo" tooltip="接收登录和电子协议信息">
            <el-input
              v-model.trim="form.mobileNo"
              placeholder="请输入手机号"
              :maxlength="11"
              :disabled="propsCreateMode === 'detail'"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="邮箱" prop="email" tooltip="接收登录信息">
            <el-input
              v-model="form.email"
              placeholder="请输入邮箱"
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
import { validateEmail, validateMp, validateName2 } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';

export default {
  name: 'PersonalConfig',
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
  },
  data() {
    return {
      form: {
        ...merDefaultForm.indvBaseInfo,
      },
      rules: {
        name: [
          {
            required: true,
            message: '姓名',
            trigger: 'blur',
          },
          {
            validator: validateName2,
            trigger: 'blur',
          },
        ],
        mobileNo: [
          {
            required: true,
            message: '请输入手机号',
            trigger: 'blur',
          },
          {
            validator: validateMp,
            trigger: 'blur',
          },
        ],
        email: [
          {
            required: true,
            message: '请输入邮箱',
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
      immediate: true,
    },
  },
  methods: {
    // 表单校验
    validateForm() {
      let flag = false;
      this.$refs.personalRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      return { indvBaseInfo: { ...this.form } };
    },
  },
};
</script>
