<template>
  <el-form ref="OtherConfigRef" :model="form" label-position="right" :disabled="disabled">
    <el-row>
      <template v-for="item in formList">
        <el-col v-if="!item.controlProp || (channelDetail && channelDetail[item.controlProp] === 'Y')" :key="item.prop">
          <normal-form-item
            :label="item.label"
            :prop="item.prop"
            :class="{ 'custom-form-item': item.link && item.link.text }"
            class="label-width-auto"
          >
            <span v-if="item.tooltip" slot="tooltip">
              {{ item.tooltip }}
            </span>
            <el-switch v-model="form[item.prop]" inactive-value="N" active-value="Y" />
          </normal-form-item>
          <el-button
            v-if="item.link && item.link.text"
            class="template-download"
            type="text"
            @click="item.link.callback"
          >
            {{ item.link.text }}
          </el-button>
        </el-col>
      </template>
    </el-row>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import merDefaultForm from '@/config/default-form/merchant';
import { cloneDeep } from 'lodash-es';

export default {
  name: 'OtherConfig',
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    configData: { type: Object, default: () => ({}) },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: { ...merDefaultForm.otherPayConf.otherBusiConfig },
      formList: [
        {
          label: '延迟入账开通标记',
          prop: 'delayFlag',
        },
        {
          label: '强制延迟开通标记',
          prop: 'forcedDelayFlag',
        },
        {
          label: '是否开通全支付托管',
          prop: 'allPayHostFlag',
          controlProp: 'allowMerAllPayHostFlag',
        },
        {
          label: '是否开通半支付托管',
          prop: 'halfPayHostFlag',
          controlProp: 'allowMerHalfPayHostFlag',
        },
        {
          label: '是否开通账单支付',
          prop: 'allowMerBillPay',
          controlProp: 'allowMerBillPay',
        },
        {
          label: '是否开通退款垫资',
          prop: 'refundMendOpenFlag',
          controlProp: 'allowMerOpenRefundMendFlag',
          // tooltip:
          //   '为其它分账方垫付退款。审校通过后向商户管理员发送签约短信，确认之后才会开通。由于是发给管理员，需要提交法人授权书',
          // link: {
          //   text: '授权书参考模板下载',
          //   callback: this.downloadTemplate,
          // },
        },
      ],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        const clonev = cloneDeep(newValue);
        // 监听值存在
        if (newValue) {
          this.form = { ...this.form, ...clonev };
          //
          if (this.isEdit) {
            this.formList = [
              {
                label: '延迟入账开通标记',
                prop: 'delayFlag',
              },
              {
                label: '强制延迟开通标记',
                prop: 'forcedDelayFlag',
              },
              {
                label: '是否开通全支付托管',
                prop: 'allPayHostFlag',
                controlProp: 'allowMerAllPayHostFlag',
              },
              {
                label: '是否开通半支付托管',
                prop: 'halfPayHostFlag',
                controlProp: 'allowMerHalfPayHostFlag',
              },
              {
                label: '是否开通账单支付',
                prop: 'allowMerBillPay',
                controlProp: 'allowMerBillPay',
              },
              {
                label: '是否开通退款垫资',
                prop: 'refundMendOpenFlag',
                controlProp: 'allowMerOpenRefundMendFlag',
                tooltip:
                  '为其它分账方垫付退款。审校通过后向商户管理员发送签约短信，确认之后才会开通。由于是发给管理员，需要提交法人授权书',
                link: {
                  text: '授权书参考模板下载',
                  callback: this.downloadTemplate,
                },
              },
              {
                label: '是否开通营销功能',
                prop: 'marketCardFlag',
              },
              {
                label: '是否仅支持借记卡',
                prop: 'supportDebitFlag',
                tooltip: '此功能仅限制银联二维码和POS刷卡的交易',
              },
              {
                label: '是否支持平台退货',
                prop: 'platformRefundFlag',
              },
              {
                label: '是否支持在线退货（终端）',
                prop: 'onlineRefundFlag',
              },
              {
                label: '是否退货失败转代发',
                prop: 'refundToDoSurrogateFlag',
              },
              {
                label: '是否支持撤销交易',
                prop: 'supportRevokeFlag',
              },
            ];
          }
        }
      },
    },
    channelDetail: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        if (!this.configData?.allowMerBillPay && newValue?.allowMerBillPay === 'Y') {
          this.form.allowMerBillPay = 'Y';
        }
      },
    },
  },
  methods: {
    // 授权书参考模板下载
    downloadTemplate() {
      window.location.href = this.$URL_OSS_CONFIG.AUTH_TEMP_URL;
    },
    // 校验
    validateForm() {
      return true;
    },
    // 获取form数据
    getFormData() {
      // 未打开过
      if (!this.configData.marketCardFlag && this.form.marketCardFlag === 'N') {
        this.form.marketCardFlag = null;
      }
      // 未打开过
      if (!this.configData.supportDebitFlag && this.form.supportDebitFlag === 'N') {
        this.form.supportDebitFlag = null;
      }
      // 未打开过
      if (!this.configData.platformRefundFlag && this.form.platformRefundFlag === 'N') {
        this.form.platformRefundFlag = null;
      }
      // 未打开过
      if (!this.configData.onlineRefundFlag && this.form.onlineRefundFlag === 'N') {
        this.form.onlineRefundFlag = null;
      }
      // 未打开过
      if (!this.configData.refundToDoSurrogateFlag && this.form.refundToDoSurrogateFlag === 'N') {
        this.form.refundToDoSurrogateFlag = null;
      }
      // 未打开过
      if (!this.configData.supportRevokeFlag && this.form.supportRevokeFlag === 'N') {
        this.form.supportRevokeFlag = null;
      }
      //渠道商不允许开通全支付托管
      if (this.channelDetail?.allowMerAllPayHostFlag !== 'Y') {
        delete this.form.allPayHostFlag;
      }
      //渠道商不允许开通半支付托管
      if (this.channelDetail?.allowMerHalfPayHostFlag !== 'Y') {
        delete this.form.halfPayHostFlag;
      }
      //渠道商不允许开通账单支付
      if (this.channelDetail?.allowMerBillPay !== 'Y') {
        delete this.form.allowMerBillPay;
      }
      //渠道商不允许开通退款垫资
      if (this.channelDetail?.allowMerOpenRefundMendFlag !== 'Y') {
        delete this.form.refundMendOpenFlag;
      }
      return {
        otherBusiConfig: this.form,
      };
    },
  },
};
</script>
<style lang="scss" scoped>
.custom-form-item {
  margin-bottom: 0;
}

.template-download {
  padding: 0;
}
</style>
