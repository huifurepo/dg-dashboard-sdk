<template>
  <el-dialog
    v-bind="$attrs"
    :title="`${operateStatus}商户`"
    width="30%"
    class="form-dialog"
    center
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    @close="handelClose"
    @open="handelOpen"
  >
    <div class="form-body">
      <el-form ref="elForm" label-position="top" :model="formData" :rules="formRules">
        <el-form-item :label="`${operateStatus}原因：`" size="small" prop="upd_status_reason">
          <el-input
            v-model="formData.upd_status_reason"
            type="textarea"
            :placeholder="`请输入${operateStatus}原因`"
            rows="3"
          />
        </el-form-item>
        <span v-if="operateStatus === '关闭'" class="tips">
          商户被关闭后，将无法进行交易、取现、结算等操作，请谨慎处理。<br />
          商户关闭时会同步去注销全域资金功能开通时注册的电子户。 <br />
          全域资金功能电子户若注销失败，商户不支持关闭。
        </span>
        <span v-if="operateStatus === '开启'" class="tips">
          商户关闭时已同步注销全域资金功能开通时注册的电子户，若继续使用全域资金功能需重新开通。
        </span>
        <span v-if="operateStatus === '开启'" class="tips">
          商户开启后，将打开原开启的支付、取现、结算配置，如需调整请变更。
        </span>
      </el-form>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button size="small" @click="handelClose">取 消</el-button>
      <el-button size="small" type="primary" :disabled="submitDisabled" @click="onSubmit">提 交</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { modifyBusiStatus } from '../../../src/api/bff/merchant';

export default {
  name: 'UpdateMerStatus',
  props: {
    merInfo: { type: Object, default: () => ({}) }, // 商户信息
  },
  data() {
    return {
      // 表单数据
      formData: {
        upd_status_reason: '', // 开启、关闭原因
      },
      // 表单校验规则
      formRules: {},
      // 提交状态
      submitDisabled: false,
    };
  },
  computed: {
    // 商户状态操作：开启、关闭
    operateStatus() {
      const map = {
        6: '开启',
        4: '关闭',
      };
      return map[this.merInfo.status] || '';
    },
  },
  methods: {
    // 打开弹窗，添加表单校验规则
    handelOpen() {
      this.formRules.upd_status_reason = [
        {
          required: true,
          message: `请输入${this.operateStatus}原因`,
          trigger: 'blur',
        },
      ];
    },
    // 关闭
    handelClose() {
      // form数据初始化
      this.$refs.elForm.resetFields();
      this.$emit('update:visible');
    },
    // 提交
    onSubmit() {
      this.$refs.elForm.validate(async (valid) => {
        if (valid) {
          this.submitDisabled = true;
          const { productId, huifuId } = this.merInfo;
          const { upd_status_reason } = this.formData;
          const status = this.operateStatus === '开启' ? '4' : '6';
          const settlementStatus = this.operateStatus === '开启' ? '1' : '0';
          const param = {
            huifu_id: huifuId,
            modify_type: '2',
            product_id: productId,
            status,
            upd_status_reason,
            apply_type: '3',
            settlement_status: settlementStatus,
          };
          try {
            const res = await modifyBusiStatus(param);
            if (res) {
              this.handelClose('submit');
              this.$confirm(`申请已提交，申请单号${res.data.order_id},请耐心等待审核。`, {
                confirmButtonText: '知道了',
                showCancelButton: false,
                type: 'success',
              }).then(() => {
                this.submitDisabled = false;
                this.$emit('dialogSubmit');
              });
            }
          } catch (error) {
            this.submitDisabled = false;
          }
        }
      });
    },
  },
};
</script>

<style lang="scss" socped>
@import '../../../src/styles/element-variables.scss';

.form-body {
  padding-top: 24px;
}

.tips {
  margin-left: 2px;
  color: $--color-danger;
  font-size: 12px;
}
</style>
