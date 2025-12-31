<template>
  <div class="download-preview">
    <div ref="slotRef">
      <slot></slot>
    </div>
    <div class="download-mask">
      <p class="download-mask-btn">
        <el-button type="text" @click="download()">
          <i class="el-icon-download" />
        </el-button>
      </p>
    </div>
  </div>
</template>
<script>
import html2Canvas from 'html2canvas';

export default {
  name: 'NormalDownloadPreview',
  props: {
    // 下载的电子小票名称，不设置默认为电子小票+时间戳
    downloadFileName: {
      type: String,
      default: '',
    },
  },
  methods: {
    // 下载插槽内的元素
    download() {
      this.$nextTick(async () => {
        // 将元素转换为canvas
        const canvas = await html2Canvas(this.$refs.slotRef, {
          allowTaint: true,
          logging: false,
        });
        // 创建a标签，将canvas转为base64，模拟a标签的点击，下载图片
        const link = document.createElement('a');
        const event = new MouseEvent('click');
        link.download = `电子小票-${this.downloadFileName || new Date().getTime()}.png`;
        link.href = canvas.toDataURL();
        link.dispatchEvent(event);
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.download-preview {
  position: relative;

  .download-mask {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    &:hover {
      background: rgba(0, 0, 0, 0.5);

      .download-mask-btn {
        display: block;
      }
    }

    .download-mask-btn {
      position: relative;
      top: 50%;
      display: none;
      text-align: center;
      transform: translateY(-50%);

      .el-icon-download {
        color: #fff;
        font-size: 24px;
      }
    }
  }
}
</style>
