<template>
  <el-form
    ref="merCommBaseInfoMngFormRef"
    label-position="top"
    :rules="merCommBaseInfoMngFormRules"
    :model="form"
    label-width="100px"
  >
    <el-row :gutter="72">
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="管理员账号" prop="loginName">
          <div slot="tooltip" class="other-cls-tips">
            <div class="title">登录商户控台的账号</div>
            <div class="desc">账号会显示在此处，须慎重定义</div>
            <img :src="$URL_OSS_CONFIG.MINIPAPER" width="200" height="200" />
          </div>
          <el-input
            v-model.trim="form.loginName"
            type="text"
            placeholder="请输入管理员账号"
            :maxlength="32"
            show-word-limit
            :disabled="propsCreateMode !== 'create' || disabled"
            oninput="value=value.replace(/[\s]/g, '')"
            @keydown.native="onInputKeyDown"
            @blur="checkHad()"
          ></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <!-- 普通商户入驻和预设商户入驻文案修改 -->
        <el-form-item
          :label="(['A02', 'A12'].includes(sketchType) ? '审核结果' : '') + '是否发送通知'"
          prop="smsSendFlag"
        >
          <el-checkbox v-model="form.smsSendFlag" :disabled="smsSendFlagDisabled" true-label="Y" false-label="N"
            >短信</el-checkbox
          >
          <el-checkbox v-model="form.emailSendFlag" :disabled="smsSendFlagDisabled" true-label="Y" false-label="N"
            >邮箱</el-checkbox
          >
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
import { validateLoginNameGa } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { loginNmExistInsp } from '@/api/bffcustmng/user.js';
export default {
  name: 'AccountMerchantConfig',

  props: {
    propsCreateMode: { type: String, default: 'create' },
    configData: {
      type: Object,
      default: () => ({}),
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    // 商户入驻类型
    sketchType: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      merCommBaseInfoMngFormRules: {
        loginName: [
          {
            required: true,
            message: '请输入管理员账号',
            trigger: 'blur',
          },
          {
            validator: validateLoginNameGa,
            trigger: 'blur',
          },
        ],
      },
      form: {
        ...merDefaultForm.accountInfo,
      },
    };
  },
  computed: {
    // eslint-disable-next-line @fone/func-annotation
    smsSendFlagDisabled: function () {
      // 如果是详情
      if (this.propsCreateMode === 'detail') {
        return true;
      }
      return this.form.loginName ? false : true;
    },
  },
  watch: {
    // 'propsCreateMode': {
    //   /**
    //    * 编辑模式 改变
    //    * @param {*} newValue
    //    * @return {*}
    //    */
    //   handler(newValue) {
    //     this.merCommBaseInfoMngFormRules.loginName = [
    //       {
    //         required: true,
    //         message: '请输入管理员账号',
    //         trigger: 'blur',
    //       },
    //     ];
    //     // 如果是商户新增入驻类型
    //     if (newValue === 'create') {
    //       this.merCommBaseInfoMngFormRules.loginName.push({
    //         validator: validateLoginName,
    //         trigger: 'blur',
    //       });
    //     }
    //   },
    // },
    'configData': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.form = { ...this.form, ...newValue };
      },
      immediate: true,
    },
    'form.loginName': {
      // eslint-disable-next-line @fone/func-annotation
      handler: function (newValue) {
        // 如果新数据的长度为空
        if (!newValue) {
          this.form.smsSendFlag = '';
          this.form.emailSendFlag = '';
        }
      },
    },
    'form.smsSendFlag': {
      // eslint-disable-next-line @fone/func-annotation
      handler: function (newValue) {
        //
        if (newValue) {
          this.$emit('changeNoticeType', newValue, this.form.emailSendFlag);
        }
      },
    },
    'form.emailSendFlag': {
      // eslint-disable-next-line @fone/func-annotation
      handler: function (newValue) {
        //
        if (newValue) {
          this.$emit('changeNoticeType', this.form.smsSendFlag, newValue);
        }
      },
    },
  },
  methods: {
    // 校验必填
    validateForm() {
      let flag = false;
      this.$refs.merCommBaseInfoMngFormRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      return { accountInfo: { ...this.form } };
    },
    //检查管理员帐号是否存在
    async checkHad() {
      const { loginName } = this.form;
      //如果输入管理员帐号，检查管理员帐号是否存在
      if (loginName) {
        await loginNmExistInsp({ loginName });
      }
    },
    /**
     * @description: 限制输入【.和。】
     * @param {*} event
     * @return {*}
     */
    onInputKeyDown(event) {
      // 如果 keyCode 是 190（即 `. `）的时候，就不让输入
      if (event.keyCode === 190) {
        event.preventDefault();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

.wrapper {
  .el-form {
    overflow: inherit;
    padding: 0;
  }

  .card-cls {
    padding: 0;
  }
}

::v-deep {
  .el-autocomplete,
  .el-select {
    width: 100%;
  }

  .el-date-editor.el-input,
  .el-date-editor.el-input__inner {
    width: 100% !important;
  }

  .el-input {
    width: 100% !important;
  }
}

.other-cls-tips {
  .title {
    color: $--color-text-primary;
    font-size: 14px;
    font-weight: 400;
  }

  .desc {
    margin: 8px 0 16px;
    color: $--color-warning;
    font-size: 12px;
    font-weight: 400;
  }
}
</style>
