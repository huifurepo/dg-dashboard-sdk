<template>
  <component :is="containerNodeName" header="其它材料" data-section="其它材料" data-ismain>
    <el-form
      ref="otherMaterialsFormRef"
      label-position="top"
      :rules="formRule"
      :model="form"
      label-width="100px"
      :disabled="disabled"
    >
      <el-row style="padding-left: 12px">
        <normal-form-item
          v-for="item in fileList"
          :key="item.prop"
          :label="item.label"
          :rules="{ required: isMaterialExempWork, message: `请上传${item.label}`, trigger: 'change' }"
          class="file-wrapper"
          :prop="item.prop"
          tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
        >
          <normal-upload
            v-model="form[item.prop]"
            :type="item.defaultType"
            :accept="item.acceptSuffix"
            :disabled="uploadDisabled"
          />
          <el-input v-show="false" v-model="form[item.prop]" />
        </normal-form-item>
      </el-row>
    </el-form>
  </component>
</template>
<script>
import CommonCard from '@/components/CommonCard.vue';
import { OTHER_MATERIALS_LIST } from '@/config/enum-map/business-info-enum';
import { cloneDeep, isEmpty } from 'lodash-es';

export default {
  name: 'OtherMaterialsConf',
  components: { CommonCard },
  props: {
    propsCreateMode: { type: String, default: 'create' },
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], kycFlag: 'Y' }),
    },
    // 图片上传是否支持编辑
    uploadDisabled: {
      type: Boolean,
      default: false,
    },
    // 是否使用CommonCard
    containerNodeName: {
      type: String,
      default: 'CommonCard',
    },
  },
  data() {
    return {
      form: this.initFormKeys(),
      fileList: cloneDeep(OTHER_MATERIALS_LIST),
      //其他校验规则
      formRule: {},
    };
  },
  computed: {
    // 其它材料，选填
    isMaterialExempWork: function () {
      // return !this.propsControlFlags.materialExemptFlags.includes('6');
      return false;
    },
  },
  watch: {
    configData: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        //
        if (!isEmpty(newValue)) {
          this.form = Object.assign(this.form, newValue);
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    // 初始化form数据
    initFormKeys() {
      const tempJson = {};
      OTHER_MATERIALS_LIST.forEach((item) => {
        tempJson[item.prop] = '';
      });
      return tempJson;
    },
    // 表单验证
    validateForm() {
      let flag = false;
      this.$refs.otherMaterialsFormRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      return { otherRegBusiFileInfo: { ...this.form } };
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
