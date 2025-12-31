<!-- 商户详情签约人信息 -->
<template>
  <CommonCollapseItem head-title="签约人信息" head-bg-color="grey" name="contract">
    <el-descriptions title="">
      <el-descriptions-item label="签约人">
        {{ propsAgreementInfo.agreementType | agreementTypeFormat }}
      </el-descriptions-item>
      <template v-if="propsAgreementInfo.agreementType === '1'">
        <el-descriptions-item label="法人姓名">{{ propsAgreementInfo.agreementName }}</el-descriptions-item>
        <el-descriptions-item label="法人手机号">{{ propsAgreementInfo.agreementModel }} </el-descriptions-item>
        <el-descriptions-item label="法人身份证号">{{ propsAgreementInfo.agreementNo }}</el-descriptions-item>
      </template>
      <template v-if="propsAgreementInfo.agreementType === '0'">
        <el-descriptions-item label="代签约人姓名">{{ propsAgreementInfo.agreementName }}</el-descriptions-item>
        <el-descriptions-item label="代签约人手机号">{{ propsAgreementInfo.agreementModel }} </el-descriptions-item>
        <el-descriptions-item label="代签约人身份证号">{{ propsAgreementInfo.agreementNo }}</el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions v-if="propsAgreementInfo.agreementType === '0'" title="" direction="vertical" :column="6">
      <el-descriptions-item label="代签约人身份证正面">
        <el-image class="img-box" fit="contain" :src="licensePic" :preview-src-list="previewPicList"> </el-image>
      </el-descriptions-item>
      <el-descriptions-item label="代签约人身份证国徽面">
        <el-image class="img-box" fit="contain" :src="licensePic" :preview-src-list="previewPicList"> </el-image>
      </el-descriptions-item>
      <el-descriptions-item label="法人授权书">
        <el-image class="img-box" fit="contain" :src="licensePic" :preview-src-list="previewPicList"> </el-image>
      </el-descriptions-item>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
import CommonCollapseItem from '@/components/Common/CollapseItem';
import { GetFiles } from '../../common';
export default {
  name: 'MerchantDetailContract',
  components: {
    CommonCollapseItem,
  },
  filters: {
    agreementTypeFormat(value) {
      const agreementTypeFormatMap = {
        0: '非法人',
        1: '法人',
      };
      return agreementTypeFormatMap[value] || value;
    },
  },
  props: {
    propsAgreementInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      licensePic: '',
      previewPicList: [],
    };
  },
  computed: {},
  watch: {
    'propsLicenseInfo.licensePicIdF07': {
      /**
       * 营业执照照片
       * @param {*} value
       * @return {*}
       */
      async handler(value) {
        // 存在照片id
        if (value) {
          this.licensePic = await GetFiles(value);
          // 大图预览list中不存在图片
          if (!this.previewPicList.includes(this.licensePic)) {
            this.previewPicList.push(this.licensePic);
          }
        }
      },
    },
  },
  methods: {},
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
