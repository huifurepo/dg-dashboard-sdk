<template>
  <div class="container">
    <el-form
      ref="form"
      :rules="customize_flag !== '1' ? rules : rules2"
      :model="form"
      label-width="100px"
      size="small"
      class="table-filter"
      label-position="top"
    >
      <el-row>
        <el-col v-if="$checkPermissionsAuthWithoutConfig">
          <el-form-item label="通道类型" prop="actual_pay_channel">
            <el-select v-model="form.actual_pay_channel" placeholder="请选择通道类型" size="small">
              <el-option v-if="$checkPermissionsAuthWithoutConfig" label="合利宝" value="2" />
              <el-option label="" value="0" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="$checkPermissionsAuthWithoutConfig">
          <div class="classify">
            <span>服务商商户号</span>
            <span>
              <el-checkbox v-model="form.is_include_sub" size="small" true-label="Y" false-label="N">
                是否包含下级服务商
              </el-checkbox>
            </span>
          </div>
          <el-form-item label="" size="small">
            <el-input
              v-model.trim="form.bagent_id"
              placeholder="请输入服务商商户号"
              size="small"
              clearable
              @input="changeLoadProdEvent"
            />
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item v-if="customize_flag === '1'" label="客户号" prop="mer_val">
            <el-input
              v-model.trim="form.mer_val"
              placeholder="请输入客户号"
              size="small"
              clearable
              @input="changeLoadProdEvent"
            ></el-input>
          </el-form-item>
          <el-form-item v-else>
            <el-autocomplete
              v-model="form.mer_val"
              class="input-with-select"
              :fetch-suggestions="merSearch_"
              placeholder="请输入内容"
              :trigger-on-focus="false"
              style="width: 100%"
              @select="merSelect"
            >
              <el-select
                slot="prepend"
                v-model="form.mer_select"
                style="width: 130px"
                placeholder="请选择"
                @change="merTypeSelectChange"
              >
                <el-option label="客户注册名称" value="1"></el-option>
                <el-option label="客户号" value="2"></el-option>
              </el-select>
            </el-autocomplete>
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item label="所属产品" prop="product_id">
            <el-select v-model="form.product_id" placeholder="请选择所属产品" size="small" filterable>
              <el-option label="请选择" value="" default :disabled="isDisabled"></el-option>
              <el-option
                v-for="(product, index) in products"
                :key="index"
                :label="product.product_name"
                :value="product.product_id"
              >
                <span style="float: left">{{ product.product_name }}</span>
                <span style="color: #8492a6; float: right; font-size: 13px">{{ product.product_id }}</span>
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item label="结算类型" prop="settle_type">
            <el-select v-model="form.settle_type" placeholder="请选择结算类型" size="small">
              <el-option label="全部" value="" />
              <el-option label="结算" value="0" />
              <el-option label="取现" value="2" />
              <el-option label="TS结算" value="1" />
              <el-option label="代发" value="3" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item label="结算时间" prop="date_range">
            <el-date-picker
              v-model="form.date_range"
              type="daterange"
              :picker-options="pickerOptions"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              size="small"
            />
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item label="客户类型" prop="customer_scope">
            <el-select v-model="form.customer_scope" size="small">
              <el-option v-if="$checkPermissionsAuthWithoutConfig" label="全部" value="ALL" />
              <el-option label="商户" value="CUST" />
              <el-option v-if="$checkPermissionsAuthWithoutConfig" label="用户" value="USER" />
              <el-option v-if="$checkPermissionsAuthWithoutConfig" label="服务商" value="CHANNEL" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item label="结算流水号" prop="ord_id">
            <el-input v-model="form.ord_id" placeholder="" style="width: 100%" size="small" />
          </el-form-item>
        </el-col>

        <!-- 新增查询条件 -->
        <el-col>
          <el-form-item label="结算金额" prop="min_trans_amt">
            <div class="join-input">
              <el-input
                v-model="form.min_trans_amt"
                placeholder="请输入金额"
                style="width: 45%"
                clearable
                maxlength="20"
                :rules="rules.min_trans_amt"
              />
              <div class="input-center">-</div>
              <el-input
                v-model="form.max_trans_amt"
                placeholder="请输入金额"
                style="width: 45%"
                clearable
                maxlength="20"
              />
              <div class="input-unit">元</div>
            </div>
          </el-form-item>
        </el-col>
        <el-col>
          <el-form-item label="人工处理状态" prop="exchange_type">
            <el-select v-model="form.exchange_type" placeholder="请选择人工处理状态">
              <el-option label="全部" value=""></el-option>
              <el-option v-for="(label, value) in exchangeTypeMap" :key="value" :label="label" :value="value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="$checkPermissionsAuthWithoutConfig">
          <el-form-item label="出金前置业务类型" prop="patch_type">
            <el-select v-model="form.patch_type" placeholder="请选择出金前置业务类型">
              <el-option label="全部" value=""></el-option>
              <el-option v-for="(label, value) in patchTypeMap" :key="value" :label="label" :value="value" />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col>
          <el-form-item>
            <el-button type="primary" size="small" icon="el-icon-search" @click="onSubmit('N')">查询</el-button>
            <el-button
              v-if="customize_flag !== '1' && $checkPermissionsAuthWithoutConfig"
              type="primary"
              plain
              size="small"
              @click="onSubmit('Y')"
            >
              下载
            </el-button>
            <el-button type="primary" size="small" @click="showCustomColumn">配置表头</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="table-box">
      <el-table :data="table_data" style="width: 100%" highlight-current-row fit>
        <el-table-column fixed type="index" :index="table_index" label="序号" />

        <el-table-column
          v-if="showOrHide('huifu_id')"
          prop="huifu_id"
          show-overflow-tooltip
          label="客户号"
          width="170"
        />
        <el-table-column
          v-if="showOrHide('huifu_name')"
          prop="huifu_name"
          show-overflow-tooltip
          label="客户注册名称"
          width="220"
        />
        <!-- <el-table-column prop="mer_short_name" show-overflow-tooltip label="商户简称" width="200" /> -->
        <el-table-column v-if="showOrHide('nature_name')" prop="nature_name" show-overflow-tooltip label="客户类型" />
        <el-table-column v-if="showOrHide('product_name')" prop="product_name" show-overflow-tooltip label="产品名称" />
        <el-table-column v-if="showOrHide('channel_id')" prop="channel_id" show-overflow-tooltip label="渠道商号" />
        <el-table-column v-if="showOrHide('channel_name')" prop="channel_name" show-overflow-tooltip label="渠道商名" />
        <el-table-column
          v-if="showOrHide('settle_cycle')"
          :formatter="formatSettleCycle"
          prop="settle_cycle"
          show-overflow-tooltip
          label="结算模式"
          width="80"
        />
        <el-table-column
          v-if="showOrHide('trans_amt')"
          :formatter="formatAmt"
          prop="trans_amt"
          show-overflow-tooltip
          label="结算金额"
          width="120"
        >
          <template slot="header">
            <span>结算金额</span>
            <el-tooltip
              class="item"
              effect="dark"
              content="结算金额=实际结算金额-结算手续费（可能出现负值)"
              placement="top-start"
            >
              <i class="el-icon-warning"></i>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column
          v-if="showOrHide('fee_amt')"
          :formatter="formatAmt"
          prop="fee_amt"
          show-overflow-tooltip
          label="结算手续费"
          width="120"
        />
        <el-table-column
          v-if="showOrHide('d0_settle_amt')"
          :formatter="formatD0Amt"
          prop="d0_settle_amt"
          show-overflow-tooltip
          label="在途资金"
          width="100"
        />
        <el-table-column
          v-if="showOrHide('d0_fee_amt')"
          :formatter="formatD0Amt"
          prop="d0_fee_amt"
          show-overflow-tooltip
          label="在途资金手续费"
          width="120"
        />
        <el-table-column
          v-if="showOrHide('trans_date')"
          prop="trans_date"
          show-overflow-tooltip
          label="结算日期"
          width="100"
        />
        <el-table-column
          v-if="showOrHide('bank_name')"
          prop="bank_name"
          show-overflow-tooltip
          label="银行名称"
          width="250"
        />
        <el-table-column
          v-if="showOrHide('settle_type')"
          :formatter="formatSettleType"
          prop="settle_type"
          show-overflow-tooltip
          label="结算类型"
          width="100"
        />
        <el-table-column v-if="showOrHide('area')" prop="area" show-overflow-tooltip label="区域" width="200" />
        <el-table-column
          v-if="showOrHide('card_no')"
          prop="card_no"
          show-overflow-tooltip
          label="银行账号"
          width="180"
        />
        <el-table-column
          v-if="showOrHide('card_name')"
          prop="card_name"
          show-overflow-tooltip
          label="账户名称"
          width="220"
        />
        <el-table-column
          v-if="showOrHide('trans_stat')"
          :formatter="formatTransStat"
          prop="trans_stat"
          show-overflow-tooltip
          label="结算状态"
          width="120"
        />
        <el-table-column
          v-if="showOrHide('channel_stat_code')"
          :formatter="formatTransStat"
          prop="channel_stat_code"
          show-overflow-tooltip
          label="银行结算状态"
          min-width="120"
        />
        <el-table-column
          v-if="showOrHide('re_exchange')"
          :formatter="formatReExchange"
          prop="re_exchange"
          show-overflow-tooltip
          label="人工处理状态"
          min-width="120"
        />
        <el-table-column
          v-if="showOrHide('fail_reason')"
          prop="fail_reason"
          show-overflow-tooltip
          label="失败原因"
          min-width="200"
        />
        <el-table-column
          v-if="showOrHide('ord_id')"
          prop="ord_id"
          show-overflow-tooltip
          label="结算流水"
          min-width="200"
        />
        <el-table-column
          v-if="showOrHide('org_ord_id')"
          prop="org_ord_id"
          show-overflow-tooltip
          label="原结算流水"
          min-width="200"
        />
        <el-table-column
          v-if="showOrHide('settle_batch_no')"
          prop="settle_batch_no"
          show-overflow-tooltip
          label="结算批次号"
          min-width="200"
          :formatter="formatSettleBatchNo"
        />
        <el-table-column
          v-if="showOrHide('patch_type') && $checkPermissionsAuthWithoutConfig"
          prop="patch_type"
          show-overflow-tooltip
          label="出金前置业务类型"
          min-width="200"
          :formatter="formatPatchType"
        />
        <el-table-column
          v-if="showOrHide('book_settle') && !$checkPermissionsAuthWithoutConfig"
          prop="book_settle"
          show-overflow-tooltip
          label="是否电子簿记结算"
          min-width="120"
        />
        <el-table-column
          v-if="showOrHide('book_settle_id') && !$checkPermissionsAuthWithoutConfig"
          prop="book_settle_id"
          show-overflow-tooltip
          label="电子簿记号"
          min-width="120"
        />
        <el-table-column label="操作" width="60px" fixed="right">
          <template slot-scope="{ row }">
            <p v-if="isShowDetailBtn(row)" class="oper-btn-box">
              <el-button type="text" size="mini" @click="showReSendDetail(row)">重发明细</el-button>
            </p>
          </template>
        </el-table-column>
      </el-table>
      <br />
      <el-pagination
        :current-page.sync="pagination_data.page_num"
        :total="pagination_data.total_count"
        :page-size.sync="pagination_data.page_size"
        @prev-click="handlePageNum"
        @next-click="handlePageNum"
        @size-change="handleSizeChange"
        @current-change="handlePageNum"
      />
    </div>

    <!-- 配置表头展示项弹窗 -->
    <CustomColumn
      v-if="showCustomColumnFlag"
      :key-name="customColumnKeyName"
      :selected-column.sync="selectedColumn"
      :column-list="allColumn"
      :default-selected-column="defaultSelectedColumn"
      @closeDialog="showCustomColumnFlag = false"
    />
    <DownloadNotify :token-no="downloadNotify.token_no" :file-name="downloadNotify.file_name" />
    <!-- 重发详情弹窗 -->
    <el-dialog title="重发详情" :visible.sync="showReSendSettleDetail" width="1032px">
      <el-container v-loading="reSendSettleDetailDialogLoading">
        <ReSendSettleDetail :re-send-settle-detail="reSendSettleDetail" />
      </el-container>
    </el-dialog>
  </div>
</template>

<script>
/* eslint-disable @fone/if-annotation */
import { downloadSettleList, querySettleList } from '@/api/bff/transBff';
import { queryReSendSettleShareInfo } from '@/api/bff/trans';
import { product_short_list, queryMerByLikeSettle } from '@/api/settleQuery/business';
import { query_mer_product_list } from '@/api/toptransapi/toptrans';
import CustomColumn from '@/components/settleCustomColumn/index.vue';
import DownloadNotify from '@/components/DownloadNotify/index.vue';
import { cutOutNum, formatDateYYYYMMDD, isListNotEmpty } from '@/utils/comm';
import ReSendSettleDetail from './components/ReSendSettleDetail/index.vue';
// import { mapGetters } from 'vuex';
import { TRADE_SETTLE_TYPE_LIST_ENUMS, getEnumsLabel } from '@/utils/translate-code';
import { exchangeTypeMap, patchTypeMap } from '@/utils/settleEnum.js';
export default {
  name: 'HSettleQuery',
  components: { CustomColumn, DownloadNotify, ReSendSettleDetail },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      exchangeTypeMap,
      patchTypeMap,
      pickerOptions: {
        onPick: ({ maxDate, minDate }) => {
          this.curDate = minDate.getTime();
          if (maxDate) {
            this.curDate = '';
          }
        },
        // eslint-disable-next-line consistent-return
        disabledDate: (time) => {
          if (this.curDate) {
            const one = 31 * 24 * 3600 * 1000;
            const minTime = this.curDate - one;
            const maxTime = this.curDate + one;
            return time.getTime() < minTime || time.getTime() > maxTime;
          }
          return false;
        },
        shortcuts: [
          {
            text: '昨天',
            onClick(picker) {
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 1);
              picker.$emit('pick', [start, start]);
            },
          },
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            },
          },
          {
            text: '最近一月',
            onClick(picker) {
              const end = new Date();
              // eslint-disable-next-line @fone/duplicate
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            },
          },
        ],
      },
      table_index: 1,
      products: [],
      pagination_data: {
        page_size: 20,
        page_num: 1,
        total_count: 0,
      },
      reSendSettleDetail: {}, // 结算详情数据
      showReSendSettleDetail: false, // 重发详情弹窗显示状态
      reSendSettleDetailDialogLoading: false,
      form: {
        bagent_id: '',
        is_include_sub: 'N',
        mer_val: '',
        mer_select: '2', //默认商户号
        actual_pay_channel: '0',
        huifu_id: '',
        product_id: '',
        settle_type: '', //结算类型，默认全部
        customer_scope: 'CUST', // 客户类型，默认商户
        date_range: [new Date().getTime(), new Date().getTime()],
        ord_id: '', // 结算流水号
        min_trans_amt: '',
        max_trans_amt: '',
        exchange_type: '',
        patch_type: '',
      },
      table_data: [],
      rules: {
        actual_pay_channel: [{ required: true, message: '请选者通道类型', trigger: 'change' }],
        product_id: [{ required: true, message: '请选择所属产品', trigger: 'change' }],
        customer_scope: [{ required: true, message: '请选择客户类型', trigger: 'change' }],
        min_trans_amt: [{ validator: this.minMoneyLimitValidator, trigger: ['blur', 'change'] }],
        mer_val: [{ required: true, message: '请输入客户号', trigger: 'blur' }],
      },
      rules2: {
        actual_pay_channel: [{ required: true, message: '请选者通道类型', trigger: 'change' }],
        product_id: [{ required: true, message: '请选择所属产品', trigger: 'change' }],
        customer_scope: [{ required: true, message: '请选择客户类型', trigger: 'change' }],
        mer_val: [{ required: true, message: '请输入客户号', trigger: 'blur' }],
      },
      isDisabled: false, // 所属产品禁用状态
      showCustomColumnFlag: false, // 配置表头展示项弹窗显示状态
      customColumnKeyName: 'operation_settle_list_ck', // 表头字段存储key
      selectedColumn: [], // 表头选中集合
      allColumn: [], // 表头所有集合
      //禁止选择的列，默认选中不可取消
      defaultSelectedColumn: [
        'product_name', //产品名称
        'channel_id', //渠道商号
        'channel_name', //渠道商名
        'bank_name', //银行名称
      ],
      // 所有表头数据
      columnEnum: {
        huifu_id: '客户号',
        huifu_name: '客户注册名称',
        nature_name: '客户类型',
        product_name: '产品名称',
        channel_id: '渠道商号',
        channel_name: '渠道商名',
        settle_cycle: '结算模式',
        trans_amt: '结算金额',
        fee_amt: '结算手续费',
        d0_settle_amt: '在途资金',
        d0_fee_amt: '在途资金手续费',
        trans_date: '结算日期',
        bank_name: '银行名称',
        settle_type: '结算类型',
        area: '区域',
        card_no: '银行账号',
        card_name: '账户名称',
        trans_stat: '结算状态',
        channel_stat_code: '银行结算状态',
        re_exchange: '人工处理状态',
        fail_reason: '失败原因',
        ord_id: '结算流水',
        org_ord_id: '原结算流水',
        settle_batch_no: '结算批次号',
        patch_type: '出金前置业务类型',
      },
      downloadNotify: {
        token_no: '', //接口返回的文件-token_no
        file_name: '', //接口返回的文件-file_name
      },
    };
  },
  computed: {
    // ...mapGetters(['customize_flag']),
    customize_flag() {
      return this.$hfStore.getters.customize_flag;
    },
  },
  created: function () {
    //查询产品
    product_short_list({}).then((response) => {
      const newdata = response.product_list;
      if (isListNotEmpty(newdata)) {
        this.products = newdata;
        // 所属产品默认带出唯一值
        if (this.products?.length === 1) {
          this.form.product_id = this.products[0].product_id;
          this.isDisabled = true;
        }
      }
    });
    // 表头显示数据集合
    const columnData = localStorage.getItem(this.customColumnKeyName);
    if (columnData) {
      this.selectedColumn = JSON.parse(columnData);
    }
  },
  methods: {
    /**
     * 金额下限校验
     */
    minMoneyLimitValidator(rule, value, callback) {
      const { max_trans_amt } = this.form;
      const moneyReg = /^\d{1,14}(\.\d{1,2})?$/;
      // 有值
      if ((value && !moneyReg.test(value)) || (max_trans_amt && !moneyReg.test(max_trans_amt))) {
        callback('金额小数点前不超过14位，小数点后不超过2位'); // 校验不通过
      } else {
        callback(); // 校验通过
      }
    },
    /* 根据商户号查询所属产品 */
    changeLoadProdEvent(val) {
      if (val) {
        query_mer_product_list({
          huifu_id: val,
        })
          .then((response) => {
            if (isListNotEmpty(response.product_list)) {
              const productList = response.product_list || [];
              this.form.product_id = productList[0]?.product_id;
            } else {
              this.form.product_id = '';
            }
          })
          .catch(() => {
            this.form.product_id = '';
          });
      }
    },
    // eslint-disable-next-line @fone/func-annotation
    merSelect(val) {
      this.form.huifu_id = val.huifu_id;
    },
    // eslint-disable-next-line @fone/func-annotation
    merTypeSelectChange() {
      this.form.mer_val = '';
      this.form.huifu_id = '';
    },
    // eslint-disable-next-line @fone/func-annotation
    merSearch_(queryString, callback) {
      if (!this.form.product_id && this.form.mer_select === '1') {
        this.$message({
          message: '请先选择产品',
          type: 'warning',
        });
        return;
      }
      if (!queryString) {
        callback([]);
        return;
      }
      if (this.form.mer_select === '1') {
        queryMerByLikeSettle({
          product_id: this.form.product_id,
          name: queryString,
          name_type: '01',
          page_limtit: '100',
        }).then((response) => {
          var results = [];
          if (isListNotEmpty(response.result)) {
            response.result.forEach((item) => {
              let name = item.short_name;
              if (!name) {
                name = item.mer_name;
              }
              results.push({
                value: name + ' | ' + item.huifu_id,
                huifu_id: item.huifu_id,
              });
            });
          }
          // 调用 callback 返回建议列表的数据
          callback(results);
        });
      } else {
        this.changeLoadProdEvent(queryString);
        callback([]);
      }
    },
    // eslint-disable-next-line @fone/func-annotation
    onSubmit(is_down) {
      this.pagination_data.page_num = 1;
      this.beginSubmit(is_down);
    },
    // eslint-disable-next-line @fone/func-annotation
    beginSubmit(is_down) {
      const _self = this;
      if (_self.form.mer_select === '2' || _self.customize_flag === '1') {
        _self.form.huifu_id = _self.form.mer_val;
      }
      if (!_self.form.mer_val) {
        _self.form.huifu_id = '';
      }
      // eslint-disable-next-line consistent-return
      _self.$refs.form.validate((valid) => {
        if (valid) {
          if (is_down === 'Y') {
            downloadSettleList({
              console_type: 1, // 和systemId一样
              bagent_id: _self.form.bagent_id,
              is_include_sub: _self.form.is_include_sub,
              huifu_id: _self.form.huifu_id,
              product_id: _self.form.product_id,
              settle_type: _self.form.settle_type,
              begin_date: this.form.date_range === null ? '' : formatDateYYYYMMDD(_self.form.date_range[0]),
              end_date: this.form.date_range === null ? '' : formatDateYYYYMMDD(_self.form.date_range[1]),
              page_size: _self.pagination_data.page_size,
              page_num: _self.pagination_data.page_num,
              is_down: is_down,
              actual_pay_channel: _self.form.actual_pay_channel,
              customer_scope: _self.form.customer_scope,
              req_date: formatDateYYYYMMDD(new Date().getTime()),
              browserLoadingFlag: true,
              support_institution: '1', //supportInstitution  是否支持机构查询  String  1  N  默认0（不支持），1支持
              min_trans_amt: _self.form.min_trans_amt,
              max_trans_amt: _self.form.max_trans_amt,
              exchange_type: _self.form.exchange_type,
              patch_type: _self.form.patch_type,
            }).then((response) => {
              const tokenNo = response?.data?.token_no;
              // 没有下载口令
              if (!tokenNo) {
                _self.$message.error('文件导出失败，接口返回为空');
              } else {
                _self.downloadNotify.token_no = tokenNo;
              }
            });
          } else {
            querySettleList({
              console_type: 1,
              chains_id: _self.form.chains_id,
              bagent_id: _self.form.bagent_id,
              is_include_sub: _self.form.is_include_sub,
              huifu_id: _self.form.huifu_id,
              product_id: _self.form.product_id,
              settle_type: _self.form.settle_type,
              begin_date: this.form.date_range === null ? '' : formatDateYYYYMMDD(_self.form.date_range[0]),
              end_date: this.form.date_range === null ? '' : formatDateYYYYMMDD(_self.form.date_range[1]),
              page_size: _self.pagination_data.page_size,
              page_num: _self.pagination_data.page_num,
              is_down: is_down,
              actual_pay_channel: _self.form.actual_pay_channel,
              customer_scope: _self.form.customer_scope,
              req_date: formatDateYYYYMMDD(new Date().getTime()),
              browserLoadingFlag: true,
              ord_id: _self.form.ord_id,
              support_institution: '1', //supportInstitution  是否支持机构查询  String  1  N  默认0（不支持），1支持
              min_trans_amt: _self.form.min_trans_amt,
              max_trans_amt: _self.form.max_trans_amt,
              exchange_type: _self.form.exchange_type,
              patch_type: _self.form.patch_type,
              show_way: _self.$checkPermissionsAuthWithoutConfig ? '' : '1',
            }).then((response) => {
              _self.table_data = response.data.settle_list || [];
              _self.pagination_data.total_count = Number(response.data.total_cnt);
            });
          }
        }
      });
    },
    //显示自定义列 组件
    showCustomColumn() {
      this.allColumn = [];
      if (!this.$checkPermissionsAuthWithoutConfig) {
        this.columnEnum.book_settle = '是否电子簿记结算';
        this.columnEnum.book_settle_id = '电子簿记号';
      }
      for (const key in this.columnEnum) {
        if (this.$checkPermissionsAuthWithoutConfig || key !== 'patch_type') {
          this.allColumn.push({
            key: key,
            name: this.columnEnum[key],
          });
        }
      }
      this.showCustomColumnFlag = true;
    },
    /**
     * 判断表头显示状态
     * @param {string} key 表头字段
     */
    showOrHide(key) {
      return this.selectedColumn.length === 0 || this.selectedColumn.includes(key);
    },
    // eslint-disable-next-line @fone/func-annotation
    formatSettleType(row, column, cellValue) {
      if (cellValue === '0') {
        return '结算';
      } else if (cellValue === '2') {
        return '取现';
      } else if (cellValue === '1') {
        return 'TS结算';
      } else if (cellValue === '3') {
        return '代发';
      }
      return '';
    },
    // eslint-disable-next-line @fone/func-annotation
    formatAmt(row, column, cellValue) {
      return cutOutNum(cellValue);
    },
    // eslint-disable-next-line @fone/func-annotation
    formatSettleCycle(row, column, cellValue) {
      if (cellValue === 'DY') {
        return '全域出金';
      }
      return cellValue;
    },
    /**
     * 在途资金转换
     * @param {} row 行数据
     * @param {*} column 列数据
     * @param {*} cellValue 金额
     */
    formatD0Amt(row, column, cellValue) {
      const type = row.settle_type;
      // 结算类型不是取现，返回空
      if (type !== 'ENCHASHMENT' && type !== '2') return '';
      return cutOutNum(cellValue);
    },
    // eslint-disable-next-line @fone/func-annotation
    formatTransStat(row, column, cellValue) {
      if (cellValue === 'S') {
        return '成功';
      } else if (cellValue === 'F') {
        return '失败';
      } else if (cellValue === 'I') {
        return '初始';
      } else if (cellValue === 'P') {
        return '处理中';
      }
      return '';
    },
    // eslint-disable-next-line @fone/func-annotation
    formatReExchange(row, column, cellValue) {
      if (cellValue === '1') {
        return '退汇成功';
      } else if (cellValue === '2') {
        return '重发成功';
      } else if (cellValue === '3') {
        return '重发失败';
      } else if (cellValue === '4') {
        return '回账成功';
      } else if (cellValue === '5') {
        return '回账失败';
      }
      return '';
    },
    // eslint-disable-next-line complexity
    formatSettleBatchNo(row, column, cellValue) {
      if (cellValue === '0') {
        return '00:00:00至23:59:59结算';
      } else if (cellValue === '100') {
        return '01:00:00至00:59:59结算';
      } else if (cellValue === '200') {
        return '02:00:00至01:59:59结算';
      } else if (cellValue === '300') {
        return '03:00:00至次日02:59:59结算';
      } else if (cellValue === '400') {
        return '04:00:00至次日03:59:59结算';
      } else if (cellValue === '500') {
        return '05:00:00至次日04:59:59结算';
      } else if (cellValue === '600') {
        return '06:00:00至次日05:59:59结算';
      } else if (cellValue === '700') {
        return '07:00:00至次日06:59:59结算';
      } else if (cellValue === '800') {
        return '08:00:00至次日07:59:59结算';
      } else if (cellValue === '900') {
        return '09:00:00至次日08:59:59结算';
      } else if (cellValue === '1000') {
        return '10:00:00至次日09:59:59结算';
      } else if (cellValue === '1100') {
        return '11:00:00至次日10:59:59结算';
      } else if (cellValue === '1200') {
        return '12:00:00至次日11:59:59结算';
      } else if (cellValue === '1300') {
        return '13:00:00至次日12:59:59结算';
      } else if (cellValue === '1400') {
        return '14:00:00至次日13:59:59结算';
      } else if (cellValue === '1500') {
        return '15:00:00至次日14:59:59结算';
      } else if (cellValue === '1600') {
        return '16:00:00至次日15:59:59结算';
      } else if (cellValue === '1700') {
        return '17:00:00至次日16:59:59结算';
      } else if (cellValue === '1800') {
        return '18:00:00至次日17:59:59结算';
      } else if (cellValue === '1900') {
        return '19:00:00至次日18:59:59结算';
      } else if (cellValue === '2000') {
        return '20:00:00至次日19:59:59结算';
      } else if (cellValue === '2100') {
        return '21:00:00至次日20:59:59结算';
      } else if (cellValue === '2200') {
        return '22:00:00至次日21:59:59结算';
      } else if (cellValue === '2300') {
        return '23:00:00至次日22:59:59结算';
      }
      return '';
    },
    formatPatchType(row, column, cellValue) {
      if (cellValue === '1') {
        return '资金归集';
      } else if (cellValue === '2') {
        return '汇总结算';
      } else if (cellValue === '3') {
        return '银行卡合并结算';
      } else if (cellValue === '4') {
        return '无';
      }
      return '';
    },
    // eslint-disable-next-line @fone/func-annotation
    handleSizeChange(val) {
      this.pagination_data.page_size = val;
      this.pagination_data.page_num = 1;
      this.beginSubmit('N');
    },
    // eslint-disable-next-line @fone/func-annotation
    handlePageNum(val) {
      this.pagination_data.page_num = val;
      // eslint-disable-next-line consistent-return
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.beginSubmit('N');
        }
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    formatProd(row, column, cellValue) {
      for (let i = 0; i < this.products.length; i++) {
        if (cellValue === this.products[i].product_id) {
          return this.products[i].product_name;
        }
      }
      return '';
    },
    /**
     * 判断是否显示重发明细按钮
     * @param {*} row
     */
    isShowDetailBtn(row) {
      const { re_exchange } = row;
      return re_exchange === '2' || re_exchange === '3' || re_exchange === '6';
    },
    // 弹窗
    // eslint-disable-next-line @fone/func-annotation
    async showReSendDetail(row) {
      this.showReSendSettleDetail = true;
      this.reSendSettleDetailDialogLoading = true;
      await this.getReSendSettleShareInfo(row.ord_id, row.settle_type, row.bank_name);
      this.reSendSettleDetailDialogLoading = false;
    },
    /**
     * 获取重发详情
     * @param trans_date table数据里的trans_date
     * @param product_id table数据里的product_id
     * @param cust_id table数据里的huifu_id
     * @param acct_id table数据里的acct_id
     */
    async getReSendSettleShareInfo(settle_trans_id, settle_type, bank_name) {
      // 调用接口获取结算详情
      const res = await queryReSendSettleShareInfo({
        settle_trans_id: settle_trans_id,
        settle_type: settle_type,
        bank_name: bank_name,
      });
      // 翻译
      this.reSendSettleDetail = res.data;
      // 结算模式
      this.reSendSettleDetail.settle_type = getEnumsLabel(
        TRADE_SETTLE_TYPE_LIST_ENUMS,
        this.reSendSettleDetail.settle_type,
      );
    },
  },
};
</script>

<style lang="scss" scoped>
.join-input {
  display: flex;
  border: 1px solid #e5e6eb;
  border-radius: 2px;

  .input-center {
    width: 28px;
    color: #c9cdd4;
    text-align: center;
  }

  .input-unit {
    padding-right: 12px;
  }

  ::v-deep {
    .el-input__inner {
      border: none;
    }
  }
}
</style>
