<template>
  <div>
    <!-- 新增商品form弹窗 -->
    <el-drawer
      :with-header="false"
      :visible.sync="productDialogVisible"
      direction="rtl"
      :size="1072"
      :wrapperClosable="false"
      @close="cancelProductOpen"
    >
      <div class="drawerTitle">
        <span class="titleTip">{{ title }}</span>
        <i class="el-icon-close" @click="cancelProductOpen"></i>
      </div>
      <div class="drawerContent">
        <div class="drawerContainer bill-open-view">
          <div class="baseInfo" style="padding-bottom: 0; margin-top: 0">
            <el-descriptions title="单据信息" :column="3">
              <el-descriptions-item label="单据编号">
                {{ openForm.bill_no }}
              </el-descriptions-item>
              <el-descriptions-item label="申请时间">
                {{ openForm.create_time }}
              </el-descriptions-item>
              <el-descriptions-item label="单据来源">
                {{ openForm.bill_src_desc }}
              </el-descriptions-item>
              <el-descriptions-item label="单据类型">
                {{ openForm.bill_type_desc }}
              </el-descriptions-item>
              <el-descriptions-item label="费用类型">
                {{ openForm.income_type_desc }}
              </el-descriptions-item>
              <el-descriptions-item label="发票类型">
                {{ openForm.ivc_type_desc }}
              </el-descriptions-item>
              <el-descriptions-item label="发票号码" v-if="openForm.bill_state === 'S'">
                {{ openForm.ivc_number }}
              </el-descriptions-item>
              <el-descriptions-item label="关联发票号码" v-if="openForm.ori_ivc_number">
                {{ openForm.ori_ivc_number }}
              </el-descriptions-item>
              <!-- <el-descriptions-item label="申领模式">
                {{ openForm.apply_type_desc }}
              </el-descriptions-item> -->

              <!-- <el-descriptions-item label="开票金额(元)">
                {{ openForm.order_amt }}
              </el-descriptions-item> -->
            </el-descriptions>
            <el-divider></el-divider>
            <el-descriptions title="单据状态" :column="3">
              <el-descriptions-item label="开票状态">
                <span v-if="openForm.bill_state === 'F' || openForm.bill_state === 'RRF'" style="color: red">
                  {{ openForm.bill_state_desc }}
                </span>
                <span v-else> {{ openForm.bill_state_desc }}</span>
              </el-descriptions-item>
              <el-descriptions-item
                label="失败原因"
                v-if="openForm.bill_state === 'F' || openForm.bill_state === 'RRF'"
              >
                <span> {{ openForm.state_desc }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="更新时间">
                {{ openForm.update_time }}
              </el-descriptions-item>
            </el-descriptions>
            <el-divider></el-divider>
            <el-descriptions title="商品信息" :column="1"> </el-descriptions>
            <div style="padding-top: 20px" class="info-table">
              <el-table
                highlight-current-row
                :header-cell-style="{ backgroundColor: '#F7F8FA', color: '#1D2129', fontWeight: 400 }"
                :data="openForm.goods_infos"
                :summary-method="getSummaries"
                show-summary
                height="300"
              >
                <el-table-column prop="goods_name" label="商品名称" min-width="100" align="center"> </el-table-column>
                <el-table-column prop="goods_model" label="规格型号" min-width="80" align="center"> </el-table-column>
                <el-table-column prop="goods_unit" label="单位" min-width="80" align="center"> </el-table-column>
                <el-table-column prop="goods_count" label="数量" min-width="80" align="center"> </el-table-column>
                <el-table-column prop="goods_price" label="单价(含税)" min-width="120" align="center">
                </el-table-column>
                <el-table-column prop="trans_amt" label="总额(含税)" min-width="120" align="center"> </el-table-column>
                <el-table-column prop="tax_rate" label="税率" min-width="80" align="center">
                  <template slot-scope="scope">
                    <span>{{ getTaxRate(scope.row.tax_rate) }}%</span>
                  </template>
                </el-table-column>
                <el-table-column prop="tax_amt" label="税额" min-width="80" align="center"> </el-table-column>
              </el-table>
            </div>
            <div style="padding-top: 24px">
              <el-descriptions title="" :column="1">
                <el-descriptions-item label="发票备注">
                  {{ openForm.remark }}
                </el-descriptions-item>
              </el-descriptions>
            </div>
            <el-divider></el-divider>
            <el-descriptions title="购买方信息" :column="2">
              <el-descriptions-item label="购买方名称">
                {{ openForm.buyer_name }}
              </el-descriptions-item>
              <el-descriptions-item label="纳税人识别号">
                {{ openForm.buyer_taxpayer_no }}
              </el-descriptions-item>
              <el-descriptions-item label="购买方地址">
                {{ openForm.buyer_address }}
              </el-descriptions-item>
              <el-descriptions-item label="购买方电话">
                {{ openForm.buyer_tel }}
              </el-descriptions-item>
              <el-descriptions-item label="开户银行">
                {{ openForm.buyer_bank_name }}
              </el-descriptions-item>
              <el-descriptions-item label="银行帐号">
                {{ openForm.buyer_acct_no }}
              </el-descriptions-item>
            </el-descriptions>
            <el-divider></el-divider>
            <el-descriptions title="推送邮箱" :column="1">
              <el-descriptions-item label="邮箱地址">
                {{ getEmail(openForm.rec_ivc_email) }}
              </el-descriptions-item>
            </el-descriptions>
            <el-divider></el-divider>
            <el-descriptions title="费用明细" :column="1"> </el-descriptions>
            <div style="padding-top: 20px" v-if="openForm.quota_infos && openForm.quota_infos.length">
              <el-table
                highlight-current-row
                :fit="true"
                :header-cell-style="{ backgroundColor: '#F7F8FA', color: '#1D2129', fontWeight: 400 }"
                :data="openForm.quota_infos"
              >
                <el-table-column prop="quota_no" label="费用编号" min-width="200" align="center"> </el-table-column>
                <el-table-column prop="huifu_id" label="商户号" min-width="140" align="center"> </el-table-column>
                <el-table-column prop="mer_name" label="商户名称" min-width="140" align="center"> </el-table-column>
                <el-table-column prop="biz_month" label="交易月份" min-width="100" align="center"> </el-table-column>
                <el-table-column prop="amt" label="费用金额(元）" min-width="120" align="center"> </el-table-column>
                <el-table-column prop="used_amt" label="开票金额(元)" min-width="120" align="center"> </el-table-column>
              </el-table>
            </div>
            <template v-if="openForm.bill_type === 'INV_RED' || openForm.bill_type === 'INV_REOPEN'">
              <el-divider></el-divider>
              <el-descriptions title="其他信息" :column="2">
                <el-descriptions-item :label="openForm.bill_type === 'INV_RED' ? '红冲原因' : '重开原因'">
                  {{ getReason(openForm.issue_apply_reason) }}
                </el-descriptions-item>
                <el-descriptions-item label="其他原因说明">
                  {{ openForm.issue_apply_remark }}
                </el-descriptions-item>
                <el-descriptions-item label="附件">
                  <el-link
                    v-if="openForm.issue_apply_attach_url"
                    type="primary"
                    @click="openUrl(openForm.issue_apply_attach_url)"
                    >{{ openForm.issue_apply_attach_name ? openForm.issue_apply_attach_name : '发票附件' }}</el-link
                  >
                </el-descriptions-item>
              </el-descriptions>
            </template>
          </div>
        </div>
      </div>
      <div class="drawerFooter">
        <el-button type="primary" size="medium" class="" plain @click="cancelProductOpen">返回</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
// import { formatDateYYYYMMDD } from '@/api/comm';
// import { merchant_detail } from '../../../api/bff/merchant.js';
import { queryBillDetail } from '@/api/invoice/quotaInvoice.js';
import * as _ from 'lodash';
export default {
  name: 'ReordOpenView',
  props: {
    SYS_ID: {
      default: '4',
      type: String,
    },
  },
  data() {
    return {
      title: '单据详情',
      totalAmt: '',
      table_data: [], // 商品列表
      dialogTableVisible: false, // 商品弹窗visible
      seller_id: '', // 销方ID
      income_type: '', // 收入类型
      goods_infos: [], // goods list
      openForm: {
        bill_no: '',
        bill_src: '',
        bill_src_desc: '',
        bill_type: '',
        bill_type_desc: '',
        bill_state: '',
        state_desc: '',
        ori_ivc_number: '',
        apply_date: '',
        order_amt: '',
        ivc_number: '',
        ivc_type: '',
        ivc_type_desc: '',
        rec_ivc_email: [],
        seller_id: '',
        seller_name: '',
        seller_taxpayer_no: '',
        seller_address: '',
        seller_tel: '',
        seller_bank_name: '',
        seller_bank_account: '',
        buyer_name: '',
        buyer_taxpayer_no: '',
        buyer_address: '',
        buyer_tel: '',
        buyer_bank_name: '',
        buyer_acct_no: '',
        goods_infos: [],
        remark: '',
        issue_apply_reason: '',
        issue_apply_remark: '',
        issue_apply_attach_url: '',
      },
      showOpenTypeDrawer: false,
      rec_ivc_email: [],
      rec_ivc_email_error: [],
      productDialogVisible: false,
      buyer_ent_type: [
        { value: '01', label: '企业' },
        { value: '03', label: '个人' },
      ],
      ivc_type: [
        { value: '1', label: '数电票普票' },
        { value: '2', label: '数电票专票' },
      ],
      zeroTags: {
        1: '免税',
        2: '不征税',
        3: '普通零税率',
      },
      bill_state: {
        P: '开票中',
        S: '开票成功',
        F: '开票失败',
        R: '退单',
      },
      goods_cond: '',
      seller: {}, // 销售方信息
      sums: [],
      openType: 'single',
      issue_apply_reason: [
        { value: 'COMPANY_NAME_ERR', label: '公司名称有误' },
        { value: 'TAX_NUMBER_ERR', label: '税号有误' },
        { value: 'REMARK_ERR', label: '备注有误' },
        { value: 'IVC_TYPE_ERR', label: '发票类型有误' },
        { value: 'PROD_NM_ERR', label: '商品名称有误' },
        { value: 'UNIT_ERR', label: '单位有误' },
        { value: 'AMT_ERR', label: '金额有误' },
        { value: 'COUNT_ERR', label: '数量有误' },
        { value: 'DUPLICATE_ISSUE', label: '开票重复' },
        { value: 'OTHER', label: '其他' },
      ],
    };
  },
  methods: {
    // 查询信息
    async getDtail(bill_no) {
      const { data } = await queryBillDetail({
        bill_no,
      });
      this.openForm = data;
      if (typeof this.openForm.rec_ivc_email !== 'string' && this.openForm.rec_ivc_email.length > 0) {
        this.openForm.emails = this.openForm.rec_ivc_email;
      }
    },
    /**
     * @description: 打开弹窗
     * @param {*} data
     */
    openDrawer(data) {
      this.openForm = {
        bill_no: '',
        bill_src: '',
        bill_src_desc: '',
        bill_type: '',
        bill_type_desc: '',
        bill_state: '',
        state_desc: '',
        ori_ivc_number: '',
        apply_date: '',
        order_amt: '',
        ivc_number: '',
        ivc_type: '',
        ivc_type_desc: '',
        rec_ivc_email: [],
        seller_id: '',
        seller_name: '',
        seller_taxpayer_no: '',
        seller_address: '',
        seller_tel: '',
        seller_bank_name: '',
        seller_bank_account: '',
        buyer_name: '',
        buyer_taxpayer_no: '',
        buyer_address: '',
        buyer_tel: '',
        buyer_bank_name: '',
        buyer_acct_no: '',
        goods_infos: [],
        remark: '',
        issue_apply_reason: '',
        issue_apply_remark: '',
        issue_apply_attach_url: '',
      };
      this.getDtail(data.bill_no);
      this.onClickOpenNewProduct();
    },

    /**
     * @description: getSummaries
     * @param {*} row
     */
    getSummaries(param) {
      const { columns, data } = param;
      console.log('data111: ', data);
      const sums = [];
      if (!data) return sums;
      columns.forEach((column, index) => {
        // 首个
        if (index === 0) {
          sums[index] = '合计';
          return;
        }
        // 2个计算字段
        if (column.property === 'trans_amt' || column.property === 'tax_amt') {
          const values = data.map((item) => Number(item[column.property] || 0));
          if (!values.every((value) => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
            const num = sums[index].toFixed(2);
            sums[index] = '￥ ' + num;
            this.sums[index] = num;
          } else {
            sums[index] = 'N/A';
            this.sums[index] = 'N/A';
          }
        }
      });

      return sums;
    },
    // rate
    getTaxRate(rate) {
      if (rate) {
        return (rate * 100).toFixed(0);
      } else {
        return '';
      }
    },
    // 取消选择商品
    cancelAddGoods() {
      this.dialogTableVisible = false;
    },
    // 打开新增商品弹窗
    onClickOpenNewProduct() {
      this.productDialogVisible = true;
    },
    // 关闭新增商品弹窗
    cancelProductOpen() {
      this.productDialogVisible = false;
    },
    // getEmail
    getEmail(list) {
      if (list && list.length) {
        return list.join(',');
      } else {
        return '';
      }
    },
    // getReason
    getReason(value) {
      const target = this.issue_apply_reason.find((item) => item.value === value);
      return target ? target.label : '';
    },
    // openUrl
    openUrl(url) {
      if (url) {
        window.open(url);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.drawerContent {
  position: relative;
  display: flex;
  overflow: auto;
  flex-direction: column;
  padding: 0 10px 80px 10px;
}

.drawerTitle {
  position: absolute;
  z-index: 1000;
  top: 0;
  left: 0;
  display: flex;
  width: 100%;
  height: 48px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px 0 24px;
  border-bottom: 1px solid #e5e6ebff;
  background: white;
}

.drawerContainer {
  display: flex;
  flex-direction: column;
  padding: 24px;
  // padding-bottom: 96px;
  margin-top: 48px;
  // margin-bottom: 128px;
}

.drawerFooter {
  position: absolute;
  z-index: 1000;
  bottom: 0;
  left: 0;
  display: flex;
  width: 100%;
  height: 64px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border-top: 1px solid #e5e6ebff;
  background: white;
}

.titleTip {
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

.baseInfo {
  display: flex;
  flex-direction: column;
  padding-bottom: 32px;
  // border-bottom: 1px dashed #e5e6eb;
  margin-top: 32px;
  margin-bottom: 23px;
}

::v-deep .bill-open-view .el-descriptions__title {
  font-weight: bold;
}

::v-deep .bill-open-view .el-table {
  border: 1px solid #e5e6eb;
  border-bottom: none;
  color: #1d2129;
}

::v-deep .info-table .el-table .el-table__empty-block {
  min-height: 200px;
}
</style>
