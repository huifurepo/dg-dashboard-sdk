<template>
  <div>
    <div class="tip-box">
      所有使用JS API方式发起支付请求的链接地址，都必须在支付授权目录之下，
      <span style="color: #ff7d00">最多设置5个支付授权目录 </span>
      。<br />
      头部要包含http或https，以左斜杠"/"结尾。<br />
      若要删除已经配置的支付授权目录，请前往微信服务商平台操作。
    </div>
    <el-alert
      title="修改需要登录微信后台进行，且修改会影响线上交易，据正式生效有10分钟
左右延迟，建议避开交易高峰期。"
      type="warning"
      :closable="false"
      show-icon
    ></el-alert>
    <el-descriptions title="支付授权目录" :column="1">
      <template slot="title">
        <span style="padding-right: 10px">支付授权目录</span>
        <el-button :disabled="allWechatWoaPath.length >= 5" type="text" @click="showInputFlag = true">添加</el-button>
      </template>
      <el-descriptions-item v-for="(value, index) in allWechatWoaPath" :key="value" :label="index + 1">
        {{ value }}
      </el-descriptions-item>
    </el-descriptions>
    <template v-if="allWechatWoaPath.length < 5">
      <el-input v-if="showInputFlag" v-model.trim="pathUrl" maxlength="200" show-word-limit>
        <template slot="prepend">
          <el-select v-model="pathHeader" placeholder="请选择" style="width: 100px">
            <el-option label="https://" value="https://"></el-option>
            <el-option label="http://" value="http://"></el-option>
          </el-select>
        </template>
      </el-input>
      <div class="drawer-box-footer">
        <el-button @click="closeDrawer">取 消</el-button>
        <el-button type="primary" :disabled="disable" @click="submitWxPath"> 确 定 </el-button>
      </div>
    </template>
  </div>
</template>

<script>
import { wxConfWithoutDefault } from '../../../../../../src/partners-src/api/merchant';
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
      disable: false,
      pathHeader: 'https://',
      pathUrl: '',
      showInputFlag: false,
    };
  },
  computed: {
    // 判断微信配置数据显示状态
    allWechatWoaPath() {
      const { all_wx_woa_path } = this.propsInfo;
      // 授权目录存在
      if (all_wx_woa_path) {
        return all_wx_woa_path.split(';');
      }
      return [];
    },
  },
  watch: {},
  methods: {
    // 提交添加目录的请求
    async submitWxPath() {
      // 校验必填
      if (!this.pathUrl) {
        this.$message.warning('请输入链接地址');
        return;
      }
      try {
        this.disable = true;
        const wx_woa_path = this.pathHeader + this.pathUrl;
        const { huifu_id, product_id, sub_mer_id, fee_type } = this.propsInfo;
        const data = {
          huifu_id,
          product_id,
          fee_type,
          sub_mer_id,
          wx_woa_path,
        };
        await wxConfWithoutDefault(data);
        this.pathUrl = '';
        this.showInputFlag = false;
        this.$message.success('添加成功，生效有延迟');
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
.el-descriptions {
  margin-bottom: 0;
}

.drawer-box-footer {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.tip-box {
  padding-bottom: 24px;
  font-size: 14px;
  line-height: 22px;
}
</style>
