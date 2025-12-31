<!-- 商户详情个人信息 -->
<template>
  <CommonCollapseItem head-title="个人信息" head-bg-color="grey" name="personal">
    <el-descriptions title="">
      <el-descriptions-item label="姓名">{{ propsPersonalInfo.name }}</el-descriptions-item>
      <el-descriptions-item label="证件类型">
        {{ propsPersonalInfo.certType | legalCertTypeFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="证件号码">{{ propsPersonalInfo.certNo }}</el-descriptions-item>
      <el-descriptions-item label="证照有效期">{{ certDate }}</el-descriptions-item>
      <el-descriptions-item label="手机号">{{ propsPersonalInfo.mobileNo }}</el-descriptions-item>
      <el-descriptions-item label="电子邮箱">{{ propsPersonalInfo.email }}</el-descriptions-item>
      <el-descriptions-item label="性别">{{ propsPersonalInfo.sex | sexFormat }}</el-descriptions-item>
      <el-descriptions-item label="国籍">{{ propsPersonalInfo.nation | nationFormat }}</el-descriptions-item>
      <el-descriptions-item label="职业">{{ propsPersonalInfo.occupation | occupationFormat }}</el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" :column="6">
      <template v-if="propsPersonalInfo.certType === '00'">
        <el-descriptions-item label="身份证人像面">
          <el-image class="img-box" fit="contain" :src="legalCertNationalEmblemPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
        <el-descriptions-item label="身份证国徽面">
          <el-image class="img-box" fit="contain" :src="legalCertAvatarPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsPersonalInfo.certType === '01'">
        <el-descriptions-item label="护照人像面">
          <el-image class="img-box" fit="contain" :src="legalPassportPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else-if="propsPersonalInfo.certType === '11'">
        <el-descriptions-item label="港澳台通行证正面">
          <el-image class="img-box" fit="contain" :src="legalHmtPassportPic" :preview-src-list="previewPicList">
          </el-image>
        </el-descriptions-item>
      </template>
      <template v-else>
        <el-descriptions-item label="其他证件照片">
          <el-image class="img-box" fit="contain" :src="legalOtherPic" :preview-src-list="previewPicList"> </el-image>
        </el-descriptions-item>
      </template>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
// 枚举常量
import { IDENTITY_MAP, SEX_MAP, JOB_MAP } from '../../../../src/config/enum-map/base-info-enum.js';
import { GetFiles, validTimes } from '../../../../src/utils/bffcustmng/common.js';
// 组件
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';

export default {
  name: 'MerchantDetailPersonal',
  components: {
    CommonCollapseItem,
  },
  filters: {
    benefitPersonFormat(value) {
      const type = {
        Y: '是',
        N: '否',
      };
      return type[value];
    },
    legalCertTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
    sexFormat(value) {
      return SEX_MAP[value] || value;
    },
    occupationFormat(value) {
      return JOB_MAP[value] || value;
    },
    nationFormat(value) {
      return value === 'CHN' ? '中国' : '其他';
    },
  },
  props: {
    propsPersonalInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      legalCertNationalEmblemPic: '',
      legalCertAvatarPic: '',
      legalPassportPic: '',
      legalHmtPassportPic: '',
      legalOtherPic: '',
      previewPicList: [],
      drawerVisible: false,
    };
  },
  computed: {
    // 证照有效期
    certDate: function () {
      const { certBeginDate, certEndDate, certValidityType } = this.propsPersonalInfo;
      return this.legalCertDateFormat(certBeginDate, certEndDate, certValidityType);
    },
  },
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
    async getFileUrl() {
      const {
        certAvatarPicIdF40,
        certNationalEmblemPicIdF41,
        hmtPassportPicIdF43,
        passportPicIdF42,
        otherPicIdF44,
        certType,
      } = this.propsPersonalInfo;
      this.previewPicList = [];
      switch (certType) {
        case '00':
          // 图片地址不存在
          if (!this.legalCertNationalEmblemPic && certAvatarPicIdF40) {
            this.legalCertNationalEmblemPic = await GetFiles(certAvatarPicIdF40);
            this.previewPicList.push(this.legalCertNationalEmblemPic);
          }
          // 图片地址不存在
          if (!this.legalCertAvatarPic && certNationalEmblemPicIdF41) {
            this.legalCertAvatarPic = await GetFiles(certNationalEmblemPicIdF41);
            this.previewPicList.push(this.legalCertAvatarPic);
          }
          break;
        case '01':
          // 图片地址不存在
          if (!this.legalPassportPic && passportPicIdF42) {
            this.legalPassportPic = await GetFiles(passportPicIdF42);
            this.previewPicList.push(this.legalPassportPic);
          }
          break;
        case '11':
          // 图片地址不存在
          if (!this.legalHmtPassportPic && hmtPassportPicIdF43) {
            this.legalHmtPassportPic = await GetFiles(hmtPassportPicIdF43);
            this.previewPicList.push(this.legalHmtPassportPic);
          }
          break;
        default:
          // 图片地址不存在
          if (!this.legalOtherPic && otherPicIdF44) {
            this.legalOtherPic = await GetFiles(otherPicIdF44);
            this.previewPicList.push(this.legalOtherPic);
          }
          break;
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
