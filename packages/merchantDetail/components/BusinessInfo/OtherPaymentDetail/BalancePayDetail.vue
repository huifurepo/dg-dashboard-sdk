<!-- 商户详情余额支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="手续费">
        <span v-if="propsBalancePayConfig.feeRate || propsBalancePayConfig.feeRate === 0">{{
          `${propsBalancePayConfig.feeRate}%`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="固定手续费">
        <span v-if="propsBalancePayConfig.feeFixAmt || propsBalancePayConfig.feeFixAmt === 0">{{
          `${propsBalancePayConfig.feeFixAmt}元`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="余额支付模式">
        {{ propsBalancePayConfig.balanceModel | balanceModelFormat }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="1" :colon="false">
      <el-descriptions-item label="">
        <el-button type="text" @click="getBpRulelDetail">余额支付出入金规则</el-button>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="业务模式说明">{{ propsBalancePayConfig.busiInstruction }}</el-descriptions-item>
      <el-descriptions-item label="资金流向说明">{{ propsBalancePayConfig.capitalInstruction }}</el-descriptions-item>
      <el-descriptions-item label="功能开通用途说明">
        {{ propsBalancePayConfig.functionInstruction }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" :column="1" :colon="false" class="descriptions-img-box">
      <el-descriptions-item v-for="(item, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <ImagePreview :preview-pic-list="previewPicList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="2">
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="扣收规则">
        {{ getChargeModeFormat(propsOutFeeConfig.outFeeFlag, propsOutFeeConfig.chargeMode) }}

        <el-tooltip
          v-if="
            propsOutFeeConfig.outFeeFlag === '2' &&
            (propsOutFeeConfig.chargeMode === '01' || !propsOutFeeConfig.chargeMode)
          "
          popper-class="normal-tooltips"
          effect="light"
          content="一出多入：分账串首位承担；一出一入：出款方承担"
          placement="top"
        >
          <span style="margin-left: 5px" class="tooltips-icon"><svg-icon icon-class="question" /></span>
        </el-tooltip>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="1">
      <!-- 1 外扣 2内扣 -->
      <!-- 只有10: 指定方承担 时候需要回显 -->
      <template v-if="propsOutFeeConfig.outFeeFlag === '1' && propsOutFeeConfig.chargeMode === '10'">
        <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }}</el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ propsOutFeeConfig.outFeeAcctId }}</el-descriptions-item>
      </template>
      <el-descriptions-item label="手续费收取类型">
        {{ propsOutFeeConfig.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
    <!-- 需求：https://www.teambition.com/project/6340dabf8c7a4a62856931ff/story/section/all/task/67e26bada901b8d292f05847 -->
    <!--    <el-descriptions title="" :column="1">-->
    <!--      <el-descriptions-item label="全渠道订单分账"-->
    <!--        >{{ propsBalancePayConfig.splitFlag | splitFlagFormat }}-->
    <!--      </el-descriptions-item>-->
    <!--      <el-descriptions-item v-if="propsBalancePayConfig.splitFlag === 'Y'" label="申请分账最大比例(全渠道订单)"-->
    <!--        >{{ propsBalancePayConfig.splitRatio }}%-->
    <!--      </el-descriptions-item>-->
    <!--    </el-descriptions>-->
    <el-drawer
      title="余额支付出入金规则"
      :visible.sync="drawerVisible"
      :append-to-body="true"
      direction="rtl"
      size="25%"
    >
      <div class="drawer-box">
        <el-descriptions title="" :column="1" :colon="false">
          <el-descriptions-item v-if="tableData.length" label="">
            <el-table :data="tableData" style="width: 100%">
              <el-table-column prop="trans_out" label="付款方">
                <template slot-scope="{ row }">
                  {{ row.trans_out | transFormat }}
                </template>
              </el-table-column>
              <el-table-column prop="trans_in" label="收款方">
                <template slot-scope="{ row }">
                  {{ row.trans_in | transFormat }}
                </template>
              </el-table-column>
            </el-table>
          </el-descriptions-item>
          <el-descriptions-item v-else label="">暂无规则</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// 枚举常量
import {
  BALANCE_MODEL_MAP,
  FEE_CHARGE_MAP,
  OUT_FEE_MAP,
  TRANS_IN_OUT_MAP,
} from '../../../../../src/config/enum-map/business-info-enum.js';
import { GetFileObj, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
import { queryBpRulelDetail } from '../../../../../src/api/bff/merchant';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';

export default {
  name: 'MerchantDetailBalancePay',
  components: { ImagePreview },
  filters: {
    balanceModelFormat(value) {
      return BALANCE_MODEL_MAP[value] || value;
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    splitFlagFormat(value) {
      if (value === 'Y') {
        return '开通';
      }
      return '未开通';
    },
    transFormat(value) {
      // value存在
      if (value) {
        const list = value.split(',');
        const trans = list.map((item) => {
          return TRANS_IN_OUT_MAP[item] || item;
        });
        return trans.join(',');
      }
      return value;
    },
  },
  props: {
    propsBalancePayConfig: {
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
        regCooperationAgreementF449: '入驻合作协议',
        cooperationFlowF447: '交易双方历史合作项目流水证明',
        awardAgreementF452: '红包模式对应协议',
        marketingAgreementF450: '营销补贴相关协议',
        serveAgreementF451: '服务佣金相关协议',
        otherCooperationAgreementF453: '其他交易双方合作协议',
        transCooperationAgreementF448: '交易双方合作协议',
      },
      previewPicList: [],
      drawerVisible: false,
      tableData: [],
      routeParams: {},
    };
  },
  computed: {},
  watch: {},
  created() {
    const { query } = this.$route.query;
    this.routeParams = JSON.parse(decodeURIComponent(query));
  },
  methods: {
    /**
     * 获取扣收规则
     * @param {*} chargeMode
     * @param {*} outFeeFlag
     * @return {*}
     */
    getChargeModeFormat(outFeeFlag, chargeMode) {
      let typeParams;
      // 外扣
      if (outFeeFlag === '1') {
        typeParams = {
          10: '指定方承担',
          11: '出款方承担',
          12: '接口指定承担方',
        };
        return typeParams[chargeMode] || '指定方承担';
        // 内扣
      } else if (outFeeFlag === '2') {
        typeParams = {
          '01': '默认规则',
          '02': '收款方分摊',
          '03': '接口指定承担方',
        };
        return typeParams[chargeMode] || '默认规则';
      }
      return '';
    },
    // 初始化数据
    async initData() {
      // 图片地址不存在
      if (!this.previewPicList.length) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
    },
    // 查询余额支付出入金规则
    async getBpRulelDetail() {
      // tableData不存在
      if (!this.tableData.length) {
        const { mer_huifu_id: huifu_id, product_id } = this.routeParams;
        const { data } = await queryBpRulelDetail({ product_id, huifu_id });
        this.tableData = data.rule_list || [];
      }
      this.drawerVisible = true;
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.propsBalancePayConfig[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.propsBalancePayConfig[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.attachmentFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewPicList.push(fileUrl);
          }
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.descriptions-img-box {
  ::v-deep .el-descriptions-item__label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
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
