<!-- 商户详情协议信息 -->
<template>
  <div>
    <CommonCollapseItem
      head-title="协议信息"
      head-bg-color="grey"
      name="agreement"
      :show-edit-btn="true"
      edit-btn-txt="查看协议记录"
      @click="showAgreementList"
    >
      <template v-if="propsContractList.length">
        <el-descriptions title="" class="frist-item">
          <template slot="title">
            <span class="head-title">最新协议信息</span>
            <el-tag size="small">{{
              contractType | contractTypeFormat
            }}</el-tag>
          </template>
        </el-descriptions>
        <el-descriptions
          v-if="propsNewestContractList && propsNewestContractList.length > 0"
          title=""
          class="frist-item"
        >
          <template slot="title">
            <span class="head-title">签约人信息</span>
          </template>
          <el-descriptions-item label="签约人姓名">
            {{
              propsNewestContractList[0].signUserName
                ? propsNewestContractList[0].signUserName
                : "--"
            }}
          </el-descriptions-item>
          <el-descriptions-item label="签约人身份证号">
            {{
              propsNewestContractList[0].signUserCertNo
                ? propsNewestContractList[0].signUserCertNo
                : "--"
            }}
          </el-descriptions-item>
          <el-descriptions-item label="签约人手机号">
            {{
              propsNewestContractList[0].signUserMobile
                ? propsNewestContractList[0].signUserMobile
                : "--"
            }}
          </el-descriptions-item>
        </el-descriptions>
        <el-descriptions
          v-for="item in propsNewestContractList"
          :key="item.contractId"
          :title="item.contractName || '未知类型协议'"
          class="frist-item"
        >
          <el-descriptions-item label="签署时间">
            <template v-if="item.fileTime">
              {{ item.fileTime | fileTimeFormat }}
            </template>
          </el-descriptions-item>
          <el-descriptions-item label="协议有效期">
            {{ agreeDateFormat(item.startDate, item.expirationDate) }}
          </el-descriptions-item>
          <el-descriptions-item
            v-if="item.contractType === '0'"
            label="签约状态"
          >
            {{ item.conStat | conStatFormat }}
            <el-button
              v-if="item.conStat !== 'N' && item.conStat !== 'C'"
              class="descriptions-item-button"
              type="text"
              @click="contractRepeat(item.contractId)"
            >
              重发
            </el-button>
          </el-descriptions-item>
          <el-descriptions-item v-if="item.conStat !== 'C'" label="协议内容">
            <!-- 电子协议 -->
            <template v-if="item.contractType === '0'">
              <el-link
                :href="item.viewPdfUrl"
                :underline="false"
                type="primary"
                target="_blank"
              >
                查看
              </el-link>
              <el-link
                class="descriptions-item-button"
                :href="item.downloadUrl"
                :underline="false"
                type="primary"
              >
                下载
              </el-link>
            </template>
            <!-- 纸质协议 -->
            <template v-if="item.contractType === '1'">
              <el-button
                type="text"
                class="descriptions-item-button"
                @click="contractFileIdDown(item.fileId)"
              >
                下载
              </el-button>
            </template>
            <!-- 挂网协议 -->
            <template v-if="item.contractType === '3'">
              <el-link
                class="descriptions-item-button"
                :href="item.agreementUrl"
                :underline="false"
                type="primary"
              >
                下载
              </el-link>
            </template>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </CommonCollapseItem>
    <el-drawer
      title="协议记录"
      :visible.sync="drawerVisible"
      direction="rtl"
      size="50%"
    >
      <div v-if="propsContractList.length" class="drawer-box">
        <el-table :data="propsContractList" style="width: 100%">
          <el-table-column prop="contractType" label="协议类型" width="100">
            <template slot-scope="{ row }">
              {{ row.contractType | contractTypeFormat }}
            </template>
          </el-table-column>
          <el-table-column
            prop="contractName"
            label="协议名称"
            width="100"
          ></el-table-column>
          <el-table-column label="协议有效期" width="200">
            <template slot-scope="{ row }">
              {{ agreeDateFormat(row.startDate, row.expirationDate) }}
            </template>
          </el-table-column>
          <el-table-column prop="fileTime" width="100" label="签署时间">
            <template slot-scope="{ row }">
              {{ row.fileTime | fileTimeFormat }}
            </template>
          </el-table-column>
          <el-table-column
            prop="contractId"
            label="协议编号"
            width="100"
          ></el-table-column>
          <el-table-column prop="signUserName" label="签约人" width="100">
            <template slot-scope="{ row }">
              {{ row.signUserName ? row.signUserName : "--" }}
            </template>
          </el-table-column>
          <el-table-column
            prop="signUserCertNo"
            label="签约人身份证号"
            width="150"
          >
            <template slot-scope="{ row }">
              {{ row.signUserCertNo ? row.signUserCertNo : "--" }}
            </template>
          </el-table-column>
          <el-table-column
            prop="signUserMobile"
            label="签约人手机号"
            width="120"
          >
            <template slot-scope="{ row }">
              {{ row.signUserMobile ? row.signUserMobile : "--" }}
            </template>
          </el-table-column>
          <el-table-column prop="conStat" label="签约状态" fixed="right">
            <template slot-scope="{ row }">
              {{ row.conStat | conStatFormat }}
            </template>
          </el-table-column>
          <el-table-column label="操作" fixed="right" width="100">
            <template slot-scope="{ row }">
              <el-dropdown trigger="click">
                <span class="el-dropdown-link">
                  操作<i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <template v-if="row.contractType === '0'">
                    <el-dropdown-item
                      v-if="row.conStat !== 'N' && row.conStat !== 'C'"
                    >
                      <el-link
                        :underline="false"
                        type="primary"
                        @click="contractRepeat(row.contractId)"
                      >
                        重发
                      </el-link>
                    </el-dropdown-item>
                    <el-dropdown-item>
                      <el-link
                        :href="row.viewPdfUrl"
                        :underline="false"
                        target="_blank"
                        type="primary"
                      >
                        查看
                      </el-link>
                    </el-dropdown-item>
                  </template>
                  <el-dropdown-item v-if="row.conStat !== 'C'">
                    <el-link
                      :underline="false"
                      type="primary"
                      @click="downloadContract(row)"
                    >
                      下载
                    </el-link>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// 枚举常量
import { AGREEMENT_MAP } from "../../../../src/config/enum-map/base-info-enum";
import {
  validTimes,
  validDateTime,
  GetFiles,
} from "../../../../src/utils/bffcustmng/common";
import { contractRepeat } from "../../../../src/api/bffcustmng/merchant.js";
import CommonCollapseItem from "../../../../src/components/Common/CollapseItem.vue";
import { CONTRACT_MAP } from "../../../../src/config/enum-map/contract-info-enum.js";
export default {
  name: "MerchantDetailAgreement",
  components: {
    CommonCollapseItem,
  },
  filters: {
    fileTimeFormat(value) {
      return validDateTime(value) || value;
    },
    contractTypeFormat(value) {
      return AGREEMENT_MAP[value] || value;
    },
    conStatFormat(value) {
      return CONTRACT_MAP[value] || "未签署";
    },
  },
  props: {
    propsContractList: {
      type: Array,
      default: () => [],
    },
    propsNewestContractList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      drawerVisible: false,
    };
  },
  computed: {
    // 协议类型
    contractType: function () {
      // 最新一批合同有值
      if (this.propsNewestContractList?.length) {
        return this.propsNewestContractList[0].contractType;
      }
      return "";
    },
  },
  watch: {},
  methods: {
    /**
     * 查看协议记录
     */
    showAgreementList() {
      this.drawerVisible = true;
    },
    /**
     * 有效期format
     * @param {*} beginDate
     * @param {*} endDate
     * @return {*}
     */
    agreeDateFormat(beginDate, endDate) {
      return validTimes(beginDate, endDate, "N");
    },
    /**
     * 协议重发
     * @param {*} contractId
     * @return {*}
     */
    async contractRepeat(contractId) {
      // contractId不存在
      if (!contractId) {
        this.$message({
          type: "error",
          message: "协议ID不存在",
        });
        return;
      }
      await contractRepeat({ contractId });
      this.$message({
        type: "success",
        message: "下发成功",
      });
    },
    /**
     * 纸质协议下载
     * @param {*} fileId
     * @return {*}
     */
    async contractFileIdDown(fileId) {
      // 协议文件不存在
      if (!fileId) {
        this.$message.warning("暂无协议文件");
        return;
      }
      const url = await GetFiles(fileId);
      window.open(url, "_blank");
    },
    /**
     * 历史协议下载
     * @description:
     * @param {*} row
     * @return {*}
     */
    async downloadContract(row) {
      const { contractType, agreementUrl, fileId, downloadUrl } = row;
      let url;
      // 电子
      if (contractType === "0") {
        url = downloadUrl;
      }
      // 纸质
      if (contractType === "1") {
        // 协议文件不存在
        if (!fileId) {
          this.$message.warning("暂无协议文件");
          return;
        }
        url = await await GetFiles(fileId);
      }
      // 挂网
      if (contractType === "3") {
        url = agreementUrl;
      }
      window.open(url, "_blank");
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

::v-deep .frist-item {
  .el-descriptions__header {
    margin-top: 0;
  }
}

.head-title {
  margin: 0 24px 0 0;
}

.el-dropdown-link,
.el-icon-question {
  color: #409eff;
  cursor: pointer;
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
