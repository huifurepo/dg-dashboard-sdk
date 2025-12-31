<template>
  <el-dialog
    title="资料补充"
    v-bind="$attrs"
    width="1050px"
    :close-on-click-modal="false"
    @close="close"
    @open="handleOpen"
  >
    <el-form ref="elForm" label-position="top" :model="formData" :rules="formRules" class="form-content">
      <el-row :gutter="24">
        <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
          <normal-form-item label="商户号">
            <el-input disabled :value="formData.huifu_id"></el-input>
          </normal-form-item>
        </el-col>
        <!-- 此处注释 是否显示法人证件类型 持卡人证件类型，以防后续使用到 -->
        <!--法人的证件信息展示的话，就对应的法人证件类型的选择才展示 -->
        <!-- <el-col :span="8" v-if="supMaterialsType.includes('F02')">
          <normal-form-item label="法人证件类型">
            <el-select disabled placeholder="请选择法人证件类型" v-model="formData.legal_cert_type">
              <el-option v-for="item in cardTypeList" :label="item.label" :value="item.key" :key="item.key"></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col :span="8">
          <normal-form-item label="持卡人证件类型" class="no-margin">
            <el-select disabled placeholder="请选择持卡人证件类型" v-model="formData.cert_type">
              <el-option v-for="item in cardTypeList" :label="item.label" :value="item.key" :key="item.key"></el-option>
            </el-select>
          </normal-form-item>
        </el-col> -->
      </el-row>
      <el-row>
        <template v-for="item in formList">
          <el-col v-if="supMaterialsType.includes(item.key)" :key="item.key" :xs="4" :sm="4" :md="4" :lg="4" :xl="4">
            <normal-form-item :label="item.label" :prop="item.key">
              <single-upload v-model="formData[item.key]" :background-url="item.bg"></single-upload>
            </normal-form-item>
          </el-col>
        </template>
      </el-row>
    </el-form>

    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="onSubmit">提 交</el-button>
    </div>
  </el-dialog>
</template>
<script>
import SingleUpload from '@/components/SingleUpload';
// import { mapGetters } from 'vuex';
import { saveAfterAudit } from '@/api/bff/ocr';
import global_enum from '@/global.conf';
export default {
  name: 'UpdateInfoDialog',
  components: { SingleUpload },
  props: {
    merInfo: {
      type: Object,
      // eslint-disable-next-line no-empty-function
      default: () => {},
    },
  },
  data() {
    return {
      formData: {
        // 商户号
        huifu_id: '',
        // 法人证件类型
        // legal_cert_type: '',
        // 持卡人证件类型
        // cert_type: '',
      },
      formList: global_enum.file_list_enum,
      formRules: {},
      supMaterialsType: [],
      // cardTypeList: [
      //   { key: '00', label: '身份证' },
      //   { key: '01', label: '护照' },
      //   { key: '11', label: '港澳台通信证' },
      //   { key: '07', label: '其他' },
      // ],
    };
  },
  computed: {
    // ...mapGetters(['products']),
    products() {
      return this.$hfStore.getters.products;
    },
  },

  methods: {
    handleOpen() {
      // cert_type, legal_cert_type
      const { huifu_id, sup_materials_type = '' } = this.merInfo;
      this.supMaterialsType = sup_materials_type.split(',') || [];
      this.formData.huifu_id = huifu_id;
      // this.formData.cert_type = cert_type || '00';
      // this.formData.legal_cert_type = legal_cert_type || '00';

      this.supMaterialsType.forEach((item) => {
        this.$set(this.formData, item, '');
        const name = global_enum.getEnumsLabelForKey(global_enum.file_list_enum, item);
        this.formRules[item] = {
          required: true,
          message: `${name}不能为空`,
        };
      });
    },

    // 提交
    onSubmit() {
      this.$refs.elForm.validate(async (valid) => {
        if (valid) {
          const fileList = [];
          Object.keys(this.formData).forEach((key) => {
            const value = this.formData[key];
            if (key.slice(0, 1) === 'F' && value) {
              fileList.push({
                file_type: key,
                file_id: value,
              });
            }
          });

          const res = await saveAfterAudit({
            huifu_id: this.formData.huifu_id,
            product_id: this.products[0]?.product_id || '',
            file_list: fileList,
          });
          if (res.resp_code === '000000') {
            this.$emit('submit');
            this.close();
          }
        }
      });
    },

    // 关闭
    close() {
      this.$emit('update:visible');
      this.formData = {};
      this.formRules = {};
    },
  },
};
</script>
<style lang="scss" scoped>
.form-content {
  margin-top: 20px;
}
</style>
