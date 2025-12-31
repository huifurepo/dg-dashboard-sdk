<!-- 商户详情其他信息 -->
<template>
  <CommonCollapseItem head-title="其他信息" head-bg-color="grey" name="account">
    <el-descriptions title="">
      <el-descriptions-item label="管理员账号">{{ propsAccountInfo.loginName }}</el-descriptions-item>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
export default {
  name: 'MerchantDetailAccount',
  components: {
    CommonCollapseItem,
  },
  filters: {},
  props: {
    propsAccountInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {};
  },
  computed: {},
  watch: {},
  methods: {},
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}
</style>
