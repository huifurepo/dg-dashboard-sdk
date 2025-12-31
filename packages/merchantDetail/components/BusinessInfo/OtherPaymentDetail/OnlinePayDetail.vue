<!-- 商户详情网银支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="网银支付单笔额度">
        <span v-if="propsOnlinePayConfig.onlinePayEveryDeal || propsOnlinePayConfig.onlinePayEveryDeal === 0">{{
          `${propsOnlinePayConfig.onlinePayEveryDeal}元`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="网银支付单日额度">
        <span v-if="propsOnlinePayConfig.onlinePayEveryday || propsOnlinePayConfig.onlinePayEveryday === 0">{{
          `${propsOnlinePayConfig.onlinePayEveryday / 10000}万元`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="网银支付B2C贷记卡费率">
        {{ propsOnlinePayConfig.creditB2cOpenFlag | openFlagFormat }}
        <el-button
          v-if="propsOnlinePayConfig.creditB2cOpenFlag === 'Y'"
          class="descriptions-item-button"
          type="text"
          @click="showDrawer('01')"
        >
          查看费率
        </el-button>
      </el-descriptions-item>
      <el-descriptions-item label="网银支付B2C借记卡费率">
        {{ propsOnlinePayConfig.debitB2cOpenFlag | openFlagFormat }}
        <el-button
          v-if="propsOnlinePayConfig.debitB2cOpenFlag === 'Y'"
          class="descriptions-item-button"
          type="text"
          @click="showDrawer('00')"
        >
          查看费率
        </el-button>
      </el-descriptions-item>
      <el-descriptions-item label="网银支付B2B费率">
        {{ propsOnlinePayConfig.b2bOpenFlag | openFlagFormat }}
        <el-button
          v-if="propsOnlinePayConfig.b2bOpenFlag === 'Y'"
          class="descriptions-item-button"
          type="text"
          @click="showDrawer('02')"
        >
          查看费率
        </el-button>
      </el-descriptions-item>
    </el-descriptions>
    <OutFeeConfigDetail :props-config="propsOutFeeConfig" />
    <el-drawer :title="drawerTitle" :visible.sync="drawerVisible" :append-to-body="true" direction="rtl" size="25%">
      <div class="drawer-box">
        <el-descriptions title="" :column="1" :colon="false">
          <el-descriptions-item label="">
            <el-table :data="feeConfigList" style="width: 100%">
              <el-table-column type="index" width="50" label="序号"> </el-table-column>
              <el-table-column prop="feeRate" :label="tableColumnLabel">
                <template slot-scope="{ row }">
                  <span v-if="row.feeRate || row.feeRate === 0">{{ `${row.feeRate}%` }}</span>
                  <span v-else>--</span>
                </template>
              </el-table-column>
              <el-table-column v-if="tableColumnLabel === 'B2B费率'" label="单笔最低手续费">
                <template slot-scope="{ row }">
                  <span v-if="row.feeMinAmt || row.feeMinAmt === 0">{{ `${row.feeMinAmt}元` }}</span>
                  <span v-else>--</span>
                </template>
              </el-table-column>
              <el-table-column label="单笔固定收取手续费">
                <template slot-scope="{ row }">
                  <span v-if="row.fixAmt || row.fixAmt === 0">{{ `${row.fixAmt}元/笔` }}</span>
                  <span v-else>--</span>
                </template>
              </el-table-column>
              <el-table-column prop="bankInfoList" label="支持银行">
                <template slot-scope="scope">
                  {{ scope.row.bankList | bankListFormat }}
                </template>
              </el-table-column>
            </el-table>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// 枚举常量
import { OPEN_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
import OutFeeConfigDetail from './OutFeeConfigDetail.vue';
export default {
  name: 'MerchantDetailOnlinePay',
  components: { OutFeeConfigDetail },
  filters: {
    openFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || value || '未开通';
    },
    bankListFormat(list) {
      // 是否为数组
      if (!Array.isArray(list)) {
        return list || '--';
      }
      const bankList = list.map(({ bankName }) => {
        return bankName;
      });
      return bankList?.length ? bankList.join(',') : '--';
    },
  },
  props: {
    propsOnlinePayConfig: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      drawerVisible: false,
      drawerTitle: '',
      tableColumnLabel: '',
      feeConfigList: [],
    };
  },
  computed: {},
  watch: {},
  methods: {
    /**
     * 显示抽屉
     * @param {*} type
     * @return {*}
     */
    showDrawer(type) {
      const typeMap = {
        '01': '网银支付B2C贷记卡费率',
        '00': '网银支付B2C借记卡费率',
        '02': '网银支付B2B费率',
      };
      const labelMap = {
        '01': '贷记费率',
        '00': '借记费率',
        '02': 'B2B费率',
      };
      this.drawerVisible = true;
      this.drawerTitle = typeMap[type];
      this.tableColumnLabel = labelMap[type];
      this.feeConfigList = this.getFeeConfig(type);
    },
    /**
     * 费率配置列表
     * @description:
     * @param {*} type
     * @return {*}
     */
    getFeeConfig(type) {
      return this.propsOnlinePayConfig.onlinePayFeeRateList.filter(({ dcFlag }) => dcFlag === type);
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

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}

.descriptions-item-button {
  padding: 0 0 0 10px;
  line-height: 22px;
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
