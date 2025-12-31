<!-- 商户详情代发支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="代发支付单笔额度">
        <span v-if="propsAgentPayConfig.agentPayEveryDeal || propsAgentPayConfig.agentPayEveryDeal === 0">{{
          `${propsAgentPayConfig.agentPayEveryDeal}元`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="代发支付单日额度">
        <span v-if="propsAgentPayConfig.agentPayEveryday || propsAgentPayConfig.agentPayEveryday === 0">{{
          `${propsAgentPayConfig.agentPayEveryday / 10000}万元`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="是否开通对私代发">
        <span>{{ propsAgentPayConfig.agentPayPrivateFlag | openFlagFormat }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item label="是否支持代发复核">
        <span>{{ propsAgentPayConfig.agentRecheckFlag | openFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="复核授权商户号">
        <span v-if="propsAgentPayConfig.agentRecheckHuifuId">{{ `${propsAgentPayConfig.agentRecheckHuifuId}` }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="复核方式">
        <span v-if="propsAgentPayConfig.agentRecheckType">{{
          `${recheckTypeEnum(propsAgentPayConfig.agentRecheckType)}`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
      <el-descriptions-item label="电子回单显示机构名称">
        <span>{{ propsAgentPayConfig.agentBillShowFlag | openFlagFormat }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="1" :colon="false">
      <el-descriptions-item label="">
        <el-table :data="propsAgentPayConfig.agentPayFeeRateList" style="width: 100%">
          <el-table-column prop="agentPayType" label="代发周期"></el-table-column>
          <el-table-column prop="feeFormulaType" label="代发手续费计费模式">
            <template slot-scope="scope">
              {{ flagTypeFormat(scope.row.feeFormulaType) }}
            </template>
          </el-table-column>
          <el-table-column prop="switchState" label="开关标记">
            <template slot-scope="scope">
              {{ scope.row.switchState | openFlagFormat }}
            </template>
          </el-table-column>
          <el-table-column prop="feeRate" label="代发费率">
            <template slot-scope="{ row }">
              <span v-if="row.feeRate || row.feeRate">{{ `${row.feeRate}%` }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
          <el-table-column prop="fixAmt" label="代发固定金额">
            <template slot-scope="{ row }">
              <span v-if="row.fixAmt || row.fixAmt === 0">{{ `${row.fixAmt}元` }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
          <el-table-column prop="floorAmt" label="最低收取手续费">
            <template slot-scope="{ row }">
              <span v-if="row.floorAmt || row.floorAmt">{{ `${row.floorAmt}元` }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
          <el-table-column prop="topAmt" label="封顶值">
            <template slot-scope="{ row }">
              <span v-if="row.topAmt || row.topAmt === 0">{{ `${row.topAmt}元` }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" :colon="false">
      <el-descriptions-item v-for="(value, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <el-image class="img-box" fit="contain" :src="value" :preview-src-list="previewPicList"></el-image>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="">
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
import { FEE_CHARGE_MAP, OPEN_STATUS_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
import { GetFiles } from '../../../../../src/utils/bffcustmng/common';

export default {
  name: 'MerchantDetailAgentPay',
  filters: {
    openFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || value || '未开通';
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsAgentPayConfig: {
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
      attachmentFile: {},
      attachmentMap: {
        descLetterF471: '代发说明函',
        cooperationFlowF475: '交易双方历史合作项目流水证明',
        supportF474: '场景支撑协议或资料',
        evidenceF473: '代发业务用途证明',
        openAuditFormF472: '代发业务开通资质',
        agentRechckAuthLetterF604: '代发复核受权函',
      },
      previewPicList: [],
    };
  },
  computed: {},
  watch: {},
  methods: {
    // 复核方式
    recheckTypeEnum(type) {
      const enums = {
        '00': '复核',
        '01': '手机验证码',
      };
      return enums[type] || type || '';
    },
    flagTypeFormat(value) {
      const map = {
        '01': '百分比(%)',
        '02': '百分比+最低收取手续费',
        '03': '百分比+封顶值',
        '05': '固定值',
        '06': '固定值+百分比',
      };
      return map[value];
    },
    // 初始化数据
    async initData() {
      // 图片地址不存在
      if (!this.previewPicList.length) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.propsAgentPayConfig[key]) {
          // eslint-disable-next-line no-await-in-loop
          const url = await GetFiles(this.propsAgentPayConfig[key]);
          this.$set(this.attachmentFile, key, url);
          this.previewPicList.push(this.attachmentFile[key]);
        }
      }
    },

    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrlById(id) {
      // 图片不存在
      if (!this[id] && id) {
        this[id] = await GetFiles(id);
        this.previewPicList.push(this[id]);
      }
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

.file_view_content {
  display: flex;
  flex-direction: row;
}

.file_view {
  width: 136px;
  text-align: center;
}

.file_content {
  padding: 5px;
  border: 1px dashed #d9d9d9;
}
</style>
