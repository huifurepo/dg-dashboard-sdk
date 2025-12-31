<!-- 商户详情结算信息 -->
<template>
  <CommonCollapseItem head-title="结算信息" head-bg-color="grey" name="settle">
    <div slot="header" class="head-box">
      <div>结算信息</div>
      <div v-if="acctId" class="head-box-right">
        <el-select
          v-model="acctId"
          placeholder="请选择"
          size="mini"
          class="head-box-right-select"
        >
          <el-option
            v-for="item in propsSettleConfig"
            :key="item.acctId"
            :label="`${item.acctName}(${item.acctId})`"
            :value="item.acctId"
          >
          </el-option>
        </el-select>
        <el-button size="mini" @click.stop="goBankList">银行卡管理</el-button>
        <!-- <el-button
          v-if="!hasRoleType"
          type="primary"
          size="mini"
          @click.stop="goSettleConfig"
        >
          结算账户变更
        </el-button> -->
      </div>
    </div>
    <el-descriptions title="" :column="1" :colon="false" class="frist-item">
      <el-descriptions-item v-if="selectSettleAcct.length" label="">
        <el-table :data="selectSettleAcct" style="width: 100%">
          <el-table-column prop="acctId" label="账户号"></el-table-column>
          <el-table-column prop="acctName" label="账户名称"></el-table-column>
          <el-table-column prop="spinAcctType" label="账户类型">
            <template slot-scope="scope">
              {{ scope.row.spinAcctType | spinAcctTypeFormat }}
            </template>
          </el-table-column>
          <el-table-column prop="payFlag" label="是否支付账户">
            <template slot-scope="scope">
              {{ scope.row.payFlag | payFlagFormat }}
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>
    <SettleConfig
      ref="settleRef"
      :props-settle-config-info="settleConfigInfo"
    ></SettleConfig>
    <TsSettleConfig
      ref="tsSettleRef"
      :props-settle-config-info="tsSettleConfigInfo"
    ></TsSettleConfig>
  </CommonCollapseItem>
</template>
<script>
// import { mapGetters } from 'vuex'; // 枚举常量

import {
  PAY_ACCT_MAP,
  SPIN_ACCT_MAP,
} from "../../../../src/config/enum-map/business-info-enum.js"; // 组件
import CommonCollapseItem from "../../../../src/components/Common/CollapseItem";
import SettleConfig from "./SettleDetail/SettleConfig.vue";
import TsSettleConfig from "./SettleDetail/TsSettleConfig.vue";
import dayjs from "dayjs";
import { queryOrderList } from "../../../../src/api/bff/order.js";
import { isObject } from "lodash-es";

export default {
  name: "MerchantDetailSettle",
  components: {
    CommonCollapseItem,
    SettleConfig,
    TsSettleConfig,
  },
  filters: {
    spinAcctTypeFormat(value) {
      return SPIN_ACCT_MAP[value] || value;
    },
    payFlagFormat(value) {
      return PAY_ACCT_MAP[value] || value;
    },
  },
  props: {
    propsSettleConfig: {
      type: Array,
      default: () => [],
    },
    propsRouteParams: {
      type: Object,
      default: () => ({}),
    },
    propsFromMyFlag: {
      type: Boolean,
      default: false, // 是否展示的我的信息页
    },
    propsMerchantDetailInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      acctId: "",
    };
  },
  computed: {
    // ...mapGetters(['mer_huifu_id']),
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    // 选择的账户
    selectSettleAcct: function () {
      // 存在propsSettleConfig
      if (this.propsSettleConfig?.length) {
        return this.propsSettleConfig.filter(
          ({ acctId }) => acctId === this.acctId
        );
      }
      return [];
    },
    // 结算配置
    settleConfigInfo: function () {
      // 存在selectSettleAcct
      if (this.selectSettleAcct?.length) {
        return this.selectSettleAcct[0].settleConfigInfo;
      }
      return null;
    },
    // ts结算配置
    tsSettleConfigInfo: function () {
      // 存在selectSettleAcct
      if (this.selectSettleAcct?.length) {
        return this.selectSettleAcct[0].tsSettleConfigInfo;
      }
      return null;
    },
    // 是否灵工商户
    hasRoleType() {
      return this.propsMerchantDetailInfo?.entBaseInfo?.roleType;
    },
  },
  watch: {
    propsSettleConfig: {
      /**
       * propsSettleConfig
       * @param {*} newValue
       * @return {*}
       */
      handler(newValue) {
        // newValue有值
        if (newValue.length) {
          this.acctId = this.propsSettleConfig[0].acctId;
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    // 初始化数据
    initData() {
      // 自动结算
      if (this.settleConfigInfo) {
        this.$refs.settleRef.initData();
      }
      // ts结算
      if (this.tsSettleConfigInfo) {
        this.$refs.tsSettleRef.initData();
      }
    },
    // 跳转银行卡管理
    goBankList() {
      const {
        mer_huifu_id: huifuId,
        product_id: productId,
        belong_channel_huifu_id,
      } = this.propsRouteParams;
      const query = {
        huifuId,
        productId,
        acctId: this.acctId,
        channelHuifuId: belong_channel_huifu_id,
      };
      console.log("-log- ~goBankList query:", query);
      // this.$router.push({
      //   path: '/merch/bank-card-list',
      //   query: {
      //     huifuId,
      //     productId,
      //     acctId: this.acctId,
      //     channelHuifuId: belong_channel_huifu_id,
      //   },
      // });
    },
    // 跳转结算账户管理
    async goSettleConfig() {
      let mer_huifu_id_params = "";
      // 不是从我的信息页进来  通过路由获取参数
      if (!this.propsFromMyFlag) {
        const { query, params: routerParams } = this.$route;
        const queryData = query || routerParams;
        // 没有商户参数返回列表
        if (!queryData) {
          this.$router.go(-1);
          return;
        }
        let queryDataB = queryData;
        //
        if (!isObject(queryData)) {
          queryDataB = JSON.parse(decodeURIComponent(queryData));
        }
        const { mer_huifu_id } = queryDataB;
        mer_huifu_id_params = mer_huifu_id;
      }
      // 从我的信息页 直接获取参数
      else {
        mer_huifu_id_params = this.mer_huifu_id;
      }

      const params = {
        // 申请单管理
        query_type: "0",
        huifu_id: mer_huifu_id_params,
        status: "0",
        page_num: "1",
        page_size: "1",
        // 待审核
        query_tab: "1",
        // 商户
        nature: "2",
        apply_begin_date: dayjs(
          dayjs().subtract(1, "month").add(1, "day")
        ).format("YYYYMMDD"),
        apply_end_date: dayjs(new Date()).format("YYYYMMDD"),
      };
      const res = await queryOrderList(params);
      let hasApplyOrderFlag = false;
      // 存在申请单列表
      if (res.data?.result_list?.length) {
        for (const order of res.data.result_list) {
          // 商户业务权限变更标记
          if (order?.order_type === "M03") {
            hasApplyOrderFlag = true;
            break;
          }
        }
        // 存在商户业务权限变更，进行提示
        if (hasApplyOrderFlag) {
          this.$message.error({
            message: "当前商户已存在申请单，请等待审核成功后，再次提交！",
            duration: 2500,
          });
          return;
        }
      }
      const {
        mer_huifu_id: huifuId,
        product_id: productId,
        belong_channel_huifu_id: channelHuifuId,
      } = this.propsRouteParams;
      const query = {
        huifuId,
        productId,
        channelHuifuId,
        acctId: this.acctId,
      };
      console.log("-log- ~goSettleConfig query:", query);

      // this.$router.push({
      //   path: "/merch/change-settle-act",
      //   query: {
      //     huifuId,
      //     productId,
      //     channelHuifuId,
      //     acctId: this.acctId,
      //   },
      // });
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.frist-item {
  ::v-deep .el-descriptions__header {
    margin-top: 0;
  }
}

.head-box {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;

  &-right {
    display: flex;
    align-items: center;

    &-select {
      margin-right: 10px;
    }
  }
}
</style>
