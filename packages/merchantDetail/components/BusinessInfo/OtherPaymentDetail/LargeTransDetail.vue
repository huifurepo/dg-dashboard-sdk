<!-- 商户详情银行大额支付信息 -->
<template>
  <div class="content">
    <template v-if="propsLargeTransConfig.largeTransConfigList && propsLargeTransConfig.largeTransConfigList.length">
      <div v-for="bankPapyItem in propsLargeTransConfig.largeTransConfigList" :key="bankPapyItem.businessModel">
        <template v-if="checkView(bankPapyItem)">
          <div class="detail-item-header">
            <span class="item-header-title">{{ getLargeTransName(bankPapyItem.businessModel) }}</span>
          </div>
          <el-descriptions title="" :column="3">
            <template v-if="bankPapyItem.businessModel === 'bank'">
              <el-descriptions-item label="开通状态">
                <template v-if="includeFailState(bankPapyItem.status)">
                  <el-tooltip class="item" effect="dark" :content="bankPapyItem.failReason" placement="top-start">
                    <span class="active"><i class="el-icon-question"></i>{{ stateFlagEnum(bankPapyItem.status) }}</span>
                  </el-tooltip>
                </template>
                <span v-else>
                  {{ stateFlagEnum(bankPapyItem.status) }}
                </span>
              </el-descriptions-item>
            </template>
            <el-descriptions-item v-else label="开通状态">
              <span>
                {{ flagEnum(bankPapyItem.switchState) }}
              </span>
            </el-descriptions-item>
            <template v-if="!includeFailState(bankPapyItem.status)">
              <el-descriptions-item label="银行大额支付单笔额度">
                <span
                  v-if="propsLargeTransConfig.largeTransEveryDeal || propsLargeTransConfig.largeTransEveryDeal === 0"
                >
                  {{ `${propsLargeTransConfig.largeTransEveryDeal}元` }}
                </span>
                <span v-else>--</span>
              </el-descriptions-item>
              <el-descriptions-item label="银行大额支付单日额度">
                <span v-if="propsLargeTransConfig.largeTransEveryday || propsLargeTransConfig.largeTransEveryday === 0">
                  {{ `${propsLargeTransConfig.largeTransEveryday / 10000}万元` }}
                </span>
                <span v-else>--</span>
              </el-descriptions-item>
              <el-descriptions-item label="商户付款方支持卡类型">
                <span>{{ playerCardType }} </span>
              </el-descriptions-item>
              <el-descriptions-item v-if="bankPapyItem.merSameCardRechargeFlag" label="商户银行卡绑定支付权限">
                <span>
                  {{ bankPapyItem.merSameCardRechargeFlag | openFlagFormat }}
                </span>
              </el-descriptions-item>
              <el-descriptions-item v-if="bankPapyItem.provisionsAutoRefundFlag" label="自动退款">
                <span>
                  {{ bankPapyItem.provisionsAutoRefundFlag | openFlagFormat }}
                </span>
              </el-descriptions-item>
              <el-descriptions-item v-if="bankPapyItem.allowUserDepositFlag" label="是否允许用户入账">
                <span>
                  {{ bankPapyItem.allowUserDepositFlag | openFlagFormat }}
                </span>
              </el-descriptions-item>
              <el-descriptions-item label="订单匹配要素">
                <!-- 银行模式的 05枚举值 -->
                <span v-if="bankPapyItem.businessModel === 'bank' && bankPapyItem.adjustApplyType === '05'">
                  三要素（金额、户名、缴费易账户号）
                </span>
                <span v-else-if="bankPapyItem.businessModel === 'provisions' && bankPapyItem.adjustApplyType === '01'">
                  新四要素（12位入账标识、金额、付款人卡号、付款人姓名）
                </span>
                <span v-else>{{ bankPapyItem.adjustApplyType | adjustApplyTypeFormat }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="银行大额支付手续费率">
                <template slot="label">
                  <span>银行大额支付手续费率</span>
                  <el-tooltip :offset="8" popper-class="re-tooltips" effect="light" placement="top-start">
                    <div slot="content" class="tooltip_txt">
                      <p>消费者通过该功能支付到商户账户，产生的手续费率;</p>
                      商户同名卡充值到商户账户，产生的手续费率;
                    </div>
                    <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
                  </el-tooltip>
                </template>
                <span v-if="showFileds(bankPapyItem.feeRate)"> {{ `${bankPapyItem.feeRate}%` }}</span>
                <span v-else>--</span>
              </el-descriptions-item>
              <el-descriptions-item label="银行大额支付固定收取手续费">
                <span v-if="showFileds(bankPapyItem.feeFixAmt)"> {{ `${bankPapyItem.feeFixAmt}元` }}</span>
                <span v-else>--</span>
              </el-descriptions-item>
              <el-descriptions-item label="手续费内外扣标记">
                {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
              </el-descriptions-item>
              <template v-if="propsOutFeeConfig.outFeeFlag === '1'">
                <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }} </el-descriptions-item>
                <el-descriptions-item label="手续费外扣子账户号"
                  >{{ propsOutFeeConfig.outFeeAcctId }}
                </el-descriptions-item>
              </template>
              <el-descriptions-item label="手续费收取类型">
                {{ propsOutFeeConfig.feeChargeType | feeChargeTypeFormat }}
              </el-descriptions-item>
            </template>
          </el-descriptions>
        </template>
      </div>
    </template>
  </div>
</template>
<script>
// 枚举常量
import {
  ADJUST_APPLY_MAP,
  FEE_CHARGE_MAP,
  OPEN_STATUS_MAP,
  OUT_FEE_MAP,
} from '../../../../../src/config/enum-map/business-info-enum.js';
import { notEmpty } from '../../../../../src/utils/comm.js';

export default {
  name: 'MerchantDetailLargeTrans',
  components: {},
  filters: {
    adjustApplyTypeFormat(value) {
      return ADJUST_APPLY_MAP[value] || value;
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    openFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || value;
    },
  },
  props: {
    propsLargeTransConfig: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
    propsLargeTransConfigFlag: {
      type: String,
      default: 'N',
    },
  },
  data() {
    return {};
  },
  computed: {
    //
    playerCardType: function () {
      const { merPayerCorporateCardFlag, merPayerPrivateCardFlag } = this.propsLargeTransConfig;
      // 全部
      if (merPayerCorporateCardFlag === 'Y' && merPayerPrivateCardFlag === 'Y') {
        return '全部';
      }
      // 对公
      else if (merPayerCorporateCardFlag === 'Y' && merPayerPrivateCardFlag === 'N') {
        return '对公';
      }
      // 对私
      else if (merPayerCorporateCardFlag === 'N' && merPayerPrivateCardFlag === 'Y') {
        return '对私';
      }
      return '';
    },
  },
  watch: {},
  methods: {
    getLargeTransName(businessModel = '') {
      const businessName = {
        provisions: '备付金模式',
        bank: '银行模式',
      };
      return businessName[businessModel];
    },
    // 判断非空值
    /**
     * 判断是否为空字段
     * @param value
     */
    showFileds(value) {
      let status = false;
      // 非空
      if (notEmpty(value)) {
        status = true;
      }
      return status;
    },
    // 开关枚举
    flagEnum(openFlag) {
      const flagEnums = {
        Y: '开通',
        N: '关闭',
      };

      return flagEnums[openFlag];
    },
    // 银行模式开通状态
    stateFlagEnum(openFlag) {
      const stateEnum = {
        '000': '未开通',
        '001': '审核中',
        '002': '银行审核中',
        '004': '待签约',
        '005': '关闭中',
        '006': '关闭失败',
        '007': '关闭',
        '008': '审核通过',
        888: '开通',
        999: '开通失败',
      };
      return stateEnum[openFlag] || openFlag;
    },
    // 银行通道名称
    flagNameEnum(flagName) {
      const flagNameEnums = {
        sn1: '苏宁银行',
      };
      return flagNameEnums[flagName];
    },
    // 银行模式开通失败编码
    includeFailState(status = '') {
      const failSatus = ['006', '999'];
      return failSatus.includes(status);
    },
    // 判断选择展示信息
    checkView(item) {
      let showView = true;
      // 银行模式
      if (item.businessModel !== 'provisions' && !item.status) {
        showView = false;
      }
      return showView;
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

.detail-item-header {
  padding: 10px 0;
  border-bottom: 1px dashed #eee;
  margin-bottom: 15px;
  font-weight: 700;

  .item-flag {
    font-weight: 400;
  }
}
</style>
