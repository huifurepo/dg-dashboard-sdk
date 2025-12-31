<template>
  <div style="padding: 20px">
    <el-alert type="warning" :closable="false" show-icon>
      <span slot="title">
        此处上传图片展示在用户支付宝支付成功页面的商户LOGO处，配置成功后立即生效。<br />
        仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩。</span
      >
    </el-alert>
    <div style="padding: 20px">
      <el-descriptions>
        <el-descriptions-item label="商户号">
          {{ propsInfo.huifu_id || '--' }}
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions style="margin-top: 10px">
        <el-descriptions-item label="商户注册名称">
          {{ propsInfo.mer_name }}
        </el-descriptions-item>
      </el-descriptions>
      <el-form ref="logoForm" :model="form" style="margin-top: 10px">
        <normal-form-item
          label="LOGO图片上传"
          :rules="{
            required: true,
            message: '请上传LOGO图片',
            trigger: 'change',
          }"
          prop="ali_mer_logo"
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          style="width: 200px"
        >
          <normal-upload
            v-model="form.ali_mer_logo"
            :bg-img="require('@/assets/ico/default-license.svg')"
            :need-compress-flag="true"
          />
          <el-input v-show="false" v-model="form.ali_mer_logo" />
        </normal-form-item>
      </el-form>
    </div>
    <div class="drawer-box-footer">
      <el-button @click="closeDrawer">取 消</el-button>
      <el-button type="primary" :disabled="disable" @click="aliMerLogoSubmit"> 提 交 </el-button>
    </div>
  </div>
</template>

<script>
import { modifyBusinessReg } from '../../../../../../src/partners-src/api/merchant';

export default {
  props: {
    propsInfo: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      form: {
        ali_mer_logo: '',
      },
      disable: false,
    };
  },
  watch: {
    propsInfo: {
      deep: true,
      immediate: true,
      /**
       * alipay_mcc
       * @param {*} newValue
       * @return {*}
       */
      handler: function (newValue) {
        // 值存在
        if (newValue) {
          this.form.ali_mer_logo = newValue.ali_mer_logo;
        }
      },
    },
  },
  methods: {
    /**
     * 关闭弹窗
     * @param {*} type 关闭的类型
     * @return {*}
     */
    closeDrawer(type) {
      this.$emit('closeDrawer', type);
    },
    /**
     * 提交LOGO
     * @return {*}
     */
    aliMerLogoSubmit() {
      this.$refs.logoForm.validate(async (valid) => {
        // 表单校验
        if (valid) {
          const { huifu_id, product_id, fee_type, sub_mer_id } = this.propsInfo;
          const param = {
            huifu_id, //huifuId
            product_id, //产品编号
            fee_type,
            sub_mer_id,
            ali_mer_logo: this.form.ali_mer_logo,
            pay_way: 'A',
          };
          try {
            this.disable = true;
            const { merLogoRespCode } = await modifyBusinessReg(param);
            if (merLogoRespCode === 'S') {
              this.$message({
                message: '配置成功',
                type: 'success',
              });
            } else {
              this.$message({
                message: '配置失败',
                type: 'error',
              });
            }
            this.disable = false;
            this.closeDrawer('submit');
          } catch (error) {
            this.disable = false;
          }
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.drawer-box-footer {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
