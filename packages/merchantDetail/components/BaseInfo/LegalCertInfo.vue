<!-- 商户详情法人信息 -->
<template>
  <common-collapse-item head-title="法人信息" head-bg-color="grey" title="法人信息" name="legalCert">
    <el-descriptions title="">
      <el-descriptions-item label="法人证件类型">{{ legalCertType }}</el-descriptions-item>
      <el-descriptions-item v-if="propsLegalCertInfo.legalCertType === '13'" label="法人国籍">
        {{ legalNation }}
      </el-descriptions-item>
      <el-descriptions-item label="法人姓名">{{ propsLegalCertInfo.legalName }}</el-descriptions-item>
      <el-descriptions-item label="证件号码"
        >{{ maskInfoNumber(propsLegalCertInfo.legalCertNo, 3, 3) }}
      </el-descriptions-item>
      <el-descriptions-item label="证照有效期">{{ legalCertDate }}</el-descriptions-item>
      <el-descriptions-item label="法人手机号">
        {{ maskInfoNumber(propsLegalCertInfo.legalPhone, 3, 4) }}
      </el-descriptions-item>
      <el-descriptions-item label="法人地址">{{ propsLegalCertInfo.legalCertAddress }}</el-descriptions-item>
      <el-descriptions-item v-if="propsEntType !== '5'" label="受益人是否包含法人">
        <span>{{ propsLegalCertInfo.isBenefitPerson | benefitPersonFormat }}</span>
        <el-button class="descriptions-item-button" type="text" @click="drawerVisible = true"> 查看受益人</el-button>
      </el-descriptions-item>
      <el-descriptions-item
        v-if="propsEntType !== '5' && propsLegalCertInfo.isShareHolderPerson"
        label="股东是否包含法人"
      >
        <span>{{ propsLegalCertInfo.isShareHolderPerson | benefitPersonFormat }}</span>
        <el-button class="descriptions-item-button" type="text" @click="shareHolderDrawerVisible = true">
          查看股东信息
        </el-button>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" :column="6">
      <template v-if="propsLegalCertInfo.legalCertType === '00'">
        <el-descriptions-item label="法人身份证人像面">
          <el-image class="img-box" fit="contain" :src="legalCertAvatarPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
        <el-descriptions-item label="法人身份证国徽面">
          <el-image class="img-box" fit="contain" :src="legalCertNationalEmblemPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsLegalCertInfo.legalCertType === '01'">
        <el-descriptions-item label="法人护照人像面">
          <el-image class="img-box" fit="contain" :src="legalPassportPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsLegalCertInfo.legalCertType === '11'">
        <el-descriptions-item label="法人港澳台通行证正面">
          <el-image class="img-box" fit="contain" :src="legalHmtPassportPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsLegalCertInfo.legalCertType === '04'">
        <el-descriptions-item label="法人回乡证">
          <el-image class="img-box" fit="contain" :src="legalHmtPassportPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsLegalCertInfo.legalCertType === '13'">
        <el-descriptions-item label="法人外国人居留证">
          <el-image class="img-box" fit="contain" :src="legalPicIdF511" :preview-src-list="previewPicList"></el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsLegalCertInfo.legalCertType === '14'">
        <el-descriptions-item label="法人台胞证">
          <el-image class="img-box" fit="contain" :src="legalHmtPassportPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsLegalCertInfo.legalCertType === '15'">
        <el-descriptions-item label="法人港澳台居住证">
          <el-image class="img-box" fit="contain" :src="legalPicIdF512" :preview-src-list="previewPicList"></el-image>
        </el-descriptions-item>
      </template>
      <template v-else>
        <el-descriptions-item label="法人其他证件照片">
          <el-image class="img-box" fit="contain" :src="legalOtherPic" :preview-src-list="previewPicList"></el-image>
        </el-descriptions-item>
      </template>
    </el-descriptions>
    <el-drawer title="企业受益人信息" :visible.sync="drawerVisible" direction="rtl" size="50%">
      <div v-if="propsLegalCertInfo.beneficiaryInfoList" class="drawer-box">
        <el-table :data="propsLegalCertInfo.beneficiaryInfoList" style="width: 100%">
          <el-table-column prop="uboIdDocName" label="姓名" width="100" fixed></el-table-column>
          <el-table-column prop="boMobileNo" label="手机号" width="130"></el-table-column>
          <el-table-column prop="finalBeneficiaryMode" label="最终受益人受益方式" width="160">
            <template slot-scope="scope">
              {{ finalBeneficiaryModeFormat(scope.row.finalBeneficiaryMode) }}
            </template>
          </el-table-column>
          <el-table-column prop="uboIdDocType" label="证件类型" width="100">
            <template slot-scope="scope">
              {{ legalCertTypeFormat(scope.row.uboIdDocType) }}
            </template>
          </el-table-column>
          <el-table-column prop="boNation" label="受益人国籍" width="100">
            <template slot-scope="{ row }">
              {{ legalNationFormat(row.boNation) }}
            </template>
          </el-table-column>
          <el-table-column prop="uboIdDocNumber" label="证件号码" width="300"></el-table-column>
          <el-table-column label="证照有效期" width="200">
            <template slot-scope="scope">
              {{ legalCertDateFormat(scope.row.uboPeriodBegin, scope.row.uboPeriodEnd, scope.row.uboValidityType) }}
            </template>
          </el-table-column>
          <el-table-column prop="uboIdDocAddress" label="地址" width="400"></el-table-column>
        </el-table>
      </div>
    </el-drawer>
    <el-drawer title="企业控股股东信息" :visible.sync="shareHolderDrawerVisible" direction="rtl" size="40%">
      <div v-if="propsLegalCertInfo.shareHolderInfos" class="drawer-box">
        <el-table :data="propsLegalCertInfo.shareHolderInfos" style="width: 100%">
          <el-table-column prop="name" label="姓名" width="130" fixed></el-table-column>
          <el-table-column prop="certType" label="证件类型" width="160">
            <template slot-scope="scope">
              {{ legalCertTypeFormat(scope.row.certType) }}
            </template>
          </el-table-column>
          <el-table-column prop="certNo" label="证件号码"></el-table-column>
          <el-table-column label="证照有效期">
            <template slot-scope="scope">
              {{ legalCertDateFormat(scope.row.certBeginDate, scope.row.certEndDate, scope.row.certValidityType) }}
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-drawer>
  </common-collapse-item>
</template>
<script>
// import { mapGetters } from 'vuex'; // 枚举常量
import { BENEFIT_MODE, IDENTITY_MAP } from '../../../../src/config/enum-map/base-info-enum';
import { YES_STATUS_MAP } from '../../../../src/config/enum-map/business-info-enum';
import { GetFiles, maskInfoNumber, validTimes } from '../../../../src/utils/bffcustmng/common.js'; // 组件
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';

export default {
  name: 'MerchantDetailLegalCert',
  components: {
    CommonCollapseItem,
  },
  filters: {
    benefitPersonFormat(value) {
      return YES_STATUS_MAP[value] || value;
    },
  },
  props: {
    propsLegalCertInfo: {
      type: Object,
      default: () => ({}),
    },
    propsEntType: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      legalCertNationalEmblemPic: '',
      legalCertAvatarPic: '',
      legalPassportPic: '',
      legalHmtPassportPic: '',
      legalOtherPic: '',
      legalPicIdF511: '',
      legalPicIdF512: '',
      previewPicList: [],
      drawerVisible: false,
      shareHolderDrawerVisible: false,
    };
  },
  computed: {
    // ...mapGetters(['countryInfoList']),
    countryInfoList() {
      return this.$hfStore.getters.countryInfoList;
    },
    // 证件类型
    legalCertType: function () {
      return this.legalCertTypeFormat(this.propsLegalCertInfo.legalCertType);
    },
    // 国籍
    legalNation: function () {
      return this.legalNationFormat(this.propsLegalCertInfo.legalNation);
    },
    // 证照有效期
    legalCertDate: function () {
      const { legalCertValidityType, legalCertBeginDate, legalCertEndDate } = this.propsLegalCertInfo;
      return this.legalCertDateFormat(legalCertBeginDate, legalCertEndDate, legalCertValidityType);
    },
  },
  watch: {},
  methods: {
    // 敏感信息掩码
    maskInfoNumber,

    // 初始化数据
    async initData() {
      // 图片地址不存在
      if (!this.previewPicList.length) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
    },
    /**
     * 证件类型format
     * @param {*} value
     * @return {*}
     */
    legalCertTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
    /**
     * 受益方式format
     * @param {*} value
     * @return {*}
     */
    finalBeneficiaryModeFormat(value) {
      const currentData = BENEFIT_MODE.find((v) => v.value === value) || {};
      return currentData.label || value;
    },
    /**
     * 国籍format
     * @param {*} value
     * @return {*}
     */
    legalNationFormat(value) {
      const obj = this.countryInfoList?.find(({ countryCode }) => countryCode === value);
      return obj?.shortName || '中国';
    },
    /**
     * 证照有效期format
     * @param {*} legalCertBeginDate
     * @param {*} legalCertEndDate
     * @param {*} legalCertValidityType
     * @return {*}
     */
    legalCertDateFormat(legalCertBeginDate, legalCertEndDate, legalCertValidityType) {
      return validTimes(legalCertBeginDate, legalCertEndDate, legalCertValidityType);
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    // eslint-disable-next-line complexity
    async getFileUrl() {
      const {
        legalCertNationalEmblemPicIdF03,
        legalCertAvatarPicIdF02,
        legalPassportPicIdF30,
        legalHmtPassportPicIdF31,
        legalOtherPicIdF32,
        legalCertType,
        legalPicIdF511,
        legalPicIdF512,
      } = this.propsLegalCertInfo;
      this.previewPicList = [];
      switch (legalCertType) {
        case '00':
          // 图片地址不存在
          if (!this.legalCertNationalEmblemPic && legalCertNationalEmblemPicIdF03) {
            this.legalCertNationalEmblemPic = await GetFiles(legalCertNationalEmblemPicIdF03);
            this.previewPicList.push(this.legalCertNationalEmblemPic);
          }
          // 图片地址不存在
          if (!this.legalCertAvatarPic && legalCertAvatarPicIdF02) {
            this.legalCertAvatarPic = await GetFiles(legalCertAvatarPicIdF02);
            this.previewPicList.push(this.legalCertAvatarPic);
          }
          break;
        case '01':
          // 图片地址不存在
          if (!this.legalPassportPic && legalPassportPicIdF30) {
            this.legalPassportPic = await GetFiles(legalPassportPicIdF30);
            this.previewPicList.push(this.legalPassportPic);
          }
          break;
        case '11':
          // 图片地址不存在
          if (!this.legalHmtPassportPic && legalHmtPassportPicIdF31) {
            this.legalHmtPassportPic = await GetFiles(legalHmtPassportPicIdF31);
            this.previewPicList.push(this.legalHmtPassportPic);
          }
          break;
        case '04':
          // 图片地址不存在
          if (!this.legalHmtPassportPic && legalHmtPassportPicIdF31) {
            this.legalHmtPassportPic = await GetFiles(legalHmtPassportPicIdF31);
            this.previewPicList.push(this.legalHmtPassportPic);
          }
          break;
        case '13':
          // 图片地址不存在
          if (!this.legalPicIdF511 && legalPicIdF511) {
            this.legalPicIdF511 = await GetFiles(legalPicIdF511);
            this.previewPicList.push(this.legalPicIdF511);
          }
          break;
        case '14':
          // 图片地址不存在
          if (!this.legalHmtPassportPic && legalHmtPassportPicIdF31) {
            this.legalHmtPassportPic = await GetFiles(legalHmtPassportPicIdF31);
            this.previewPicList.push(this.legalHmtPassportPic);
          }
          break;
        case '15':
          // 图片地址不存在
          if (!this.legalPicIdF512 && legalPicIdF512) {
            this.legalPicIdF512 = await GetFiles(legalPicIdF512);
            this.previewPicList.push(this.legalPicIdF512);
          }
          break;
        default:
          // 图片地址不存在
          if (!this.legalOtherPic && legalOtherPicIdF32) {
            this.legalOtherPic = await GetFiles(legalOtherPicIdF32);
            this.previewPicList.push(this.legalOtherPic);
          }
          break;
      }
    },
  },
  mounted () {
  console.log('---propsLegalCertInfo----',this.propsLegalCertInfo);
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

.descriptions-item-button {
  padding: 0 0 0 10px;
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
</style>
