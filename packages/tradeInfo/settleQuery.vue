<template>
  <div class="container">
    <el-card>
      <el-form
        ref="form"
        :rules="rules"
        :model="form"
        label-width="100px"
        size="small"
        class="table-filter"
        label-position="top"
      >
        <el-row>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <span class="classify">
              <span>商户</span>
              <span>
                <el-checkbox v-model="form.is_include_sub" true-label="Y" false-label="N" size="small"
                  >包含下级商户</el-checkbox
                >
              </span>
            </span>
            <el-form-item label="" class="select-input">
              <el-select
                v-model="form.mer_select"
                style="width: 30%"
                placeholder="请选择"
                @change="merTypeSelectChange"
              >
                <el-option label="商户号" value="2"></el-option>
                <el-option label="商户简称" value="1"></el-option>
                <el-option label="客户注册名称" value="3"></el-option>
                <el-option label="总部商户号" value="4"></el-option>
              </el-select>
              <el-input
                v-show="form.mer_select === '2'"
                v-model="form.huifu_id"
                placeholder="请输入"
                style="width: 70%"
                size="small"
              />
              <el-input
                v-show="form.mer_select === '4'"
                v-model="form.chains_id"
                placeholder="请输入"
                style="width: 70%"
                size="small"
              />
              <el-select
                v-show="form.mer_select === '1'"
                v-model="form.huifu_id"
                filterable
                remote
                size="small"
                style="width: 70%"
                placeholder="请输入"
                :remote-method="merSearch_"
                :loading="queryMerchantsloading"
              >
                <template slot="prefix"> <i class="el-icon-search" /></template>
                <el-option v-for="item in merchantOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
              <el-select
                v-show="form.mer_select === '3'"
                v-model="form.huifu_id"
                filterable
                remote
                size="small"
                style="width: 70%"
                placeholder="请输入"
                :remote-method="merSearch_"
                :loading="queryMerchantsloading"
              >
                <template slot="prefix"> <i class="el-icon-search" /></template>
                <el-option v-for="item in merchantOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="结算时间" prop="date_range">
              <el-date-picker
                v-model="form.date_range"
                style="width: 100% !important"
                type="daterange"
                :picker-options="pickerOptions"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              />
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="结算类型" prop="settle_type">
              <el-select v-model="form.settle_type" placeholder="请选择结算类型" style="width: 100%">
                <el-option label="全部" value="" />
                <el-option label="结算" value="0" />
                <el-option label="取现" value="2" />
                <el-option label="TS结算" value="1" />
                <el-option label="代发" value="3" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="客户类型" prop="customer_scope">
              <el-select v-model="form.customer_scope" placeholder="请选择客户类型" style="width: 100%">
                <el-option label="全部" value="ALL" />
                <el-option label="商户" value="CUST" />
                <el-option label="用户" value="USER" />
                <el-option label="服务商" value="CHANNEL" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="通道类型" prop="pay_channel_type">
              <el-select v-model="form.pay_channel_type" placeholder="请选择通道类型" style="width: 100%">
                <el-option label="" value="H" />
                <el-option label="支付宝" value="A" />
                <el-option label="微信" value="W" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="外部商户号" prop="ext_mer_id">
              <el-input v-model="form.ext_mer_id" placeholder="" style="width: 100%" size="small" />
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="结算状态" prop="settle_status">
              <el-select v-model="form.settle_status" placeholder="请选择结算状态">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="(label, value) in newTradeTransStateMap" :key="value" :label="label" :value="value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="银行结算状态" prop="bank_stat">
              <el-select v-model="form.bank_stat" placeholder="请选择结算状态">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="(label, value) in newTradeTransStateMap" :key="value" :label="label" :value="value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="所属产品" prop="product_id">
              <el-select v-model="form.product_id" placeholder="请选择所属产品" style="width: 100%">
                <el-option label="请选择" value="" default :disabled="isDisabled"></el-option>
                <el-option
                  v-for="(product, index) in products"
                  :key="index"
                  :label="product.product_name"
                  :value="product.product_id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="结算流水号" prop="ord_id">
              <el-input v-model="form.ord_id" placeholder="" style="width: 100%" size="small" />
            </el-form-item>
          </el-col>

          <!-- 新增查询条件 -->
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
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
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="人工处理状态" prop="exchange_type">
              <el-select v-model="form.exchange_type" placeholder="请选择人工处理状态">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="(label, value) in exchangeTypeMap" :key="value" :label="label" :value="value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="出金前置业务类型" prop="patch_type">
              <el-select v-model="form.patch_type" placeholder="请选择出金前置业务类型">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="(label, value) in patchTypeMap" :key="value" :label="label" :value="value" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item>
              <el-button type="primary" size="small" @click="onSubmit('N')">查 询</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>
    <div v-if="table_data.length && settleSumList.length" class="total-box">
      <el-row :gutter="2">
        <el-col v-for="item in settleSumList" :key="item.trans_stat" :lg="7" :xl="7">
          <div>{{ newTradeTransStateMap[item.trans_stat] }}</div>
          <div class="total-content">
            <span>笔数：{{ item.count_number }}</span>
            <span>金额(元)：{{ item.sum_trans_amt }}</span>
            <span>总手续费(元)：{{ item.sum_fee_amt }}</span>
          </div>
        </el-col>
        <el-col v-if="!selectSettlestatus && selectSettlestatus !== null" :lg="3" :xl="3">
          <div>总笔数</div>
          <div class="total-content">
            <span>{{ totalSum }}</span>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="table-info">
      <div class="table-top">
        <h3 class="table-title">结算列表</h3>
        <div>
          <el-button class="custom" type="primary" size="small" @click="batchSettle('1')">批量重新结算</el-button>
          <el-button class="custom" type="primary" size="small" @click="batchSettle('0')">批量回账</el-button>
          <el-button class="custom" type="primary" size="small" @click="showCustomColumn">编辑表格展示项</el-button>
          <el-button type="primary" size="small" @click="onSubmit('Y')">下 载</el-button>
        </div>
      </div>
      <div class="table-box">
        <el-table
          ref="multipleTable"
          :data="table_data"
          style="width: 100%"
          highlight-current-row
          fit
          :header-cell-style="{ background: '#FAFBFC', color: '#333333' }"
          @selection-change="handleSelectionChange"
          @select-all="handleSelectAll"
          @select="handleSelect"
        >
          <NormalEmpty slot="empty"></NormalEmpty>
          <el-table-column type="selection" width="55" fixed :selectable="selectableFnBox"></el-table-column>
          <el-table-column type="index" :index="table_index" label="序号" min-width="60" />
          <el-table-column
            v-for="item in uiData"
            :key="item.label"
            :prop="item.prop"
            :label="item.label"
            :width="item.width"
            :align="item.align"
          >
            <template v-if="item.prop === 'is_collect'">
              <template slot="header">
                <span>是否银行卡合并结算</span>
                <el-tooltip class="tooltip-class" placement="top">
                  <div slot="content">当前商户为汇总出款方</div>
                  <el-button icon="el-icon-info" size="mini" type="text"></el-button>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <div>{{ scope.row.is_collect }}</div>
              </template>
            </template>
            <template v-else-if="item.prop === 'is_gather'">
              <template slot="header">
                <span>是否资金归集</span>
                <el-tooltip class="tooltip-class" placement="top">
                  <div slot="content">当前商户为资金归集出款方</div>
                  <el-button icon="el-icon-info" size="mini" type="text"></el-button>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <div>{{ scope.row.is_gather }}</div>
              </template>
            </template>

            <template v-else-if="item.prop === 're_exchange'">
              <template slot="header">
                <span>人工处理状态</span>
                <el-tooltip class="tooltip-class" placement="top">
                  <div slot="content">当已退回时，该笔资金银行打款失败</div>
                  <el-button icon="el-icon-info" size="mini" type="text"></el-button>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <div>{{ scope.row.re_exchange }}</div>
              </template>
            </template>
            <template v-else-if="item.prop === 'trans_finish_time'">
              <template slot="header">
                <span>更新时间</span>
                <el-tooltip class="tooltip-class" placement="top">
                  <div slot="content">交易完成时间或退汇调账完成时间</div>
                  <el-button icon="el-icon-info" size="mini" type="text"></el-button>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <div>{{ scope.row.trans_finish_time }}</div>
              </template>
            </template>
          </el-table-column>

          <el-table-column v-if="opData" prop="status" label="操作" :width="215" fixed="right">
            <template slot-scope="scope">
              <template v-for="(btn, key) in opData">
                <template v-if="btn.visible ? btn.visible(scope) : true">
                  <el-button
                    v-if="btn.type === 'text'"
                    :key="key"
                    :type="btn.type"
                    :disabled="btn.disabled"
                    @click="btn.handleClick && btn.handleClick(scope)"
                  >
                    {{ btn.text }}
                  </el-button>
                  <router-link
                    v-else-if="btn.type === 'navigate'"
                    :key="key + 1"
                    class="mx-panel-table__link"
                    :to="{
                      name: btn.pageName,
                      query: getRouterQuery(scope, btn.querys),
                    }"
                  >
                    {{ btn.text }}
                  </router-link>
                </template>
              </template>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-if="pagination_data.total_count"
          v-model="pagination_data"
          :current-page.sync="pagination_data.page_num"
          :total="pagination_data.total_count"
          :page-size.sync="pagination_data.page_size"
          @prev-click="handlePageNum"
          @next-click="handlePageNum"
          @size-change="handleSizeChange"
          @current-change="handlePageNum"
        >
        </el-pagination>
      </div>
      <CustomColumnSer
        :props-column-list="columnList"
        :props-column-box-show.sync="showCustomColumnFlag"
        props-column-config-key="sercon_settle_info08"
        transfer
        @selectColumnData="getSelectColumnData"
      />
      <DownloadNotify :token-no="downloadNotify.token_no" :file-name="downloadNotify.file_name" />
    </div>
    <!-- 结算详情弹窗 -->
    <el-dialog title="多方结算详情" :visible.sync="showSettleDetail" width="1032px">
      <el-container v-loading="settleDetailDialogLoading">
        <SettleDetail :settle-detail="settleDetail" />
      </el-container>
    </el-dialog>
    <!-- 重发详情弹窗 -->
    <el-dialog title="重发详情" :visible.sync="showReSendSettleDetail" width="1032px">
      <el-container v-loading="reSendSettleDetailDialogLoading">
        <ReSendSettleDetail :re-send-settle-detail="reSendSettleDetail" />
      </el-container>
    </el-dialog>

    <el-dialog title="结算/取现" :visible.sync="dialogVisible" width="30%">
      <el-form ref="formDown" :model="formDown" label-width="160px" label-suffix="：">
        <el-form-item label="模板类型" prop="template_type">
          <el-radio-group v-model="formDown.template_type">
            <el-radio label="2">金额模板</el-radio>
            <el-radio label="1">订单模板</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="是否展示手续费" prop="show_fee_amt">
          <el-radio-group v-model="formDown.show_fee_amt">
            <el-radio label="1">是</el-radio>
            <el-radio label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="付款人显示机构名称" prop="payer_name_type">
          <el-radio-group v-model="formDown.payer_name_type">
            <el-radio label="B">是</el-radio>
            <el-radio label="A">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button @click="handleCloseDialog">取 消</el-button>
        <el-button type="primary" @click="downElcRecptBtn3">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
/* eslint-disable @fone/if-annotation */
// import { mapGetters } from 'vuex';
import { queryMerByLikeSettle } from '@/api/settleQuery/business';
import {
  querySettleList,
  querySettleListSum,
  removeSettleBlackList,
  downloadSettleList,
  querySettleShareInfo,
  queryReSendSettleShareInfo,
} from '@/api/settleQuery/trans';
import { handleSettlePatch, downloadElectronicList, batchSettle } from '@/api/settleQuery/trade';
import { formatDateYYYYMMDD, cutOutNum, isListNotEmpty } from '@/api/comm';
import { getFileUrl } from '@/api/settleQuery/file';
import CustomColumnSer from '@/components/CustomColumnSer/index.vue';
import ReSendSettleDetail from './components/ReSendSettleDetail/index.vue';
import {
  TRADE_SETTLE_TYPE_LIST_ENUMS,
  SETTLE_NATURE_TYPE_LIST_ENUMS,
  NEW_TRADE_TRANS_STAT_LIST_ENUMS,
  RE_EXCHANGE_TRANS_STAT_LIST_ENUMS,
  IS_FEE_IN_TRANS_LIST_ENUMS,
  PAY_CHANNEL_TYPE_ENUMS,
  SETTLE_CYCLE_ENUMS,
  getEnumsLabel,
  COLLECT_ENUMS,
  GATHER_ENUMS,
  PATCH_TYPE_ENUMS,
  settle_batch_no_list_enums,
} from '@/utils/translate-code';
import { newTradeTransStateMap, exchangeTypeMap, patchTypeMap } from '@/utils/settleEnum.js';
import DownloadNotify from '@/components/DownloadNotify/index.vue';
// 结算详情组件
import SettleDetail from './components/SettleDetail/index.vue';

export default {
  name: 'HSettleQuery',
  components: {
    //DynamicTable,
    DownloadNotify,
    CustomColumnSer,
    SettleDetail,
    ReSendSettleDetail,
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      dialogVisible: false,
      selectedRowSingle: {},
      selectedRows: [],
      currEditRow: {},
      applyExport: false, // 应用导出
      columnBoxShow: false,
      applyDownList: [], // 同步下载字段名
      merchantOptions: [],
      queryMerchantsloading: false,
      refresh: false,
      formDown: {
        template_type: '2',
        show_fee_amt: '1',
        payer_name_type: 'B',
      },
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
      pagination_data: {
        page_size: 10,
        page_num: 1,
        total_count: 0,
      },
      reSendSettleDetail: {}, // 结算详情数据
      showReSendSettleDetail: false, // 重发详情弹窗显示状态
      reSendSettleDetailDialogLoading: false,
      form: {
        chains_id: '',
        is_include_sub: 'N',
        mer_val: '',
        mer_select: '2',
        actual_pay_channel: '0',
        huifu_id: '',
        product_id: '',
        settle_type: '', //结算类型，默认全部,
        settle_status: '',
        bank_stat: '', // 银行结算状态
        customer_scope: 'ALL', // 客户类型
        pay_channel_type: 'H', // 默认
        date_range: [new Date().getTime() - 3600 * 1000 * 24 * 7, new Date().getTime()],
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
        min_trans_amt: [
          {
            validator: this.minMoneyLimitValidator,
            trigger: ['blur', 'change'],
          },
        ],
      },
      settle_type_checked: true, //结算类型是否全选
      isIndeterminate: true,
      newTradeTransStateMap,
      exchangeTypeMap,
      patchTypeMap,
      allColumn: [], // 表头所有集合
      uiData: [],
      columnList: [
        { label: '客户号', prop: 'huifu_id', isChecked: true, disabled: true },
        {
          label: '客户名称',
          prop: 'huifu_name',
          isChecked: true,
          disabled: true,
        },
        { label: '客户简称', prop: 'mer_short_name', isChecked: true },
        {
          label: '客户类别',
          prop: 'nature',
          fmt: SETTLE_NATURE_TYPE_LIST_ENUMS,
          isChecked: true,
          disabled: true,
        },
        { label: '服务商号', prop: 'upper_part_id', isChecked: true },
        { label: '服务商名称', prop: 'upper_part_name', isChecked: true },
        {
          label: '结算类型',
          prop: 'settle_type',
          fmt: TRADE_SETTLE_TYPE_LIST_ENUMS,
          isChecked: true,
        },
        {
          label: '结算模式',
          prop: 'settle_cycle',
          isChecked: true,
          disabled: true,
          fmt: SETTLE_CYCLE_ENUMS,
        },
        {
          label: '结算金额',
          prop: 'trans_amt',
          isChecked: true,
          disabled: true,
        },
        {
          label: '结算手续费',
          prop: 'fee_amt',
          isChecked: true,
          disabled: true,
        },
        {
          label: '结算手续费收取方式',
          prop: 'is_fee_in_trans',
          fmt: IS_FEE_IN_TRANS_LIST_ENUMS,
          isChecked: true,
          disabled: true,
        },
        {
          prop: 'pay_channel_type',
          label: '通道类型',
          isChecked: true,
          fmt: PAY_CHANNEL_TYPE_ENUMS,
        },
        {
          label: '结算手续费收取商户',
          prop: 'fee_huifu_id',
          isChecked: true,
        },
        { label: '结算手续费收取账户', prop: 'fee_acct_id', isChecked: true },
        {
          label: '结算日期',
          prop: 'trans_date',
          isChecked: true,
          disabled: true,
        },
        { label: '结算银行', prop: 'bank_name', isChecked: true },
        { label: '银行账号', prop: 'card_no', isChecked: true },
        { label: '银行账户名称', prop: 'card_name', isChecked: true },
        { label: '结算备注', prop: 'remark', isChecked: true, disabled: true },
        {
          label: '结算状态',
          prop: 'trans_stat',
          isChecked: true,
          disabled: true,
          fmt: NEW_TRADE_TRANS_STAT_LIST_ENUMS,
        },
        {
          label: '银行结算状态',
          prop: 'channel_stat_code',
          isChecked: true,
          fmt: NEW_TRADE_TRANS_STAT_LIST_ENUMS,
        },
        {
          prop: 're_exchange',
          label: '人工处理状态',
          isChecked: true,
          fmt: RE_EXCHANGE_TRANS_STAT_LIST_ENUMS,
        },
        { label: '结算失败原因', prop: 'fail_reason', isChecked: true },
        {
          prop: 'ext_mer_id',
          label: '外部商户号',
          isChecked: true,
        },
        {
          prop: 'is_collect',
          label: '是否银行卡合并结算',
          isChecked: false,
          fmt: COLLECT_ENUMS,
        },
        {
          prop: 'is_gather',
          label: '是否资金归集',
          isChecked: false,
          fmt: GATHER_ENUMS,
        },
        {
          prop: 'channel_handle_time',
          label: '结算时间',
          isChecked: false,
        },
        {
          prop: 'trans_finish_time',
          label: '更新时间',
          isChecked: false,
        },
        {
          prop: 'ord_id',
          label: '结算流水号',
          isChecked: false,
        },
        {
          prop: 'org_order_id',
          label: '原结算流水号',
          isChecked: false,
        },
        {
          prop: 'settle_batch_no',
          label: '结算批次号',
          isChecked: false,
          fmt: settle_batch_no_list_enums,
        },
        {
          prop: 'patch_type',
          label: '出金前置业务类型',
          isChecked: false,
          fmt: PATCH_TYPE_ENUMS,
        },
      ],
      opData: [
        {
          type: 'text',
          text: '解除限制',
          visible: (row) => {
            // 判断是否显示开启结算按钮
            const {
              row: { uss_code = '' },
            } = row;
            return String(uss_code) === '2024';
          },
          handleClick: this.handleOpenUss,
        },
        {
          type: 'text',
          text: '重发明细',
          visible: (row) => {
            // 判断是否显示重发明细按钮
            const {
              row: { re_exchange = '' },
            } = row;
            return (
              String(re_exchange) === '重发成功' ||
              String(re_exchange) === '重发失败' ||
              String(re_exchange) === '' ||
              String(re_exchange) === '2' ||
              String(re_exchange) === '3' ||
              String(re_exchange) === '6'
            );
          },
          handleClick: this.showReSendDetail,
        },
        {
          type: 'text',
          text: '多方详情',
          visible: (row) => {
            // 判断是否显示多方结算详情按钮
            const {
              row: { is_share = '' },
            } = row;
            return String(is_share) === '1';
          },
          handleClick: this.showDetail,
        },
        {
          type: 'text',
          text: '重新结算',
          visible: this.handleSettleVisible,
          handleClick: this.handleResettle,
          tooltip: '点击按钮代表即将对该笔结算失败的资金重新发起结算。',
        },
        {
          type: 'text',
          text: '重新结算',
          visible: this.handleCanResettleVisible,
          handleClick: this.handleCanResettle,
          tooltip: '点击按钮代表即将对该笔结算失败的资金重新发起结算。',
        },
        {
          type: 'text',
          text: '回账',
          visible: this.handleSettleVisible,
          handleClick: this.handleReturnToAccount,
          tooltip: '点击按钮代表该笔结算失败的资金暂不结算，资金原路返回至账户中。',
        },
        {
          type: 'text',
          text: '电子回单下载',
          visible: this.selectableFn,
          handleClick: this.downElcRecptBtn1,
          tooltip: '点击按钮代表开始下载该笔电子回单。',
        },
      ],
      statusData: [],
      isDisabled: false,
      loadTime: null, // 用户点击页面入口到页面渲染完成的时间
      downloadNotify: {
        token_no: '', //接口返回的文件-token_no
        file_name: '', //接口返回的文件-file_name
      },
      showCustomColumnFlag: false, // 配置表头展示项弹窗显示状态
      showSettleDetail: false, // 结算详情弹窗显示状态
      settleDetail: {}, // 结算详情数据
      settleDetailDialogLoading: false, // 结算详情弹窗加载状态
      settleSumList: [], // 结算汇总数据
      totalSum: '', // 结算汇总金额
      selectSettlestatus: null, // 所选结算状态
    };
  },
  computed: {
    // ...mapGetters(['name', 'mer_full_name', 'products', 'channel_huifu_id']),
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
  },
  created: function () {
    if (this.products.length === 1) {
      this.form.product_id = this.products[0].product_id;
      this.isDisabled = true;
    }
    this.refresh = this.$route.query.refresh === 'true' ? true : false;
    // this.resetTableCols();
  },
  mounted: function () {},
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
    //关闭弹窗
    handleCloseDialog() {
      this.dialogVisible = false;
    },
    downElcRecptBtn3() {
      this.dialogVisible = false;
      this.downElcRecptBtn(this.selectedRowSingle);
    },
    downElcRecptBtn1(row) {
      this.setDefaultFormDown();
      this.dialogVisible = true;
      this.selectedRowSingle = row;
    },
    // 弹窗
    async showDetail(item) {
      this.showSettleDetail = true;
      this.settleDetailDialogLoading = true;
      await this.getSettleShareInfo(item.row.trans_date, item.row.product_id, item.row.huifu_id, item.row.acct_id);
      this.settleDetailDialogLoading = false;
    },
    /**
     * 获取结算详情
     * @param trans_date table数据里的trans_date
     * @param product_id table数据里的product_id
     * @param cust_id table数据里的huifu_id
     * @param acct_id table数据里的acct_id
     */
    async getSettleShareInfo(trans_date, product_id, cust_id, acct_id) {
      // 调用接口获取结算详情
      const res = await querySettleShareInfo({
        trans_date: trans_date,
        product_id: product_id,
        huifu_id: cust_id,
        acct_id: acct_id,
      });
      this.settleDetail = res.data;
      // fake data
      // this.settleDetail = {
      //   huifu_id: '6666000022',
      //   huifu_name: '大聪明',
      //   acct_id: 'F2287JH',
      //   is_public: '是',
      //   public_amt: '100',
      //   trans_amt: '1800',
      //   in_amt: 222,
      //   out_amt: 111,
      //   is_freeze: '否',
      //   settle_mode: 'T+1',
      //   settle_time: '12:00:00',
      //   trans_time: '2021-08-12 12:00:00',
      //   share_in_dtl: [
      //     {
      //       huifu_id: '63100000000',
      //       huifu_name: 'kooriookami',
      //       settle_amt_rate: '100',
      //       settle_amt: '100',
      //       card_no: '6217000010',
      //       acct_id: 'R123456',
      //       bank: '', // 没有字段
      //       status: '', // 没有字段
      //     },
      //     {
      //       huifu_id: '63100000002',
      //       huifu_name: '大聪明',
      //       settle_amt_rate: '33',
      //       settle_amt: '1000000',
      //       card_no: '6217000010',
      //       acct_id: 'D12345',
      //       bank: '',
      //       status: '',
      //     },
      //   ],
      // };
    },
    //设置开启结算
    async openSettleBlackList() {
      const { bind_card_id, product_id, huifu_id } = this.currEditRow;

      const response = await removeSettleBlackList({
        bind_card_id,
        product_id,
        huifu_id,
      });

      const { resp_desc, resp_code } = response.data;
      const msg = resp_code === '000000' ? '结算已开启，待次日关注结算信息状态' : resp_desc;
      this.$alert(msg, '提示', {
        confirmButtonText: '我知道了',
        callback: (action) => {
          if (action === 'confirm') {
            this.onSubmit('N');
          }
        },
      });
    },
    /**
     * 获取表格项数据
     */
    getSelectColumnData(columnData) {
      const { columnList, outColumnList, applyExport } = columnData;
      this.applyExport = applyExport;
      // 判断是否有数据
      if (columnList && columnList.length) {
        this.uiData = [];
        const tmpExportPropsList = [];
        columnList.forEach((v) => {
          const { prop, label } = v;
          const itemData = {
            key: prop,
            name: label,
          };
          tmpExportPropsList.push(itemData);
        });
        setTimeout(() => {
          this.uiData = columnList;
          // 是否同步已经选择导出
          if (!applyExport) {
            this.applyDownList = tmpExportPropsList;
          } else {
            const outTmpExportPropsList = [];
            outColumnList.forEach((outV) => {
              const { prop, label } = outV;
              const itemData = {
                key: prop,
                name: label,
              };
              outTmpExportPropsList.push(itemData);
            });
            this.applyDownList = [...tmpExportPropsList, ...outTmpExportPropsList];
          }
        }, 200);
      }
    },
    //显示自定义列 组件
    showCustomColumn() {
      this.allColumn = [];
      // 编辑表格项
      for (const key in this.columnEnum) {
        this.allColumn.push({
          key: key,
          name: this.columnEnum[key],
        });
      }
      this.showCustomColumnFlag = true;
    },
    // 弹窗
    // eslint-disable-next-line @fone/func-annotation
    async showReSendDetail(row) {
      this.currEditRow = row.row;
      const { ord_id, settle_type, bank_name } = this.currEditRow;
      this.showReSendSettleDetail = true;
      this.reSendSettleDetailDialogLoading = true;
      await this.getReSendSettleShareInfo(ord_id, settle_type, bank_name);
      this.reSendSettleDetailDialogLoading = false;
    },
    /**
     * 重新结算\回帐
     * @param patch_type 差错处理类型 B-回账 T0-重新发起
     */
    async handleResettleOrReturn(patch_type) {
      const { ord_id, huifu_id, product_id } = this.currEditRow;
      await handleSettlePatch({
        ord_id,
        huifu_id,
        product_id,
        patch_type,
      });
      this.$message.success('操作成功！');
      this.onSubmit('N');
    },
    /**
     * 解除限制
     * @param {*} row 行数据
     */
    handleOpenUss(row) {
      this.currEditRow = row.row;
      this.$confirm(
        '请根据结算失败原因进行处理，如结算卡状态已恢复正常，可点击“解除限制”，或者您可以直接变更结算卡处理。',
        '提示',
        {
          confirmButtonText: '确定开启',
          cancelButtonText: '取消',
          type: 'warning',
        },
      ).then(() => {
        this.openSettleBlackList();
      });
    },
    /**
     * 重新结算
     * @param {*} row 行数据
     */
    handleResettle(row) {
      this.currEditRow = row.row;
      this.$confirm('即将对该笔资金重新发起结算，结算后会更新原记录结算状态和结算时间，请您关注。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        this.handleResettleOrReturn('T0');
      });
    },
    /**
     * 回帐
     * @param {*} row 行数据
     */
    handleReturnToAccount(row) {
      this.currEditRow = row.row;
      this.$confirm('即将对该笔资金操作回账，资金将暂不结算，原路返回至账户中。 ', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        this.handleResettleOrReturn('B');
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    merSelect(val) {
      this.form.huifu_id = val.huifu_id;
    },
    // eslint-disable-next-line @fone/func-annotation
    merTypeSelectChange() {
      this.merchantOptions = [];
      this.form.mer_val = '';
      this.form.huifu_id = '';
      this.form.chains_id = '';
    },
    // eslint-disable-next-line @fone/func-annotation
    merSearch_(queryString) {
      this.form.huifu_id = '';
      if (!this.form.product_id && this.form.mer_select === '1') {
        this.$message({
          message: '请先选择产品',
          type: 'warning',
        });
        this.merchantOptions = [];
        return;
      }
      if (!this.form.product_id && this.form.mer_select === '3') {
        this.$message({
          message: '请先选择产品',
          type: 'warning',
        });
        this.merchantOptions = [];
        return;
      }
      if (!queryString) {
        this.merchantOptions = [];
        return;
      }
      this.queryMerchantsloading = true;
      if (this.form.mer_select === '1') {
        queryMerByLikeSettle({
          product_id: this.form.product_id,
          channel_huifu_id: this.channel_huifu_id,
          name: queryString,
          name_type: '02',
          page_limtit: '100',
        })
          .then((response) => {
            this.queryMerchantsloading = false;

            if (isListNotEmpty(response.result)) {
              this.merchantOptions = response.result.map((item) => ({
                label: (item.short_name || item.mer_name) + ' | ' + item.huifu_id,
                value: item.huifu_id,
              }));
            } else {
              this.merchantOptions = [];
            }
          })
          .catch(() => {
            this.queryMerchantsloading = false;
            this.merchantOptions = [];
          });
      }
      if (this.form.mer_select === '3') {
        queryMerByLikeSettle({
          product_id: this.form.product_id,
          channel_huifu_id: this.channel_huifu_id,
          name: queryString,
          name_type: '01',
          page_limtit: '100',
        })
          .then((response) => {
            this.queryMerchantsloading = false;

            if (isListNotEmpty(response.result)) {
              this.merchantOptions = response.result.map((item) => ({
                label: (item.short_name || item.mer_name) + ' | ' + item.huifu_id,
                value: item.huifu_id,
              }));
            } else {
              this.merchantOptions = [];
            }
          })
          .catch(() => {
            this.queryMerchantsloading = false;
            this.merchantOptions = [];
          });
      }
    },
    // eslint-disable-next-line @fone/func-annotation
    onSubmit(is_down = 'N') {
      this.pagination_data.page_num = 1;
      this.beginSubmit(is_down);
    },
    /**
     * 查询/下载结算信息列表
     * @param {string} isDown 是否为下载 Y-是 N-否
     */
    /* eslint-disable-next-line max-lines-per-function */
    beginSubmit(isDown) {
      // 清除选中
      this.$refs.multipleTable.clearSelection();
      // eslint-disable-next-line max-lines-per-function
      this.$refs.form.validate(async (valid) => {
        // 校验不通过，直接返回
        if (!valid) {
          return;
        }
        const column_filed = [];
        // 下载可选
        if (isDown === 'Y') {
          this.applyDownList.forEach((item) => {
            column_filed.push(item.key);
          });
        }
        const payload = {
          chains_id: this.form.chains_id,
          is_include_sub: this.form.is_include_sub,
          huifu_id: this.form.huifu_id,
          product_id: this.form.product_id,
          settle_type: this.form.settle_type, //.join(','),
          settle_status: this.form.settle_status,
          begin_date: this.form.date_range === null ? '' : formatDateYYYYMMDD(this.form.date_range[0]),
          end_date: this.form.date_range === null ? '' : formatDateYYYYMMDD(this.form.date_range[1]),
          browserLoadingFlag: true,
          page_size: this.pagination_data.page_size,
          page_num: this.pagination_data.page_num,
          is_down: isDown,
          actual_pay_channel: this.form.actual_pay_channel,
          req_date: formatDateYYYYMMDD(new Date().getTime()),
          support_institution: '1', //supportInstitution  是否支持机构查询  String  1  N  默认0（不支持），1支持
          customer_scope: this.form.customer_scope,
          bank_stat: this.form.bank_stat, // 银行结算状态
          pay_channel_type: this.form.pay_channel_type, // 支付通道
          ext_mer_id: this.form.ext_mer_id, // 外部商户号
          column_filed: String(column_filed), // 同步报表导出字段
          ord_id: this.form.ord_id, // 结算流水号
          min_trans_amt: this.form.min_trans_amt,
          max_trans_amt: this.form.max_trans_amt,
          exchange_type: this.form.exchange_type,
          patch_type: this.form.patch_type,
        };
        // 下载
        if (isDown === 'Y') {
          const { data } = await downloadSettleList(payload);
          this.downloadNotify.token_no = data.token_no;
          return;
        }
        // 查询
        const {
          data: { settle_list: list, total_cnt: total },
        } = await querySettleList(payload);
        // 列表数据为空
        if (!list) {
          this.table_data = [];
          return;
        }
        const dataNew = [];
        for (const i in list) {
          const row = list[i];
          for (const item of this.uiData) {
            // 包含 fmt 字段，需要将 code 转换成 label 展示
            if (Object.keys(item).includes('fmt')) {
              row[item.prop] = getEnumsLabel(item.fmt, row[item.prop]);
            }
            dataNew[i] = row;
          }
        }
        this.table_data = dataNew;
        this.pagination_data.total_count = Number(total);
        const {
          data: { settle_list },
        } = await querySettleListSum(payload);
        const settleSumList = [];
        let totalSum = 0;
        settle_list?.forEach((item) => {
          if (item.trans_stat === 'I' || item.trans_stat === 'P') {
            const index = settleSumList.findIndex((i) => i.trans_stat === 'IP');
            if (index !== -1) {
              settleSumList[index].count_number += Number(item.count_number || 0);
              settleSumList[index].sum_trans_amt += Number(item.sum_trans_amt || 0);
              settleSumList[index].sum_fee_amt += Number(item.sum_fee_amt || 0);
            } else {
              settleSumList.push({
                trans_stat: 'IP',
                count_number: Number(item.count_number || 0),
                sum_trans_amt: Number(item.sum_trans_amt || 0),
                sum_fee_amt: Number(item.sum_fee_amt || 0),
              });
            }
          } else {
            settleSumList.push(item);
          }
          totalSum += Number(item.count_number || 0);
        });
        settleSumList.forEach((item) => {
          if (item.trans_stat === 'IP') {
            item.sum_trans_amt = item.sum_trans_amt.toFixed(2);
            item.sum_fee_amt = item.sum_fee_amt.toFixed(2);
          }
        });
        this.settleSumList = settleSumList;
        this.totalSum = totalSum;
        this.selectSettlestatus = this.form.settle_status;
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    formatSettleType(row, column, cellValue) {
      if (cellValue === '0') {
        return '结算';
      } else if (cellValue === '2') {
        return '取现';
      } else if (cellValue === '1') {
        return 'TS取现';
      }
      return '';
    },
    /**
     * 选择项发生变化（用户手动勾选或者使用toggleRowSelection、toggleAllSelection、clearSelection 都会触发）
     * @param {array} selection 选中行集合
     */
    handleSelectionChange(selection) {
      this.selectedRows = selection;
    },
    /**
     * 用户手动勾选全选 Checkbox
     * @param {array} selection 选中行集合
     */
    handleSelectAll(selection) {
      const checked = !this.table_data.every((item) => !selection.find((i) => i[this.rowKey] === item[this.rowKey]));
      //
      if (checked) {
        // 添加选中行数据
        const newSelectedRows = [];
        selection.forEach((row) => {
          const index = this.selectedRows.findIndex((i) => i[this.rowKey] === row[this.rowKey]);
          //
          if (index === -1) {
            newSelectedRows.push(row);
          }
        });
        this.selectedRows = this.selectedRows.concat(newSelectedRows);
      } else {
        // 取消选中，剔除当前页id
        const ids = this.table_data.map((item) => item[this.rowKey]);
        this.selectedRows = this.selectedRows.filter((row) => ids.indexOf(row[this.rowKey]) === -1);
      }
    },
    /**
     * 用户手动勾选数据行的 Checkbox
     * @param {array} selection 选中行集合
     * @param {object} row 当前操作行
     */
    handleSelect(selection, row) {
      const checked = Boolean(selection.find((item) => item[this.rowKey] === row[this.rowKey]));
      //
      if (checked) {
        // 选中，添加当前行id
        this.selectedRows.push(row);
      } else {
        // 取消选中，去掉当前行id
        this.selectedRows = this.selectedRows.filter((item) => item[this.rowKey] !== row[this.rowKey]);
      }
    },
    /**
     *结算手续费收取方式
     * @param {*} row
     * @param {*} column
     * @param {*} cellValue
     */
    formatFeeInTrans(row, column, cellValue) {
      const map = {
        0: '外扣',
        1: '内扣',
      };
      return map[parseInt(cellValue, 10)];
    },
    // eslint-disable-next-line @fone/func-annotation
    formatAmt(row, column, cellValue) {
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
    /**
     * 重新结算
     * @param {*} row 行数据
     */
    handleCanResettle(row) {
      this.currEditRow = row.row;
      this.$confirm('即将对该笔资金重新发起结算，结算后会更新原记录结算状态和结算时间，请您关注。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        this.handleResettleOrReturn('R');
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    handleSizeChange(val) {
      this.pagination_data.page_size = val;
      this.pagination_data.page_num = 1;
      this.beginSubmit('N');
    },
    // eslint-disable-next-line @fone/func-annotation
    handlePageNum(val) {
      // 清除选中
      this.$refs.multipleTable.clearSelection();
      this.pagination_data.page_num = val;
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.beginSubmit('N');
        }
      });
    },
    /**
     * 判断重新结算按钮是否显示
     * @param 当前行数据canResettle = true/false  是否可以重结标记
     */
    handleCanResettleVisible(row) {
      const {
        row: { can_resettle = '' },
      } = row;
      return can_resettle === 'true';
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
     * 判断重新结算回帐按钮是否显示
     * @param 当前行数据"挂账标记 1-是 0-否"
     */
    handleSettleVisible(row) {
      const {
        row: { pending_account = '', trans_stat = '' },
      } = row;
      return (trans_stat === '失败' || trans_stat === 'F') && pending_account === '1';
    },
    /**
     * 判断每行是否可勾选，
     * @param {object} row 行数据
     */
    selectableFn(row) {
      const {
        row: { table_name = '', trans_stat = '' },
      } = row;
      // 优先执行父组件传递的 selectableFn，此处trans_stat被翻译成了 '成功'
      if (
        (table_name.includes('settle_base_log') || table_name.includes('top_trans_settle')) &&
        trans_stat === '成功'
      ) {
        return true;
      }
      return false;
    },
    /**
     * 判断重新结算回帐按钮是否可勾选
     * @param 当前行数据"挂账标记 1-是 0-否"
     */
    selectableFnBox(row) {
      return (row.trans_stat === '失败' || row.trans_stat === 'F') && row.pending_account === '1';
    },
    /**
     * 单笔电子回单下载
     */
    async downElcRecptBtn(row) {
      const {
        row: { table_name = '', trans_date = '', hf_seq_id = '', ord_id = '' },
      } = row;
      var settle_type = '';
      const billList = [];
      // 优先执行父组件传递的 selectableFn
      if (table_name.includes('settle_base_log')) {
        settle_type = 'SETTLE';
      }
      const bill = {
        huifu_id: this.channel_huifu_id,
        // 是否包含下级商户
        product_id: this.form.product_id,
        settle_type: settle_type,
        trans_date: trans_date,
        hf_seq_id: hf_seq_id,
        req_seq_id: ord_id,
      };
      billList.push(bill);
      //电子回单下载
      const payload = {
        batch_flag: 'N',
        bill_list: billList,
        template_type: this.formDown.template_type,
        show_fee_amt: this.formDown.show_fee_amt,
        payer_name_type: this.formDown.payer_name_type,
      };
      const loading = this.$loading({
        lock: true,
        text: '生成中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      });
      try {
        // 下载
        const { data } = await downloadElectronicList(payload);
        // 根据jfileid查询下载链接
        const resp = await this.getFileInfo(data.download_url);
        loading.close();
        this.handleDownload(resp.download_url);
      } catch {
        loading.close();
      }
    },
    /**
     * 下载文件
     * @param {*} href
     */
    handleDownload(href) {
      window.open(href);
    },
    /**
     * 获取文件下载地址
     * @param {*} file_id
     */
    async getFileInfo(file_id) {
      const response = await getFileUrl({
        file_token: file_id,
      });

      const resp = response.data;
      return resp;
    },
    /**
     * 批量结算或者回账
     */
    async batchSettle(type) {
      const billList = [];
      // 需要选择数据
      if (this.selectedRows.length < 1) {
        this.$message({
          type: 'warning',
          message: '请选择数据',
        });
        return;
      }
      // 选中行
      this.selectedRows.forEach((row) => {
        const list = {
          // 是否包含下级商户
          product_id: row.product_id,
          huifu_id: row.huifu_id,
          ord_id: row.ord_id,
          bind_card_id: row.bind_card_id,
        };
        billList.push(list);
      });
      //电子回单下载
      const payload = {
        operate_flag: type,
        batch_operate_list: billList,
      };
      // 批量重新结算或者结算
      await batchSettle(payload);
      this.$message.success('操作成功！');
      this.onSubmit('N');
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
      this.reSendSettleDetail = res.data;
    },
    // 设置默认formDown
    setDefaultFormDown() {
      this.formDown = {
        template_type: '2',
        show_fee_amt: '1',
        payer_name_type: 'B',
      };
    },
  },
};
</script>

<style lang="scss" scoped>
.select-all {
  height: 34px;
  padding-left: 10px;
  line-height: 34px;
}

.classify {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 400;
  line-height: 30px;
}

.select-input {
  ::v-deep .el-form-item__content {
    display: flex;
  }
}

.el-pagination {
  text-align: center;
}

.table-info {
  margin-top: 24px;
  background-color: #fff;
}

.table-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
}

.table-title {
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-align: left;
}

::v-deep .el-divider--horizontal {
  margin: 0;
}

.merchant-search {
  position: relative;

  ::v-deep .el-form-item__content {
    display: flex;
    width: 100%;
  }
}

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

.total-box {
  padding: 24px;
  margin-top: 24px;
  background-color: #fff;
  font-size: 14px;
  font-weight: 600;

  .total-content {
    display: flex;
    flex-wrap: wrap;
    padding-top: 12px;
    color: #4e5969;
    font-weight: 400;

    span {
      padding-right: 12px;
    }
  }
}

.tooltip-class {
  color: #0d6eff;
}
</style>
