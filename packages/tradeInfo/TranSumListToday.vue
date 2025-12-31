<template>
  <div class="wrapper">
    <el-form ref="form" :model="form" :rules="rules" label-position="top" class="table-filter">
      <el-row>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="所属产品" prop="product_id" size="small">
            <!-- 当汇总模式没有勾选了交易细分汇总时所属产品筛选项禁用不参与筛选 -->
            <el-select v-model="form.product_id" placeholder="请选择产品" :disabled="!isTransactionSummary">
              <el-option
                v-for="(product, index) in products"
                :key="index"
                :label="product.product_name"
                :value="product.product_id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="包含下级" prop="is_contains_lower" size="small">
            <el-select v-model="form.is_contains_lower" placeholder="请选择是否包含下级渠道商" clearable>
              <el-option label="是" value="Y" />
              <el-option label="否" value="N" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="商户号" prop="huifu_id" size="small">
            <el-input v-model="form.huifu_id" placeholder="请输入商户号" clearable></el-input>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="商户名" prop="mer_name" size="small">
            <el-input v-model="form.mer_name" placeholder="请输入商户名" clearable></el-input>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item v-show="activeName === 'today'" label="交易方式" prop="pay_type" size="small">
            <!-- 当汇总模式没有勾选了交易细分汇总时交易方式筛选项禁用不参与筛选 -->
            <el-select v-model="form.pay_type" placeholder="请选择交易方式" clearable :disabled="!isTransactionSummary">
              <el-option v-for="item in tradeWayList" :key="item.value" :label="item.label" :value="item.value" />
              <el-option label="汇总统计" value="-1" />
              <el-option label="其他" value="13" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item v-if="activeName === 'today'" label="交易时间" prop="time_range" size="small">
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
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item label="汇总模式" prop="isTransactionSummary" size="small">
            <el-checkbox v-model="isTransactionSummary">交易细分汇总</el-checkbox>
          </el-form-item>
        </el-col>
        <el-col class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6" style="padding-left: 12px; padding-right: 12px;">
          <el-form-item class="btn-cls">
            <el-button type="primary" size="small" @click="confirm">查询</el-button>
            <el-button type="primary" size="small" @click="downloadSubmit">下载</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-card v-if="table_data && table_data.length" shadow="never" class="sum-info">
      <el-descriptions :column="Number(5)">
        <el-descriptions-item label="总实收金额">{{ summaryInfo.trans_amt_acutal }}</el-descriptions-item>
        <el-descriptions-item label="消费成功总金额">{{ summaryInfo.trans_amt }}</el-descriptions-item>
        <el-descriptions-item label="退款成功总金额">{{ summaryInfo.refund_amt }}</el-descriptions-item>
        <el-descriptions-item label="总实收手续费">{{ summaryInfo.trans_fee_amt_nw }}</el-descriptions-item>
        <el-descriptions-item label="退款成功总手续费">{{ summaryInfo.refund_fee_amt }}</el-descriptions-item>
        <el-descriptions-item label="总交易笔数">{{ transactionSum }}</el-descriptions-item>
        <el-descriptions-item label="消费成功总笔数">{{ summaryInfo.trans_num }}</el-descriptions-item>
        <el-descriptions-item label="退款成功总笔数">{{ summaryInfo.refund_num }}</el-descriptions-item>
        <el-descriptions-item label="消费成功手续费">{{ summaryInfo.trans_fee_amt }}</el-descriptions-item>
        <el-descriptions-item label="交易后收手续费">{{ summaryInfo.trans_fee_amt_ar }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
    <div class="table-box">
      <el-tabs v-model="activeSubName" @tab-click="handleTabClick">
        <el-tab-pane :label="isTransactionSummaryFieldShow ? '交易细分汇总' : '全部交易汇总'" name="today-total-all" />
        <!-- <el-tab-pane label="分项交易汇总" name="today-total-merchant" /> -->
      </el-tabs>

      <div>
        <el-table :data="table_data" highlight-current-row fit stripe>
          <normal-empty slot="empty"></normal-empty>
          <el-table-column fixed type="index" :index="table_index" label="序号" />
          <!-- 当汇总模式勾选了交易细分汇总时才显示该字段，下方有相同的逻辑判断时也是一样的意思 -->
          <el-table-column
            v-if="isTransactionSummaryFieldShow"
            prop="product_name"
            show-overflow-tooltip
            label="产品名称"
            width="150"
          />
          <el-table-column prop="huifu_id" label="商户号" width="200" />
          <el-table-column prop="mer_name" label="商户名" width="200" />
          <el-table-column prop="mer_short_name" label="商户简称" min-width="180" />
          <el-table-column prop="mer_hq_org_huifu_id" label="总部商户号" min-width="180" />
          <el-table-column prop="mer_hq_org_name" label="总部商户名称" min-width="180" />
          <el-table-column prop="ext_mer_id" label="外部商户号" min-width="180" />
          <el-table-column prop="trans_date" label="交易日期" width="125" />
          <el-table-column
            v-if="isTransactionSummaryFieldShow"
            :formatter="transType"
            prop="trans_type"
            show-overflow-tooltip
            label="交易方式"
            width="115"
          />
          <el-table-column :formatter="formatAmt" prop="net_amt" show-overflow-tooltip label="总实收金额" width="150">
            <template slot="header">
              <span>总实收金额</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="总实收金额：消费成功总金额-退款成功总金额-总消费成功手续费+退款总手续费"
              >
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            :formatter="formatAmt"
            prop="net_fee_amt"
            show-overflow-tooltip
            label="总实收手续费"
            width="125"
          >
            <template slot="header">
              <span>总实收手续费</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="总实收手续费：总的正向（消费）成功交易订单手续费金额-总的反向（退款）交易订单手续费金额"
              >
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column prop="(trans_cnt + ref_cnt )" show-overflow-tooltip label="总交易笔数" width="115">
            <template slot="header">
              <span>总交易笔数</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="总交易笔数：总的正向（消费）成功交易订单笔数+反向（退款）成功总笔数"
              >
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
            <template slot-scope="scope">
              {{ parseInt(scope.row.trans_cnt) + parseInt(scope.row.ref_cnt) }}
            </template>
          </el-table-column>
          <el-table-column
            :formatter="formatAmt"
            prop="trans_amt"
            show-overflow-tooltip
            label="消费成功总金额（元）"
            width="200"
            ><template slot="header">
              <span>消费成功总金额（元）</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="消费成功总金额（元）：总的正向（消费）成功交易订单金额-商家实扣优惠券总金额（不跟订单金额结算）"
              >
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column prop="trans_cnt" label="消费成功总笔数" show-overflow-tooltip min-width="150">
            <template slot="header">
              <span>消费成功总笔数</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="消费成功总笔数：总的正向（消费）成功交易订单笔数"
              >
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column
            prop="fee_amt"
            :formatter="formatAmt"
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
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column prop="trans_fee_amt_ar" label="交易后收手续费" show-overflow-tooltip min-width="135">
            <template slot="header">
              <span>交易后收手续费</span>
              <el-tooltip class="tooltip-class" placement="top" content="交易后收手续费（总）：后收部分手续费">
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <!-- 总退款金额-改为’退款成功总金额（元）‘：反向（退款）成功总金额 -->
          <el-table-column prop="ref_amt" label="退款成功总金额（元）" show-overflow-tooltip min-width="200">
            <template slot="header">
              <span>退款成功总金额（元）</span>
              <el-tooltip class="tooltip-class" placement="top" content="退款成功总金额（元）：反向（退款）成功总金额">
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <!-- 总退款笔数-改为’退款成功笔数‘：反向（退款）成功总笔数 -->
          <el-table-column prop="ref_cnt" label="退款成功总笔数" show-overflow-tooltip min-width="150">
            <template slot="header">
              <span>退款成功总笔数</span>
              <el-tooltip class="tooltip-class" placement="top" content="退款成功总笔数：反向（退款）成功总笔数">
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <!-- 总退款手续费：总的反向（退款）交易订单手续费金额。注：仅包含交易手续费。注：仅包含交易手续费 -->
          <el-table-column prop="ref_fee" label="退款成功总手续费（元）" show-overflow-tooltip min-width="200">
            <template slot="header">
              <span>退款成功总手续费（元）</span>
              <el-tooltip
                class="tooltip-class"
                placement="top"
                content="退款成功总手续费（元）  总的反向（退款）交易订单手续费金额"
              >
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
          <!-- <el-table-column prop="bagent_id" show-overflow-tooltip label="渠道商ID" width="200" /> -->
          <!-- <el-table-column prop="bagent_name" show-overflow-tooltip label="渠道商名称" width="200" /> -->
          <el-table-column prop="channel_id" show-overflow-tooltip label="上级渠道商ID" width="200" />
          <el-table-column prop="channel_name" show-overflow-tooltip label="上级渠道商名称" width="200" />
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
        ></el-pagination>
      </div>
    </div>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import { default as global_enum } from '@/global.conf';
import { transQueryTranSumTodayList, transDownloadTranSumTodayList } from '@/api/trans';
import { cutOutNum, isListNotEmpty, accSub, accAdd } from '@/utils/comm';
import moment from 'moment';

export default {
  name: 'TranSumList',
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      tradeWayList: global_enum.MEANS_OF_TRANSACTION,
      activeName: 'today',
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 6);
              picker.$emit('pick', [start, end]);
            },
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            },
          },
        ],
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      },
      table_index: 1,
      form: {
        product_id: '',
        is_day_total: '',
        trans_type: '',
        pay_type: '',
        date_range: '',
        time_range: [new Date().getTime(), new Date().getTime()],
        huifu_id: '',
        mer_name: '',
        page_size: 10,
        channel_type: '', //通道类型
        device_type_name: '',
        is_contains_lower: '',
        page_num: 1,
        dc_type: [],
      },
      table_data: [],
      total_count: 0,
      device_type_list: {
        智能POS: '智能POS',
        扫码POS: '扫码POS',
        台牌: '台牌',
        扫脸设备: '扫脸设备',
        传统POS: '传统POS',
        其他: '其他',
        汇总统计: '汇总统计',
      },
      rules: {
        date_range: [
          {
            required: true,
            message: '交易日期不能为空',
            trigger: 'change',
          },
        ],
        time_range: [
          {
            required: true,
            message: '交易日期不能为空',
            trigger: 'change',
          },
        ],
        product_id: [
          {
            required: true,
            trigger: 'blur',
            message: '请选择产品',
          },
        ],
        is_day_total: [
          {
            required: true,
            trigger: 'blur',
            message: '请选择按日汇总',
          },
        ],
      },
      channel_type_list: [],
      activeSubName: 'today-total-all',
      ignorePayType: 'N', //汇总标签（是否忽略payType，进行商户维度汇总；Y-忽略payTye传值）
      isTransactionSummary: true, //是否勾选交易细分汇总
      isTransactionSummaryFieldShow: true, //当勾选交易细分汇总时需要额外显示的字段是否显示
      summaryInfo: {
        refund_amt: '', // 退款金额
        refund_fee_amt: '', // 退款手续费
        refund_num: '', // 退款笔数
        trans_amt: '', // 收款金额
        trans_amt_acutal: '', // 实收金额
        trans_fee_amt: '', // 手续费
        trans_fee_amt_ar: '', // 后收手续费
        trans_fee_amt_nw: '', // 实收手续费
        trans_num: '', // 收款笔数
      },
    };
  },
  computed: {
    // ...mapGetters(['products', 'mer_huifu_id']),
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    // 总交易笔数
    transactionSum() {
      const { trans_num, refund_num } = this.summaryInfo;
      if (!trans_num || !refund_num) {
        return '';
      }
      return Number(trans_num) + Number(refund_num);
    },
  },
  created: function () {
    this.form.product_id = this.products[0].product_id;
    if (isListNotEmpty(global_enum.trade_channel_type_list_enums)) {
      this.channel_type_list = global_enum.trade_channel_type_list_enums;
    }
  },

  methods: {
    //tab 切换事件
    handleTabClick() {
      let { pay_type } = this.form;
      if (this.activeSubName === 'today-total-all') {
        this.ignorePayType = 'N';
      } else {
        this.ignorePayType = 'Y';
        pay_type = '-1'; //如果选择了分项交易汇总，则pay_type传-1
      }
      this.form.pay_type = pay_type;
    },
    // eslint-disable-next-line @fone/func-annotation
    downloadSubmit() {
      this.$refs.form.validate((valid) => {
        if (!valid) {
          return;
        }
        this.$confirm('单次下载仅支持最大10W条数据，如数据量大，建议分次下载。', '是否下载交易汇总数据？', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          if (this.total_count > 100000) {
            this.$message.warning('已超过10W条，建议分次下载');
            return;
          }
          const {
            isTransactionSummary,
            form: { huifu_id, product_id, pay_type, channel_type, time_range, mer_name, is_contains_lower },
          } = this;
          const trans_start_date = time_range && time_range[0] ? moment(time_range[0]).format('YYYYMMDD') : '';
          const trans_end_date = time_range && time_range[1] ? moment(time_range[1]).format('YYYYMMDD') : '';
          const params = {
            product_id,
            trans_type: pay_type,
            channel_type,
            trans_start_date,
            trans_end_date,
            huifu_ids: huifu_id ? [huifu_id] : [],
            mer_name,
            is_contains_lower,
            browserLoadingFlag: true,
          };
          // 当汇总模式不为交易细分汇总时交易方式trans_type=-1
          if (!isTransactionSummary) {
            params.trans_type = '-1';
          }
          // 当日汇总下载
          transDownloadTranSumTodayList(params).then((response) => {
            this.$notify({
              title: '提示',
              message: '文件生成中，前往下载中心下载，令牌:' + response.token_no,
              duration: 0,
            });
            this.$emit("downloadToday", response.token_no);

          });
        });
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    handleClick() {
      this.form.page_size = 10;
      this.form.page_num = 1;
      this.table_data = [];
      this.total_count = 0;
    },
    // eslint-disable-next-line @fone/func-annotation
    handleNumChange(val) {
      this.form.page_num = val;
      this.onSubmit();
    },
    /**
     * @description 控制当勾选交易细分汇总时需要额外显示的字段是否显示
     * @returns {void}
     */
    handleTransactionSummaryFieldShow() {
      this.isTransactionSummaryFieldShow = this.isTransactionSummary;
    },
    // eslint-disable-next-line @fone/func-annotation
    confirm() {
      this.form.page_num = 1;
      this.onSubmit();
      // 当点击查询按钮是调用该方法判断是否显示交易细分汇总时需要额外显示的字段
      this.handleTransactionSummaryFieldShow();
    },
    // eslint-disable-next-line @fone/func-annotation
    onSubmit() {
      this.$refs.form.validate(async (valid) => {
        if (!valid) {
          return;
        }
        const {
          isTransactionSummary,
          form: {
            huifu_id,
            product_id,
            pay_type,
            channel_type,
            time_range,
            mer_name,
            is_contains_lower,
            page_size,
            page_num,
          },
        } = this;
        const trans_start_date = time_range && time_range[0] ? moment(time_range[0]).format('YYYYMMDD') : '';
        const trans_end_date = time_range && time_range[1] ? moment(time_range[1]).format('YYYYMMDD') : '';
        const params = {
          product_id,
          trans_type: pay_type,
          channel_type,
          trans_start_date,
          trans_end_date,
          huifu_ids: huifu_id ? [huifu_id] : [],
          mer_name,
          page_size,
          need_all_sum: '1',
          is_contains_lower,
          page_num: page_num,
          browserLoadingFlag: true,
        };
        // 当汇总模式不为交易细分汇总时交易方式trans_type=-1‘汇总统计’类型
        if (!isTransactionSummary) {
          params.trans_type = '-1';
        }
        // 当日汇总查询
        const response = await transQueryTranSumTodayList(params);
        const { result, total_count, trans_summary_sum } = response;
        this.table_data = result || [];
        this.total_count = Number(total_count);
        this.summaryInfo = trans_summary_sum;
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    formatAmt(row, column, cellValue) {
      return cutOutNum(cellValue);
    },
    // eslint-disable-next-line @fone/func-annotation
    handleSizeChange(val) {
      this.form.page_size = val;
      this.form.page_num = 1;
      this.onSubmit();
    },
    // eslint-disable-next-line @fone/func-annotation
    // eslint-disable-next-line complexity
    transType(row, column, cellValue) {
      if (this.activeName === 'today') {
        if (cellValue === '100') {
          return '刷卡';
        } else if (cellValue === '101') {
          return '支付宝';
        } else if (cellValue === '102') {
          return '微信';
        } else if (cellValue === '103') {
          return '银联二维码';
        } else if (cellValue === '104') {
          return '支付宝直连';
        } else if (cellValue === '105') {
          return '微信直连';
        } else if (cellValue === '106') {
          return '数字货币';

          //三位的code是原逻辑。切换到mongo后，返回的都是两位的code
        } else if (cellValue === '01') {
          return '刷卡';
        } else if (cellValue === '05') {
          return '支付宝';
        } else if (cellValue === '04') {
          return '微信';
        } else if (cellValue === '02') {
          return '银联二维码';
        } else if (cellValue === '03') {
          return '银联统一支付';
        } else if (cellValue === '07') {
          return '网银';
        } else if (cellValue === '06') {
          return '数字货币';
        } else if (cellValue === '08') {
          return '快捷';
        } else if (cellValue === '09') {
          return '代发';
        } else if (cellValue === '10') {
          return '代扣';
        } else if (cellValue === '11') {
          return '手机WAP支付';
        } else if (cellValue === '12') {
          return '转账';
        } else if (cellValue === '13') {
          return '其它';
        } else if (cellValue === '21') {
          return '全域资金管理';
        } else if (cellValue === '22') {
          return '银行大额支付';
        }
        return '';
      }
      return cellValue;
    },
    // eslint-disable-next-line @fone/func-annotation
    transDcType(row, column, cellValue) {
      if (cellValue === 'D') {
        return '借记卡';
      } else if (cellValue === 'C') {
        return '贷记卡';
      } else if (cellValue === 'S') {
        return '准贷记卡';
      } else if (cellValue === 'P') {
        return '预付费卡';
      } else if (cellValue === 'O') {
        return '其他卡';
      } else if (cellValue === '汇总统计') {
        return '汇总统计';
      }
      return '';
    },
    /**
     * 对表格数据做处理和计算
     * 遍历表格，对特定字段按照公式进行计算
     * @param {array} tableData 表格数据
     * @returns {array} 表格数据
     */
    countTableData(tableData) {
      if (tableData.length) {
        // eslint-disable-next-line array-callback-return
        tableData.map((item) => {
          //总实收金额：消费成功总金额-退款成功总金额-总消费成功手续费+退款总手续费
          //real_receive_amt = trans_amt - ref_amt - fee_amt + ref_fee
          const t1 = accSub(item.trans_amt, item.ref_amt);
          const t2 = accSub(t1, item.fee_amt);
          item.real_receive_amt = accAdd(t2, item.ref_fee);

          //总实收手续费 总的正向（消费）成功交易订单手续费金额-总的反向（退款）交易订单手续费金额
          //real_receive_fee_amt = fee_amt - ref_fee
          item.real_receive_fee_amt = accSub(item.fee_amt, item.ref_fee);
        });
      }
    },
  },
};
</script>
<style lang="css" scoped>
.sum-info {
  margin-bottom: 16px;
}
</style>
