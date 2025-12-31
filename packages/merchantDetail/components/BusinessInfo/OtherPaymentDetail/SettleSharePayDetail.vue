<!-- 商户详情多方结算信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="是否有外部账单">
        <span>{{ propsSettleShareConfig.isPublic | yesStatusFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="结算出款方式">
        <span>
          {{
            SETTLE_MODE_MAP[propsSettleShareConfig.settleMode]
              ? SETTLE_MODE_MAP[propsSettleShareConfig.settleMode].text
              : propsSettleShareConfig.settleMode
          }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="是否支持日切前资金退款">
        <span>{{ propsSettleShareConfig.isFreeze | yesStatusFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="资金结算出款时间">
        <span>{{ propsSettleShareConfig.settleTime | settleTimeFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="收款方配置模式">
        <span>
          {{
            SETTLE_MER_TYPE_MAP[propsSettleShareConfig.merType]
              ? SETTLE_MER_TYPE_MAP[propsSettleShareConfig.merType].text
              : propsSettleShareConfig.merType
          }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item v-if="propsSettleShareConfig.merType === '2'" label="最高出款比率">
        <span v-if="propsSettleShareConfig.shareRate">{{ propsSettleShareConfig.shareRate }}%</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions v-if="propsSettleShareConfig.merType !== '2'" title="" :column="1" :colon="false">
      <el-descriptions-item label="">
        <el-table :data="propsSettleShareConfig.shareAccountList" style="width: 100%">
          <el-table-column prop="huifuId" label="商户号"> </el-table-column>
          <el-table-column prop="acctId" label="账户号"> </el-table-column>
          <el-table-column prop="shareAmtRate" label="比例配置">
            <template slot-scope="{ row }">
              <span v-if="row.shareAmtRate">{{ `${row.shareAmtRate}%` }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" :column="1" :colon="false" class="descriptions-img-box">
      <el-descriptions-item v-for="(item, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <ImagePreview :preview-pic-list="previewPicList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<script>
// 枚举常量
import {
  OPEN_STATUS_MAP,
  FEE_CHARGE_MAP,
  OUT_FEE_MAP,
  YES_STATUS_MAP,
  SETTLE_MER_TYPE_MAP,
  SETTLE_MODE_MAP,
} from '../../../../../src/config/enum-map/business-info-enum.js';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
import { GetFileObj, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
export default {
  name: 'MerchantDetailSettleShare',
  components: { ImagePreview },
  filters: {
    openFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || value || '未开通';
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    yesStatusFormat(value) {
      return YES_STATUS_MAP[value] || value || '';
    },
    settleTimeFormat(value) {
      // 时间格式 1200
      if (value?.length === 4) {
        return `${value.slice(0, 2)}:${value.slice(2, 4)}`;
      }
      return value || '';
    },
  },
  props: {
    propsSettleShareConfig: {
      type: Object,
      default: () => ({
        decMaterialsFileId: '',
        isFreeze: '',
        isPublic: '',
        merType: '',
        settleMode: '',
        settleTime: '',
        shareAccountList: [],
        shareRate: '',
      }),
    },
  },
  data() {
    return {
      SETTLE_MER_TYPE_MAP,
      SETTLE_MODE_MAP,
      attachmentFile: {},
      attachmentMap: {
        decMaterialsFileId: '申报材料',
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
     * @return {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.propsSettleShareConfig[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.propsSettleShareConfig[key]);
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

.img-box {
  width: 128px;
  height: 128px;
  background-color: #f7f8fa;
  border-radius: 2px;
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}
</style>
