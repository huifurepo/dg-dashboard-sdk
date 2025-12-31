<!-- 商户详情银联支付信息 -->
<template>
  <div class="content">
    <el-collapse v-model="checkList">
      <CommonCollapseItem
        v-if="propsUnionPayConfig.unionPayQrPaymentOfflineFlag === 'Y' && showOffline"
        head-title="银联二维码线下支付"
        head-bg-color="grey"
        name="unionpayQrcodeOffline"
        data-section="银联二维码线下支付"
      >
        <!-- <template v-if="!isSpecialChannelIds">
          <el-descriptions title="借记卡手续费率">
            <el-descriptions-item label="手续费率">
              {{ formatValue(propsUnionPayConfig.offlineRateInfo.debitFeeRateDown) }}%
            </el-descriptions-item>
          </el-descriptions>
          <div class="dashed-divider"></div>
        </template> -->
        <el-descriptions title="费率区间0-1000元（包含1000元）">
          <!--          <el-descriptions-item label="借记卡手续费率">-->
          <!--            {{ formatValue(propsUnionPayConfig.offlineRateInfo.debitFeeRateDown) }}%-->
          <!--          </el-descriptions-item>-->
          <!--          <el-descriptions-item label="借记卡手续费封顶值"-->
          <!--            >{{ formatValue(propsUnionPayConfig.offlineRateInfo.debitFeeLimitDown) }}元-->
          <!--          </el-descriptions-item>-->
          <el-descriptions-item label="手续费率"
            >{{ formatValue(propsUnionPayConfig.offlineRateInfo.creditFeeRateDown) }}%
          </el-descriptions-item>
        </el-descriptions>
        <div class="dashed-divider"></div>
        <el-descriptions title="费率区间1000元以上（不包含1000元）">
          <!--          <el-descriptions-item label="借记卡手续费率">-->
          <!--            {{ formatValue(propsUnionPayConfig.offlineRateInfo.debitFeeRateUp) }}%-->
          <!--          </el-descriptions-item>-->
          <!--          <el-descriptions-item label="借记卡手续费封顶值"-->
          <!--            >{{ formatValue(propsUnionPayConfig.offlineRateInfo.debitFeeLimitUp) }}元-->
          <!--          </el-descriptions-item>-->
          <el-descriptions-item label="手续费率"
            >{{ formatValue(propsUnionPayConfig.offlineRateInfo.creditFeeRateUp) }}%
          </el-descriptions-item>
        </el-descriptions>
      </CommonCollapseItem>
      <CommonCollapseItem
        v-if="propsUnionPayConfig.unionPayQrPaymentOnlineFlag === 'Y' && showOnline"
        head-title="银联二维码线上支付"
        head-bg-color="grey"
        name="unionpayQrcodeOnline"
        data-section="银联二维码线上支付"
      >
        <!-- <template v-if="!isSpecialChannelIds">
          <el-descriptions title="借记卡手续费率">
            <el-descriptions-item label="手续费率">
              {{ formatValue(propsUnionPayConfig.onlineRateInfo.debitFeeRateDown) }}%
            </el-descriptions-item>
          </el-descriptions>
          <div class="dashed-divider"></div>
        </template> -->
        <el-descriptions title="费率区间0-1000元（包含1000元）">
          <!--          <el-descriptions-item label="借记卡手续费率">-->
          <!--            {{ formatValue(propsUnionPayConfig.onlineRateInfo.debitFeeRateDown) }}%-->
          <!--          </el-descriptions-item>-->
          <!--          <el-descriptions-item label="借记卡手续费封顶值"-->
          <!--            >{{ formatValue(propsUnionPayConfig.onlineRateInfo.debitFeeLimitDown) }}元-->
          <!--          </el-descriptions-item>-->
          <el-descriptions-item label="手续费率"
            >{{ formatValue(propsUnionPayConfig.onlineRateInfo.creditFeeRateDown) }}%
          </el-descriptions-item>
        </el-descriptions>
        <div class="dashed-divider"></div>
        <el-descriptions title="费率区间1000元以上（不包含1000元）">
          <!--          <el-descriptions-item label="借记卡手续费率">-->
          <!--            {{ formatValue(propsUnionPayConfig.onlineRateInfo.debitFeeRateUp) }}%-->
          <!--          </el-descriptions-item>-->
          <!--          <el-descriptions-item label="借记卡手续费封顶值"-->
          <!--            >{{ formatValue(propsUnionPayConfig.onlineRateInfo.debitFeeLimitUp) }}元-->
          <!--          </el-descriptions-item>-->
          <el-descriptions-item label="手续费率"
            >{{ formatValue(propsUnionPayConfig.onlineRateInfo.creditFeeRateUp) }}%
          </el-descriptions-item>
        </el-descriptions>
      </CommonCollapseItem>
    </el-collapse>
    <el-descriptions title="" :column="1" :colon="false">
      <!-- <el-descriptions-item v-if="feeRateTableData.length" label="">
        <el-table :data="feeRateTableData" style="width: 100%">
          <el-table-column prop="name" label="支付类型"> </el-table-column>
          <el-table-column label="开关标记">
            <template slot-scope="scope">
              {{ scope.row.flag | configFlagFormat }}
            </template>
          </el-table-column>
          <el-table-column prop="debitRate" label="借记卡费率"></el-table-column>
          <el-table-column prop="creditRate" label="贷记卡费率"> </el-table-column>
        </el-table>
      </el-descriptions-item> -->
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item v-if="propsUnionPayConfig.feeMinAmt" label="最低收取手续费">
        {{ propsUnionPayConfig.feeMinAmt }}
      </el-descriptions-item>
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <template v-if="propsOutFeeConfig.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }}</el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ propsOutFeeConfig.outFeeAcctId }}</el-descriptions-item>
      </template>
      <el-descriptions-item label="手续费收取类型">
        {{ propsOutFeeConfig.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<script>
// 枚举常量
import { FEE_CHARGE_MAP, OPEN_STATUS_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum'; // 组件
import CommonCollapseItem from '../../../../../src/components/Common/CollapseItem.vue';
// import { mapGetters } from 'vuex';
export default {
  name: 'MerchantDetailUnionPay',
  components: { CommonCollapseItem },
  filters: {
    configFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsUnionPayConfig: {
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
      checkList: ['unionpayQrcodeOffline', 'unionpayQrcodeOnline'],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //是否显示银联二维码线下费率
    showOffline: function () {
      const { unionpayQrcodeFlag } = this.channelDetail || {};
      return unionpayQrcodeFlag === 'Y';
    },
    //是否显示银联二维码线上费率
    showOnline: function () {
      const { allowUnionpayOnlineFlag } = this.channelDetail || {};
      return allowUnionpayOnlineFlag === 'Y';
    },
    // 微信线上配置数据
    feeRateTableData: function () {
      const list = [];
      const {
        creditFeeRateDown,
        creditFeeRateUp,
        debitFeeLimitDown,
        debitFeeLimitUp,
        debitFeeRateDown,
        debitFeeRateUp,
      } = this.propsUnionPayConfig.offlineRateInfo;
      // 银联二维码(1000以内)
      if (debitFeeRateDown || debitFeeLimitDown || creditFeeRateDown) {
        const down = {
          name: '银联二维码(1000以内)',
          flag: 'Y',
          debitRate: debitFeeRateDown ? `${debitFeeRateDown}%+${debitFeeLimitDown}元(封顶值)` : '--',
          creditRate: creditFeeRateDown ? `${creditFeeRateDown}%` : '--',
        };
        //渠道商允许开通银联二维码线下支付
        list.push(down);
      }
      // 银联二维码(1000以上)
      if (debitFeeRateUp || debitFeeLimitUp || creditFeeRateUp) {
        const up = {
          name: '银联二维码(1000以上)',
          flag: 'Y',
          debitRate: debitFeeRateUp ? `${debitFeeRateUp}%+${debitFeeLimitUp}元(封顶值)` : '--',
          creditRate: creditFeeRateUp ? `${creditFeeRateUp}%` : '--',
        };
        list.push(up);
      }
      return list;
    },
  },
  watch: {},
  methods: {
    /**
     * 格式化费率返回值
     * @description:
     * @param {*} value
     * @return {*}
     */
    formatValue(value) {
      //如果为数字0，返回0
      if (value === 0) {
        return value;
      }
      return value || '--';
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}
</style>
