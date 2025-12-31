<template>
  <div class="container">
    <div class="header">交易汇总</div>
    <div class="form-box">
      <el-tabs v-model="activeName">
        <el-tab-pane label="当日" name="today" />
        <el-tab-pane label="历史" name="historyDay" />
      </el-tabs>
    </div>

    <div v-show="activeName === 'today'">
      <tran-sum-list-today @downloadToday="downloadTodayHandle" />
    </div>

    <div v-show="activeName === 'historyDay'">
      <tran-sum-list-history @downloadHistory="downloadHistoryHandle" />
    </div>
  </div>
</template>
<script>
import TranSumListHistory from "./TranSumListHistory.vue";
import TranSumListToday from "./TranSumListToday.vue";

export default {
  name: "HTradeSummary",
  components: {
    TranSumListHistory,
    TranSumListToday,
  },
  data() {
    return {
      activeName: "today",
    };
  },
  computed: {
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
  },
  async created() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch("user/getUserInfo");
    }
  },
  methods: {
    /**
     * @Description:
     * @param {*} data
     * @return {*}
     */
    downloadTodayHandle(data) {
      this.$emit("downloadToday", data);
    },
    /**
     * @Description:
     * @param {*} data
     * @return {*}
     */
    downloadHistoryHandle(data) {
      this.$emit("downloadHistory", data);
    },
  },
};
</script>
<style lang="scss" scoped>
.container {
  padding: 24px;

  .header {
    color: #1d2129;
    font-size: 18px;
    font-weight: 500;
    line-height: 25px;
  }

  .form-box {
    margin-top: 17px;
    background: #fff;
  }
}
</style>

<style lang="scss">
.container {
  .form-box {
    .el-tabs__header {
      margin: 0;
    }

    .el-tabs__nav {
      transform: translateX(24px) !important;
    }

    .el-tabs__nav-wrap::after {
      height: 1px;
      background-color: #c9cdd4;
    }

    .el-tabs__item {
      height: 55px;
      font-size: 16px;
      font-weight: 500;
      line-height: 55px;
    }
  }
}
</style>
