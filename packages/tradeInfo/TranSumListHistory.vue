<template>
  <div class="wrapper">
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-position="top"
      class="table-filter"
    >
      <el-row>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="商户号" prop="huifu_id" size="small">
            <el-input
              v-model="form.huifu_id"
              clearable
              placeholder="请输入商户号"
            ></el-input>
            <!-- <el-select v-model="form.huifu_id" clearable placeholder="请选择商户号" multiple filterable collapse-tags>
                <el-option
                  v-for="(item, index) in huifu_id_list"
                  :key="index"
                  :label="item.value"
                  :value="item.huifu_id"
                />
              </el-select> -->
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="包含下级" prop="is_down_lev_chnl" size="small">
            <el-select
              v-model="form.is_down_lev_chnl"
              placeholder="请选择是否包含下级渠道商"
              clearable
            >
              <el-option label="是" value="Y" />
              <el-option label="否" value="N" />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="所属产品" prop="product_id" size="small">
            <!-- 当汇总模式没有勾选了交易细分汇总且汇总维度不是按总部维度汇总时所属产品筛选项禁用不参与筛选 -->
            <el-select
              v-model="form.product_id"
              placeholder="请选择产品"
              :disabled="!isTransactionSummary && form.is_sum_range !== '1'"
            >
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
          <el-form-item
            v-show="activeName === 'historyDay'"
            prop="trans_type"
            size="small"
          >
            <div slot="label" class="form-item-label">
              <span>交易方式</span>
              <el-tooltip
                content="选择类型为‘汇总统计’时，不支持终端类型为‘汇总统计’查询"
                placement="top"
              >
                <el-button
                  class="el-icon-info tooltip-button"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </div>
            <!-- 当汇总模式没有勾选了交易细分汇总且汇总维度不是按总部维度汇总时交易方式筛选项禁用不参与筛选 -->
            <el-select
              v-model="form.trans_type"
              placeholder="请选择交易方式"
              clearable
              :disabled="!isTransactionSummary && form.is_sum_range !== '1'"
            >
              <el-option
                v-for="item in tradeWayList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
              <el-option label="汇总统计" value="ZZ" />
              <el-option label="其他" value="13" />
            </el-select>
          </el-form-item>
        </el-col>
        <!-- 当汇总模式没有勾选了交易细分汇总且汇总维度不是按总部维度汇总时通道类型筛选项禁用不参与筛选 -->
        <!-- <el-col v-show="activeName === 'historyDay'">
          <el-form-item label="通道类型" size="small">
            <el-select
              v-model="form.channel_type"
              placeholder="请选择通道类型"
              :disabled="!isTransactionSummary && form.is_sum_range !== '1'"
            >
              <el-option value="" label="全部"></el-option>
              <el-option v-for="item in channel_type_list" :key="item.key" :label="item.label" :value="item.key" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-col
          v-show="activeName === 'historyDay'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item prop="device_type_name">
            <div slot="label" class="form-item-label">
              <span>终端类型</span>
              <el-tooltip
                content="选择类型为‘汇总统计’时，不支持交易类型为‘汇总统计’查询"
                placement="top"
              >
                <el-button
                  class="el-icon-info tooltip-button"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </div>
            <!-- 当汇总模式没有勾选了交易细分汇总且汇总维度不是按总部维度汇总时请选择终端类型筛选项禁用不参与筛选 -->
            <el-select
              v-model="form.device_type_name"
              placeholder="请选择终端类型"
              size="small"
              :disabled="!isTransactionSummary && form.is_sum_range !== '1'"
            >
              <el-option
                v-for="item in device_type_list"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
              <el-option label="汇总统计" value="ZZ" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-show="activeName === 'historyDay'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="卡类型">
            <!-- 当汇总模式没有勾选了交易细分汇总且汇总维度不是按总部维度汇总时卡类型筛选项禁用不参与筛选 -->
            <el-select
              v-model="form.card_type"
              placeholder="请选择卡类型"
              size="small"
              clearable
              :disabled="!isTransactionSummary && form.is_sum_range !== '1'"
            >
              <el-option key="" label="全部" value="" />
              <el-option key="D" label="借记卡" value="D" />
              <el-option key="C" label="贷记卡" value="C" />
              <el-option key="O" label="其他卡" value="O" />
              <el-option key="ZZ" label="汇总统计" value="ZZ" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-show="activeName === 'historyDay'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="按日汇总" prop="is_day_total" size="small">
            <el-select
              v-model="form.is_day_total"
              placeholder="请选择是否按日汇总"
              clearable
            >
              <el-option label="是" value="Y" />
              <el-option label="否" value="N" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-show="activeName === 'historyDay'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="汇总维度" prop="is_sum_range" size="small">
            <el-select v-model="form.is_sum_range">
              <el-option label="按商户维度" value="0" />
              <el-option label="按总部维度汇总" value="1" />
              <el-option label="按服务商维度汇总" value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item
            v-if="activeName === 'historyDay'"
            label="交易时间"
            prop="date_range"
            size="small"
          >
            <el-date-picker
              v-model="form.date_range"
              type="daterange"
              align="left"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              format="yyyy-MM-dd"
              :picker-options="pickerOptions"
            />
          </el-form-item>
          <el-form-item
            v-if="activeName === 'today'"
            label="交易时间"
            prop="time_range"
            size="small"
          >
            <el-date-picker
              v-model="form.time_range"
              type="daterange"
              align="left"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              format="yyyy-MM-dd"
              disabled
            />
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item
            label="汇总模式"
            prop="isTransactionSummary"
            size="small"
          >
            <el-checkbox
              v-model="isTransactionSummary"
              :disabled="form.is_sum_range === '1'"
              >交易细分汇总</el-checkbox
            >
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item>
            <el-button type="primary" size="small" @click="confirm"
              >查询</el-button
            >
            <el-button type="primary" size="small" @click="downloadSubmit"
              >下载</el-button
            >
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="table-box">
      <div class="table-title">
        {{
          isTransactionSummaryFieldShow ? "交易细分汇总" : "全部历史交易汇总"
        }}
      </div>
      <div>
        <el-table :data="table_data" highlight-current-row fit stripe>
          <normal-empty slot="empty"></normal-empty>
          <el-table-column
            fixed
            type="index"
            :index="table_index"
            label="序号"
          />
          <!-- 当汇总模式勾选了交易细分汇总时才显示该字段，下方有相同的逻辑判断时也是一样的意思 -->
          <el-table-column
            v-if="isTransactionSummaryFieldShow"
            prop="product_id"
            :formatter="product_id_desc"
            show-overflow-tooltip
            label="产品名称"
            width="150"
          />

          <el-table-column
            v-if="form.is_sum_range === '0'"
            prop="huifu_id"
            label="商户号"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '0'"
            prop="mer_name"
            label="商户名称"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '0'"
            prop="mer_short_name"
            label="商户简称"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '0'"
            prop="mer_hq_org_huifu_id"
            label="总部商户号"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '0'"
            prop="mer_hq_org_name"
            label="总部商户名称"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '0'"
            prop="ext_mer_id"
            label="外部商户号"
            width="200"
          />
          <el-table-column prop="trans_date" label="交易日期" width="125" />
          <el-table-column
            v-if="form.is_sum_range === '1'"
            prop="chains_id"
            show-overflow-tooltip
            label="总部Id"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '2'"
            prop="service_id"
            show-overflow-tooltip
            label="渠道商号"
            width="200"
          />
          <el-table-column
            v-if="form.is_sum_range === '2'"
            prop="service_name"
            show-overflow-tooltip
            label="渠道商名称"
            width="200"
          />

          <el-table-column
            v-if="isTransactionSummaryFieldShow"
            :formatter="transType"
            prop="trans_type"
            show-overflow-tooltip
            label="交易方式"
            width="115"
          />
          <el-table-column
            v-if="isTransactionSummaryFieldShow"
            :formatter="transDcType"
            prop="card_type"
            label="卡类型"
            show-overflow-tooltip
            min-width="100"
          />
          <el-table-column
            v-if="isTransactionSummaryFieldShow"
            prop="device_type"
            :formatter="deviceTypeMap"
            label="终端类型"
            show-overflow-tooltip
            min-width="100"
          />
          <el-table-column
            :formatter="formatAmt"
            prop="real_receive_amt"
            show-overflow-tooltip
            label="总实收金额"
            width="115"
          >
            <template slot="header">
              <span>总实收金额</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="总实收金额：消费成功总金额-退款成功总金额-总消费成功手续费+退款总手续费"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>

          <el-table-column
            :formatter="formatAmt"
            prop="real_receive_fee_amt"
            show-overflow-tooltip
            label="总实收手续费"
            width="125"
          >
            <template slot="header">
              <span>总实收手续费</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="总实收手续费： 总的正向（消费）成功交易订单手续费金额-总的反向（退款）交易订单手续费金额"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <!-- 2 总收款金额-改为‘消费成功总金额（元）：总的正向（消费）成功交易订单金额-商家实扣优惠券总金额（不跟订单金额结算） -->
          <el-table-column
            :formatter="formatAmt"
            prop="trans_amt"
            label="消费成功总金额（元）"
            show-overflow-tooltip
            width="200"
          >
            <template slot="header">
              <span>消费成功总金额（元）</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="消费成功总金额（元）：总的正向（消费）成功交易订单金额-商家实扣优惠券总金额（不跟订单金额结算）"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            prop="trans_num"
            show-overflow-tooltip
            label="消费成功总笔数"
            width="135"
          >
            <template slot="header">
              <span>消费成功总笔数</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="消费成功总笔数：总的正向（消费）成功交易订单笔数"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            prop="fee_amt"
            label="消费成功手续费（元）"
            show-overflow-tooltip
            min-width="200"
          >
            <template slot="header">
              <span>消费成功手续费（元）</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="消费成功手续费（元）：正向（消费）成功订单手续费金额"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            prop="post_fee_amt"
            label="交易后收手续费"
            show-overflow-tooltip
            min-width="150"
          >
            <template slot="header">
              <span>交易后收手续费</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="交易后收手续费（总）：后收部分手续费"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            :formatter="formatAmt"
            prop="ref_amt"
            show-overflow-tooltip
            label="退款成功总金额（元）"
            width="200"
          >
            <template slot="header">
              <span>退款成功总金额（元）</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="退款成功总金额（元）：反向（退款）成功总金额"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            prop="ref_num"
            show-overflow-tooltip
            label="退款成功总笔数"
            width="135"
            ><template slot="header">
              <span>退款成功总笔数</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="退款成功总笔数：反向（退款）成功总笔数"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            :formatter="formatAmt"
            prop="ref_fee_amt"
            show-overflow-tooltip
            label="退款成功总手续费（元）"
            min-width="200"
          >
            <template slot="header">
              <span>退款成功总手续费（元）</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="退款成功总手续费（元）：总的反向（退款）交易订单手续费金额"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            prop="(trans_num + ref_num )"
            show-overflow-tooltip
            label="总交易笔数"
            min-width="115"
          >
            <template slot="header">
              <span>总交易笔数</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="总交易笔数：总的正向（消费）成功交易订单笔数+反向（退款）成功总笔数"
              >
                <el-button
                  icon="el-icon-info"
                  size="mini"
                  type="text"
                ></el-button>
              </el-tooltip>
            </template>
            <template slot-scope="scope">
              {{ parseInt(scope.row.trans_num) + parseInt(scope.row.ref_num) }}
            </template>
          </el-table-column>
        </el-table>
        <br />
        <el-pagination
          v-if="table_data.length > 0"
          background
          :current-page.sync="form.page_num"
          :total="total_count"
          :page-size.sync="form.page_size"
          @prev-click="handleNumChange"
          @next-click="handleNumChange"
          @size-change="handleSizeChange"
          @current-change="handleNumChange"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import {
  transQueryTranSumListHistory,
  transDownloadTranSumListHistory,
} from "@/api/trans";
import { cutOutNum, accSub, accAdd } from "@/utils/comm";
import moment from "moment";
import { default as global_enum } from "@/global.conf.js";

export default {
  name: "TranSumList",
  components: {},
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      tradeWayList: global_enum.MEANS_OF_TRANSACTION,
      activeName: "historyDay",
      todaySumShow: false, // 是否展示今日汇总弹框
      pickerOptions: {
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 6);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            },
          },
        ],
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      },
      table_index: 1,
      huifu_id_list: [],
      form: {
        mer_short_name: "",
        huifu_id: "",
        product_id: "",
        is_day_total: "Y",
        trans_type: "ZZ",
        pay_type: "",
        device_type_name: "",
        channel_type: "", //通道类型
        date_range: "",
        time_range: [new Date().getTime(), new Date().getTime()],
        page_size: 10,
        page_num: 1,
        is_sum_range: "0",
        card_type: "",
        is_down_lev_chnl: "Y",
      },
      table_data: [],
      bindMerchs: [],
      total_count: 0,
      device_type_list: global_enum.TERMINAL_TYPE,

      rules: {
        time_range: [
          {
            required: true,
            message: "交易日期不能为空",
            trigger: "change",
          },
        ],
        date_range: [
          {
            required: true,
            message: "交易日期不能为空",
            trigger: "change",
          },
        ],
        product_id: [
          {
            required: true,
            trigger: "blur",
            message: "请选择产品",
          },
        ],
        is_day_total: [
          {
            required: true,
            trigger: "blur",
            message: "请选择按日汇总",
          },
        ],
      },
      channel_type_list: [],
      isTransactionSummary: true, //是否勾选交易细分汇总
      isTransactionSummaryFieldShow: true, //当勾选交易细分汇总时需要额外显示的字段是否显示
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
  watch: {
    // 当汇总维度是按总部维度汇总时，汇总模式筛选功能将不可用且要默认勾选
    "form.is_sum_range"(newVal) {
      if (newVal === "1") {
        this.isTransactionSummary = true;
      }
    },
  },
  created: function () {
    this.form.product_id = this.products[0].product_id;
    this.channel_type_list = global_enum.trade_channel_type_list_enums_new;
  },

  methods: {
    handleClick() {
      this.form.page_size = 10;
      this.form.page_num = 1;
      this.table_data = [];
      this.total_count = 0;
    },
    handleNumChange(val) {
      this.form.page_num = val;
      this.onSubmit();
    },
    /**
     * @description 控制当勾选交易细分汇总时需要额外显示的字段是否显示
     * @returns {void}
     */
    handleTransactionSummaryFieldShow() {
      // 因为日期可能为空所以需要表单验证完了确定可以进入到查询动作后再去变动表头
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 当汇总维度是按总部维度汇总时，汇总模式筛选功能将不可用，表头按照之前的逻辑正常显示。当汇总维度不是按总部维度汇总时，根据汇总模式是否勾选去变动表头。
          this.isTransactionSummaryFieldShow = this.isTransactionSummary;
        }
      });
    },

    confirm() {
      this.form.page_num = 1;
      this.onSubmit();
      // 当点击查询按钮是调用该方法判断是否显示交易细分汇总时需要额外显示的字段
      this.handleTransactionSummaryFieldShow();
    },
    onSubmit() {
      this.$refs.form.validate((valid) => {
        if (!valid) {
          return;
        }
        const {
          isTransactionSummary,
          form: {
            mer_short_name,
            huifu_id,
            product_id,
            is_day_total,
            is_sum_range,
            trans_type,
            channel_type,
            device_type_name,
            date_range,
            card_type,
            page_size,
            page_num,
            is_down_lev_chnl,
          },
          channel_huifu_id,
        } = this;
        const begin_trans_date =
          date_range && date_range[0]
            ? moment(date_range[0]).format("YYYY-MM-DD")
            : "";
        const end_trans_date =
          date_range && date_range[1]
            ? moment(date_range[1]).format("YYYY-MM-DD")
            : "";
        const params = {
          mer_short_name,
          product_id,
          is_sum_day: is_day_total,
          is_sum_range, //汇总维度 0-按商户维度汇总 1-按总部维度汇总
          trans_type,
          channel_type,
          device_type: device_type_name,
          begin_trans_date,
          end_trans_date,
          page_size,
          page_num,
          browserLoadingFlag: true,
          card_type,
          is_down_lev_chnl,
          huifu_ids: huifu_id ? [huifu_id] : [],
          service_id: channel_huifu_id,
        };
        // 当汇总模式不为交易细分汇总且当汇总维度不是按总部维度汇总时，交易方式，通道类型，终端类型，卡类型都传‘汇总统计’类型
        if (!isTransactionSummary && is_sum_range !== "1") {
          params.trans_type = "ZZ";
          params.channel_type = "ZZ";
          params.device_type = "ZZ";
          params.card_type = "ZZ";
        }

        transQueryTranSumListHistory(params).then((response) => {
          this.table_data = response.trans_sum_result || [];
          this.countTableData(this.table_data);
          this.total_count = Number(response.total);
        });
      });
    },
    downloadSubmit() {
      this.$refs.form.validate((valid) => {
        if (!valid) {
          return;
        }
        this.$confirm(
          "单次下载仅支持最大10W条数据，如数据量大，建议分次下载。",
          "是否下载交易汇总数据？",
          {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }
        ).then(() => {
          if (this.total_count > 100000) {
            this.$message.warning("已超过10W条，建议分次下载");
            return;
          }
          // 历史汇总下载
          const {
            isTransactionSummary,
            form: {
              mer_short_name,
              huifu_id,
              product_id,
              is_day_total,
              is_sum_range,
              trans_type,
              channel_type,
              device_type_name,
              date_range,
              card_type,
              page_size,
              page_num,
              is_down_lev_chnl,
            },
            channel_huifu_id,
          } = this;
          const begin_trans_date =
            date_range && date_range[0]
              ? moment(date_range[0]).format("YYYY-MM-DD")
              : "";
          const end_trans_date =
            date_range && date_range[1]
              ? moment(date_range[1]).format("YYYY-MM-DD")
              : "";
          const params = {
            mer_short_name,
            product_id,
            is_sum_day: is_day_total,
            is_sum_range, //汇总维度 0-按商户维度汇总 1-按总部维度汇总
            trans_type,
            channel_type,
            device_type: device_type_name,
            begin_trans_date,
            end_trans_date,
            page_size,
            page_num,
            browserLoadingFlag: true,
            card_type,
            is_down_lev_chnl,
            huifu_ids: huifu_id ? [huifu_id] : [],
            service_id: channel_huifu_id,
          };
          // 当汇总模式不为交易细分汇总且当汇总维度不是按总部维度汇总时，交易方式，通道类型，终端类型，卡类型都传‘汇总统计’类型
          if (!isTransactionSummary && is_sum_range !== "1") {
            params.trans_type = "ZZ";
            params.channel_type = "ZZ";
            params.device_type = "ZZ";
            params.card_type = "ZZ";
          }

          transDownloadTranSumListHistory(params).then((response) => {
            this.$notify({
              title: "提示",
              message:
                "文件生成中，前往下载中心下载，令牌:" + response.token_no,
              duration: 0,
            });
            this.$emit("downloadHistory", response.token_no);
          });
        });
      });
    },
    // 今日汇总
    todaySumBtn() {
      this.todaySumShow = true;
    },

    formatAmt(row, column, cellValue) {
      return cutOutNum(cellValue);
    },
    handleSizeChange(val) {
      this.form.page_size = val;
      this.form.page_num = 1;
      this.onSubmit();
    },

    product_id_desc(row, column, cellValue) {
      if (!cellValue) {
        return "";
      }
      let desc = "";
      for (const item of this.products) {
        if (item.product_id === cellValue) {
          desc = item.product_name;
        }
      }
      return desc;
    },
    transType(row, column, cellValue) {
      if (cellValue === "01") {
        return "刷卡";
      } else if (cellValue === "05") {
        return "支付宝";
      } else if (cellValue === "04") {
        return "微信";
      } else if (cellValue === "02") {
        return "银联二维码";
      } else if (cellValue === "03") {
        return "银联统一支付";
      } else if (cellValue === "07") {
        return "网银";
      } else if (cellValue === "06") {
        return "数字货币";
      } else if (cellValue === "08") {
        return "快捷";
      } else if (cellValue === "09") {
        return "代发";
      } else if (cellValue === "10") {
        return "代扣";
      } else if (cellValue === "11") {
        return "手机WAP支付";
      } else if (cellValue === "12") {
        return "转账";
      } else if (cellValue === "13") {
        return "其它";
      } else if (cellValue === "21") {
        return "全域资金管理";
      } else if (cellValue === "22") {
        return "银行大额支付";
      }
      return cellValue;
    },
    transDcType(row, column, cellValue) {
      if (cellValue === "D") {
        return "借记卡";
      } else if (cellValue === "C") {
        return "贷记卡";
      } else if (cellValue === "S") {
        return "准贷记卡";
      } else if (cellValue === "P") {
        return "预付费卡";
      } else if (cellValue === "O") {
        return "其他卡";
      } else if (cellValue === "ZZ") {
        return "汇总统计";
      }
      return "";
    },
    // 获取终端类型文案展示
    deviceTypeMap(row, column, cellValue) {
      const item = this.device_type_list.find(
        (item) => item.value === cellValue
      );
      return item?.label || "";
    },
    /**
     * 对表格数据做处理和计算
     * 遍历表格，对特定字段按照公式进行计算
     * @param {array} tableData 表格数据
     * @returns {array} 表格数据
     */
    countTableData(tableData) {
      // eslint-disable-next-line @fone/if-annotation
      if (tableData.length) {
        // eslint-disable-next-line array-callback-return
        tableData.map((item) => {
          //总实收金额：消费成功总金额-退款成功总金额-总消费成功手续费+退款总手续费
          //real_receive_amt = trans_amt - ref_amt - fee_amt + ref_fee_amt
          const t1 = accSub(item.trans_amt, item.ref_amt);
          const t2 = accSub(t1, item.fee_amt);
          item.real_receive_amt = accAdd(t2, item.ref_fee_amt);

          //总实收手续费 总的正向（消费）成功交易订单手续费金额-总的反向（退款）交易订单手续费金额
          //real_receive_fee_amt = fee_amt - ref_fee_amt
          item.real_receive_fee_amt = accSub(item.fee_amt, item.ref_fee_amt);
        });
      }
    },
  },
};
</script>
