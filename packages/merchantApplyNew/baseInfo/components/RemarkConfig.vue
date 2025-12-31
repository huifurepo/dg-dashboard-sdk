<template>
  <el-form ref="remarkFormRef" label-position="top" :model="form">
    <normal-form-item label="" prop="remarks">
      <el-input
        v-model.trim="form.remarks"
        type="textarea"
        placeholder="请输入备注"
        :maxlength="300"
        show-word-limit
        :disabled="propsCreateMode !== 'create' || disabled"
      ></el-input>
    </normal-form-item>
  </el-form>
</template>

<script>
export default {
  name: 'RemarkConfig',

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
    remarks: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      form: {
        remarks: '',
      },
    };
  },
  computed: {},
  watch: {
    configData: {
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 备注
        const { custType, entBaseInfo, indvBaseInfo } = newValue;
        this.form.remarks = custType === '1' ? entBaseInfo?.remarks : indvBaseInfo?.remarks || '';
      },
    },
    remarks: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.form.remarks = newValue || '';
      },
    },
  },
  methods: {
    // 获取表单数据
    getFormData() {
      return { ...this.form };
    },
  },
};
</script>
