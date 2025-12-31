<template>
  <div>
    <el-dialog :visible.sync="dialogVisible" width="520px" class="form-dialog" append-to-body>
      <!-- title slot -->
      <div slot="title">选择商户 </div>
      <el-form ref="platformMerFormRef" :model="form" :rules="rules" size="small" label-position="top">
        <el-form-item prop="useBusinessFlag">
          <span slot="label"> </span>
          <el-radio-group v-model="form.copyType" @change="changeCopyType">
            <el-radio label="1">复用同渠道商下指定商户信息入驻</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="商户号" prop="huifuId">
          <el-input v-model="form.huifuId" :disabled="form.copyType === '0'" placeholder="请输入商户号"> </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small" :loading="confimLoding" @click="handleDialogConfirm">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { queryMerchantDetail, queryMerchantAuthAndPrice } from '@/api/bffcustmng/merchant';
import { queryMerUpChlInfo } from '@/api/bffcustmng/user';
// import { mapGetters } from 'vuex';

export default {
  components: {},
  props: {
    propsDialogVisible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        copyType: '1',
        huifuId: '',
      },
      rules: { huifuId: [{ required: true, message: '请输入商户号', trigger: 'blur' }] },
      dialogVisible: this.propsDialogVisible,

      platformDescDialogVisible: false,
      confimLoding: false,
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'mer_huifu_id', 'products']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    // 上级商户产品id
    upperProductId() {
      return this.products?.length ? this.products[0]?.product_id : '';
    },
  },
  watch: {
    /**
     * 监听抽屉props状态
     * @param {Boolean} newValue 新的状态
     */
    propsDialogVisible: function (newValue) {
      this.dialogVisible = newValue;
    },
    /**
     * 监听抽屉状态更细吗props
     * @param {Boolean} newValue 新的状态
     */
    dialogVisible: function (newValue) {
      this.$emit('update:propsDialogVisible', newValue);
    },
  },
  methods: {
    //
    closePlatformDescDialog() {
      this.platformDescDialogVisible = false;
    },

    // 弹窗确认
    // eslint-disable-next-line max-lines-per-function
    handleDialogConfirm() {
      // eslint-disable-next-line max-lines-per-function
      this.$refs.platformMerFormRef.validate(async (valid) => {
        // 表单验证通过
        if (valid) {
          try {
            this.confimLoding = true;
            const { data } = await queryMerUpChlInfo({ huifu_id: this.form.huifuId });
            const flag = this.channel_huifu_id === data?.upper_huifu_id;
            //
            if (!flag) {
              this.confimLoding = false;
              this.$message.error('复用商户与当前商户不属于同一直属渠道商下');
              return;
            }
            const { data: merInfo } = await queryMerchantDetail({
              huifuId: this.form.huifuId,
              productId: this.upperProductId,
            });
            const {
              custType,
              merType,
              optionId,
              entBaseInfo = {},
              indvBaseInfo = {},
              offlineSceneFlag,
              onlineSceneFlag,
              additionalBusiInfo,
              basePayConf = {},
              otherPayConf,
              outFeeConfigList,
              settleConfFlag = '',
              productInfo,
              otherRegBusiFileInfo,
              otherBusiConfig = {},
            } = merInfo;
            const accountInfo = productInfo?.accountInfoList.find((item) => {
              return item?.spinAcctType === '01';
            });
            const copyMerInfo = {
              custType,
              entBaseInfo,
              indvBaseInfo,
              offlineSceneFlag,
              onlineSceneFlag,
              additionalBusiInfo,
              basePayConf,
              otherPayConf,
              outFeeConfigList,
              settleConfFlag,
              // signUserInfo,
              otherRegBusiFileInfo,
              productId: productInfo?.productId,
              relatedHuifuId: productInfo?.headOfficeHuifuId,
            };
            //
            if (custType === '1' && entBaseInfo) {
              copyMerInfo.entBaseInfo.merType = merType;
              copyMerInfo.entBaseInfo.relatedHuifuId = productInfo?.headOfficeHuifuId || '';
            } else {
              copyMerInfo.indvBaseInfo.merType = merType;
              copyMerInfo.indvBaseInfo.relatedHuifuId = productInfo?.headOfficeHuifuId || '';
            }
            // 总部商户
            if (merType === 'L0') {
              const { data: permissionData } = await queryMerchantAuthAndPrice({
                productId: productInfo?.productId,
                huifuId: this.form.huifuId,
              });
              copyMerInfo.permissionPayConf = permissionData?.permissionPayConf || {};
              copyMerInfo.permissionPayConf.optionId = optionId;
            }
            copyMerInfo.settleConfig = accountInfo?.settleConfigInfo?.settleConf;
            copyMerInfo.cardInfo = accountInfo?.settleConfigInfo?.settleCard;
            copyMerInfo.otherPayConf.otherBusiConfig = otherBusiConfig;
            // 大额转账去掉废弃字段
            delete copyMerInfo?.otherPayConf?.largeTransConfig;
            this.$emit('copyInfoInit', copyMerInfo);
            this.dialogVisible = false;
          } finally {
            this.confimLoding = false;
          }
        }
      });
    },
    /**
     *
     * @param {String} value
     */
    changeCopyType(val) {
      //
      if (val === '0') {
        this.form.huifuId = this.mer_huifu_id;
      }
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep .custom-radio .el-radio__input.is-checked .el-radio__inner::after {
  transform: translate(-50%, -50%) scale(1.6);
}

::v-deep .el-form .el-form-item .el-form-item__content .el-input__inner {
  font-size: 14px;
}

.form-dialog {
  color: #1d2129ff;
  font-size: 16px;
  font-weight: 500;

  .desc-btn {
    margin-left: 4px;
  }
}
</style>
