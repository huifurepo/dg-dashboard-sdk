<!-- 商户详情验证信息 -->
<template>
  <CommonCollapseItem head-title="验证信息" head-bg-color="grey" name="authorityCheck">
    <el-descriptions title="">
      <el-descriptions-item label="验证模式">
        {{
          VERIFICATION_MODE[propsAuthorizationVerifyConf.verificationMode]
            ? VERIFICATION_MODE[propsAuthorizationVerifyConf.verificationMode].text
            : ''
        }}
      </el-descriptions-item>
      <template v-if="propsAuthorizationVerifyConf.verificationMode === '1'">
        <el-descriptions-item label="授权人姓名">
          {{ propsAuthorizationVerifyConf.verificationName }}
        </el-descriptions-item>
        <el-descriptions-item label="授权人身份证号">
          {{ maskInfoNumber(propsAuthorizationVerifyConf.certNo, 3, 3) }}
        </el-descriptions-item>
        <el-descriptions-item label="授权人手机号">{{ propsAuthorizationVerifyConf.phoneNum }}</el-descriptions-item>
        <el-descriptions-item label="授权日期">{{ propsAuthorizationVerifyConf.updateTime }}</el-descriptions-item>
      </template>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
import { VERIFICATION_MODE } from '../../../../src/config/enum-map/base-info-enum';
import { maskInfoNumber } from '../../../../src/utils/bffcustmng/common.js';
export default {
  name: 'MerchantDetailAuthorityCheck',
  components: {
    CommonCollapseItem,
  },
  filters: {},
  props: {
    propsAuthorizationVerifyConf: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      VERIFICATION_MODE,
    };
  },
  computed: {},
  watch: {},
  methods: {
    // 敏感信息掩码
    maskInfoNumber,
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}
</style>
