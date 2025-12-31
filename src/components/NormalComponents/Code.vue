<template>
  <img v-bind="imageAttr" v-if="!errorMsg" :src="imgUrl" alt="" />
  <p v-else>{{ errorMsg }}</p>
</template>
<script>
import QRCode from 'qrcode';
import JsBarcode from 'jsbarcode';
export default {
  name: 'NormalCode',
  props: {
    // qrcode-二维码 barcode-条形码
    type: {
      type: String,
      default: 'qrcode',
    },
    // 二维码、条形码内容
    text: {
      type: String,
      default: '',
    },
    // 条形码、二维码配置
    config: {
      type: Object,
      default: () => ({}),
    },
    // 二维码、条形码的宽度
    width: {
      type: String,
      default: '',
    },
    // 二维码、条形码的高度
    height: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      imgUrl: '',
      // 错误信息
      errorMsg: '',
    };
  },
  computed: {
    // 计算img标签v-bind的属性
    imageAttr() {
      const imgAttr = {};
      if (this.height) imgAttr.height = this.height;
      if (this.width) imgAttr.width = this.width;
      return imgAttr;
    },
  },
  methods: {
    // 条码类型变化或者内容改变触发条码内容重新生成
    async buildCodeImage() {
      if (!this.text || !['qrcode', 'barcode'].includes(this.type)) return;
      this.errorMsg = '';
      try {
        if (this.type === 'qrcode') {
          this.imgUrl = await QRCode.toDataURL(this.text, this.config);
        } else {
          const canvas = document.createElement('canvas');
          // 默认编码CODE39，不显示条形码底部值，其余操作依靠变量覆盖
          JsBarcode(canvas, this.text, { format: 'CODE39', displayValue: false, ...this.config });
          this.imgUrl = canvas.toDataURL('image/png');
        }
      } catch (error) {
        const codeName = {
          qrcode: '二维码',
          barcode: '条形码',
        };
        this.errorMsg = `${codeName[this.type]}生成失败！`;
      }
    },
  },
  watch: {
    type: {
      immediate: true,
      handler() {
        this.buildCodeImage();
      },
    },
    text: {
      immediate: true,
      handler() {
        this.buildCodeImage();
      },
    },
  },
};
</script>
