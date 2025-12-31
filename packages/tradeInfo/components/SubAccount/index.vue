<template>
  <div>
    <el-form
      ref="elForm"
      class="el-from el-form1642496908123"
      :model="searchFormData"
      size="small"
      label-width="100px"
      label-position="top"
      :rules="rules"
    >
      <el-row>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="产品号" prop="product_id">
            <el-select v-model="searchFormData.product_id" placeholder="请选择" :style="{ width: '100%' }">
              <el-option
                v-for="(item, index) in products"
                :key="index"
                :label="item.product_name"
                :value="item.product_id"
                :disabled="item.disabled"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-if="subType === 'mer'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="商户号" prop="out_huifu_id">
            <div slot="label" class="form-item-label">
              <span>商户号</span>
              <el-checkbox v-model="searchFormData.sub_mer_flag" true-label="Y" false-label="N"
                >是否包含下级</el-checkbox
              >
            </div>
            <el-input v-model="searchFormData.out_huifu_id" clearable placeholder="请输入商户号">
              <el-select slot="prepend" v-model="merchantIdType" placeholder="请选择" style="width: 125px">
                <el-option label="分账发起方" value="out"></el-option>
                <el-option label="分账接收方" value="in"></el-option>
              </el-select>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="分账起止时间" prop="rang_date">
            <el-date-picker
              v-model="searchFormData.rang_date"
              type="datetimerange"
              :picker-options="pickerOptions"
              :default-time="['00:00:00', '23:59:59']"
              :style="{ width: '100%' }"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              range-separator="-"
              :clearable="false"
              @change="datePickerChange"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col
          v-if="subType === 'mer'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="交易类型">
            <el-select v-model="searchFormData.trans_major_category" placeholder="请选择" :style="{ width: '100%' }">
              <el-option label="全部" value=""></el-option>
              <el-option label="消费" value="1"></el-option>
              <el-option label="退款" value="2"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-if="subType === 'mer'"
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="分账类型">
            <el-select v-model="searchFormData.div_type" placeholder="请选择" :style="{ width: '100%' }">
              <el-option label="全部" value=""></el-option>
              <el-option label="实时" value="0"></el-option>
              <el-option label="延时" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="支付方式">
            <el-select v-model="searchFormData.console_pay_type" placeholder="请选择" :style="{ width: '100%' }">
              <el-option value="" label="全部" />
              <el-option
                v-for="(item, index) in console_pay_type_list"
                :key="index"
                :label="item.label"
                :value="item.key"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="订单号" prop="ord_id">
            <el-input v-model="orderIdData.input_ord_id" placeholder="请输入">
              <el-select slot="prepend" v-model="orderIdData.searchOrderType" placeholder="请选择" style="width: 120px">
                <el-option label="分账全局流水号" value="hf_seq_id"></el-option>
                <el-option label="分账请求流水号" value="req_seq_id"></el-option>
                <el-option label="原交易全局流水号" value="trans_hf_seq_id"></el-option>
                <el-option label="原商户交易订单号" value="trans_req_seq_id"></el-option>
                <el-option label="原交易订单号" value="trans_ord_id"></el-option>
                <el-option label="原通道交易订单号" value="party_order_id"></el-option>
                <el-option label="退款原交易全局流水号" value="refund_org_trans_hf_seq_id"></el-option>
              </el-select>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label="账务状态">
            <el-select v-model="searchFormData.acct_stat" placeholder="请选择" :style="{ width: '100%' }">
              <el-option
                v-for="item in acctStatEnums"
                :key="item.key"
                :label="item.label"
                :value="item.key"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label="资金解冻时间">
            <el-date-picker
              v-model="searchFormData.freerage_date"
              type="datetimerange"
              :default-time="['00:00:00', '23:59:59']"
              :picker-options="pickerOptionsFree"
              :style="{ width: '100%' }"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              range-separator="-"
              clearable
              @change="datePickerChange"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
          <el-form-item label-width="100px" class="el-input1642496908124" label=" 资金管控标识">
            <el-select
              v-model="searchFormData.fund_freeze_stat"
              placeholder="请选择"
              :style="{ width: '100%' }"
              clearable
            >
              <el-option value="" label="全部" />
              <el-option
                v-for="(item, index) in fund_freeze_stat_list"
                :key="index"
                :label="item.label"
                :value="item.key"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col
          class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          style="padding-left: 12px; padding-right: 12px"
        >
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
    <div class="row align-items-center justify-content-start">
      <div class="col">
        <h3 class="h31642555625024">分账列表</h3>
      </div>
      <div v-loading="downloadLoading" class="col-auto loading-btn" element-loading-spinner="el-icon-loading">
        <el-button type="primary" size="small" @click="goDownload"> 导出 </el-button>
      </div>
      <div class="col-auto" style="margin-left: 10px">
        <el-button type="primary" size="small" @click="showCustomColumn">编辑表格展示项</el-button>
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
      >
        <normal-empty slot="empty"></normal-empty>
        <el-table-column key="index" type="index" width="50" label="序号"></el-table-column>
        <el-table-column
          v-for="(item, index) in showColumnList"
          :key="index"
          :prop="item.prop"
          :label="item.label"
          :width="item.width"
          min-width="120"
          show-overflow-tooltip
        >
          <template v-if="item.prop === 'hf_seq_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">延迟交易时交易确认接口全局流水号或实时分账时交易全局流水号</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template v-if="item.prop === 'req_seq_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">延迟交易时商户自定义传入的请求流水号或实时分账时商户自定义传入的交易请求流水号</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template v-if="item.prop === 'trans_hf_seq_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">实时交易退款时实时退款交易全局流水号或消费的交易全局流水号</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template v-if="item.prop === 'trans_req_seq_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">实时退款交易商户自定义传入的交易订单号或商户自定义传入的消费商户订单号</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template v-if="item.prop === 'trans_ord_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">实时退款生成的退款交易订单号或生成的消费的交易订单号</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template v-if="item.prop === 'party_order_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">实时退款通道侧返回的退款交易订单号或通道侧返回的消费交易订单</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template v-if="item.prop === 'refund_org_trans_hf_seq_id'" slot="header">
            <span>{{ item.label }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">
                退款交易展示，延迟退款交易确认退款接口对应的原分账全局流水号或实时退款交易退款接口对应的原交易全局流水号
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <template slot-scope="scope">
            {{ itemFormatter(scope.row, scope.column, item) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="60px" fixed="right">
          <template slot-scope="scope">
            <el-button size="mini" type="text" @click="showDetail(scope.row)"> 详情 </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        :page-size.sync="pageData.page_size"
        :current-page.sync="pageData.page_num"
        :total="pageTotal"
        style="margin-top: 24px; text-align: right"
        @size-change="onSearch"
        @current-change="onSearch"
      >
      </el-pagination>
    </div>
    <CustomColumnSer
      ref="customColumnRefs"
      :props-column-list="tableColumnData"
      :props-column-box-show.sync="showCustomColumnFlag"
      props-column-config-key="split-table-title-config"
      transfer
      @selectColumnData="getSelectColumnData"
    />
    <DownloadNotify :token-no="downloadNotify.token_no" :file-name="downloadNotify.file_name" />
    <SplitDetail :dialog-param="dialogParam" />
  </div>
</template>

<script>
import DownloadNotify from '@/components/DownloadNotify';
import { downLoadSplitAcctDetailList, querySplitAcctDetailList } from '@/api/bff/trans.js';
import { multiLevelList } from '@/api/bff/channel.js';
import { busi_auth_product_list } from '@/api/toptransapi/common.js';
import { validateOutHuifuId } from '@/utils/validate.js';
// import { mapGetters } from 'vuex';
import { default as global_enum } from '@/global.conf.js';
import SplitDetail from '@/components/SplitDetail/index.vue';
import CustomColumnSer from '@/components/CustomColumnSer/index.vue';
// todo
import formatter from '@/components/CustomColumnSer/trformat';

export default {
  components: { DownloadNotify, CustomColumnSer, SplitDetail },
  props: {
    // 列表表头数据
    tableColumnData: {
      type: Array,
      default: () => [],
    },
    // 分账类型 mer:商户 my:我的
    subType: {
      type: String,
      default: 'mer',
    },
  },
  data() {
    return {
      //资金管控
      fund_freeze_stat_list: global_enum.fund_freeze_stat_list,
      //  账务状态map
      acctStatEnums: global_enum.ACCT_STAT_ENUMS,
      // 导出按钮loading
      downloadLoading: false,
      // 下载组件数据
      downloadNotify: {
        token_no: '',
        file_name: '',
      },
      // 订单号类型
      orderIdData: {
        searchOrderType: '', // 订单号类型
        input_ord_id: '', // 输入查询订单号
      },
      // 查询条件表单
      searchFormData: {
        product_id: '',
        trans_major_category: '',
        out_huifu_id: '',
        div_type: '',
        rang_date: [this.$moment().startOf('day'), new Date()],
        acct_stat: '', //账务类型
        console_pay_type: '', // 支付方式
        freerage_date: [],
        fund_freeze_stat: '',
        sub_mer_flag: 'N', // 是否包函下级
      },
      rules: {
        product_id: [{ required: true, message: '请选择产品号', trigger: 'change' }],
        rang_date: [{ required: true, message: '请选择时间范围', trigger: ['blur'] }],
        out_huifu_id: [{ validator: validateOutHuifuId, trigger: ['blur'] }],
      },
      //第一次选中的时间
      pickerMinDate: '',
      pickerMinDateFree: '',
      // 时间选择范围
      pickerOptions: {
        onPick: (obj) => {
          this.pickerMinDate = new Date(obj.minDate).getTime();
        },
        disabledDate: (time) => {
          // 是否禁用
          let isDisable = false;
          // 需要判断的时间
          const selectDay = this.$moment(time);
          // 今天
          const today = this.$moment().endOf('day');
          // 存在已经选中时间
          if (this.pickerMinDate) {
            // 最小可选时间是30天前
            const minDay = this.$moment(this.pickerMinDate).subtract(30, 'days');
            // 最大可选时间是31天后
            let maxDay = this.$moment(this.pickerMinDate).add(31, 'days');
            // 最大可选时间超过今天，重置最大可选时间为今天
            if (maxDay.isAfter(today)) {
              maxDay = today;
            }
            // 所选时间为在最小时间（31天前）之前或最大时间（31天后且小于今天）之后的设置为true
            isDisable = selectDay.isBefore(minDay) || selectDay.isAfter(maxDay) || selectDay.isSame(maxDay);
          }
          // 不在前后31天区间或超过今天的，返回true
          return isDisable || selectDay.isAfter(today);
        },
      },
      pickerOptionsFree: {
        onPick: (obj) => {
          this.pickerMinDateFree = new Date(obj.minDate).getTime();
        },
        disabledDate: (time) => {
          // 是否禁用
          let isDisable = false;
          // 需要判断的时间
          const selectDay = this.$moment(time);
          // 今天
          const today = this.$moment().endOf('day');
          // 存在已经选中时间
          if (this.pickerMinDateFree) {
            // 最小可选时间是30天前
            const minDay = this.$moment(this.pickerMinDateFree).subtract(30, 'days');
            // 最大可选时间是31天后
            let maxDay = this.$moment(this.pickerMinDateFree).add(31, 'days');
            // 最大可选时间超过今天，重置最大可选时间为今天
            if (maxDay.isAfter(today)) {
              maxDay = today;
            }
            // 所选时间为在最小时间（31天前）之前或最大时间（31天后且小于今天）之后的设置为true
            isDisable = selectDay.isBefore(minDay) || selectDay.isAfter(maxDay) || selectDay.isSame(maxDay);
          }
          // 不在前后31天区间或超过今天的，返回true
          return isDisable || selectDay.isAfter(today);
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
      // 渠道商层级
      channelLevel: '1',
      // 商户号类型只在商户分类明细使用 out:分账方 in:被分账方
      merchantIdType: 'out',
      console_pay_type_list: global_enum.PAYMENT_CHANNEL_ENUMS,
      dialogParam: {
        dialogVisible: false, // dialog显示状态
        refundFlag: false, // 退款按钮状态
        huifuId: '',
        productId: '',
        huifuName: '',
        transHfSeqId: '',
        hfSeqId: '',
        createTime: '',
        divFinishTime: '',
        transCreateTime: '',
        lgStatus: '',
        platformType: '',
      },
      // 查询loading加载
      tableLoading: false,
      applyDownList: [],
      showCustomColumnFlag: false,
      showColumnList: [],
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
  async mounted() {
    // 商户分账明细需先查询服务商等级
    if (this.subType === 'mer') {
      await this.getMultiLevel();
    }
    if (this.subType === 'mer') {
      // 跳转查询
      const { huifu_id, hf_seq_id, product_id, rang_date } = this.$route.query;
      if (huifu_id) {
        this.searchFormData.out_huifu_id = huifu_id;
      }
      if (hf_seq_id) {
        this.orderIdData.searchOrderType = 'trans_hf_seq_id';
        this.orderIdData.input_ord_id = hf_seq_id;
      }
      if (product_id) {
        this.searchFormData.product_id = product_id;
      }
      if (huifu_id && product_id && hf_seq_id) {
        const today = this.$moment().endOf('day');
        let maxDay = this.$moment(rang_date).add(90, 'days');
        // 最大可选时间超过今天，重置最大可选时间为今天
        if (maxDay.isAfter(today)) {
          maxDay = today;
        }
        this.searchFormData.rang_date = [
          this.$moment(rang_date).format('yyyy-MM-DD HH:mm:ss'),
          this.$moment(maxDay).format('yyyy-MM-DD HH:mm:ss'),
        ];
        await this.onSearch();
        return;
      }
    }
    // 查询列表必须有产品id，如果产品只有一个默认选中
    if (this.products && this.products.length === 1) {
      this.searchFormData.product_id = this.products[0].product_id;
      this.onSearch();
    }
  },
  methods: {
    reloadCustomColumn() {
      console.log('----this.$refs--', this.$refs);
      this.$refs.customColumnRefs.initQueryData();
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
    // 查询服务商等级
    async getMultiLevel() {
      const reqData = {
        huifu_id: this.channel_huifu_id,
        include_flag: 'N',
        page_no: 1,
        page_size: 10,
      };
      const { data } = await multiLevelList(reqData);
      this.channelLevel = data.result_list ? data.result_list[0].level : '1';
    },
    // 重制搜索条件
    resetSearchForm() {
      this.searchFormData = {
        trans_major_category: '',
        div_type: '',
        out_huifu_id: '',
        rang_date: [this.$moment().startOf('day'), new Date()],
        // 是否包含下级
        sub_mer_flag: 'N',
      };
      // 商户分账明细
      if (this.subType === 'mer') {
        this.orderIdData.input_ord_id = '';
      } else {
        this.orderIdData.input_ord_id = '';
      }
      // 产品是否唯一
      if (this.products && this.products.length === 1) {
        this.$set(this.searchFormData, 'product_id', this.products[0].product_id);
      } else {
        this.$set(this.searchFormData, 'product_id', '');
      }
      this.pageData = { page_num: 1, page_size: 10 };
    },
    // 查询请求数据
    getReqData() {
      const reqData = { ...this.searchFormData, ...this.pageData };
      const { searchOrderType, input_ord_id } = this.orderIdData;
      // 如果商户分账，账务状态只要‘S’
      if (this.subType === 'mer') {
        // 商户等级
        const level = {
          1: 'channel_id',
          2: 'agent1_id',
          3: 'agent2_id',
        };
        const key = level[this.channelLevel];
        reqData[key] = this.channel_huifu_id;
        // 如果商户号类型是被分账方商户号时商户号字段是in_huifu_id，分账方商户号字段是out_huifu_id
        if (this.merchantIdType === 'in') {
          reqData.in_huifu_id = reqData.out_huifu_id;
          delete reqData.out_huifu_id;
        }
      } else {
        reqData.in_huifu_id = this.channel_huifu_id;
      }
      // 是否有日期筛选条件
      if (reqData.rang_date?.length) {
        reqData.div_create_time_start = this.$moment(reqData.rang_date[0]).format('yyyy-MM-DD HH:mm:ss');
        reqData.div_create_time_end = this.$moment(reqData.rang_date[1]).format('yyyy-MM-DD HH:mm:ss');
      }
      reqData.channel_id_direct_next = '0';
      if (searchOrderType) {
        reqData[searchOrderType] = input_ord_id;
      }
      // 是否有日期筛选条件
      if (reqData.freerage_date?.length) {
        reqData.unfreeze_time_start = this.$moment(reqData.freerage_date[0]).format('yyyy-MM-DD HH:mm:ss');
        reqData.unfreeze_time_end = this.$moment(reqData.freerage_date[1]).format('yyyy-MM-DD HH:mm:ss');
      }
      delete reqData.freerage_date;
      delete reqData.rang_date;
      return reqData;
    },
    //搜索事件
    handleSearch() {
      this.pageData.page_num = 1;
      this.onSearch();
    },
    // 分页查询列表
    onSearch() {
      this.reqSearchData = this.getReqData();
      this.$refs.elForm.validate(async (valid) => {
        // 查询表单校验通过
        if (valid) {
          try {
            this.tableLoading = true;
            const { data } = await querySplitAcctDetailList(this.reqSearchData);
            this.pageTotal = data.total_cnt;
            this.tableData = data.result || [];
            this.tableLoading = false;
          } catch {
            this.tableLoading = false;
          }
        }
      });
    },
    /**
     * 根据商户id 查询产品列表
     * @param {String} val 商户号
     */
    async changeLoadProdEvent(val) {
      this.products = []; //初始化
      if (val) {
        const { product_list } = await busi_auth_product_list({
          huifu_id: val,
        });
        this.products = product_list || [];
      }
    },
    // 导出表格
    async goDownload() {
      // 如果列表为空
      if (this.tableData.length === 0) {
        this.$message({ message: '暂无数据', type: 'warning' });
        return;
      }
      this.downloadLoading = true;
      let searchData;
      try {
        searchData = this.reqSearchData;
        searchData.custom_column_list = this.applyDownList;
        const { data } = await downLoadSplitAcctDetailList(searchData);
        this.downloadNotify.token_no = data.token_no;
        this.downloadLoading = false;
      } catch (error) {
        this.downloadLoading = false;
      }
    },
    getSelectColumnData(columnData) {
      const { columnList, outColumnList, applyExport } = columnData;
      this.applyExport = applyExport;
      // 判断是否有数据
      if (columnList && columnList.length) {
        this.showColumnList = [];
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
          this.showColumnList = columnList;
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
      for (const key in this.columnEnum) {
        this.allColumn.push({
          key: key,
          name: this.columnEnum[key],
        });
      }
      this.showCustomColumnFlag = true;
    },
    /**
     * 格式化数据
     */
    itemFormatter(row, column, item) {
      // item的formatter方法存在
      if (item.formatter) {
        return formatter[item.formatter](row, column, row[item.prop]);
      }
      return row[item.prop];
    },
    /**
     * 详情页
     */
    showDetail(row) {
      const data = {
        dialogVisible: true,
        refundFlag: false,
        huifuId: row.out_huifu_id,
        productId: row.product_id,
        huifuName: row.out_mer_name,
        transHfSeqId: row.trans_hf_seq_id,
        transDate: row.req_date,
        hfSeqId: row.hf_seq_id,
        createTime: row.create_time,
        divFinishTime: row.div_finish_time,
        divType: formatter['formatDivType'](row),
        consolePayType: formatter['formatPayType'](row),
        div_type: row.div_type,
        transCreateTime: row.trans_create_time,
        lgStatus: formatter['formatHycFlag'](row),
        platformType: formatter['formatLgPlatform'](row),
        fundFreeStat: formatter['formatFundFreezeStat'](row),
        fund_freeze_stat: row.fund_freeze_stat,
        unfreeze_time: row.unfreeze_time,
        loan_source_flag: row.loan_source_flag,
        loan_huifu_id: row.loan_huifu_id,
        loan_acct_type: row.loan_acct_type,
        loan_trans_amt: row.loan_trans_amt,
      };
      this.dialogParam = data;
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../../src/styles/revenueHead/head-list.scss';
@import '../../../../src/styles/revenueHead/comm.scss';
::v-deep .el-form-item__content {
  height: 36px;
}

::v-deep .loading-btn {
  .el-loading-mask {
    .el-loading-spinner {
      margin-top: -7px;
    }
  }
}
</style>
