<template>
  <div>
    <el-form
      ref="elForm"
      class="el-from el-form1642496908123"
      :model="searchFormData"
      :rules="formRules"
      size="small"
      label-width="100px"
      label-position="top"
      style="padding-top: 60px"
    >
      <el-row>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label-width="100px" class="el-input1642496908124" label="商户号" prop="huifu_id">
            <el-input v-model="searchFormData.huifu_id" clearable placeholder="请输入商户号"> </el-input>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label-width="100px" class="el-input1642496908124" label="商户名称" prop="huifu_name">
            <el-input v-model="searchFormData.huifu_name" clearable placeholder="请输入商户名称"> </el-input>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label-width="100px" class="el-input1642496908124" label="支付方式" prop="pay_console_type_list">
            <el-select
              v-model="searchFormData.pay_console_type_list"
              placeholder="请选择支付方式"
              :style="{ width: '100%' }"
              multiple
              clearable
              @change="handleSelectChange"
            >
              <!-- 添加全选选项 -->
              <!-- <el-option key="all" :label="'全部'" :value="'all'"></el-option> -->
              <el-option
                v-for="(item, index) in payTypeList"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <!-- <el-col>
          <el-form-item label-width="100px" class="el-input1642496908124" label="是否参与分润">
            <el-select v-model="searchFormData.trans_major_category" placeholder="请选择" :style="{ width: '100%' }">
              <el-option label="全部" value=""></el-option>
              <el-option label="消费" value="1"></el-option>
              <el-option label="退款" value="2"></el-option>
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label-width="100px" class="el-input1642496908124" label="汇总周期">
            <el-select v-model="subType" placeholder="请选择" :style="{ width: '100%' }">
              <el-option label="月汇总" value="month"></el-option>
              <el-option label="日汇总" value="day"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="subType === 'month'" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="分润归属月份" prop="monthRange">
            <el-date-picker
              v-model="searchFormData.monthRange"
              type="monthrange"
              range-separator="至"
              start-placeholder="开始月份"
              end-placeholder="结束月份"
              size="small"
              :clearable="true"
              value-format="yyyyMM"
              :picker-options="pickerOptions"
              style="width: 100%"
              @change="datePickerChange"
            />
          </el-form-item>
        </el-col>
        <el-col v-if="subType === 'day'" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="分润归属日期" prop="dateRange">
            <el-date-picker
              v-model="searchFormData.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              size="small"
              :clearable="true"
              value-format="yyyyMMdd"
              :picker-options="pickerOptionsFree"
              style="width: 100%"
              @change="datePickerChange"
            />
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <div class="col-but">
            <el-button type="default" size="small" class="el-button1642555625017" @click="resetSearchForm">
              重置
            </el-button>
            <el-button type="primary" size="small" class="el-button1642555625018" @click="handleSearch">
              查询
            </el-button>
          </div>
        </el-col>
      </el-row>
    </el-form>
    <!-- 财务概览（展开状态） -->
    <div class="row align-items-center justify-content-start">
      <el-row :gutter="20">
        <!-- 应发总分润 -->
        <el-col :span="6" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-card class="detail-card">
            <div class="card-header">应发总分润（元）</div>
            <div class="card-content">{{ totalProfitData.total_sib_des_amt }}</div>
          </el-card>
        </el-col>

        <!-- 参与分润的交易 -->
        <el-col :span="6" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-card class="detail-card">
            <div class="card-header">参与分润的交易</div>
            <div class="card-content">
              <div style="margin-right: 16px">金额（元）：{{ totalProfitData.total_profit_amt }}</div>
              <div>笔数：{{ totalProfitData.total_profit_count }}</div>
            </div>
          </el-card>
        </el-col>

        <!-- 参与分润的退款交易 -->
        <el-col :span="6" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-card class="detail-card">
            <div class="card-header">参与分润的退款交易</div>
            <div class="card-content">
              <div style="margin-right: 16px">金额（元）：{{ totalProfitData.total_profit_amt_ref }}</div>
              <div>笔数：{{ totalProfitData.total_profit_count_ref }}</div>
            </div>
          </el-card>
        </el-col>

        <!-- 展开后的附加信息 -->
        <!-- 动态控制展开的内容 -->
        <template v-if="isExpanded">
          <!-- 不参与分润的交易 -->
          <el-col :span="6" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
            <el-card class="detail-card">
              <div class="card-header">不参与分润的交易</div>
              <div class="card-content">
                <div style="margin-right: 16px">金额（元）：{{ totalProfitData.total_unprofit_amt }}</div>
                <div>笔数：{{ totalProfitData.total_unProfit_count }}</div>
              </div>
            </el-card>
          </el-col>
          <!-- 不参与分润的退款交易 -->
          <el-col :span="6" class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
            <el-card class="detail-card">
              <div class="card-header">不参与分润的退款交易</div>
              <div class="card-content">
                <div style="margin-right: 16px">金额（元）：{{ totalProfitData.total_unProfit_amt_ref }}</div>
                <div>笔数：{{ totalProfitData.total_unprofit_count_ref }}</div>
              </div>
            </el-card>
          </el-col>
        </template>
      </el-row>
      <!-- 展开/收起按钮 -->
      <div class="toggle-btn">
        <el-button type="text" @click="toggleDetails">
          {{ isExpanded ? '收起' : '展开' }}
          <i :class="isExpanded ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
        </el-button>
      </div>
    </div>

    <div class="row align-items-center justify-content-start">
      <div class="col">
        <h3 class="h31642555625024">分润查询列表</h3>
      </div>
      <div
        v-loading="downloadGatherLoading"
        class="col-auto loading-btn"
        element-loading-spinner="el-icon-loading"
        style="margin-right: 20px"
      >
        <el-button type="primary" size="small" plain @click="goDownloadGather"> 导出汇总文件 </el-button>
      </div>
      <div v-loading="downloadDetailLoading" class="col-auto loading-btn" element-loading-spinner="el-icon-loading">
        <el-button type="primary" size="small" plain @click="goDownloadDetail"> 导出明细文件 </el-button>
      </div>
    </div>
    <div class="table-box">
      <el-table
        ref="table1642555625019"
        v-loading="tableLoading"
        highlight-current-row
        :fit="true"
        :header-cell-style="{ backgroundColor: '#F7F8FA', color: '#1D2129', fontWeight: 400 }"
        :data="tableData"
        @selection-change="handleSelectionChange"
      >
        <normal-empty slot="empty"></normal-empty>
        <!-- 复选框列 -->
        <el-table-column type="selection" width="55" />
        <el-table-column type="index" width="50" label="序号"></el-table-column>
        <template v-if="subType === 'month'">
          <el-table-column prop="sib_month" label="分润归属月份" width="120" align="center" />
        </template>
        <template v-if="subType === 'day'">
          <el-table-column prop="sib_date" label="分润归属日期" width="120" align="center" />
        </template>
        <el-table-column prop="channel_id" label="分润方ID" />
        <el-table-column prop="channel_name" label="分润方名称" width="100" />
        <el-table-column prop="huifu_id" label="商户客户号" width="100" />
        <el-table-column prop="huifu_name" label="商户注册名称" width="120" />
        <el-table-column prop="huifu_name_short" label="商户简称" width="100" />
        <el-table-column prop="console_pay_type" label="支付方式" />
        <el-table-column
          :prop="level !== '1' ? 'agent_sib_total_amt' : 'sib_total_amt'"
          label="总分润(元)"
          width="100"
          align="center"
        />
        <el-table-column
          :prop="level !== '1' ? 'agent1_des_amt' : 'sib_des_amt'"
          label="应发总分润(元)"
          width="120"
          align="center"
        />
        <template v-if="subType === 'day' && isOpenSettleDay === 'Y'">
          <el-table-column
            :formatter="formatterSettleFlag"
            prop="day_settle_flag"
            label="日结分润状态"
            width="120"
            align="center"
          />
          <!-- <el-table-column prop="day_settle_formula" label="日结分润比例" width="120" align="center" /> -->
        </template>
        <template v-if="level == '1'">
          <el-table-column prop="agent_id" label="一级代理商客户号" width="140" />
          <el-table-column prop="agent_name" label="一级代理商名称" width="140" />
        </template>
        <el-table-column prop="profit_amt" label="参与分润的交易金额" width="160" align="center" />
        <el-table-column prop="profit_count" label="参与分润的交易笔数" width="160" align="center" />
        <el-table-column prop="profit_amt_ref" label="参与分润的退款交易金额" width="180" align="center" />
        <el-table-column prop="profit_count_ref" label="参与分润的退款交易笔数" width="180" align="center" />
        <el-table-column prop="unprofit_amt" label="不参与分润的交易金额" width="160" align="center" />
        <el-table-column prop="unprofit_count" label="不参与分润的交易笔数" width="160" align="center" />
        <el-table-column prop="unprofit_amt_ref" label="不参与分润的退款交易金额" width="190" align="center" />
        <el-table-column prop="unprofit_count_ref" label="不参与分润的退款交易笔数" width="190" align="center" />
      </el-table>
      <el-pagination
        :page-size.sync="pageData.page_size"
        :page-sizes="[10, 50, 100, 200]"
        :current-page.sync="pageData.page_num"
        :total="pageTotal"
        style="margin-top: 24px; text-align: right"
        @size-change="onSearch"
        @current-change="onSearch"
      >
      </el-pagination>
    </div>
    <download-notify :token-no="downloadNotify.token_no" :file-name="downloadNotify.file_name" />
  </div>
</template>

<script>
import { payConsoleTypeList, queryMerProfitInfos, downloadGatherReport, downloadReportDetail } from '@/api/bff/profit';
import DownloadNotify from '@/components/DownloadNotify/index.vue';
// import { mapGetters } from 'vuex';
export default {
  components: { DownloadNotify },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      subType: 'month',
      level: '',
      isExpanded: false, // 默认收起状态
      selectedRows: [], // 存储选中行数据
      payTypeList: [],
      // 导出按钮loading
      downloadGatherLoading: false,
      downloadDetailLoading: false,
      // 下载组件数据
      downloadNotify: {
        token_no: '',
        file_name: '',
      },
      // 查询条件表单
      searchFormData: {
        huifu_id: '',
        huifu_name: '',
        include_flag: 'N',
        monthRange: [],
        dateRange: [],
        pay_console_type_list: [],
      },
      formRules: {
        monthRange: [{ required: true, message: '请选择分润归属月份范围', trigger: ['blur', 'change'] }],
        dateRange: [{ required: true, message: '请选择分润归属日期范围', trigger: ['blur', 'change'] }],
      },
      //第一次选中的时间
      pickerMinDate: '',
      pickerMinDateFree: '',
      pickerOptions: {
        onPick: ({ minDate, maxDate }) => {
          // 记录第一次选择的日期（仅当选择开始月份时）
          if (minDate && !maxDate) {
            this.pickerMinDate = new Date(minDate).getTime();
          }
        },
        disabledDate: (time) => {
          const selectedDate = this.$moment(time);
          const today = this.$moment().endOf('month'); // 当前月结束时间

          // 1. 禁止选择当前月之后的月份
          if (selectedDate.isAfter(today, 'month')) {
            return true;
          }

          // 2. 如果已选择开始月份，限制跨度不超过6个月
          if (this.pickerMinDate) {
            const startDate = this.$moment(this.pickerMinDate);
            const minDate = startDate.clone().subtract(5, 'months');
            const maxDate = startDate.clone().add(5, 'months');

            // 超出6个月范围或超过当前月的禁用
            return (
              selectedDate.isBefore(minDate, 'month') ||
              selectedDate.isAfter(maxDate, 'month') ||
              selectedDate.isAfter(today, 'month')
            );
          }

          // 3. 默认情况下只禁用当前月之后的月份
          return selectedDate.isAfter(today, 'month');
        },
      },
      pickerOptionsFree: {
        onPick: ({ minDate, maxDate }) => {
          // 记录第一次选择的日期（仅当选择开始月份时）
          if (minDate && !maxDate) {
            this.pickerMinDateFree = new Date(minDate).getTime();
          }
        },
        disabledDate: (time) => {
          const selectedDate = this.$moment(time);
          const today = this.$moment().endOf('day'); // 当前月结束时间

          // 1. 禁止选择当前月之后的月份
          if (selectedDate.isAfter(today, 'day')) {
            return true;
          }

          // 2. 如果已选择开始月份，限制跨度不超过1个月
          if (this.pickerMinDateFree) {
            const startDate = this.$moment(this.pickerMinDateFree);
            const minDate = startDate.clone().subtract(30, 'days');
            const maxDate = startDate.clone().add(30, 'days');

            // 超出6个月范围或超过当前月的禁用
            return (
              selectedDate.isBefore(minDate, 'day') ||
              selectedDate.isAfter(maxDate, 'day') ||
              selectedDate.isAfter(today, 'day')
            );
          }

          // 3. 默认情况下只禁用当前月之后的月份
          return selectedDate.isAfter(today, 'day');
        },
      },
      tableData: [],
      // 分页数据
      pageData: {
        page_num: 1,
        page_size: 10,
      },
      // 总条数
      pageTotal: 0,
      // 查询列表请求数据
      reqSearchData: {},
      // 查询loading加载
      tableLoading: false,
      totalProfitData: {},
      fileIdList: [],
      isOpenSettleDay: 'N',
    };
  },
  computed: {
    // ...mapGetters(['products', 'channel_huifu_id']),
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
  },
  watch: {},
  mounted() {
    this.getPayTypeList();
  },
  methods: {
    /**
     * 格式化日结分润状态
     * @param {object[]|null} row
     * @return {void}
     */
    formatterSettleFlag(row) {
      const { day_settle_flag } = row;
      return day_settle_flag === 'Y' ? '打开' : '关闭';
    },
    /**
     * 支付方式选择变化事件
     * @param {object[]|null} value 日期
     * @return {void}
     */
    handleSelectChange(selectedValues) {
      const allValue = 'all';

      // 判断是否选中全选
      if (selectedValues.includes(allValue)) {
        // 更新选中值为全选数组
        this.searchFormData.pay_console_type_list = ['all'];
      }
      // 如果取消全选，保持原数组不变（用户手动操作）
    },
    //查询支付方式
    async getPayTypeList() {
      const data = await payConsoleTypeList({});
      this.payTypeList =
        Object.entries(data.data.result_list).map(([value, label]) => ({
          label,
          value,
        })) || [];
    },
    /**
     * 分账起止时间改变
     * @param {object[]|null} value 日期
     * @return {void}
     */
    toggleDetails() {
      this.isExpanded = !this.isExpanded;
    },
    //
    /**
     * 复选框选择变化事件
     * @param {object[]|null} value 日期
     * @return {void}
     */
    handleSelectionChange(rows) {
      this.selectedRows = rows.map((ele) => {
        return ele.id;
      });
      this.fileIdList = rows.map((ele) => {
        return ele.detail_file_id;
      });
    },
    /**
     * 分账起止时间改变
     * @param {object[]|null} value 日期
     * @return {void}
     */
    datePickerChange(value) {
      // 当清空时，第一次选中的时间初始化
      if (!value) {
        this.pickerMinDate = '';
        this.pickerMinDateFree = '';
      }
    },
    // 重制搜索条件
    resetSearchForm() {
      this.searchFormData = {
        huifu_id: '',
        huifu_name: '',
        include_sub: 'N',
        monthRange: [],
        dateRange: [],
        pay_console_type_list: [],
      };
      this.pickerMinDate = '';
      this.pickerMinDateFree = '';
      this.pageData = { page_num: 1, page_size: 10 };
    },
    //搜索事件
    handleSearch() {
      this.pageData.page_num = 1;
      this.onSearch();
    },
    // 分页查询列表
    async onSearch() {
      let flag = false;
      this.$refs.elForm.validate((valid) => {
        // 表单校验通过
        flag = valid;
      });
      //校验不通过
      if (!flag) {
        return;
      }
      const searchData = this.searchData();
      try {
        this.tableLoading = true;
        const { data } = await queryMerProfitInfos(searchData);
        this.tableLoading = false;
        this.pageTotal = Number(data.total);
        this.tableData = this.subType === 'month' ? data.mer_month_sib_list || [] : data.mer_day_sib_list || [];
        this.totalProfitData = data.total_profit_data || {};
        this.isOpenSettleDay = data.is_open_settle_day;
        this.level = data.level;
      } catch {
        this.tableLoading = false;
      }
    },
    // eslint-disable-next-line @fone/func-annotation
    searchData() {
      const formData = { ...this.searchFormData, ...this.pageData };
      const { monthRange, dateRange } = this.searchFormData;
      const result = {
        ...formData,
        qry_type: this.subType === 'month' ? 'M' : 'D',
        start_date: dateRange[0] ? dateRange[0] : '',
        end_date: dateRange[1] ? dateRange[1] : '',
        start_month: monthRange[0] ? monthRange[0] : '',
        end_month: monthRange[1] ? monthRange[1] : '',
      };
      return result;
    },
    // 导出表格
    async goDownloadGather() {
      // 如果列表为空
      if (this.selectedRows.length === 0) {
        let flag = false;
        this.$refs.elForm.validate((valid) => {
          // 表单校验通过
          flag = valid;
        });
        //校验不通过
        if (!flag) {
          return;
        }
      }
      this.downloadGatherLoading = true;
      const searchData = this.searchData();
      try {
        const { data } = await downloadGatherReport({
          ...searchData,
          ids: this.selectedRows,
          cust_type: 'M',
        });
        this.downloadNotify.token_no = data.token_no;
        this.downloadGatherLoading = false;
      } catch (error) {
        this.downloadGatherLoading = false;
      }
    },
    // 导出表格
    async goDownloadDetail() {
      // 如果列表为空
      if (this.fileIdList.length === 0) {
        this.$message({ message: '请选择至少一条数据', type: 'warning' });
        return;
      }
      this.downloadDetailLoading = true;
      const searchData = {
        file_id_list: this.fileIdList,
      };
      try {
        const { data } = await downloadReportDetail(searchData);
        this.downloadNotify.token_no = data.token_no;
        this.downloadDetailLoading = false;
      } catch (error) {
        this.downloadDetailLoading = false;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
@import "../../src/styles/revenueHead/head-list.scss";
@import "../../src/styles/revenueHead/comm.scss";

::v-deep .el-form-item__content {
  height: 36px;
}

::v-deep .el-card__body {
  padding-right: 0;
  padding-left: 0;
}

::v-deep .loading-btn {
  .el-loading-mask {
    .el-loading-spinner {
      margin-top: -7px;
    }
  }
}

.card-header {
  margin-bottom: 8px;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  opacity: 1;
  text-align: left;
}

.card-content {
  display: flex;
  flex-direction: row;
  color: #1d2129;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  opacity: 1;
  text-align: left;
}

.detail-card {
  border: none;
  box-shadow: none;
}

.toggle-btn {
  display: flex;
  justify-content: center;
  color: #0d6eff;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  opacity: 1;
  text-align: left;
}
</style>
