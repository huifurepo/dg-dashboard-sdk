<!-- 商户详情结算信息 -->
<template>
  <div>
    <template v-if="settleCardInfo">
      <el-descriptions title="自动结算卡信息">
        <el-descriptions-item label="银行账户类型">{{ settleCardInfo.cardType | cardTypeFormat }}</el-descriptions-item>
        <el-descriptions-item label="银行账户名称">{{ settleCardInfo.cardName }}</el-descriptions-item>
        <el-descriptions-item label="银行账户号">{{ settleCardInfo.cardNoMask }}</el-descriptions-item>
        <el-descriptions-item label="银行开户地区">{{ regAddress }}</el-descriptions-item>
        <el-descriptions-item label="银行名称">{{ settleCardInfo.bankName }}</el-descriptions-item>
        <el-descriptions-item v-if="settleCardInfo.cardType === '0'" label="支行名称">
          {{ settleCardInfo.branchName }}
        </el-descriptions-item>
        <template v-if="settleCardInfo.cardType === '2'">
          <el-descriptions-item label="持卡人证件类型">
            {{ settleCardInfo.certType | certTypeFormat }}
          </el-descriptions-item>
          <el-descriptions-item label="持卡人证件号码">{{ settleCardInfo.certNoMask }}</el-descriptions-item>
          <el-descriptions-item label="持卡人证件有效期">{{ certDate }}</el-descriptions-item>
        </template>
      </el-descriptions>
      <el-descriptions title="" direction="vertical" :column="6">
        <el-descriptions-item v-for="(value, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
          <ImagePreview :preview-pic-list="previewPicList" :file-data="value"></ImagePreview>
        </el-descriptions-item>
      </el-descriptions>
    </template>
    <template v-if="settleConfigInfo && settleConfigInfo.settleStatus === 'Y'">
      <el-descriptions title="自动结算配置信息">
        <el-descriptions-item label="结算周期">{{ settleConfigInfo.settleCycle }}</el-descriptions-item>
        <el-descriptions-item label="结算方式">
          {{ settleConfigInfo.settleType | settleTypeFormat }}
        </el-descriptions-item>
        <el-descriptions-item
          v-if="settleConfigInfo.settleType === '0' || settleConfigInfo.settleType === '3'"
          label="结算批次"
        >
          {{ settleConfigInfo.settleBatchNo | settleBatchNoFromat }}
        </el-descriptions-item>
        <el-descriptions-item
          v-if="settleConfigInfo.settleType === '1' || settleConfigInfo.settleType === '3'"
          label="结算时间"
        >
          {{ settleConfigInfo.settleTime | settleTimeFromat }}
        </el-descriptions-item>
        <el-descriptions-item label="结算摘要">{{ settleConfigInfo.settleAbstract }}</el-descriptions-item>
      </el-descriptions>
      <el-descriptions title="" :column="1" :colon="false">
        <el-descriptions-item label="">
          <el-table :data="settleConfigInfo.feeTypeASettlementList" style="width: 100%">
            <el-table-column prop="feeType" label="结算信息手续费类型">
              <template slot-scope="{ row }">
                {{ row.feeType | feeTypeFormat }}
              </template>
            </el-table-column>
            <el-table-column prop="constantAmt" label="结算手续费固定金额">
              <template slot-scope="{ row }">
                <span>{{ `${row.constantAmt}元` }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="fixedRatio" label="结算手续费百分比">
              <template slot-scope="{ row }">
                <span>{{ `${row.fixedRatio}%` }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions title="">
        <el-descriptions-item label="手续费内外扣标记">
          {{ settleConfigInfo.outSettleFlag | outFeeFlagFormat }}
        </el-descriptions-item>
        <template v-if="settleConfigInfo.outSettleFlag === '1'">
          <el-descriptions-item label="手续费外扣ID">{{ settleConfigInfo.outSettleHuifuId }}</el-descriptions-item>
          <el-descriptions-item label="手续费外扣子账户号">{{ settleConfigInfo.outSettleAcctId }}</el-descriptions-item>
        </template>
        <el-descriptions-item label="手续费收取类型">
          {{ settleConfigInfo.feeChargeType | feeChargeTypeFormat }}
        </el-descriptions-item>
      </el-descriptions>
    </template>
  </div>
</template>
<script>
// 枚举常量
import { IDENTITY_MAP } from '../../../../../src/config/enum-map/base-info-enum.js';
import {
  FEE_CHARGE_MAP,
  OUT_FEE_MAP,
  PAY_ACCT_MAP,
  SETTLE_ACCT_MAP,
  SPIN_ACCT_MAP,
  YES_STATUS_MAP,
} from '../../../../../src/config/enum-map/business-info-enum.js';
import {
  SETTLE_BATCH_NO_MAP,
  SETTLE_FEE_TYPE_MAP,
  SETTLE_WAY_MAP,
} from '../../../../../src/config/enum-map/apply-info-enum.js';

import {
  GetAreaString,
  GetFileObj,
  IMAGE_FORMAT_MAP,
  validTime,
  validTimes,
} from '../../../../../src/utils/bffcustmng/common';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';

export default {
  name: 'MerchantDetailSettle',
  components: { ImagePreview },
  filters: {
    feeTypeFormat(value) {
      return SETTLE_FEE_TYPE_MAP[value] || value;
    },
    settleStatusFormat(value) {
      return YES_STATUS_MAP[value] || value;
    },
    spinAcctTypeFormat(value) {
      return SPIN_ACCT_MAP[value] || value;
    },
    payFlagFormat(value) {
      return PAY_ACCT_MAP[value] || value;
    },
    cardTypeFormat(value) {
      return SETTLE_ACCT_MAP[value] || value;
    },
    certTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    settleTypeFormat(value) {
      return SETTLE_WAY_MAP[value] || value;
    },
    settleBatchNoFromat(value) {
      return SETTLE_BATCH_NO_MAP[value] || value;
    },
    settleTimeFromat(value) {
      return validTime(value) || value;
    },
  },
  props: {
    propsSettleConfigInfo: {
      type: Object,
      default: () => ({}),
    },
    propsSettleConfig: {
      type: Array,
      default: () => [],
    },
    propsRouteParams: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      attachmentFile: {},
      attachmentMap: {
        openLicenceF08: '开户许可证',
        noneSameNameSettlementF516: '非同名结算证明材料',
        corporateAcctPicIdF12: '对公账户其他材料',
        bankcardFrontPicIdF13: '银行卡卡号面',
        bankcardBackPicIdF14: '银行卡反面',
        certAvatarPicIdF55: '持卡人身份证人像面',
        certNationalEmblemPicIdF56: '持卡人身份证国徽面',
        certHmtPassportPicIdF101: '持卡人港澳台通行证正面',
        certOtherPicIdF102: '持卡人其它证件',
        certPassportPicIdF100: '持卡人护照人像面',
      },
      previewPicList: [],
      regAddress: '',
      acctId: '',
    };
  },
  computed: {
    // 证照有效期
    certDate: function () {
      const { certBeginDate, certEndDate, certValidityType } = this.settleCardInfo;
      return validTimes(certBeginDate, certEndDate, certValidityType);
    },
    // 结算卡
    settleCardInfo: function () {
      return this.propsSettleConfigInfo?.settleCard || null;
    },
    // 结算配置
    settleConfigInfo: function () {
      return this.propsSettleConfigInfo?.settleConf || null;
    },
  },
  watch: {},
  methods: {
    // 初始化数据
    async initData() {
      // 商户注册地址不存在
      if (!this.regAddress && this.settleCardInfo) {
        await this.getAreaString();
      }
      // 图片地址不存在
      if (!this.previewPicList.length && this.settleCardInfo) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
    },
    /**
     * 商户经营地址
     * @return {*}
     */
    async getAreaString() {
      const { provId, areaId } = this.settleCardInfo;
      const str = `${provId}-${areaId}`;
      const list = await GetAreaString([str]);
      this.regAddress = list?.length ? list[0] : '';
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.settleCardInfo[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.settleCardInfo[key]);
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
</style>
