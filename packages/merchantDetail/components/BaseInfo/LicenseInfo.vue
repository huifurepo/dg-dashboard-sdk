<!-- 商户详情营业执照信息 -->
<template>
  <CommonCollapseItem head-title="营业执照" head-bg-color="grey" name="license">
    <el-descriptions title="">
      <el-descriptions-item label="商户注册名称">{{ propsLicenseInfo.regName }}</el-descriptions-item>
      <el-descriptions-item label="营业执照编号">{{ propsLicenseInfo.licenseCode }}</el-descriptions-item>
      <el-descriptions-item label="营业执照类型">
        {{ propsLicenseInfo.licenseType | licenseTypeFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="证照有效期">{{ licenseDate }}</el-descriptions-item>
      <el-descriptions-item label="商户注册地址">{{ regAddress }}</el-descriptions-item>
      <el-descriptions-item label="开户许可证核准号">{{ openLicenceNo }}</el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" :column="6">
      <el-descriptions-item v-if="licensePicIdF07" label="营业执照">
        <el-image class="img-box" fit="contain" :src="licensePicIdF07" :preview-src-list="previewPicList"> </el-image>
      </el-descriptions-item>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
// 枚举常量
import { LICENSE_MAP } from '../../../../src/config/enum-map/base-info-enum.js';
import { GetFiles, validTimes, GetAreaString } from '../../../../src/utils/bffcustmng/common';
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';

export default {
  name: 'MerchantDetailLicense',
  components: {
    CommonCollapseItem,
  },
  filters: {
    licenseTypeFormat(value) {
      return LICENSE_MAP[value] || value;
    },
  },
  props: {
    propsLicenseInfo: {
      type: Object,
      default: () => ({}),
    },
    openLicenceNo: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      licensePicIdF07: '',
      previewPicList: [],
      regAddress: '',
    };
  },
  computed: {
    // 营业执照有效期
    licenseDate: function () {
      const { licenseValidityType, licenseBeginDate, licenseEndDate } = this.propsLicenseInfo;
      return validTimes(licenseBeginDate, licenseEndDate, licenseValidityType);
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
      // 商户注册地址不存在
      if (!this.regAddress) {
        await this.getAreaString();
      }
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      const { licensePicIdF07 } = this.propsLicenseInfo;
      // 图片不存在
      if (!this.licensePicIdF07 && licensePicIdF07) {
        this.licensePicIdF07 = await GetFiles(licensePicIdF07);
        this.previewPicList.push(this.licensePicIdF07);
      }
    },
    /**
     * 商户注册地址
     * @return {*}
     */
    async getAreaString() {
      const { regProvId, regAreaId, regDistrictId, regDetail } = this.propsLicenseInfo;
      const str = `${regProvId}-${regAreaId}-${regDistrictId}`;
      const list = await GetAreaString([str]);
      this.regAddress = `${list[0]} ${regDetail}`;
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
