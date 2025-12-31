<template>
  <div>
    <el-form :model="form" label-position="top">
      <el-form-item label="微信公众号授权目录" prop="wx_woa_path">
        <el-input v-model.trim="form.wx_woa_path" maxlength="512" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="公众号支付AppID" prop="wx_woa_app_id">
        <el-input v-model.trim="form.wx_woa_app_id" maxlength="20" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="微信公众号秘钥" prop="wx_woa_secret">
        <el-input v-model.trim="form.wx_woa_secret" maxlength="64" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="微信小程序AppID" prop="wx_applet_app_id">
        <el-input v-model.trim="form.wx_applet_app_id" maxlength="20" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="微信小程序秘钥" prop="wx_applet_secret">
        <el-input v-model.trim="form.wx_applet_secret" maxlength="64" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="微信反扫类交易APPID" prop="micro_sub_appid">
        <template slot="label">
          <span>微信反扫类交易APPID</span>
          <el-tooltip
            class="item"
            effect="dark"
            content="客户通过配置指定AppID来获取对应的sub_openid。此字段添加和变更不同步微信，只允许添加一个，可变更。"
            placement="right"
          >
            <template slot="content"
              >客户通过配置指定AppID来获取对应的sub_openid。此字段添加和变更不同步微信，只允许添加一个，可变更。</template
            >
            <i class="el-icon-question"></i>
          </el-tooltip>
        </template>
        <el-input v-model.trim="form.micro_sub_appid" maxlength="20" show-word-limit></el-input>
      </el-form-item>
    </el-form>
    <div class="drawer-box-footer">
      <el-button @click="closeDrawer">取 消</el-button>
      <el-button type="primary" :disabled="disable" @click="confSubmitWx"> 确 定 </el-button>
    </div>
  </div>
</template>

<script>
import { businessRegConf } from '../../../../../../src/partners-src/api/merchant';
export default {
  name: 'PrivateSecretDrawer',
  props: {
    propsInfo: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      form: {},
      disable: false,
    };
  },
  watch: {
    propsInfo: {
      deep: true,
      immediate: true,
      /**
       * 初始化值
       * @return {*}
       */
      handler: function (value) {
        // 值存在
        if (value) {
          this.form = { ...value };
        }
      },
    },
  },
  methods: {
    // 微信配置弹框提交
    async confSubmitWx() {
      // 二级商户号不存在
      if (!this.propsInfo?.sub_mer_id) {
        this.$message.warning('二级商户号不存在，无法提交');
        return;
      }
      try {
        this.disable = true;
        const param = { ...this.propsInfo, ...this.form };
        const { data } = await businessRegConf({ data: JSON.stringify(param) });
        const resdata = JSON.parse(data);
        // 申请单号存在
        if (resdata?.order_id) {
          this.$message.success(`已受理，请等待审核，申请单号：${resdata?.order_id}`);
        } else {
          this.$message.success('已受理，请等待审核！');
        }
        this.disable = false;
        this.closeDrawer('submit');
      } catch (error) {
        this.disable = false;
      }
    },

    /**
     * 关闭弹窗
     * @param {*} type 关闭的类型
     * @return {*}
     */
    closeDrawer(type) {
      this.$emit('closeDrawer', type);
    },
  },
};
</script>

<style lang="scss" scoped>
.drawer-box {
  padding: 24px;

  &-footer {
    display: flex;
    justify-content: center;
  }
}
</style>
