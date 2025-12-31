<template>
  <el-dialog
    custom-class="ele-dialog"
    append-to-body
    v-bind="$attrs"
    :show-close="false"
    :modal="false"
    width="380px"
    top="16vh"
    @close="close"
  >
    <!-- 例子，后面加分类银行卡和扫码的组件，要去掉 -->
    <div class="ele-card">
      <normal-download-preview>
        <!-- 扫码支付，非银行卡 -->
        <scan-code-card v-if="detail.pay_type !== '100'" :detail="detail"></scan-code-card>
        <back-receipt v-else :detail="detail"></back-receipt>
      </normal-download-preview>
    </div>
  </el-dialog>
</template>
<script>
import BackReceipt from '../BankReceipt/index.vue';
import ScanCodeCard from '../ScanCodeCard/index.vue';
export default {
  name: 'ElectronicReceipt',
  components: {
    ScanCodeCard,
    BackReceipt,
  },
  props: {
    // 交易详情信息
    detail: {
      type: Object,
      default: () => {},
    },
    propsInfoQueryCondition: {
      type: Object,
      default() {
        return {};
      },
    },
    propsDcTypeList: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      refund_info: {},
    };
  },
  methods: {
    // 关闭
    close() {
      this.$emit('close');
    },
  },
};
</script>
<style lang="scss" scoped>
::v-deep .ele-dialog {
  .el-dialog__body {
    padding: 0;
    border-radius: 4px;
    box-shadow: 0 2px 6px #8f8f8f;
  }

  .el-dialog__header {
    display: none;
  }
}
</style>
