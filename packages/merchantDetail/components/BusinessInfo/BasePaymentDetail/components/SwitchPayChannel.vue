<template>
  <div v-if="!hide">
    <div v-if="merType !== 'LX' && merType !== 'L0'" style="display: flex; align-items: center; padding-bottom: 20px">
      <div style="padding-right: 20px">
        {{ currentUsingText() }}<span v-if="type !== 'isReadonly'" style="color: #67c23a">（当前生效）</span></div
      >
      <el-button v-if="type !== 'isReadonly'" size="mini" @click="switchChannel">{{ getBtnText() }}</el-button>
      <div v-if="type !== 'isReadonly'" style="padding-left: 10px">
        <el-alert v-if="currentChainsFlag === 'Y'" type="warning" :closable="false" show-icon>
          <div slot="title">
            <p>请先完成自主入驻商户号信息实名，再进行切换</p>
            <p>切换后，所有复用该{{ channel }}商户号的下级均会发生变化</p>
          </div>
        </el-alert>
        <el-alert v-if="currentChainsFlag === 'N'" type="warning" :closable="false" show-icon>
          <div slot="title">
            <p>请确保上级{{ channel }}商户号信息已完成实名，再进行切换；</p>
            <p>切换后，所有复用该{{ channel }}商户号的下级均会发生变化。</p>
          </div>
        </el-alert>
      </div>
    </div>

    <el-dialog
      :title="'切换' + channel + '商户号'"
      :visible.sync="show"
      destroy-on-close
      center
      width="600px"
      append-to-body
    >
      <div> {{ channel }}商户号切换后，所有复用该{{ channel }}商户号的下级均会发生变化，是否确认切换？ </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="show = false">取 消</el-button>
        <el-button type="primary" @click="confirmSwitchChannel">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { switchAtChainsRelation } from '../../../../../../src/api/merchant'; // 新接口 只用于切换商户自主/复用
export default {
  name: 'SwitchPayChannel',
  props: {
    // 商户号
    huifuId: {
      type: String,
      default: '',
    },
    // 交易类型
    payWay: {
      type: String,
      default: '',
    },
    // 产品号
    productId: {
      type: String,
      default: '',
    },
    channel: {
      type: String,
      default: '',
    },
    currentChainsFlag: {
      type: String,
      default: '', // Y复用 N自主
    },
    type: {
      type: String,
      default: 'default', // default isReadonly
    },
    merType: {
      type: String,
      default: '', // default isReadonly
    },
    // 自主时候需要隐藏
    // 默认不隐藏
    hide: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {},
      chains_flag: '',
      huifu_id: '',
      pay_way: '',
      product_id: '',
      show: false,
    };
  },
  watch: {},
  methods: {
    // 获取当前使用文案
    currentUsingText() {
      return this.currentChainsFlag === 'Y' ? '使用上级商户号发起交易' : '自主入驻';
    },
    // 获取按钮文案
    getBtnText() {
      // 切换自主入驻
      if (this.currentChainsFlag === 'Y') {
        return '切换自主入驻';
        // 切换复用上级
      }
      return '切换复用上级';
    },
    /*
     * Author: licheng
     * Date: 2024-03-14 10:40:19
     * Description: show dialog
     */
    switchChannel() {
      this.show = true;
    },
    /*
     * Author: licheng
     * Date: 2024-03-18 16:49:09
     * Description:
     */
    async confirmSwitchChannel() {
      // no currentChainsFlag
      if (!this.currentChainsFlag) {
        this.$message.error('当前商户号状态异常，无法切换');
        return;
      }

      const res = await switchAtChainsRelation({
        huifuId: this.huifuId,
        productId: this.productId,
        sys_id: this.$SYS_ID, // 1内控 2服务商 4商户
        sysId: this.$SYS_ID,
        payWay: this.payWay,
        chainsFlag: this.currentChainsFlag === 'Y' ? 'N' : 'Y',
      });
      // success
      if (res && res.resp_code === '000000') {
        this.$message.success('切换成功');
        this.show = false;
        this.$emit('refresh');
      } else {
        this.$message.error('切换失败');
      }
    },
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
        const { data } = await switchAtChainsRelation({ data: JSON.stringify(param) });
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
