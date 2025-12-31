<template>
  <component :is="containerNodeName" header="服务费用" data-section="服务费用" data-ismain>
    <el-form
      ref="enterFeeConfigRef"
      label-position="left"
      size="small"
      label-width="100px"
      :rules="rules"
      :model="form"
    >
      <el-row :gutter="24">
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <normal-form-item label="服务项目" prop="enterFeeFlag">
            <el-select v-model="form.enterFeeFlag" placeholder="请选择" filterable @change="getFeeAmtUnit">
              <el-option value="">请选择</el-option>
              <el-option v-for="(item, index) in activationList" :key="index" :label="item.label" :value="item.val" />
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.enterFeeFlag" :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
          <normal-form-item label="服务费用" prop="enterFee">
            <el-input
              v-model="form.enterFee"
              type="text"
              placeholder="请输入服务费用"
              show-word-limit
              oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000000){value=100000000}"
            >
              <template slot="append">{{ feeAmtUnit }}</template>
            </el-input>
          </normal-form-item>
        </el-col>
      </el-row>
    </el-form>
  </component>
</template>
<script>
import merDefaultForm from '@/config/default-form/merchant';
import CommonCard from '@/components/CommonCard.vue';

export default {
  name: 'EnterFeeConfigComp',
  components: { CommonCard },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 是否使用CommonCard
    containerNodeName: {
      type: String,
      default: 'CommonCard',
    },
  },
  data() {
    return {
      form: {
        ...merDefaultForm.enterFeeConfig,
      },
      feeAmtUnit: '',
      activationList: [
        {
          label: '斗拱平台一次性开通费',
          val: '1',
        },
        {
          label: '斗拱平台套餐费',
          val: '2',
        },
      ],
      rules: {
        enterFee: [
          {
            required: true,
            message: '请输入服务费用',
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
        this.getFeeAmtUnit(this.form.enterFeeFlag);
      },
      immediate: true,
    },
  },
  methods: {
    // 切换服务项目，获取服务费用单位
    getFeeAmtUnit(val) {
      this.feeAmtUnit = '元/年';
      // 斗拱平台一次性开通费
      if (val === '1') {
        this.feeAmtUnit = '元/一次性';
      }
    },
    // 表单校验
    validateForm() {
      let flag = false;
      this.$refs.enterFeeConfigRef?.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取表单数据
    getFormData() {
      // 判断是否是关闭
      if (!this.form.enterFeeFlag) {
        this.form.enterFee = '';
      }
      return { enterFeeConfig: { ...this.form } };
    },
  },
};
</script>
