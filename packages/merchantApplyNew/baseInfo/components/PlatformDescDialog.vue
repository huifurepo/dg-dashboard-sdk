<template>
  <div>
    <el-dialog
      title="示例图片展示"
      :visible="dialogVisible"
      width="840px"
      class="desc-dialog"
      center
      @close="closeDialog"
    >
      <el-image
        ref="previewImg"
        class="desc-img"
        fit="contain"
        :src="showNew ? previewSrcListNew[0] : previewSrcList[0]"
        :preview-src-list="showNew ? previewSrcListNew : previewSrcList"
      >
      </el-image>
      <!-- 全屏预览 -->
      <i class="el-icon-full-screen preview-img_icon" @click="previewPicHandle" />
      <div v-if="showFlag" slot="footer" class="footer">
        <el-checkbox v-model="tipStatus" class="footer-checkbox">我已了解，下次不再提示</el-checkbox>
        <el-button type="primary" @click="configPlatformHandle">配置</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'PlatformDescDialog',
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    // 底部勾选状态显示
    showFlag: {
      type: Boolean,
      default: true,
    },
    // 展示新图
    showNew: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      // 不再提示标记
      tipStatus: false,
      isPartnersEnv: location.pathname.includes('partners'),
      previewSrcList: ['https://cdn.cloudpnr.com/spin/files/20230505/mer-role.png'],
      previewSrcListNew: ['https://cdn.cloudpnr.com/spin/files/20231101/mer-role-new.png'],
    };
  },
  watch: {
    /**
     * @Description:
     * @param {*} newValue
     * @return {*}
     */
    tipStatus(newValue) {
      // 变量标记区分环境
      localStorage.setItem(this.isPartnersEnv ? 'partnersPlatformFlag' : 'customersPlatformFlag', newValue ? '1' : '0');
    },
  },
  methods: {
    // 前往商户配置弹框
    configPlatformHandle() {
      this.$emit('goConfig');
    },
    //
    /**
     * @Description: 关闭dialog
     * @return {*}
     */
    closeDialog() {
      this.$emit('close');
    },
    /**
     * @Description: 点击预览图片
     * @return {*}
     */
    previewPicHandle() {
      // 图片预览组件内部是根据showViewer来进行显隐
      this.$refs.previewImg.showViewer = true;
    },
  },
};
</script>

<style lang="scss" scoped>
.desc-dialog {
  ::v-deep.el-dialog__body {
    position: relative;
    box-sizing: border-box;
    padding: 24px 20px;
  }

  .preview-img_icon {
    position: absolute;
    top: 34px;
    right: 32px;
    cursor: pointer;
  }

  .desc-img img {
    width: 100%;
  }

  .footer {
    text-align: right;

    .footer-checkbox {
      margin-right: 20px;
      color: #1d2129;
    }
  }
}
</style>
