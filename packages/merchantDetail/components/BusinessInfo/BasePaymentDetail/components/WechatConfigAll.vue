<template>
  <div>
    <div class="ms-drawer-info-box">
      <div class="ms-drawer-info">
        <i class="el-icon-warning" style="padding-top: 4px; color: #0d6eff; font-size: 22px"></i>
        <div class="ms-drawer-info-text">
          <span>公众号AppID、公众号授权目录、小程序AppID、微信反扫类交易AppID四者需至少配置一个。</span>
          <span>公众号AppID、小程序AppID、微信反扫类交易AppID累计最多配置5个，公众号授权目录最多配置5个。</span>
          <span>公众号秘钥、小程序秘钥非必填，每项仅支持配置一个。</span>
        </div>
      </div>
    </div>
    <el-form label-position="top">
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item label="公众号支付APPID" prop="wx_woa_app_id">
            <el-input
              v-model="wx_conf.wx_woa_app_id"
              type="textarea"
              rows="3"
              style="width: 100%"
              clearable
              placeholder="请输入公众号AppID，如需配置多个，以分号;隔开，第一个作为公众号默认AppID"
              size="small"
              :maxlength="128"
              show-word-limit
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item label="公众号秘钥" prop="wx_woa_secret">
            <el-input
              v-model="wx_conf.wx_woa_secret"
              style="width: 100%"
              clearable
              placeholder="请输入公众号秘钥，仅支持配置一个"
              size="small"
              :maxlength="64"
              show-word-limit
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item label="公众号授权目录" prop="wx_woa_path">
            <el-input
              v-model="wx_conf.wx_woa_path"
              type="textarea"
              rows="3"
              style="width: 100%"
              clearable
              placeholder="请输入公众号授权目录，头部需包含http://或https://，最多配置5个，以分号;隔开，第一个作为默认授权目录"
              size="small"
              :maxlength="2048"
              show-word-limit
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item label="小程序APPID" prop="wx_applet_app_id">
            <el-input
              v-model="wx_conf.wx_applet_app_id"
              type="textarea"
              rows="3"
              style="width: 100%"
              clearable
              placeholder="请输入小程序AppID，如需配置多个，以分号;隔开，第一个作为小程序默认AppID"
              size="small"
              :maxlength="128"
              show-word-limit
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item label="小程序秘钥" prop="wx_applet_secret">
            <el-input
              v-model="wx_conf.wx_applet_secret"
              style="width: 100%"
              clearable
              placeholder="请输入小程序秘钥，仅支持配置一个"
              size="small"
              :maxlength="64"
              show-word-limit
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item label="反扫类交易AppID" prop="micro_sub_appid">
            <el-input
              v-model="wx_conf.micro_sub_appid"
              style="width: 100%"
              clearable
              placeholder="请输入反扫类交易AppID"
              size="small"
              :maxlength="32"
              show-word-limit
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="drawer-box-footer">
      <el-button @click="closeDrawer">取消</el-button>
      <el-button type="primary" :disable="disable" @click="confSubmitWx"> 确定 </el-button>
    </div>
  </div>
</template>

<script>
import { businessRegConfAll } from '../../../../../../src/api/merchant';
export default {
  name: 'WechatConfigAllDrawer',
  props: {
    propsInfo: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      disable: false,
      wx_conf: {
        huifu_id: '',
        product_id: '',
        fee_type: '',
        sub_mer_id: '',
        wx_woa_path: '',
        wx_woa_app_id: '',
        wx_woa_secret: '',
        wx_applet_app_id: '',
        wx_applet_secret: '',
        micro_sub_appid: '',
      },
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
          this.wx_conf = { ...value };
        }
      },
    },
  },
  methods: {
    // 提交微信配置
    async confSubmitWx() {
      // 参数校验
      // 公众号AppID、公众号授权目录、小程序AppID、微信反扫类交易AppID四者需至少配置一个。
      if (
        !this.wx_conf.wx_woa_app_id &&
        !this.wx_conf.wx_woa_path &&
        !this.wx_conf.wx_applet_app_id &&
        !this.wx_conf.micro_sub_appid
      ) {
        this.$message.warning('公众号AppID、公众号授权目录、小程序AppID、微信反扫类交易AppID四者需至少配置一个');
        return;
      }
      // 公众号AppID
      const wx_woa_app_id = this.wx_conf.wx_woa_app_id.split(';').filter((item) => item);
      // 微信反扫类交易
      const micro_sub_appid = this.wx_conf.micro_sub_appid.split(';').filter((item) => item);
      // 小程序AppID
      const wx_applet_app_id = this.wx_conf.wx_applet_app_id.split(';').filter((item) => item);
      // 公众号AppID、小程序AppID、微信反扫类交易AppID累计最多配置5个
      const sumLength = wx_woa_app_id.length + micro_sub_appid.length + wx_applet_app_id.length;
      if (sumLength > 5) {
        this.$message.warning('公众号AppID、小程序AppID、微信反扫类交易AppID累计最多配置5个');
        return;
      }
      // 公众号授权目录
      const wx_woa_path = this.wx_conf.wx_woa_path.split(';').filter((item) => item);
      // 公众号授权目录最多配置5个
      if (wx_woa_path.length > 5) {
        this.$message.warning('公众号授权目录最多配置5个');
        return;
      }
      // 微信反扫类交易AppID最多配置1个
      if (micro_sub_appid.length > 1) {
        this.$message.warning('微信反扫类交易AppID最多配置1个');
        return;
      }
      // 公众号秘钥、小程序秘钥非必填，每项仅支持配置一个。
      // 公众号秘钥
      if (this.wx_conf.wx_woa_secret) {
        const wx_woa_secret = this.wx_conf.wx_woa_secret.split(';').filter((item) => item);
        // 1
        if (wx_woa_secret.length !== 1) {
          this.$message.warning('公众号秘钥仅支持配置一个。');
          return;
        }
      }
      // 小程序秘钥
      if (this.wx_conf.wx_applet_app_id) {
        // 1
        if (wx_applet_app_id.length !== 1) {
          this.$message.warning('小程序秘钥仅支持配置一个。');
          return;
        }
      }
      try {
        this.disable = true;
        const res = await businessRegConfAll({ ...this.wx_conf });
        // 申请单号存在
        if (res?.order_id) {
          this.$message.success(`已受理，请等待审核，申请单号：${res?.order_id}`);
        } else {
          this.$message.success('已受理，请等待审核！');
        }
        this.closeDrawer('submit');
      } finally {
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

.ms-drawer-info-box {
  padding-bottom: 24px;

  .ms-drawer-info {
    display: flex;
    padding: 9px 16px;
    background: #e8f3ff;
    border-radius: 4px;
    opacity: 1;

    .ms-drawer-info-text {
      display: flex;
      flex-direction: column;
      padding-left: 9px;
      color: #1d2129;
      font-size: 14px;
      font-weight: 400;
      line-height: 22px;
    }
  }
}
</style>
