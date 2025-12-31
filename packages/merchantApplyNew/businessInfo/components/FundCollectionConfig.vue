<template>
  <el-form ref="fundCollectionConfigRef" :model="form" :rules="rules" label-position="top">
    <el-row>
      <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
        <!--<normal-form-item label="归集开通" prop="modelType">
          <el-select v-model="form.modelType" placeholder="请选择开通方式" style="width: 100%">
            <el-option v-for="item in modeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </normal-form-item>-->
        <span>资金归集功能开通</span>
      </el-col>
      <el-col>
        <el-tooltip :offset="8" effect="light" popper-class="normal-tooltips" placement="top-start" content="1、 资金归集功能由关闭/未开通到开通，走人工审核流程，相关审核流程、审核页面审核信息与当前总部商户审核流程、审核页面审核信息一致；
2、  资金归集功能开通时，商户仅为资金归集出款或入款任一一方，若当前商户已归集资金至总部商户，则商户自身开通资金归集功能（收款方）时报错“商户已为资金归集出款商户，不支持开通归集功能”；反之则报错“商户已开通资金归集功能，不支持配置为资金归集出款方；
3、 总部商户下层级商户资金归集功能配置不判断总部商户是否有资金归集权限；
4、 层级商户资金归集权限开通需为企业商户；">
          <span style="color: blue">功能开通后支持下级商户资金归集</span>
        </el-tooltip>
      </el-col>
    </el-row>
    <el-row style="margin-top: 30px">
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <BusinessMaterial ref="businessMaterialRef" material-type="fundCollectionConfig" :config-data="materialData"
          :props-is-need-business-desc="false" :props-control-flags.sync="propsControlFlags" />
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import merDefaultForm from '@/config/default-form/merchant';
// import { mapGetters } from 'vuex';
import { cloneDeep, defaultsDeep, isEmpty } from 'lodash-es';
import BusinessMaterial from '../../businessInfo/components/BusinessMaterial.vue';
import NormalFormItem from '@/components/NormalComponents/FormItem';

export default {
  name: 'FundCollectionConfig',
  components: { NormalFormItem, BusinessMaterial },
  props: {
    configData: { type: Object, default: () => ({}) },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], kycFlag: 'Y' }),
    },
  },
  data() {
    return {
      syncState: false, // 数据同步状态
      form: { ...merDefaultForm.otherPayConf.fundCollectionConfig },
      materialData: {
        // 业务模式说明
        busiInstruction: '',
        // 资金流向说明
        capitalInstruction: '',
        // 功能用途说明
        functionInstruction: '',
        additionalF525: '',
      },
      rules: {
        modelType: [{ required: true, message: '请选择资金归集商户', trigger: 'change' }],
      },
      defaultOptions: [],
      modeOptions: [],
      uploadAccept: '.doc,.docx,.xlsx,.zip,.pdf,.png,.jpg,.jpeg',
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id', 'mer_huifu_id']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    }, 
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    }, 
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 监听值存在
        if (!isEmpty(newValue)) {
          this.form = defaultsDeep(newValue, this.form);
          // 设置归集开通类型
          const allOptions = cloneDeep(this.defaultOptions);
          const { huifuId } = this.$route.query;
          allOptions.unshift({
            label: `总部（${huifuId}）（默认）`,
            value: '0',
          });
          this.modeOptions = allOptions;
          // 判断是否存在值
          if (!this.form.modelType) {
            this.form.modelType = '0';
          }

          this.materialData = Object.assign(this.materialData, {
            additionalF525: newValue.additionalF525 || '',
          });
        }
      },
    },
  },
  methods: {
    // 校验表单
    validateForm() {
      let flag = this.$refs?.businessMaterialRef?.validateForm();
      this.$refs.fundCollectionConfigRef.validate((valid) => {
        flag = flag && valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      return {
        fundCollectionConfig: Object.assign(
          {
            fundCollectionHuifuId: '',
          },
          businessMaterialData,
        ),
      };
    },
  },
};
</script>
