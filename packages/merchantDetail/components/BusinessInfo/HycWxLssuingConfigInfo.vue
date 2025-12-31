<!-- 商户详情其他配置 -->
<template>
  <div>
    <el-descriptions title="">
      <el-descriptions-item label="是否开通灵工微信代发">
        <div>
          <span v-if="propsHycWxLssuingConfig.switchState === '1'" class="green">开启</span>
          <span v-else-if="propsHycWxLssuingConfig.switchState === '0'">关闭</span>
          <span v-else>未开通</span>
          <span v-if="propsHycWxLssuingConfig.switchState === '1'" class="detail-btn" @click="openDrawer">详情</span>
        </div>
      </el-descriptions-item>
    </el-descriptions>

    <el-drawer title="灵工微信代发" :visible.sync="drawerVisible" direction="rtl" size="60%">
      <div class="tax-detail-box">
        <el-descriptions title="">
          <el-descriptions-item label="是否开通灵工微信代发">
            {{ propsHycWxLssuingConfig.switchState | switchStateFormat }}
          </el-descriptions-item>
          <el-descriptions-item label="灵工微信代发固定手续费">
            {{ propsHycWxLssuingConfig.feeFixAmt }}元
          </el-descriptions-item>
          <el-descriptions-item label="手续费收取类型">
            {{ propsHycWxLssuingConfig.feeChargeType | feeChargeTypeFormat }}
          </el-descriptions-item>
          <el-descriptions-item label="手续费内外扣标记">
            {{ propsHycWxLssuingConfig.outFeeFlag | outFeeFlagFormat }}
          </el-descriptions-item>
          <el-descriptions-item v-if="propsHycWxLssuingConfig.outFeeFlag === '1'" label="外扣规则">
            {{ propsHycWxLssuingConfig.chargeMode | chargeModeFormat1 }}
          </el-descriptions-item>
          <el-descriptions-item v-if="propsHycWxLssuingConfig.outFeeFlag === '2'" label="内扣规则">
            {{ propsHycWxLssuingConfig.chargeMode | chargeModeFormat2 }}
          </el-descriptions-item>
          <el-descriptions-item v-if="propsHycWxLssuingConfig.outFeeFlag === '1'" label="手续费外扣Id">
            {{ propsHycWxLssuingConfig.outFeeHuifuid }}
          </el-descriptions-item>
          <el-descriptions-item v-if="propsHycWxLssuingConfig.outFeeFlag === '1'" label="手续费外扣子账号">
            {{ propsHycWxLssuingConfig.outFeeAcctid }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-drawer>
  </div>
</template>
<script>
import {
  OUT_FEE_MAP,
  CHARGEMODE_1,
  CHARGEMODE_2,
  FEE_CHARGE_MAP,
} from '../../../../src/config/enum-map/business-info-enum';

export default {
  name: 'HycWxLssuingConfigInfo',
  filters: {
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || '实收';
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    chargeModeFormat1(value) {
      return CHARGEMODE_1[value] || value;
    },
    chargeModeFormat2(value) {
      return CHARGEMODE_2[value] || value;
    },
    switchStateFormat(value) {
      if (value === '1') {
        return '开启';
      } else if (value === '2') {
        return '关闭';
      }
      return '未开通';
    },
  },
  props: {
    propsHycWxLssuingConfig: {
      type: Object,
      default: () => ({
        switchState: '',
        feeFixAmt: '',
        outFeeFlag: '', // 外扣标记
        outFeeAcctid: '', // 外扣子账号
        outFeeHuifuid: '', // 外扣HuifuId
        chargeMode: '', // 外扣规则
      }),
    },
  },
  data() {
    return {
      drawerVisible: false,
    };
  },
  methods: {
    openDrawer() {
      this.drawerVisible = true;
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.green {
  color: #00da9a;
}

.error-class {
  padding-left: 10px;
}

.open-line {
  padding-top: 10px;
  border-top: 1px dashed #ccc;
}

.detail-btn {
  padding-left: 10px;
  color: #0d6eff;
  cursor: pointer;
}

.tax-detail-box {
  padding: 0 20px 50px;
}
</style>
