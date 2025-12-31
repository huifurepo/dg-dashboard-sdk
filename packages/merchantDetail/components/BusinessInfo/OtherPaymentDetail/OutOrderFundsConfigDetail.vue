<!-- 商户详情全域资金信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="银行平台商账号">
        <template v-if="outOrderFundsConfig.platformMerId && outOrderFundsConfig.platformMerId.split(',').length > 0">
          <span>{{ `${outOrderFundsConfig.platformMerId.split(',')[0]}` }}</span>
          <el-button
            v-if="outOrderFundsConfig.platformMerId.split(',').length > 1"
            type="text"
            @click="isShowMore = true"
            >&nbsp;&nbsp;更多</el-button
          >
        </template>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="全域支付手续费率(%)">
        <span v-if="outOrderFundsConfig.feeRate || outOrderFundsConfig.feeRate === 0">{{
          `${outOrderFundsConfig.feeRate}`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="全域支付保底手续费(元)">
        <span v-if="outOrderFundsConfig.feeMinAmt || outOrderFundsConfig.feeMinAmt === 0">{{
          `${outOrderFundsConfig.feeMinAmt}`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item label="是否开通自动入账">
        {{ outOrderFundsConfig.outOrderAutoAcctFlag | openFlagFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="是否开通批次入账">
        {{ outOrderFundsConfig.batchAutoAcctFlag | openFlagFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="批次入账时间">
        {{ outOrderFundsConfig.batchNo || '--' }}
      </el-descriptions-item>
      <el-descriptions-item label="资金模式">
        {{ outOrderFundsConfig.businessModel | businessModelFormat }}</el-descriptions-item
      >
    </el-descriptions>
    <div class="dashed-divider"></div>
    <el-descriptions title="">
      <el-descriptions-item label="专属账户银行名称">
        <span v-if="outOrderFundsConfig.cloudAcctInfo && outOrderFundsConfig.cloudAcctInfo.bankCode">{{
          bankName || '-'
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="专属账户卡号">
        <span v-if="outOrderFundsConfig.cloudAcctInfo && outOrderFundsConfig.cloudAcctInfo.accountNoEnc">{{
          `${outOrderFundsConfig.cloudAcctInfo.accountNoEnc}`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="专属账户户名">
        <span v-if="outOrderFundsConfig.cloudAcctInfo && outOrderFundsConfig.cloudAcctInfo.accountName">{{
          `${outOrderFundsConfig.cloudAcctInfo.accountName}`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
    </el-descriptions>
    <div class="dashed-divider"></div>
    <el-descriptions title="">
      <el-descriptions-item label="全域支付手续费内外扣标记">
        {{ outOrderFundsConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="全域支付手续费收取方式">
        {{ outOrderFundsConfig.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
      <template v-if="outOrderFundsConfig.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ outOrderFundsConfig.outFeeHuifuid }} </el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ outOrderFundsConfig.outFeeAcctid }}</el-descriptions-item>
      </template>
    </el-descriptions>
    <div class="dashed-divider"></div>
    <el-descriptions title="">
      <el-descriptions-item label="开户费(元)">{{ outOrderAcctOpenFees.openAcctFeeFixAmt }} </el-descriptions-item>
      <template v-if="outOrderAcctOpenFees.openAcctFeeFixAmt">
        <el-descriptions-item label="开户费收取标识"> 外扣 </el-descriptions-item>
        <el-descriptions-item label="外扣ID">{{ outOrderAcctOpenFees.outFeeHuifuid }} </el-descriptions-item>
        <el-descriptions-item label="外扣子账户号">{{ outOrderAcctOpenFees.outFeeAcctid }}</el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions title="">
      <template v-for="(item, key) in filesObject">
        <el-descriptions-item v-if="item.urlObj" :key="key" label="" label-class-name="label-none">
          <div class="file-box">
            <div class="descriptions-item-label" :title="item.label">{{ item.label }}</div>
            <ImagePreview :preview-pic-list="previewPicList" :file-data="item.urlObj"></ImagePreview>
          </div>
        </el-descriptions-item>
      </template>
    </el-descriptions>
    <el-dialog :visible.sync="isShowMore" title="银行平台商账号" append-to-body width="30%">
      <p><span class="item_left">序号</span><span class="item_right">账号</span></p>
      <template v-if="outOrderFundsConfig.platformMerId">
        <p v-for="(item, index) in outOrderFundsConfig.platformMerId.split(',')" :key="index" class="item">
          <span class="item_left">{{ index + 1 }}</span>
          <span class="item_right">{{ item }}</span>
        </p>
      </template>
    </el-dialog>
  </div>
</template>
<script>
// 枚举常量
import {
  OPEN_STATUS_NUMBER_MAP,
  OUT_FEE_MAP,
  BUSINESS_MODEL_MAP,
} from '../../../../../src/config/enum-map/business-info-enum.js';
import { queryBankList } from '../../../../../src/api/bankInfo.js';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
import { GetFileObj, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';

export default {
  name: 'MerchantDetailOutOrderFunds',
  components: { ImagePreview },
  filters: {
    openFlagFormat(value) {
      return OPEN_STATUS_NUMBER_MAP[value] || '未开通';
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    feeChargeTypeFormat(value) {
      return value === '1' ? '实收' : '后收';
    },
    businessModelFormat(value) {
      return BUSINESS_MODEL_MAP[value] || '-';
    },
  },
  props: {
    outOrderFundsConfig: {
      type: Object,
      default: () => ({}),
    },
    outOrderAcctOpenFees: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      bankList: [],
      bankName: '',
      isShowMore: false,
      filesObject: null,
      loading: false, // 展开材料loading
      previewPicList: [],
    };
  },
  computed: {},
  watch: {
    outOrderFundsConfig: {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          this.getFileUrl();
        }
      },
    },
  },
  mounted() {
    this.getBankList();
  },
  methods: {
    // 获取银行列表
    async getBankList() {
      const response = await queryBankList({
        data: JSON.stringify({}),
      });
      const { result_list } = JSON.parse(response.data);
      // 返回的是数组且长度大于0
      if (result_list?.length) {
        result_list.forEach((item) => {
          // 判断银行value
          if (item.bank_code === this.outOrderFundsConfig.cloudAcctInfo.bankCode) {
            this.bankName = item.bank_name;
          }
        });
      }
    },
    // 获取图片
    async getFileUrl() {
      // 存在previewPicList 或者 fileF504不存在
      if (this.previewPicList.length || !this.outOrderFundsConfig?.fileF504) {
        return;
      }
      const obj = {
        F504: {
          label: '商户与其他机构签署的收单协议或证明材料',
          state: '',
          before: '',
          current: '',
          urlObj: '',
        },
      };
      const urlObj = await GetFileObj(this.outOrderFundsConfig.fileF504);
      const { fileSuffix, fileUrl } = urlObj;
      obj['F504'].urlObj = urlObj;
      // 图片格式判断
      if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
        this.previewPicList.push(fileUrl);
      }
      this.filesObject = obj;
      this.loading = false;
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

.descriptions-item-button {
  padding: 0 0 0 10px;
  line-height: 22px;
}

.drawer-box {
  padding: 24px;
}

::v-deep .el-drawer__header {
  height: 48px;
  padding: 0 24px;
  border-bottom: 1px solid #e5e6eb;
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  line-height: 48px;
}

::v-deep .el-dialog__body {
  padding: 20px;
}

.item-wrap {
  white-space: nowrap;
}

.item {
  border-top: 1px solid #ccc;
}

.item_left {
  display: inline-block;
  width: 30%;
  color: #000;
  line-height: 30px;
  text-align: center;
}

.item_right {
  display: inline-block;
  width: 70%;
  color: #333;
  line-height: 30px;
  text-align: center;
}

::v-deep .label-none {
  display: none;
}

.descriptions-item-label {
  margin-bottom: 10px;
}
</style>
