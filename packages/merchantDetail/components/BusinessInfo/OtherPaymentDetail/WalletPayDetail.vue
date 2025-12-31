<!-- 商户详情代发支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="用户钱包" :column="2">
      <el-descriptions-item label="允许商户给用户开通钱包类功能">
        <span>{{ propsWalletPayConfig.openWallet | openFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item v-if="propsWalletPayConfig.openWallet === 'Y'" label="钱包开户手续费(元/个）">
        <span>{{ propsWalletPayConfig.userWalletInfo.openAcctFeeRate }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions
      v-if="propsWalletPayConfig.openWallet === 'Y'"
      title="银行卡充值功能支持银行及费率列表"
      :column="1"
      :colon="false"
    >
      <el-descriptions-item label="">
        <el-table :data="propsWalletPayConfig.userWalletInfo.rechargeConfigList" style="width: 100%">
          <el-table-column type="index" label="序号" width="80"></el-table-column>
          <el-table-column prop="feeRate" label="费率(%)" width="160"></el-table-column>
          <el-table-column prop="fixAmt" label="单笔最低收取手续费(元/笔)" width="200"></el-table-column>
          <el-table-column prop="bankList" align="center" label="支持银行">
            <template slot-scope="{ row }">
              <span>{{ getBankName(row) }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>

    <el-descriptions v-if="propsWalletPayConfig.openWallet === 'Y'" :colon="false" title="" :column="3">
      <el-descriptions-item label="允许商户给用户开通转账充值:">
        <span>{{ propsWalletPayConfig.userWalletInfo.openRecharge | openFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="转账充值手续费率(%):">
        <span>{{ propsWalletPayConfig.userWalletInfo.rechargeFeeRateInfo.feeRate }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="转账充值固定手续费(元):">
        <span>{{ propsWalletPayConfig.userWalletInfo.rechargeFeeRateInfo.feeFixRate }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="允许商户给用户开通微信支付宝充值:">
        <span>{{ propsWalletPayConfig.userWalletInfo.openWalletAtRecharge | openFlagFormat }}</span>
      </el-descriptions-item>

      <el-descriptions-item label="">
        <span></span>
      </el-descriptions-item>
      <el-descriptions-item label="">
        <span></span>
      </el-descriptions-item>

      <el-descriptions-item label="允许商户给用户开通D0提现:">
        <span>{{ propsWalletPayConfig.userWalletInfo.openWithdrawal | openFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="提现手续费率(%):">
        <span>{{ propsWalletPayConfig.userWalletInfo.withdrawalFeeRateInfo[0].feeRate }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="提现固定手续费(元):">
        <span>{{ propsWalletPayConfig.userWalletInfo.withdrawalFeeRateInfo[0].feeFixRate }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="允许商户给用户开通钱包转账:">
        <span>{{ propsWalletPayConfig.userWalletInfo.openTransfer | openFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="转账手续费率(%):">
        <span>{{ propsWalletPayConfig.userWalletInfo.transferFeeRateInfo.feeRate }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="转账固定手续费(元):">
        <span>{{ propsWalletPayConfig.userWalletInfo.transferFeeRateInfo.feeFixRate }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="业务模式说明"
        >{{ propsWalletPayConfig.userWalletInfo.busiInstruction }}
      </el-descriptions-item>
      <el-descriptions-item label="资金流向说明"
        >{{ propsWalletPayConfig.userWalletInfo.capitalInstruction }}
      </el-descriptions-item>
      <el-descriptions-item label="功能开通用途说明">
        {{ propsWalletPayConfig.userWalletInfo.functionInstruction }}
      </el-descriptions-item>
    </el-descriptions>

    <div class="dashed-divider"></div>
    <el-descriptions title="商户收款(用户钱包付款)" :column="3">
      <el-descriptions-item label="允许商户接收用户钱包付款">
        <span>{{ walletPaymentConfigData.switchState | openFlagFormat }}</span>
      </el-descriptions-item>
      <template v-if="walletPaymentConfigData.switchState === '1' || walletPaymentConfigData.switchState === 'Y'">
        <el-descriptions-item label="付款手续费率(%)">
          <span>{{ walletPaymentConfigData.feeRate }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="付款固定手续费(元/笔)">
          <span>{{ walletPaymentConfigData.feeFixRate }}</span>
        </el-descriptions-item>
      </template>
    </el-descriptions>

    <!-- &新增记账簿功能& -->
    <div class="dashed-divider"></div>
    <el-descriptions :column="2" title="记账簿">
      <el-descriptions-item label="允许商户给用户开通记账簿">
        <span>{{ propsWalletPayConfig.openWalletJzb | openFlagFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item v-if="propsWalletPayConfig.openWalletJzb === 'Y'" label="记账簿开户手续费(元/个)">
        <span>{{ `${propsWalletPayConfig.openJzbFeeRate}` }}</span>
      </el-descriptions-item>
    </el-descriptions>

    <template v-if="previewPicList.length">
      <div class="dashed-divider"></div>
      <el-descriptions title="" direction="vertical" :column="2" :colon="false">
        <el-descriptions-item v-for="(value, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
          <el-image class="img-box" fit="contain" :src="value" :preview-src-list="previewPicList"></el-image>
        </el-descriptions-item>
      </el-descriptions>
    </template>
    <div class="dashed-divider"></div>
    <div class="link-btn" @click="viewWalletFees">手续费配置信息</div>
    <el-drawer
      title="钱包手续费配置信息"
      :visible.sync="drawerVisible"
      :append-to-body="true"
      direction="rtl"
      size="50%"
    >
      <div class="drawer-box">
        <div v-for="(feeItem, index) in walletOutFeeList" :key="index" class="drawer-item">
          <h3 class="fee_title">
            {{ formatFeeTitle(feeItem) }}
          </h3>
          <OutFeeConfigDetail :props-config="feeItem" />
          <div class="dashed-divider"></div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// 枚举常量
import { FEE_CHARGE_MAP, OUT_FEE_MAP } from '../../../../../src/config/enum-map/business-info-enum.js';
import { GetFiles } from '../../../../../src/utils/bffcustmng/common';
import merDefaultForm from '../../../../../src/config/default-form/merchant';
import OutFeeConfigDetail from './OutFeeConfigDetail.vue';

export default {
  name: 'MerchantDetailWalletPay',
  components: { OutFeeConfigDetail },
  filters: {
    openFlagFormat(value) {
      const statusMap = {
        Y: '开通',
        N: '关闭',
        1: '开通',
        0: '关闭',
      };
      return statusMap[value] || value || '未开通';
    },

    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsWalletPayConfig: {
      type: Object,
      default: () => ({ ...merDefaultForm.otherPayConf.walletConfig }),
    },
    propsWalletPaymentConfig: {
      type: Object,
      default: () => null,
    },
    propsOutFeeConfig: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      feeName: {
        21: '开户手续费',
        16: '银行卡充值',
        17: '转账充值',
        18: '提现交易',
        19: '转账交易',
        20: '商户收款(用户钱包付款)',
        23: '记账簿',
        24: '微信支付宝充值',
      },
      walletOutFeeList: [],
      drawerVisible: false,
      attachmentFile: {},
      attachmentMap: {
        additionalF515: '纸质协议',
        additionalF527: '钱包记账簿纸质协议',
      },
      previewPicList: [],
      walletPaymentConfigData: {},
    };
  },
  computed: {},
  watch: {
    propsWalletPayConfig: {
      immediate: true,
      /**
       * 监听传入的配置信息
       * @param {Object} newVal
       */
      handler: function (newVal) {
        //
        if (newVal) {
          this.initData();
          //  判断是否存在walletPaymentConfig
          if (this.propsWalletPaymentConfig) {
            this.walletPaymentConfigData = this.propsWalletPaymentConfig;
          } else {
            const { openPayWallet, payWalletInfo } = newVal;
            this.walletPaymentConfigData.switchState = openPayWallet;
            this.walletPaymentConfigData = Object.assign(this.walletPaymentConfigData, payWalletInfo);
          }
        }
      },
    },
    propsOutFeeConfig: {
      immediate: true,
      /**
       * 监听传入的手续费配置信息
       * @param {Object} newVal
       */
      handler: function (newVal) {
        //
        if (newVal) {
          const walletOutFee = [];
          // &新增记账簿功能&
          const walletFeeType = ['21', '16', '17', '18', '19', '20', '23', '24'];
          newVal.forEach((v) => {
            //  判断钱包配置的费率
            if (walletFeeType.includes(v.payConfType)) {
              walletOutFee.push(v);
            }
          });
          this.walletOutFeeList = walletOutFee;
        }
      },
    },
  },
  methods: {
    /**
     * 格式化钱包手续费名称
     * @param {Object} item
     */
    formatFeeTitle(item) {
      const { payConfType } = item;
      return this.feeName[payConfType] || payConfType;
    },
    /**
     * 获取银行名称
     * @param {Object} row
     */
    getBankName(row) {
      const { bankList } = row;
      let returnName = '';
      bankList.forEach((v) => {
        returnName = returnName + v.bankName + ';';
      });
      return returnName.substring(0, returnName.length - 1);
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
      const userWalletInfoData = this.propsWalletPayConfig?.userWalletInfo || {};
      const walletInfo = this.propsWalletPayConfig;
      const keys = Object.keys(this.attachmentMap);
      for (const index in keys) {
        const key = keys[index];

        // 图片地址不存在
        if (!this.attachmentFile[key] && userWalletInfoData[key]) {
          // eslint-disable-next-line no-await-in-loop
          this.attachmentFile[key] = await GetFiles(userWalletInfoData[key]);
          this.previewPicList.push(this.attachmentFile[key]);
        }
        // 图片地址不存在
        if (!this.attachmentFile[key] && walletInfo[key]) {
          // eslint-disable-next-line no-await-in-loop
          this.attachmentFile[key] = await GetFiles(walletInfo[key]);
          this.previewPicList.push(this.attachmentFile[key]);
        }
      }
    },
    /**
     * 查看钱包手续费配置信息
     */
    viewWalletFees() {
      this.drawerVisible = true;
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

.link-btn {
  color: #0d6eff;
  cursor: pointer;
  font-size: 14px;
  line-height: 24px;
}

.drawer-box {
  padding: 20px;
}

.drawer-box .drawer-item:last-child .dashed-divider {
  display: none;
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

.fee_title {
  font-size: 14px;
}
</style>
