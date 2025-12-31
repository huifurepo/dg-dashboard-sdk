<!-- 商户详情其他配置 -->
<template>
  <div>
    <el-descriptions title="">
      <el-descriptions-item label="是否开通灵工业务">
        <div>
          <span :class="`val-class ${openTaxStatus ? 'green' : ''}`">{{ openTaxStatusDesc }}</span>
          <span v-if="openTaxStatus" class="detail-btn" @click="viewTaxDetail">详情</span>
          <el-tooltip v-if="signFail" content="请线下联系运营重新发起线上签约流程" placement="top-start">
            <svg-icon icon-class="question" />
          </el-tooltip>
          <span v-if="openFail" class="error-class">开通失败原因：{{ propsYouCaiConfig.openTaxStateDesc }}</span>
        </div>
      </el-descriptions-item>
    </el-descriptions>
    <el-drawer title="灵工业务配置信息" :visible.sync="drawerVisible" direction="rtl" size="60%">
      <div class="tax-detail-box">
        <el-collapse v-model="checkList">
          <common-collapse-item
            v-if="showLjhConfig"
            head-title="合作平台：乐接活"
            head-bg-color="grey"
            name="ljhConfig"
          >
            <el-descriptions title="">
              <el-descriptions-item label="企业ID">
                {{ ljh_config.tenant_id }}
              </el-descriptions-item>
            </el-descriptions>
            <el-table
              :data="ljh_config.ljh_mer_tax_area_infos"
              header-row-class-name="header-box"
              style="width: 100%"
              highlight-current-row
              fit
            >
              <el-table-column prop="tax_area_id" label="税源地ID" min-width="100" />
              <el-table-column prop="business_tenant_id" label="业务公司ID" min-width="100" />
              <el-table-column prop="tax_huifu_id" label="税源地商户号" min-width="100" />
              <el-table-column prop="template_id" label="任务模版ID" min-width="100" />
              <el-table-column prop="contract_template_id" label="合同模版ID" min-width="100" />
            </el-table>
          </common-collapse-item>
          <common-collapse-item
            v-if="showHycConfig"
            head-title="合作平台：汇优财"
            head-bg-color="grey"
            name="hycConfig"
          >
            <el-descriptions title="">
              <el-descriptions-item label="开票税务登记号">
                {{ propsYouCaiConfig.buyerTaxNo }}
              </el-descriptions-item>
              <el-descriptions-item label="开票账号">
                {{ propsYouCaiConfig.buyerAccount }}
              </el-descriptions-item>
              <el-descriptions-item label="开票账户名">
                {{ propsYouCaiConfig.buyerName }}
              </el-descriptions-item>
              <el-descriptions-item label="开票地址">
                {{ propsYouCaiConfig.buyerAddress }}
              </el-descriptions-item>
              <el-descriptions-item label="开票电话">
                {{ propsYouCaiConfig.buyerPhone }}
              </el-descriptions-item>
              <el-descriptions-item label="开票开户行">
                {{ propsYouCaiConfig.buyerBank }}
              </el-descriptions-item>
            </el-descriptions>
            <template v-if="hasList">
              <el-descriptions title="商户签约税优列表" :colon="false"> </el-descriptions>
              <el-table
                :data="propsYouCaiConfig.contractList"
                header-row-class-name="header-box"
                style="width: 100%"
                highlight-current-row
                fit
              >
                <el-table-column prop="contractName" label="合同名称" min-width="220" :show-overflow-tooltip="true" />
                <el-table-column prop="contractId" label="合同号" min-width="200" />
                <el-table-column
                  prop="companyName"
                  label="落地公司名称"
                  min-width="200"
                  :show-overflow-tooltip="true"
                />
                <el-table-column prop="memberId" label="落地会员号" min-width="200" />
                <el-table-column prop="agentId" label="落地机构号" min-width="200" />
                <el-table-column
                  prop="contractDownloadUrl"
                  label="合同下载地址"
                  min-width="200"
                  :show-overflow-tooltip="true"
                />
                <el-table-column :formatter="salaryModelFormat" prop="salaryModle" label="开票类型" min-width="100" />
                <el-table-column :formatter="stateFormat" prop="state" label="状态" min-width="100" fixed="right">
                  <template slot-scope="{ row }">
                    <span v-if="row.state === '1'" style="color: #67c23a">成功</span>
                    <span v-else-if="row.state === '0'" style="color: #f56c6c">失败</span>
                    <span v-else>{{ row.state }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </template>
          </common-collapse-item>
        </el-collapse>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// vuex
// import { mapGetters } from 'vuex';
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
export default {
  name: 'HuiYouCaiConfigInfo',
  components: {
    CommonCollapseItem,
  },
  props: {
    propsYouCaiConfig: {
      type: Object,
      default: () => ({
        openTaxFlag: '',
        openTaxState: '',
        buyerTaxNo: '', // 开票税务登记号
        buyerAccount: '', // 开票账号
        buyerName: '', // 开票账户名
        buyerAddress: '', // 开票地址
        buyerPhone: '', // 开票电话
        buyerBank: '', // 开票开户行
        openTaxStateDesc: '', // 开通失败原因
        contractList: [], // 商户签约税优列表
      }),
    },
    propsLgConfig: {
      type: Object,
      default: null,
    },
    propsHuifuId: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      checkList: ['ljhConfig', 'hycConfig'],
      drawerVisible: false,
      openTaxStatus: false, // 开关状态
      signFail: false, // 签约失败
      openFail: false, // 开通失败
      hasList: false, // 存在税优列表
      showLjhConfig: false,
      showHycConfig: false,
      ljh_config: {
        tenant_id: '',
        ljh_mer_tax_area_infos: [],
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    openTaxStatusDesc: function () {
      let statusDesc = '';
      this.signFail = false;
      this.openFail = false;
      this.openTaxStatus = false;
      this.hasList = false;
      const { openTaxFlag, openTaxState } = this.propsYouCaiConfig;
      // 开关打开
      if (openTaxFlag === 'Y') {
        this.openTaxStatus = true;
        // 开通失败
        if (openTaxState === '2') {
          this.openFail = true;
          this.openTaxStatus = false;
          statusDesc = '开启失败';
          // 线上签约中
        } else if (openTaxState === '1') {
          statusDesc = '线上签约中';
          // 线上签约失败
        } else if (openTaxState === '3') {
          statusDesc = '线上签约失败';
          this.signFail = true;
        } else {
          this.hasList = true;
          statusDesc = '开启';
        }
      } else {
        statusDesc = '关闭';
      }
      return statusDesc;
    },
  },
  watch: {
    propsLgConfig: {
      immediate: true,
      deep: true,
      /**
       * 监听传入
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // newValue
        if (newValue) {
          this.showLjhConfig = newValue?.platform_types?.includes('LJH');
          this.showHycConfig = newValue?.platform_types?.includes('HYC');
          this.ljh_config.tenant_id = newValue?.ljh_config?.tenant_id;
          this.ljh_config.ljh_mer_tax_area_infos = newValue?.ljh_config?.ljh_mer_tax_area_infos || [];
        }
      },
    },
  },
  methods: {
    /**
     * 开票类型formatter
     * @param {*} row
     * @param {*} column
     * @param {*} cellValue
     * @return {*}
     */
    salaryModelFormat(row, column, cellValue) {
      const map = {
        1: '普票',
        2: '专票',
        3: '普票/专票',
      };
      return map[cellValue] || cellValue;
    },
    /**
     * 合同状态formatter
     * @param {*} row
     * @param {*} column
     * @param {*} cellValue
     * @return {*}
     */
    stateFormat(row, column, cellValue) {
      const map = {
        1: '成功',
        0: '失败',
      };
      return map[cellValue] || cellValue;
    },
    //
    viewTaxDetail() {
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
  padding: 24px;

  ::v-deep .el-table--fit {
    border-right: 1px solid #e5e6eb;
  }
}

::v-deep .header-box {
  .el-table__cell {
    font-weight: 500;
  }
}

::v-deep .el-drawer__header {
  height: 48px;
  padding: 0 24px;
  border-bottom: 1px solid #e5e6eb;
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 600;
  line-height: 48px;
}
</style>
