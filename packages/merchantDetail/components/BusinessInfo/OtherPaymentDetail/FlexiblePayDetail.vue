<!-- 商户详情灵工支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="手续费费率">
        <span v-if="propsFlexiblePayConf.feeRate || propsFlexiblePayConf.feeRate === 0">
          {{ `${propsFlexiblePayConf.feeRate}%` }}
        </span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="手续费固定值">
        <span v-if="propsFlexiblePayConf.fixAmt || propsFlexiblePayConf.fixAmt === 0">
          {{ `${propsFlexiblePayConf.fixAmt}元` }}
        </span>
        <span v-else>--</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" column="5" :colon="false">
      <el-descriptions-item
        v-for="(item, key) in attachmentFile"
        :key="key"
        :label="attachmentMap[key]"
        class="descriptions-img-box"
      >
        <ImagePreview :preview-pic-list="previewPicList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <template v-if="propsOutFeeConfig.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }} </el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ propsOutFeeConfig.outFeeAcctId }}</el-descriptions-item>
      </template>
      <el-descriptions-item label="手续费收取类型">
        {{ propsOutFeeConfig.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<script>
// 枚举常量
import { FEE_CHARGE_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
import { GetFileObj, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
export default {
  name: 'MerchantDetailCombinePay',
  components: { ImagePreview },
  filters: {
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsFlexiblePayConf: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      attachmentFile: {},
      attachmentMap: {
        f606: '最终受益人证件',
        f607: '客户信息表',
        f608: '尽调视频',
        f610: '社保缴纳情况',
        f611: '无欠税证明',
        f612: '完税证明',
        f613: '用工企业与落地公司协议',
        f614: '盖章的情况说明',
        f620: '代征代缴资质',
        f621: '发票样张',
        f622: '禁入行业及用工场景明细',
        f623: '与个人端签署的合作协议',
        f624: '平台服务协议',
      },
      previewPicList: [],
    };
  },
  computed: {},
  watch: {},
  methods: {
    // 初始化数据
    async initData() {
      // 图片地址不存在
      if (!this.previewPicList.length) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
    },
    /**
     * 获取图片地址
     * ../../../../../srcreturn {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.propsFlexiblePayConf[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.propsFlexiblePayConf[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.attachmentFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewPicList.push(fileUrl);
          }
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.descriptions-img-box {
  ::v-deep .el-descriptions-item__label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}
</style>
