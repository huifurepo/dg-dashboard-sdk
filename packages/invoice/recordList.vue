<template>
  <div class="container">
    <el-form ref="form" class="table-filter" :model="form" size="small" label-width="auto" label-position="top">
      <el-row :gutter="64">
        <el-col :lg="8" :xl="8">
          <el-form-item label="" prop="mer_name">
            <span slot="label">
              服务商名称/商户名称
            </span>
            <div class="mertypecheck">
              <el-checkbox v-model="include_flag" @change="checkChange">查商户</el-checkbox>
            </div>
            <el-select v-model="form.mer_name" v-el-select-loadmore="getMoreList" placeholder="请选择服务商名称/商户名称" filterable
              remote clearable :remote-method="remoteMoreList" @clear="remoteMoreList">
              <el-option v-for="(item, index) in mer_name_list" :key="item.mer_name + index + item.huifu_id"
                :label="item.name" :value="item.name" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="" prop="huifu_id">
            <span slot="label"> 服务商号/商户号 </span>
            <el-input v-model="form.huifu_id" type="text" placeholder="请输入服务商号/商户号" clearable maxlength="32"
              show-word-limit></el-input>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="购买方名称" prop="buyer_name">
            <el-input v-model="form.buyer_name" type="text" placeholder="请输入购买方名称" clearable maxlength="128"
              show-word-limit></el-input>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="申请日期" prop="apply_date">
            <el-date-picker type="daterange" v-model="form.apply_date" value-format="yyyyMMdd" range-separator="至"
              start-placeholder="开始日期" end-placeholder="结束日期" :pickerOptions="pickerOptions">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="交易月份" prop="biz_month">
            <el-date-picker v-model="form.biz_month" type="monthrange" value-format="yyyyMM" range-separator="至"
              start-placeholder="开始月份" end-placeholder="结束月份">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="费用类型" prop="income_types">
            <el-select v-model="form.income_types" placeholder="请选择费用类型">
              <el-option label="全部" value=""></el-option>
              <el-option label="手续费" value="PAY_FEE"></el-option>
              <el-option label="机具销售" value="DEVS_SELL_FEE"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="发票号码" prop="ivc_number">
            <el-input v-model="form.ivc_number" type="text" placeholder="请输入发票号码" clearable maxlength="32"
              show-word-limit></el-input>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="开票状态" prop="bill_state">
            <el-select v-model="form.bill_state" placeholder="请选择" filterable>
              <el-option v-for="item in bill_state" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="8" :xl="8">
          <el-form-item label="单据类型" prop="bill_type">
            <el-select v-model="form.bill_type" placeholder="请选择" filterable>
              <el-option v-for="item in bill_type" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :lg="8" :xl="8">
          <el-form-item size="small">
            <el-button type="default" @click="resetSearchForm"> 重置 </el-button>
            <el-button type="primary" @click="onSubmit"> 查询 </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <div class="table-box">
      <div class="table-title">
        <div>开票记录列表</div>
      </div>
      <!-- 列表 -->
      <el-table v-loading="loading" highlight-current-row :fit="true"
        :header-cell-style="{ backgroundColor: '#F7F8FA', color: '#1D2129', fontWeight: 400 }" :data="table_data">
        <el-table-column prop="bill_no" label="单据编号" min-width="180" align="center" />
        <el-table-column prop="create_time" label="申请时间" min-width="160" align="center" />
        <!-- <el-table-column prop="mer_name" label="商户名称" min-width="140" align="center" />
        <el-table-column prop="huifu_id" label="商户号" min-width="160" align="center" />
        <el-table-column prop="biz_month" label="交易月份" min-width="80" align="center" /> -->
        <el-table-column prop="buyer_name" label="购买方名称" min-width="140" align="center" show-overflow-tooltip />
        <el-table-column prop="income_type_desc" label="费用类型" min-width="100" align="center"> </el-table-column>
        <el-table-column prop="bill_type_desc" label="单据类型" min-width="100" align="center"> </el-table-column>
        <el-table-column prop="order_amt" label="开票金额（元）" min-width="120" align="center">
          <template slot-scope="scope">
            <span>{{ toMoney(scope.row.order_amt) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="发票备注" min-width="140" align="center" show-overflow-tooltip />
        <el-table-column prop="bill_state_desc" label="开票状态" min-width="140" align="center"> </el-table-column>
        <el-table-column prop="ivc_number" label="发票号码" min-width="180" align="center"> </el-table-column>
        <el-table-column prop="state_desc" label="失败原因" min-width="140" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <span v-if="scope.row.bill_state === 'F' || scope.row.bill_state === 'RRF'">{{
              scope.row.state_desc
            }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="ori_ivc_number" label="关联发票号码" min-width="180" align="center"> </el-table-column>
        <el-table-column prop="bill_src" label="单据来源" min-width="100" align="center">
          <template slot-scope="scope">
            <span>{{ getTypes(scope.row.bill_src, 'bill_src') }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="seller_name2" label="失败原因" min-width="150" align="center" /> -->
        <el-table-column prop="status" label="操作" min-width="100" fixed="right" align="center">
          <template slot-scope="scope">
            <el-dropdown @command="handleCommand">
              <span class="el-dropdown-link"> 操作<i class="el-icon-arrow-down el-icon--right"></i> </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item :command="{ type: 'onClickOpenView', data: scope.row }">
                  <el-button type="text"> 详情 </el-button>
                </el-dropdown-item>

                <el-dropdown-item v-if="scope.row.download_url"
                  :command="{ type: 'onClickDown', data: scope.row.download_url }">
                  <el-button type="text"> 下载PDF </el-button>
                </el-dropdown-item>

                <el-dropdown-item v-if="scope.row.ofd_download_url"
                  :command="{ type: 'onClickDown', data: scope.row.ofd_download_url }">
                  <el-button type="text"> 下载OFD </el-button>
                </el-dropdown-item>
                <el-dropdown-item v-if="scope.row.xml_download_url"
                  :command="{ type: 'onClickDown', data: scope.row.xml_download_url }">
                  <el-button type="text"> 下载XML </el-button>
                </el-dropdown-item>

                <el-dropdown-item
                  v-if="scope.row.bill_state === 'S' || scope.row.bill_state === 'R' || scope.row.bill_state === 'RE'"
                  :command="{ type: 'toShowEmail', data: scope.row }">
                  <el-button type="text"> 邮件推送 </el-button>
                </el-dropdown-item>

                <el-dropdown-item
                  v-if="scope.row.ivc_number && scope.row.bill_state === 'S' && scope.row.bill_type === 'INV_ISSUE'"
                  :command="{ type: 'showRed', data: scope.row }">
                  <el-button type="text"> 发票红冲 </el-button>
                </el-dropdown-item>

                <el-dropdown-item
                  v-if="scope.row.ivc_number && scope.row.bill_state === 'S' && scope.row.bill_type === 'INV_ISSUE'"
                  :command="{ type: 'showReOpen', data: scope.row }">
                  <el-button type="text">发票重开 </el-button>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination :total="pagination_data.total_count" :page-size.sync="pagination_data.page_size"
        :current-page.sync="pagination_data.page_num" @size-change="handleSizeChange" @current-change="handlePageNum" />
    </div>
    <!-- 详情弹窗 -->
    <BillOpenView :SYS_ID="SYS_ID" ref="billOpenView"></BillOpenView>
    <!-- 批量导入弹窗 -->
    <!-- <BatchInvoicing :SYS_ID="SYS_ID" ref="batchInvoicing" @getList="queryDataList"></BatchInvoicing> -->

    <el-dialog title="邮件推送" :visible.sync="dialogVisible" width="50%" :close-on-click-modal="false">
      <div class="email-push-box">
        <el-descriptions title="发票信息" direction="vertical" :column="4" border>
          <el-descriptions-item label="客户名称">{{ emailInfo.buyer_name }}</el-descriptions-item>
          <el-descriptions-item label="开票日期">{{ emailInfo.create_time }}</el-descriptions-item>
          <el-descriptions-item label="发票号码">{{ emailInfo.ivc_number }}</el-descriptions-item>
          <el-descriptions-item label="开票金额（元）">{{ emailInfo.order_amt }}</el-descriptions-item>
        </el-descriptions>
        <el-descriptions title="推送邮箱" direction="vertical" :column="1" border class="email-input-box">
          <el-descriptions-item label="">
            <div slot="label"><span style="color: red">*</span>电子邮箱</div>
            <div class="email-list" style="max-height: 300px; overflow-y: scroll">
              <div v-for="(item, index) in rec_ivc_email"
                style="display: flex; flex-direction: column; padding-bottom: 12px" :key="index">
                <div style="display: flex; align-items: center">
                  <el-input :key="index" placeholder="请输入邮箱" v-model="rec_ivc_email[index]"
                    @input="(e) => emailInput(e, index)"></el-input>
                  <el-button type="text" @click="deldetEmail(index)" style="min-width: 140px; color: red">删除</el-button>
                </div>
                <span style="color: red; font-size: 12px" v-if="rec_ivc_email_error[index]">{{
                  rec_ivc_email_error[index]
                }}</span>
              </div>
            </div>
          </el-descriptions-item>
        </el-descriptions>
        <div style="padding-top: 32px">
          <el-button @click="addEmail" type="text" :disabled="rec_ivc_email.length >= 10">添加邮箱</el-button>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmSendEmail(emailInfo)">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 发票红冲 -->
    <ApplyRed :SYS_ID="SYS_ID" ref="applyRed" @getList="onSubmit"></ApplyRed>
    <!-- 发票重开 -->
    <ApplyReOpen :SYS_ID="SYS_ID" ref="applyReOpen" @getList="onSubmit"></ApplyReOpen>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex';
// import { formatDateYYYYMMDD } from '@/api/comm';
import { getSysId } from '@/utils/auth';
import { toMoney, all_income_type, showBtn } from './utils.js';
import {
  queryPageBillList,
  emailsSend,
  queryRelationBillCheck,
  queryPageMerChannelLevel,
} from '@/api/invoice/quotaInvoice.js';
import BillOpenView from './components/billOpenView.vue';
import ApplyRed from './components/applyRed.vue';
import ApplyReOpen from './components/applyReOpen.vue';
// import BatchInvoicing from './components/batchInvoicing.vue';
const pattern = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
export default {
  name: 'HRecordList',
  components: { BillOpenView, ApplyRed, ApplyReOpen },
  data() {
    return {
      rec_ivc_email: [],
      rec_ivc_email_error: [],
      toMoney,
      showBtn,
      dialogVisible: false,
      bothOpenLoading: false,
      pagination_data: {
        page_size: 10,
        page_num: 1,
        total_count: 0,
      },
      form: {
        apply_date: '', // 申请开始日期 申请结束日期
        income_types: '', // 收入类型
        ivc_number: '',
        bill_type: '',
        bill_state: '',
        bill_nos: [],
        buyer_name: '',
        mer_name: '',
        huifu_id: '',
      },
      mer_type: '1', // false 1-渠道商，true 2-商户
      mer_name: '', // 查询商户列表的变量
      mer_name_list: [],
      current: 1,
      include_flag: true,

      table_data: [], // 表格数据
      loading: false, // table表loading
      all_income_type,
      income_type: [],
      apply_type: [
        { value: '', label: '全部' },
        { value: 'DAILY_APPLY', label: '日常申领' },
        { value: 'STOCK_APPLY', label: '存量申领' },
      ],
      seller_id: [],
      // 单据类型：INV_ISSUE-发票开具 INV_RED-发票红冲 INV_REOPEN-发票重开
      bill_type: [
        { value: '', label: '全部' },
        { value: 'INV_ISSUE', label: '发票开具' },
        { value: 'INV_RED', label: '发票红冲' },
        { value: 'INV_REOPEN', label: '发票重开' },
      ],
      // 单据来源：APPLET-小程序 OPERATE_CONSOLE-运营控台 MER_CONSOLE-商户控台 SERVICE_CONSOLE-服务商控台 INTERFACE-接口
      bill_src: [
        { value: '', label: '全部' },
        { value: 'OPERATE_CONSOLE', label: '运营控台' },
        { value: 'MER_CONSOLE', label: '商户控台' },
        { value: 'SERVICE_CONSOLE', label: '服务商控台' },
        { value: 'APPLET', label: '小程序' },
        { value: 'INTERFACE', label: '接口' },
        { value: 'AUTO_BATCH_PROCESSING', label: '自动跑批' },
      ],
      bill_state: [
        { value: '', label: '全部' },
        { value: 'P', label: '开票中' },
        { value: 'S', label: '开票成功' },
        { value: 'F', label: '开票失败' },
        { value: 'R', label: '已红冲' },
        { value: 'RR', label: '已红冲重开中' },
        { value: 'RE', label: '已重开' },
        { value: 'RRF', label: '已红冲重开失败' },
      ],
      count_info: {
        amt: '0',
        unused_amt: '0',
        used_amt: '0',
      },
      quota_no_list: [],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
      },
      stat: {
        S: '开票成功',
        F: '开票失败',
        P: '开票中',
        R: '退单',
      },
      // 推送邮箱info
      emailInfo: {
        order_amt: '',
        create_time: '',
        mer_name: '',
        bill_no: '',
      },
    };
  },
  directives: {
    'el-select-loadmore': {
      bind(el, binding) {
        const SELECTWRAP = el.querySelector('.el-select-dropdown .el-select-dropdown__wrap');
        SELECTWRAP?.addEventListener('scroll', function () {
          // scrollTop 这里可能因为浏览器缩放存在小数点的情况，导致了滚动到底部时
          // scrollHeight 减去滚动到底部时的scrollTop ，依然大于clientHeight 导致无法请求更多数据
          // 这里将scrollTop向上取整 保证滚到底部时，触发调用
          const CONDITION = this.scrollHeight - Math.ceil(this.scrollTop) <= this.clientHeight;
          // el.scrollTop !== 0 当输入时，如果搜索结果很少，以至于没看到滚动条，那么此时的CONDITION计算结果是true，会执行bind.value()，此时不应该执行，否则搜索结果不匹配
          if (CONDITION && this.scrollTop !== 0) {
            binding.value();
          }
        });
      },
    },
  },
  computed: {
    // 获取sys_id
    SYS_ID() {
      return getSysId() || '4';
    },
  },

  created() {
    if (this.$route.query.bill_no) {
      this.queryDataList(true);
    }
    // 弹窗
    if (this.$route.query.showid) {
      const bill_no = this.$route.query.showid;
      this.$nextTick(() => {
        this.onClickOpenView({ bill_no });
      });
    }
  },
  methods: {
    // 切换查商户清空旧状态
    checkChange() {
      this.mer_name = '';
      this.current = 1;
      this.mer_name_list = [];
      this.form.mer_name = '';
    },
    /**
     * 查询列表
     * @description:
     * @param {*} val
     * @return {*}
     */
    async remoteMoreList(mer_name) {
      this.mer_name = mer_name;
      this.current = 1;
      this.mer_name_list = [];
      if (mer_name) {
        await this.getMoreList();
      }
    },
    // getMoreList
    async getMoreList() {
      const { data } = await queryPageMerChannelLevel(
        {
          sys_id: this.SYS_ID,
          page_num: this.current,
          page_size: 10,
          mer_type: this.mer_type, // 1-渠道商，2-商户
          mer_name: this.mer_name,
          include_flag: this.include_flag ? 'Y' : 'N',
        },
        true,
      );
      // 有值
      if (data?.result_list?.length) {
        // 过滤item.mer_name为null的item
        const filterList = data.result_list.filter((item) => item.mer_name);
        const list = filterList.map(function (item) {
          return {
            name: item.mer_name + '(' + item.huifu_id + ')' + (item.levelDesc ? ' - ' + item.levelDesc : ''),
            ...item,
          };
        });
        this.mer_name_list = [...this.mer_name_list, ...list];
        this.current++;
      }
    },
    // handleCommand
    async handleCommand(info) {
      if (info.type === 'showRed' || info.type === 'showReOpen') {
        if (info.data.bill_no) {
          const res = await queryRelationBillCheck({ sys_id: this.SYS_ID, ori_bill_no: info.data.bill_no });
          if (res.data.check_state === 'Y') {
            this[info.type](info.data.ivc_number);
          } else {
            const message = `当前单据存在${res.data.bill_state_desc}的${res.data.bill_type_desc}单据，请勿重新发起`;
            this.$message.warning(message);
          }
        } else {
          this[info.type](info.data.ivc_number);
        }
      } else {
        this[info.type](info.data);
      }
    },
    // showRed
    showRed(ivc_number) {
      this.$refs.applyRed.open(ivc_number);
    },
    // showReOpen
    showReOpen(ivc_number) {
      this.$refs.applyReOpen.open(ivc_number);
    },
    // 打开新增商品弹窗
    onClickOpenView(data) {
      this.$refs.billOpenView.openDrawer(data);
    },
    onClickShowOpenMany() {
      this.$refs.batchInvoicing.open();
    },
    // 获取枚举
    getTypes(value, name) {
      if (value) {
        const target = this[name].find((item) => item.value === value);
        return target?.label;
      } else {
        return '';
      }
    },
    //【重置】搜索条件
    resetSearchForm() {
      this.form = {
        apply_date: '', // 申请开始日期 申请结束日期
        income_types: '', // 收入类型
        ivc_number: '',
        bill_type: '',
        bill_state: '',
        bill_nos: null,
        buyer_name: '',
        mer_name: '',
        huifu_id: '',
      };
    },
    // 【查询】按钮
    onSubmit() {
      this.pagination_data.page_num = 1;
      this.pagination_data.page_size = 10;
      this.queryDataList();
    },
    // 封装网络请求
    async queryDataList(isInit) {
      if (isInit && this.$route.query.bill_no) {
        const bill_nos = this.$route.query.bill_no.split('-');
        this.form.bill_nos = bill_nos;
      } else {
        this.form.bill_nos = null;
        // if (!this.form.ivc_number && !this.form.mer_name && !this.form.huifu_id && !this.form.buyer_name) {
        //   this.$message.warning('服务商名称/商户名称、服务商号/商户号、购买方名称、发票号码四者必填其一');
        //   return;
        // }
      }
      let real_name = '';
      let level_huifu_id = '';
      const { apply_date, biz_month, income_types, mer_name, ...others } = this.form;
      const biz_month_start = biz_month && biz_month.length === 2 ? biz_month[0] : '';
      const biz_month_end = biz_month && biz_month.length === 2 ? biz_month[1] : '';
      if (mer_name) {
        real_name = mer_name.split('(')[0];
        level_huifu_id = mer_name.split('(')[1].split(')')[0];
      }
      const requestData = {
        sys_id: this.SYS_ID,
        page_num: this.pagination_data.page_num,
        page_size: this.pagination_data.page_size,
        // 申请开始日期 申请结束日期
        apply_date_start: apply_date && apply_date.length === 2 ? apply_date[0].substring(0, 8) + '000000' : '',
        apply_date_end: apply_date && apply_date.length === 2 ? apply_date[1].substring(0, 8) + '235959' : '',
        // 业务归属月份
        biz_month_start,
        biz_month_end,
        income_types: income_types ? [income_types] : ['PAY_FEE', 'DEVS_SELL_FEE'],
        mer_name: real_name,
        level_huifu_id,
        ...others,
      };
      this.loading = true;
      const { data } = await queryPageBillList(requestData);
      this.loading = false;
      const { result_list, total, resp_desc, resp_code } = data;
      if (resp_desc && resp_code !== '0000') {
        this.$message.error(resp_desc);
      } else {
        // list数据
        this.table_data = result_list;
        // total_count
        this.pagination_data.total_count = Number(total) || 0;
      }
    },
    /**
     * @description:分页处理
     * @param {*} val 每页选择的条数
     */
    handleSizeChange(val) {
      this.pagination_data.page_size = val;
      this.pagination_data.page_num = 1;
      this.queryDataList();
    },
    /**
     * @description:分页处理
     * @param {*} val 页面选择的页数
     */
    handlePageNum(val) {
      this.pagination_data.page_num = val;
      this.queryDataList();
    },
    // 校验邮箱格式
    emailInput(value, index) {
      if (pattern.test(value)) {
        this.rec_ivc_email_error[index] = '';
      } else {
        this.rec_ivc_email_error[index] = '请输入正确的邮箱格式';
      }
    },
    /**
     * @description: 判断是否可以勾选。已经全部使用的额度不能勾选
     * @param {*} val row
     */
    selectable(row) {
      if (row.use_state === 'USED') {
        return false;
      } else {
        return true;
      }
    },
    // 获取收入类型
    getIncomeTypeStatus(type) {
      if (!type) return '';
      const target = this.all_income_type.find((item) => item.value === type);
      return target ? target.label : '';
    },
    // 下载
    onClickDown(url) {
      if (url) {
        window.open(url);
      } else {
        this.$message.warning('未找到下载文件');
      }
    },
    // data.rec_ivc_email = ['1@1.com', '2@2.com'];
    toShowEmail(data) {
      // 填充邮箱
      if (data.rec_ivc_email && data.rec_ivc_email.length) {
        this.rec_ivc_email = data.rec_ivc_email;
        this.rec_ivc_email_error = data.rec_ivc_email.map(() => '');
      } else {
        this.rec_ivc_email = [];
        this.rec_ivc_email_error = [];
      }
      this.emailInfo = data;
      this.dialogVisible = true;
      // this.$refs.emailView.open(data);
    },
    // addEmail
    addEmail() {
      this.rec_ivc_email.push('');
      this.rec_ivc_email_error.push('');
    },
    // 删除邮箱
    deldetEmail(index) {
      this.rec_ivc_email.splice(index, 1);
      this.rec_ivc_email_error.splice(index, 1);
    },
    // confirmSendEmail
    confirmSendEmail(data) {
      let errorMessage;
      // 校验邮箱
      if (this.rec_ivc_email && this.rec_ivc_email.length > 0) {
        this.rec_ivc_email.forEach((email, index) => {
          if (!pattern.test(email)) {
            errorMessage = '推送邮箱格式不正确';
          }
        });
      } else {
        errorMessage = '推送邮箱必填';
      }
      // 10
      if (this.rec_ivc_email.length > 10) {
        errorMessage = '推送邮箱最多10个';
      }
      // errorMessage
      if (errorMessage) {
        this.$message.error(errorMessage);
        return false;
      }
      // 直接推送邮箱
      this.sendEmail(data);
    },
    // sendEmail
    async sendEmail(params) {
      const reqParams = {
        buyer_no: params.buyer_taxpayer_no,
        order_date: params.create_time,
        ivc_number: params.ivc_number,
        order_amt: params.order_amt,
        merchant_id: params.merchant_id,
        emails: this.rec_ivc_email,
      };
      const { data } = await emailsSend(reqParams);
      if (data) {
        this.$message.success('推送成功');
        this.dialogVisible = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
// @import '@/styles/element-variables.scss';

.container {
  // height: 100vh;
  padding-bottom: 96px;
}

.operate {
  .el-button+.el-button {
    margin-left: 0;
  }

  .el-button {
    margin-right: 10px;
  }
}

.el-dropdown-link {
  color: #0d6eff;
}

::v-deep .email-push-box .el-descriptions__header {
  margin-top: 0;
}

.email-input-box {
  padding-top: 40px;
}

.mertypecheck {
  position: absolute;
  top: -32px;
  right: 0;
}
</style>
