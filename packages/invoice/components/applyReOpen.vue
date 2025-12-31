<template>
  <div>
    <!-- 发票重开 -->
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
        <div class="drawerContainer">
          <div class="baseInfo" style="padding-bottom: 0; margin-top: 0">
            <el-form
              ref="openForm"
              class="table-filter"
              style="padding: 0; margin-bottom: 0"
              :model="openForm"
              size="small"
              label-position="left"
              label-width="auto"
            >
              <el-row :gutter="20">
                <!-- <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>开票信息</b> </el-col> -->
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="原蓝字发票号码：" prop="ori_ivc_number">
                    <span>{{ openForm.ori_ivc_number }} </span>
                  </el-form-item>
                </el-col>

                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="费用类型：">
                    <span>{{ openForm.income_type_desc }}</span>
                  </el-form-item>
                </el-col>

                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="发票类型：" prop="ivc_type" :rules="openFormRules.ivc_type">
                    <el-select v-model="openForm.ivc_type" placeholder="请选择" style="width: 300px">
                      <el-option v-for="item in ivc_type" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="padding-top: 40px">
                  <b>商品信息</b>
                </el-col>
                <div class="div-line"></div>
                <div class="add-btn">
                  <el-button type="primary" @click="toAddGoods">添加商品</el-button>
                  <span style="padding-left: 10px; color: red; font-size: 12px; font-weight: normal" v-if="isJinrong">
                    *金融服务*为非常规开票类目，请提前报备，否则开票申请可能会被退回
                  </span>
                </div>
                <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24">
                  <el-table
                    highlight-current-row
                    :fit="true"
                    :header-cell-style="{ backgroundColor: '#F7F8FA', color: '#1D2129', fontWeight: 400 }"
                    :data="goods_infos"
                    :summary-method="getSummaries"
                    show-summary
                  >
                    <el-table-column prop="goods_name" label="" min-width="100" align="center">
                      <template slot="header">
                        <span style="margin-right: 4px; color: #f53f3f">*</span>商品名称
                      </template>
                    </el-table-column>
                    <el-table-column prop="goods_model" label="规格型号" min-width="80" align="center">
                      <template slot-scope="scope">
                        <el-input v-model="scope.row.goods_model" placeholder="选填"></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column prop="goods_unit" label="单位" min-width="80" align="center">
                      <template slot-scope="scope">
                        <el-input v-model="scope.row.goods_unit" placeholder="选填"></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column prop="goods_count" label="数量" min-width="80" align="center">
                      <template slot-scope="scope">
                        <el-input
                          v-model.trim="scope.row.goods_count"
                          @input="(e) => numInput(e, scope.row)"
                          :disabled="income_type === 'DEVS_SELL_FEE'"
                          placeholder="选填"
                        ></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column prop="goods_price" label="单价(含税)" min-width="120" align="center">
                      <template slot-scope="scope">
                        <el-input
                          v-model.trim="scope.row.goods_price"
                          :disabled="income_type === 'DEVS_SELL_FEE' || income_type === 'PAY_FEE'"
                          @input="(e) => priceInput(e, scope.row)"
                          maxlength="8"
                          placeholder="选填"
                        ></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column prop="trans_amt" label="" min-width="120" align="center">
                      <template slot="header">
                        <span style="margin-right: 4px; color: #f53f3f">*</span>金额(含税)
                      </template>
                      <template slot-scope="scope">
                        <el-input
                          v-model.trim="scope.row.trans_amt"
                          @input="(e) => moneyInput(e, scope.row, income_type === 'DEVS_SELL_FEE')"
                          placeholder="请输入金额"
                        ></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column prop="tax_rate" label="" min-width="80" align="center">
                      <template slot="header"> <span style="margin-right: 4px; color: #f53f3f">*</span>税率 </template>
                      <template slot-scope="scope">
                        <span>{{ getTaxRate(scope.row.tax_rate) }}%</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="tax_amt" label="税额" min-width="80" align="center">
                      <template slot="header"> <span style="margin-right: 4px; color: #f53f3f">*</span>税额 </template>
                    </el-table-column>

                    <el-table-column prop="status" label="操作" min-width="100" fixed="right" align="center">
                      <template slot-scope="scope">
                        <el-button type="text" @click="onClickDelete(scope.row, scope.$index)">删除</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-col>

                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="padding-top: 40px">
                  <b>发票备注</b>
                </el-col>
                <div class="div-line"></div>
                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                  <el-form-item label="" label-width="0">
                    <el-input
                      v-model.trim="openForm.remark"
                      placeholder="请输入发票备注，如不需要发票备注请保持为空"
                      size="small"
                      type="textarea"
                      :rows="4"
                      maxlength="200"
                      show-word-limit
                      style="width: 600px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>

                <!-- <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24">
                  <div class="tips-info">
                    <span>发票重开是先全额红冲再新开发票，</span>
                    <span>发票重开目前只支持全额重开不支持部分重开，重开金额和原蓝字发票金额一致</span>
                  </div>
                </el-col> -->

                <!-- <div class="div-line"></div>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>发票金额（元）：{{ toMoney(ivcDetail.order_amt) }}</span>
                  </el-form-item>
                </el-col> -->

                <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>购买方信息</b> </el-col>
                <div class="div-line"></div>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="购买方名称：" prop="buyer_name" :rules="openFormRules.buyer_name">
                    <!-- <span>{{ ivcDetail.buyer_name }}</span> -->
                    <el-input
                      v-model.trim="openForm.buyer_name"
                      placeholder="请输入购买方名称"
                      size="small"
                      maxlength="30"
                      style="max-width: 300px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item
                    label="纳税人识别号："
                    prop="buyer_taxpayer_no"
                    :rules="openFormRules.buyer_taxpayer_no"
                  >
                    <span>{{ ivcDetail.buyer_taxpayer_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="购买方地址：" prop="buyer_address">
                    <!-- <span>{{ ivcDetail.buyer_address }}</span> -->
                    <el-input
                      v-model.trim="openForm.buyer_address"
                      placeholder="请输入购买方地址"
                      size="small"
                      maxlength="80"
                      style="max-width: 300px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="购买方电话：" prop="buyer_tel">
                    <!-- <span>{{ ivcDetail.buyer_tel }}</span> -->
                    <el-input
                      v-model.trim="openForm.buyer_tel"
                      placeholder="请输入购买方电话"
                      size="small"
                      maxlength="20"
                      style="max-width: 300px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="开户银行：" prop="buyer_bank_name">
                    <!-- <span>{{ ivcDetail.buyer_bank_name }}</span> -->
                    <el-input
                      v-model.trim="openForm.buyer_bank_name"
                      placeholder="请输入开户银行"
                      size="small"
                      maxlength="50"
                      style="max-width: 300px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="银行账号：" prop="buyer_acct_no">
                    <!-- <span>{{ ivcDetail.buyer_acct_no }}</span> -->
                    <el-input
                      v-model.trim="openForm.buyer_acct_no"
                      placeholder="请输入银行账号"
                      size="small"
                      maxlength="30"
                      style="max-width: 300px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="padding-top: 40px">
                  <b>开票信息</b>
                </el-col>
                <div class="div-line"></div>
                <el-col :span="8" :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                  <el-form-item
                    label="请选择重开原因："
                    prop="issue_apply_reason"
                    :rules="openFormRules.issue_apply_reason"
                  >
                    <el-select v-model="openForm.issue_apply_reason" placeholder="请选择">
                      <el-option
                        v-for="item in issue_apply_reason"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                  <el-form-item label="">
                    <el-input
                      v-model.trim="openForm.issue_apply_remark"
                      placeholder="其他可输入，非其他不需要输入"
                      size="small"
                      type="textarea"
                      :rows="3"
                      maxlength="128"
                      show-word-limit
                      style="width: 400px"
                    >
                    </el-input>
                  </el-form-item>
                </el-col>

                <!-- <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                  <div class="tips">
                    <div class="tips-txt"> 请上传原发票附件信息 </div>
                    <div class="upload">
                      <FileUpload
                        v-model="fileList"
                        style="display: inline-block"
                        upload-tip="单个文件大小不超过10MB"
                        :single-upload="true"
                        :max-size="1"
                        :onPreview="onPreview"
                      />
                    </div>
                  </div>
                </el-col> -->

                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="padding-top: 40px">
                  <span style="color: red">*</span><b> 交付邮箱</b>
                  <el-button type="text" @click="addEmail" :disabled="rec_ivc_email.length >= 10">添加邮箱</el-button>
                </el-col>
                <div class="div-line"></div>
                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                  <div v-for="(item, index) in rec_ivc_email" :key="index" class="email-input-box">
                    <el-form-item label="" :error="rec_ivc_email_error[index]" label-width="0">
                      <el-input
                        style="width: 300px"
                        v-model.trim="rec_ivc_email[index]"
                        @input="(e) => emailInput(e, index)"
                        placeholder="请输入邮箱"
                        size="small"
                      >
                      </el-input>
                    </el-form-item>
                    <el-button type="text" @click="deldetEmail(index)" style="color: red">删除</el-button>
                  </div>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </div>
      </div>
      <div class="drawerFooter">
        <el-button type="primary" size="medium" class="" plain @click="cancelProductOpen">取消</el-button>
        <el-button type="primary" size="medium" class="" @click="confirmOpen" :disabled="disabled" :loading="loading"
          >确定</el-button
        >
      </div>
    </el-drawer>
    <el-dialog title="选择商品" :visible.sync="dialogTableVisible" width="60%">
      <div class="dialogContainer">
        <el-table class="cus-table" :data="table_data">
          <el-table-column type="index" width="50" label="序号" align="center"></el-table-column>
          <el-table-column prop="goods_id" min-width="180" label="商品编号"> </el-table-column>
          <el-table-column prop="goods_name" min-width="160" label="商品名称"> </el-table-column>
          <el-table-column prop="tax_classify_code" min-width="180" label="商品税收分类编码"> </el-table-column>
          <el-table-column prop="tax_rate" min-width="80" label="税率">
            <template slot-scope="scope">
              <span>{{ getTaxRate(scope.row.tax_rate) }}%</span>
            </template>
          </el-table-column>
          <el-table-column prop="income_type_desc" min-width="120" label="收入类型"> </el-table-column>
          <el-table-column prop="goods_unit" min-width="80" label="计量单位"> </el-table-column>
          <el-table-column prop="goods_model" min-width="100" label="规格型号"> </el-table-column>
          <el-table-column prop="remark" label="备注" min-width="120"> </el-table-column>
          <el-table-column prop="status" label="操作" min-width="120" fixed="right" align="center">
            <template slot-scope="scope">
              <el-button type="text" @click="chooseProduct(scope.row)">选择</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          :total="pagination_data.total_count"
          :page-size.sync="pagination_data.page_size"
          :current-page.sync="pagination_data.page_num"
          @size-change="handleSizeChange"
          @current-change="handlePageNum"
        />
      </div>
    </el-dialog>
  </div>
</template>

<script>
// import { formatDateYYYYMMDD } from '@/api/comm';
// import { merchant_detail } from '../../../api/bff/merchant.js';
import { reissueInvoice, queryIvcDetail, queryPageGoodsList } from '@/api/invoice/quotaInvoice.js';
import * as _ from 'lodash';
import { MONEY8REG_2 as MONEY8REG, MONEHASOREG } from '../constant.js';
import FileUpload from './FileUpload2/index.vue';
import { toMoney } from '../utils.js';
export default {
  components: { FileUpload },
  name: 'IncomeApplyReOpen',
  props: {
    SYS_ID: {
      default: '4',
      type: String,
    },
  },
  data() {
    return {
      toMoney,
      title: '重开信息确认',
      totalAmt: '',
      fileList: [],
      dialogTableVisible: false, // 商品弹窗visible
      seller_id: '', // 销方ID
      income_type: '', // 收入类型
      pagination_data: {
        page_size: 10,
        page_num: 1,
        total_count: 0,
      },
      goods_infos: [], // goods list
      goods_infos2: [], // 回显商品数据
      openForm: {
        ori_ivc_number: '',
        issue_apply_reason: '',
        issue_apply_remark: '',
        issue_apply_attach_token: '',
        remark: '',
        ivc_type: '',
        buyer_name: '',
        buyer_taxpayer_no: '',
        buyer_tel: '',
        buyer_address: '',
        buyer_bank_name: '',
        buyer_acct_no: '',
        income_type_desc: '',
      },
      openFormRules: {
        ivc_type: [{ required: true, message: '请选择发票类型', trigger: ['change'] }],
        ori_ivc_number: [{ required: true, message: '请填写原发票号码', trigger: ['blur'] }],
        issue_apply_reason: [{ required: true, message: '请选择重开原因', trigger: ['change'] }],
        buyer_name: [{ required: true, message: '请填写购方名称', trigger: ['blur'] }],
        buyer_taxpayer_no: [{ required: true, message: '请填写购方纳税人识别号', trigger: ['blur'] }],
      },
      showOpenTypeDrawer: false,
      rec_ivc_email: [],
      rec_ivc_email_error: [],
      productDialogVisible: false,
      buyer_ent_type: [
        { value: '01', label: '企业' },
        { value: '03', label: '个人' },
      ],
      issue_apply_reason: [
        { value: 'COMPANY_NAME_ERR', label: '公司名称有误' },
        { value: 'TAX_NUMBER_ERR', label: '税号有误' },
        { value: 'REMARK_ERR', label: '备注有误' },
        { value: 'IVC_TYPE_ERR', label: '发票类型有误' },
        { value: 'PROD_NM_ERR', label: '商品名称有误' },
        { value: 'UNIT_ERR', label: '单位有误' },
        // { value: 'AMT_ERR', label: '金额有误' },
        { value: 'COUNT_ERR', label: '数量有误' },
        { value: 'DUPLICATE_ISSUE', label: '开票重复' },
        { value: 'OTHER', label: '其他' },
      ],
      ivc_type: [
        { value: '1', label: '数电票普票' },
        { value: '2', label: '数电票专票' },
      ],
      goods_cond: '',
      sums: [],
      openType: 'single',
      ivcDetail: {},
      loading: false,
      table_data: [],
      disabled: false,
    };
  },
  computed: {
    isJinrong() {
      const target = this.goods_infos.find((item) => item.goods_name.indexOf('金融服务') > -1);
      return !!target;
    },
  },
  methods: {
    /**
     * @description: 打开弹窗
     * @param {*} data
     */
    open(ivc_number) {
      this.disabled = true;
      // form参数
      this.$refs.openForm?.resetFields();
      // 重置参数
      this.openForm = {
        ori_ivc_number: ivc_number,
        issue_apply_reason: '',
        issue_apply_remark: '',
        issue_apply_attach_token: '',
        remark: '',
        ivc_type: '',
        buyer_name: '',
        buyer_taxpayer_no: '',
        buyer_tel: '',
        buyer_address: '',
        buyer_bank_name: '',
        buyer_acct_no: '',
        income_type_desc: '',
      };
      this.goods_infos = [];
      this.goods_infos2 = [];
      this.rec_ivc_email = [];
      this.rec_ivc_email_error = [];
      this.fileList = [];
      this.ivcDetail = {};
      this.income_type = '';
      // 查询信息
      this.getInfo();
      // open
      this.onClickOpenNewProduct();
    },
    // add 邮箱
    addEmail() {
      if (this.rec_ivc_email.length < 10) {
        this.rec_ivc_email.push('');
        this.rec_ivc_email_error.push('');
      } else {
        this.$message.warning('最多添加10个邮箱');
      }
    },
    // 删除邮箱
    deldetEmail(index) {
      this.rec_ivc_email.splice(index, 1);
      this.rec_ivc_email_error.splice(index, 1);
    },
    // 校验邮箱格式
    emailInput(value, index) {
      if (value) {
        const pattern = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
        if (pattern.test(value)) {
          this.rec_ivc_email_error[index] = '';
        } else {
          this.rec_ivc_email_error[index] = '请输入正确的邮箱格式';
        }
      }
    },
    /**
     * 计算税额 税额 = (金额 / (1 + 税率)) *税率
     * money String 金额
     * taxRate String 税率
     * fn Function
     */
    calcTaxAmount(money, taxRate) {
      const rate = Number(taxRate);
      const NewTaxAmount = _.round(_.multiply(_.divide(money, _.add(rate, 1)), rate), 2);
      return NewTaxAmount;
    },
    /**
     * 数量变化
     * e String 输入的数量
     * obj Object 当前编辑的商品
     * fn Function
     */
    numInput(e, item) {
      if (MONEY8REG.test(e) || e === '') {
        item.goods_count = e;
        // 如果金额有了，则单价 = 金额（含税）/ 数量
        if (Number(item.trans_amt)) {
          const temp = _.round(_.divide(item.trans_amt, e), 8);
          // 处理 Infinity
          if (temp === Infinity || temp === -Infinity) {
            item.goods_price = '';
          } else {
            item.goods_price = temp;
          }
        }
      }
    },
    /**
     * 单价变化
     * e String 输入的单价
     * obj Object 当前编辑的商品
     * fn Function
     */
    priceInput(e, item) {
      //校验单价格式
      if (MONEY8REG.test(e) || e === '') {
        //筛选列表中的商品
        item.goods_price = e;

        // 如果金额有了，则数量 = 金额（含税）/ 单价
        if (Number(item.trans_amt)) {
          const temp = _.round(_.divide(item.trans_amt, e), 8);
          // 处理 Infinity
          if (temp === Infinity || temp === -Infinity) {
            item.goods_count = '';
          } else {
            item.goods_count = temp;
          }
        }
      }
    },
    /**
     * 金额变化
     * e String 输入的金额
     * obj Object 当前编辑的商品
     * fn Function
     */
    moneyInput(trans_amt, item, is_DEVS_SELL_FEE) {
      const e = trans_amt;
      // 校验金额格式
      if (MONEHASOREG.test(e) || e === '') {
        //筛选列表中的商品
        item.trans_amt = e;
        item.tax_amt = this.calcTaxAmount(e, item.tax_rate);
        if (!is_DEVS_SELL_FEE) {
          // 如果数量有了，单价（含税）= 金额(含税）/ 数量
          if (Number(item.goods_count)) {
            item.goods_price = _.round(_.divide(e, item.goods_count), 8);
          }
        }
      }
    },
    /**
     * @description: getSummaries
     * @param {*} row
     */
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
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
    // 打开新增商品弹窗
    onClickOpenNewProduct() {
      this.productDialogVisible = true;
    },
    // 关闭新增商品弹窗
    cancelProductOpen() {
      this.productDialogVisible = false;
    },
    // 确认
    confirmOpen() {
      this.$refs.openForm.validate((valid) => {
        if (valid) {
          this.toOpen();
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    // 开票
    async toOpen() {
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
      }, 1000);
      let errorMessage = '';
      if (!this.goods_infos || this.goods_infos.length === 0) {
        errorMessage = '请至少选择1个商品';
      }
      // goods_info
      this.goods_infos.forEach((item) => {
        if (!MONEHASOREG.test(item.tax_amt)) {
          errorMessage = '商品税额格式不正确';
        }
        // 必填
        if (!item.trans_amt) {
          errorMessage = '请完善商品信息';
        }
        // tax_amt 税额可以为0
        if (item.goods_count && !item.goods_price) {
          // 有数量无单价
          errorMessage = '商品数量和商品单价必须同时存在';
        }
        if (!item.goods_count && item.goods_price) {
          // 有数量无单价
          errorMessage = '商品数量和商品单价必须同时存在';
        }
        // goods_count
        if (item.goods_count) {
          // const numReg = /^[0-9]*$/;
          // if (!numReg.test(item.goods_count)) {
          //   errorMessage = '商品数量格式不正确';
          // }
          if (!MONEY8REG.test(item.goods_count)) {
            errorMessage = '商品数量格式不正确';
          }
        }
        // 判断数字是否有效
        if (!MONEHASOREG.test(item.trans_amt)) {
          errorMessage = '商品含税金额格式不正确';
        }
        // 不能为0
        if (item.trans_amt == 0) {
          errorMessage = '请输入商品含税金额';
        }
        // goods_price
        if (item.goods_price) {
          if (!MONEY8REG.test(item.goods_price)) {
            errorMessage = '商品单价格式不正确';
          }
        }

        if (!item.tax_rate) {
          errorMessage = '商品税率不能为空';
        }
        if (item.tax_rate !== this.goods_infos[0].tax_rate) {
          errorMessage = '商品的税率要求一致';
        }
      });

      // 校验邮箱
      if (this.rec_ivc_email && this.rec_ivc_email.length > 0) {
        const pattern = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
        this.rec_ivc_email.forEach((email) => {
          if (!pattern.test(email)) {
            errorMessage = '交付邮箱邮箱格式不正确';
          }
        });
      } else {
        errorMessage = '交付邮箱必填';
      }

      // 原因
      if (this.openForm.issue_apply_reason === 'OTHER') {
        if (!this.openForm.issue_apply_remark) {
          errorMessage = '请填写原因';
        }
      }

      // 如果有报错
      if (errorMessage) {
        this.$message.warning(errorMessage);
        return;
      }

      const goods_infos = this.goods_infos.map(function (item) {
        return {
          ivc_nature: '0',
          goods_id: item.goods_id,
          goods_model: item.goods_model,
          goods_unit: item.goods_unit,
          goods_count: item.goods_count.toString(),
          goods_price: item.goods_price.toString(),
          trans_amt: item.trans_amt.toString(),
          goods_name: item.goods_name, // 判断是否为金融
        };
      });

      const params = {
        ...this.ivcDetail,
        ...this.openForm,
        // buyer_name: '',
        // buyer_taxpayer_no: '',
        // buyer_tel: '',
        // buyer_address: '',
        // buyer_bank_name: '',
        // buyer_acct_no: '',

        // rec_ivc_email: this.rec_ivc_email,
        // ori_ivc_number: this.openForm.ori_ivc_number,
        // issue_apply_reason: this.openForm.issue_apply_reason,
        // issue_apply_remark: this.openForm.issue_apply_remark,
        // remark: this.openForm.remark,
        // ivc_type: this.openForm.ivc_type,
        goods_infos,
      };

      const { data } = await reissueInvoice({
        sys_id: this.SYS_ID,
        ...params,
      });
      // 返回
      if (data) {
        this.$message.success('发票重开申请成功，待税务审核通过后可重开发票');
        // 刷新列表
        this.cancelProductOpen();
        this.$emit('getList');
      }
    },
    // getInfo
    async getInfo() {
      if (!this.openForm.ori_ivc_number) return;
      this.disabled = true;
      const requestData = {
        sys_id: this.SYS_ID,
        ivc_number: this.openForm.ori_ivc_number,
      };
      const res = await queryIvcDetail(requestData, false, true);
      if (res.data) {
        if (res.data.open_type === '1') {
          this.$message.warning('您输入的发票号码是红字发票，不支持重开');
          return;
        }
        this.disabled = false;
        const data = res.data;
        // data
        this.ivcDetail = data;
        // 商品
        if (data.goods_infos) {
          this.goods_infos = JSON.parse(JSON.stringify(data.goods_infos));
          this.goods_infos2 = JSON.parse(JSON.stringify(data.goods_infos));
        } else {
          this.goods_infos = [];
          this.goods_infos2 = [];
        }
        // 邮箱
        this.rec_ivc_email = [];
        this.rec_ivc_email_error = [];
        data.rec_ivc_email.forEach((email) => {
          this.rec_ivc_email.push(email);
          this.rec_ivc_email_error.push('');
        });
        // ivc_type
        this.openForm.ivc_type = data.ivc_type;
        // income_type
        this.income_type = data.income_type;
        this.openForm.income_type_desc = data.income_type_desc;
        // remark
        this.openForm.remark = data.remark;
        // 购买方信息
        this.openForm.buyer_name = data.buyer_name;
        this.openForm.buyer_taxpayer_no = data.buyer_taxpayer_no;
        this.openForm.buyer_address = data.buyer_address;
        this.openForm.buyer_tel = data.buyer_tel;
        this.openForm.buyer_bank_name = data.buyer_bank_name;
        this.openForm.buyer_acct_no = data.buyer_acct_no;
      } else {
        const defaultMessage = '发票号码错误或该发票非天府系统开具，请确认发票号码，或使用其他途径进行重开';
        const message = res.resp_desc === '成功' ? defaultMessage : res.resp_desc;
        this.$message.warning(message);
      }
    },

    /**
     * @description: 删除单个商品
     * @param {*} data
     */
    onClickDelete(data, index) {
      if (data.goods_id) {
        this.goods_infos.splice(index, 1);
        // this.goods_infos = this.goods_infos.filter((item) => item.goods_id !== data.goods_id);
      }
    },
    chooseProduct(data) {
      const good = {
        ...data,
        goods_price: '',
        goods_count: '',
        goods_unit: '',
        trans_amt: '',
      };
      // 数量，手续费的单位默认为1，机具费根据勾选的费用记录的数量系统带出，不可修改，非必填
      // 手续费的单位默认为月，机具费根据勾选的费用记录的单位系统带出，可修改，非必填

      // 单价，手续费系统带出等于金额/数量，机具费根据勾选的费用记录的单价系统带出，不可修改，最多支持6位小数，非必填
      // 20250213 yu老师:内控台只有继续（机具）需要携带单位数量和单价，且支持修改，其他都不带默认值
      // 手续费
      // if (this.income_type === 'PAY_FEE') {
      //   // 数量，手续费的单位默认为1，机具费根据勾选的费用记录的数量系统带出，不可修改，非必填
      //   good.goods_count = '1';
      //   // 手续费的单位默认为月，机具费根据勾选的费用记录的单位系统带出，可修改，非必填
      //   good.goods_unit = '月'; // 单位
      // }

      // 机具费
      if (this.income_type === 'DEVS_SELL_FEE') {
        good.goods_count = this.seller.num; // 数量
        good.goods_price = this.seller.price; // 单价
        good.goods_unit = this.seller.unit || '台'; // 单位
      } else {
        // good.goods_price = this.seller.unused_amt; // 单价
      }

      this.goods_infos.push(good);
      if (this.income_type !== 'DEVS_SELL_FEE') {
        this.moneyInput(this.ivcDetail.order_amt, good);
      } else {
        this.moneyInput(this.ivcDetail.order_amt, good, true);
      }
      // 等于申请额度
      this.cancelAddGoods();
    },
    // rate
    getTaxRate(rate) {
      if (rate) {
        return (rate * 100).toFixed(0);
      } else {
        return '';
      }
    },
    /**
     * @description: 打开选择商品弹窗
     * @param {*}
     */
    toAddGoods() {
      this.queryProductInfo();
      this.dialogTableVisible = true;
    },
    // 取消选择商品
    cancelAddGoods() {
      this.dialogTableVisible = false;
    },
    /**
     * @description:分页处理
     * @param {*} val 每页选择的条数
     */
    handleSizeChange(val) {
      this.pagination_data.page_size = val;
      this.pagination_data.page_num = 1;
      this.queryProductInfo();
    },
    /**
     * @description:分页处理
     * @param {*} val 页面选择的页数
     */
    handlePageNum(val) {
      this.pagination_data.page_num = val;
      this.queryProductInfo();
    },
    // 查询商品信息
    async queryProductInfo() {
      const { data } = await queryPageGoodsList({
        sys_id: this.SYS_ID,
        seller_id: this.ivcDetail.seller_id,
        income_type: this.ivcDetail.income_type,
        page_num: this.pagination_data.page_num,
        page_size: this.pagination_data.page_size,
        stat: 'N',
      });

      if (data.result_list) {
        data.result_list.map(function (item) {
          item.trans_amt = '';
          item.goods_name = `*${item.tax_classify_name}*${item.goods_name}`;
        });
        this.table_data = data.result_list;
      } else {
        this.table_data = [];
      }
      this.pagination_data.total_count = Number(data.total) || 0;
    },
    // onPreview
    onPreview(file) {
      if (file.url) {
        this.$message.success('正在预览文件');
        window.open(file.url);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.div-line {
  display: block;
  width: 100%;
  height: 1px;
  margin-top: 10px;
  margin-bottom: 24px;
  background-color: hsl(0, 0%, 85%);
}

.add-btn {
  width: 100%;
  padding-bottom: 24px;
}

.email-input-box {
  display: flex;
  width: 300px;
}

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

.dashedLine {
  width: 100%;
  height: 1px;
  border-bottom: 1px dashed #e5e6eb;
  margin-top: 32px;
  margin-bottom: 23px;
}

.subTitle {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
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

.tips {
  display: flex;
  width: 400px;
  flex-direction: column;
  padding: 24px;
  padding-top: 20px;
  background-color: #f2f3f5;
  border-radius: 4px;

  .tips-txt {
    padding-bottom: 20px;
    color: #dd3939;
    font-size: 14px;
    line-height: 20px;
  }
}

.tips-info {
  display: flex;
  flex-direction: column;
  padding-bottom: 20px;
  color: #dd3939;
  font-size: 14px;
  line-height: 20px;
}

::v-deep .el-table .el-table__empty-block {
  min-height: 200px;
}
</style>
