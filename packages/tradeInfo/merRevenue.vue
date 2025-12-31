<template>
  <div class="view-container" style="position: relative">
    <SubMerSibReport />
  </div>
</template>

<script>
import SubMerSibReport from "./SubMerSibReport.vue";

export default {
  components: { SubMerSibReport },
  name: "HMerRevenue",
};
</script>

<style lang="scss" scoped>
@import "../../src/styles/revenueHead/head-list.scss";
@import "../../src/styles/revenueHead/comm.scss";

::v-deep .el-tabs {
  padding: 0;

  .el-tabs__nav-wrap {
    padding: 0 24px;
  }
}
</style>
