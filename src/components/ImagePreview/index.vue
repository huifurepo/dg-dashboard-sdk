<!-- KYC商户详情 申请单详情图片预览 -->
<template>
  <div class="preview-box">
    <el-image
      class="img-box"
      fit="contain"
      :src="fileData.replaceIcon || fileData.fileUrl"
      :preview-src-list="previewPicList"
    >
      <div slot="error" class="image-slot">
        <i class="el-icon-picture-outline"></i>
      </div>
    </el-image>
    <div v-if="fileData.replaceIcon" class="layer-box">
      <el-link class="layer-link" :underline="false" :href="fileData.fileUrl"><i class="el-icon-download"></i></el-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CommonCard',
  props: {
    previewPicList: {
      type: Array,
      default: () => [],
    },
    fileData: {
      type: Object,
      default: () => ({}),
    },
  },
};
</script>
<style lang="scss" scoped>
.preview-box {
  position: relative;
  width: 128px;
  height: 128px;
  border-radius: 2px;

  ::v-deep .img-box {
    width: 100%;
    height: 100%;

    .image-slot {
      display: flex;
      height: 100%;
      align-items: center;
      justify-content: center;
      background-color: #f7f8fa !important;
      font-size: 20px;
    }

    img {
      background-color: #f7f8fa !important;
    }
  }

  .layer-box {
    position: absolute;
    z-index: 10;
    top: 0;
    left: 0;
    display: flex;
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: center;
    background-color: rgba($color: #000, $alpha: 0.6) !important;
    opacity: 0;

    ::v-deep .layer-link {
      background: none !important;

      .el-link--inner {
        background: none !important;
      }
    }

    .el-icon-download {
      background: none !important;
      color: #fff;
      cursor: pointer;
      font-size: 30px;
    }
  }

  .layer-box:hover {
    opacity: 1;
  }
}
</style>
