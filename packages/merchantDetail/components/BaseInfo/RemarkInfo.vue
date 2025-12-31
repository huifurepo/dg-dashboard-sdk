<!-- 商户详情备注信息 -->
<template>
  <CommonCollapseItem head-title="备注" head-bg-color="grey" name="remarks">
    <el-descriptions title="" :colon="false">
      <el-descriptions-item label="">{{ propsRemarkInfo.remarks }}</el-descriptions-item>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
export default {
  name: 'MerchantDetailRemark',
  components: {
    CommonCollapseItem,
  },
  filters: {},
  props: {
    propsRemarkInfo: {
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
