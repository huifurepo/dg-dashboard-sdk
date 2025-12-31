<!-- 商户详情管理员信息 -->
<template>
  <CommonCollapseItem head-title="管理员信息" head-bg-color="grey" name="contact">
    <el-descriptions title="">
      <el-descriptions-item label="管理员姓名">{{ propsContactInfo.contactName }}</el-descriptions-item>
      <el-descriptions-item label="管理员手机号">{{
        maskInfoNumber(propsContactInfo.contactMobileNo, 3, 3)
      }}</el-descriptions-item>
      <el-descriptions-item label="管理员电子邮箱"
        >{{ maskEmail(propsContactInfo.contactEmail) }}
      </el-descriptions-item>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
import { maskInfoNumber, maskEmail } from '../../../../src/utils/bffcustmng/common';

export default {
  name: 'MerchantDetailContact',
  components: {
    CommonCollapseItem,
  },
  filters: {},
  props: {
    propsContactInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {};
  },
  computed: {},
  watch: {},
  methods: {
    // 敏感信息掩码
    maskInfoNumber,
    // 邮箱掩码
    maskEmail,
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}
</style>
