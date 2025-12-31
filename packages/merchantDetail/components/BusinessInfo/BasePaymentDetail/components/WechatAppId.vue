<template>
  <div>
    <div class="tip-box">
      特约商户说明：<br />
      在发起JSAPI支付（包括公众号、小程序）、Native支付、App支付等交易时，需传入特约商户对应类型的AppID，以完成支付，并获取sub_openid。<br />
      1.支持与特约商户主体一致的服务号<br />
      2.支持与特约商户或服务商主体一致的小程序
    </div>
    <div class="tip-box">
      注：<br />
      1.所配置的AppID需通过微信认证<br />
      2.支持服务号、政府或媒体类订阅号、小程序、移动应用类AppID。其中异主体配置时暂不支持移动应用类AppID<br />
      3.一个特约商户的商户号至多可申请配置5个AppID，包括已完成的AppID配置和流程中申请单。<br />
      4.如果特约商户的商户号，或需要配置的AppID处于处罚状态，则不允许发起绑定流程。
    </div>
    <div class="tip-box">
      微信管控说明：<br />
      微信针对特定类型的小程序APPID进行管控，管控后，商户需接入&nbsp;<a
        class="tag_a"
        target="_blank"
        href="https://developers.weixin.qq.com/miniprogram/dev/platform-capabilities/business-capabilities/order-shipping/order-shipping.html#%E4%BA%8C%E3%80%81%E5%8F%91%E8%B4%A7%E4%BF%A1%E6%81%AF%E5%90%88%E5%8D%95%E5%BD%95%E5%85%A5%E6%8E%A5%E5%8F%A3"
        >微信小程序发货信息管理服务</a
      >&nbsp;，否则微信将关闭拉起小程序能力。接入后，被管控期间小程序交易资金将在用户确认收货后隔日到账。<br />
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;确认收货周期：<br />
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;物流配送：用户确认T+1，未确认10天后自动确认收货<br />
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;自配送：用户确认T+1，未确认T+2自动确认收货<br />
      若微信开始管控。此页面对应AppID将会新增管控标签和时间，并向商户联系人发送通知邮件；<br />
      若微信解控，原管控标签和时间将更新为解控标签和时间，并向商户联系人发送通知邮件。
    </div>
    <el-alert
      title="修改需要登录微信后台进行，且修改会影响线上交易，据正式生效有10分钟左右延迟，建议避开交易高峰期。"
      type="warning"
      :closable="false"
      show-icon
    ></el-alert>
    <el-descriptions title="已绑定列表" :column="1">
      <template slot="title">
        <span style="padding-right: 10px">特约商户AppID</span>
        <el-button :disabled="allWechatAppId.length >= 5" type="text" @click="showInputFlag = true">添加</el-button>
      </template>
      <el-descriptions-item v-for="(item, index) in allWechatAppId" :key="item.appId" :label="index + 1">
        {{ item.appId
        }}<span v-if="item.status" :class="item.status === 'Y' ? 'control' : 'decontrol'">{{
          item.status === 'Y' ? '管控中' : '已解控'
        }}</span>
        <span v-if="item.status === 'Y'" class="control_time">管控时间： {{ item.controlTime }}</span>
        <span v-if="item.status === 'N'" class="control_time">解控时间： {{ item.controlTime }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <template v-if="allWechatAppId.length < 5">
      <el-input v-if="showInputFlag" v-model.trim="appId" maxlength="20" show-word-limit>
        <el-select slot="prepend" v-model="appIdType" placeholder="请选择" style="width: 100px">
          <el-option label="公众号" value="1"></el-option>
          <el-option label="小程序" value="2"></el-option>
        </el-select>
      </el-input>
      <div class="drawer-box-footer">
        <el-button @click="closeDrawer">取 消</el-button>
        <el-button type="primary" :disabled="disable" @click="submitWxAppid"> 确 定</el-button>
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
      appId: '',
      showInputFlag: false,
      appIdType: '1',
    };
  },
  computed: {
    // 判断微信配置数据显示状态
    allWechatAppId() {
      const { all_wx_woa_app_id, all_wx_applet_app_id } = this.propsInfo;
      const appIdArr = [];
      // 授权目录存在
      if (all_wx_woa_app_id) {
        all_wx_woa_app_id.split(';').forEach((item) => {
          appIdArr.push({
            appId: item,
            status: '',
            controlTime: '',
          });
        });
      }
      if (all_wx_applet_app_id) {
        all_wx_applet_app_id.split(';').forEach((item) => {
          const tempArr = item.split('|');
          if (tempArr.length > 2) {
            appIdArr.push({
              appId: tempArr[0],
              status: tempArr[1],
              controlTime: tempArr[2],
            });
          } else {
            appIdArr.push({
              appId: item,
              status: '',
              controlTime: '',
            });
          }
        });
      }
      return appIdArr;
    },
  },
  watch: {},
  methods: {
    // 添加微信绑定appid
    async submitWxAppid() {
      // 校验必填
      if (!this.appId) {
        this.$message.warning('请输入AppID');
        return;
      }

      try {
        this.disable = true;
        const { huifu_id, product_id, sub_mer_id, fee_type } = this.propsInfo;
        const data = {
          huifu_id,
          product_id,
          fee_type,
          sub_mer_id,
        };
        // 公众号
        if (this.appIdType === '1') {
          data.app_id = this.appId;
        } else {
          data.wx_applet_app_id = this.appId;
        }
        await wxConfWithoutDefault(data);
        this.appId = '';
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

.tag_a {
  color: #2a6bad;
  text-decoration: none;
}

.control {
  padding: 2px 5px;
  margin-left: 10px;
  background: #f59a23;
  border-radius: 2px;
  color: white;
  font-size: 13px;
}

.decontrol {
  padding: 2px 5px;
  margin-left: 10px;
  background: #00b42a;
  border-radius: 2px;
  color: white;
  font-size: 13px;
}

.control_time {
  margin-left: 10px;
}
</style>
