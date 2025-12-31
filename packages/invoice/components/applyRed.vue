<template>
  <div>
    <!-- 发票红冲 -->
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
            <div style="padding-bottom: 20px">
              <el-alert
                title="若原蓝字发票已抵扣，则需要购买方确认红字确认单，红字确认单限时72小时内确认才可开具红字发票。"
                type="warning"
                show-icon
                :closable="false"
              >
              </el-alert>
            </div>
            <el-form
              ref="openForm"
              class="table-filter"
              style="padding: 0; margin-bottom: 0"
              :model="openForm"
              size="small"
              label-width="auto"
              label-position="left"
            >
              <el-row :gutter="20">
                <!-- <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>开票信息</b> </el-col> -->
                <!-- <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>红冲信息确认</b> </el-col>
                <div class="div-line"></div> -->
                <el-col :span="8" :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                  <el-form-item label="原发票号码：" prop="ori_ivc_number" :rules="openFormRules.ori_ivc_number">
                    <!-- <el-input
                      v-model.trim="openForm.ori_ivc_number"
                      placeholder=""
                      size="small"
                      clearable
                      maxlength="20"
                      show-word-limit
                      @blur="getInfo"
                    >
                    </el-input> -->
                    {{ openForm.ori_ivc_number }}
                  </el-form-item>
                </el-col>

                <el-col :span="8" :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                  <el-form-item label="费用类型：">
                    <span>{{ ivcDetail.income_type_desc }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8" :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                  <el-form-item label="发票类型：">
                    <span>{{ ivcDetail.ivc_type_desc }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8" :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                  <el-form-item label="发票金额（元）：">
                    <span>{{ toMoney(ivcDetail.order_amt) }}</span>
                  </el-form-item>
                </el-col>

                <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>商品信息</b> </el-col>
                <div class="div-line"></div>

                <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24">
                  <div style="padding-bottom: 20px">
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
                      </el-table-column>
                      <el-table-column prop="goods_unit" label="单位" min-width="80" align="center"> </el-table-column>
                      <el-table-column prop="goods_count" label="数量" min-width="80" align="center"> </el-table-column>
                      <el-table-column prop="goods_price" label="单价(含税)" min-width="120" align="center">
                      </el-table-column>
                      <el-table-column prop="trans_amt" label="金额(含税)" min-width="120" align="center">
                      </el-table-column>
                      <el-table-column prop="tax_rate" label="税率" min-width="80" align="center">
                        <template slot-scope="scope">
                          <span>{{ getTaxRate(scope.row.tax_rate) }}%</span>
                        </template>
                      </el-table-column>
                      <el-table-column prop="tax_amt" label="税额" min-width="80" align="center"> </el-table-column>
                    </el-table>
                  </div>
                </el-col>

                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="" label-width="0">
                    <span>备注：{{ ivcDetail.remark }}</span>
                  </el-form-item>
                </el-col>

                <!-- <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>销售方信息</b> </el-col>
                <div class="div-line"></div>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>名称：{{ ivcDetail.seller_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>统一社会信用代码/纳税人识别号：{{ ivcDetail.seller_taxpayer_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>开户银行：{{ ivcDetail.seller_bank_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>银行账号：{{ ivcDetail.seller_acct_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>地址：{{ ivcDetail.seller_address }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="">
                    <span>电话：{{ ivcDetail.seller_tel }}</span>
                  </el-form-item>
                </el-col> -->

                <el-col :span="24" :lg="24" :xs="24" :sm="24" :md="24" :xl="24"> <b>购买方信息</b> </el-col>
                <div class="div-line"></div>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="购买方名称：">
                    <span>{{ ivcDetail.buyer_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="纳税人识别号：">
                    <span>{{ ivcDetail.buyer_taxpayer_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="开户银行：">
                    <span>{{ ivcDetail.buyer_bank_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="银行账号：">
                    <span>{{ ivcDetail.buyer_acct_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="地址：">
                    <span>{{ ivcDetail.buyer_address }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                  <el-form-item label="电话：">
                    <span>{{ ivcDetail.buyer_tel }}</span>
                  </el-form-item>
                </el-col>

                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="padding-top: 40px">
                  <b>开票信息</b>
                </el-col>
                <div class="div-line"></div>
                <el-col :span="8" :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                  <el-form-item
                    label="请选择红冲原因"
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
                      />
                    </div>
                  </div>
                </el-col> -->
                <!-- <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="padding-top: 40px">
                  <span style="color: red">*</span><b> 交付邮箱</b>
                  <el-button type="text" @click="addEmail" :disabled="rec_ivc_email.length >= 10">添加邮箱</el-button>
                </el-col>
                <div class="div-line"></div>
                <el-col :span="24" :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                  <div v-for="(item, index) in rec_ivc_email" :key="index" class="email-input-box">
                    <el-form-item label="" :error="rec_ivc_email_error[index]">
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
                </el-col> -->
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
  </div>
</template>

<script>
import { issueRedInvoice, queryIvcDetail } from '@/api/invoice/quotaInvoice.js';
import * as _ from 'lodash';
import { MONEY8REG_2 as MONEY8REG, MONEHASOREG } from '../constant.js';
import FileUpload from './FileUpload2/index.vue';
import { toMoney } from '../utils.js';
export default {
  components: { FileUpload },
  name: 'IncomeApplyRed',
  props: {
    SYS_ID: {
      default: '4',
      type: String,
    },
  },
  data() {
    return {
      toMoney,
      title: '红冲信息确认',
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
      openForm: {
        ori_ivc_number: '',
        issue_apply_reason: '',
        issue_apply_remark: '',
        // issue_apply_attach_token: '',
      },
      openFormRules: {
        ori_ivc_number: [{ required: true, message: '请填写原发票号码', trigger: ['blur'] }],
        issue_apply_reason: [{ required: true, message: '请选择红冲原因', trigger: ['change'] }],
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
      goods_cond: '',
      sums: [],
      openType: 'single',
      ivcDetail: {},
      loading: false,
      disabled: false,
    };
  },
  methods: {
    /**
     * @description: 打开弹窗
     * @param {*} data
     */
    open(ivc_number) {
      // open
      this.disabled = true;
      // form参数
      this.$refs.openForm?.resetFields();
      // 重置参数
      this.openForm = {
        ori_ivc_number: ivc_number,
        issue_apply_reason: '',
        issue_apply_remark: '',
        // issue_apply_attach_token: '',
      };
      this.goods_infos = [];
      this.rec_ivc_email = [];
      this.rec_ivc_email_error = [];
      this.fileList = [];
      this.ivcDetail = {};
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
        item.tax_rate_amt = this.calcTaxAmount(e, item.tax_rate);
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

      const params = {
        ...this.ivcDetail,
        rec_ivc_email: this.rec_ivc_email,
        ori_ivc_number: this.openForm.ori_ivc_number,
        issue_apply_reason: this.openForm.issue_apply_reason,
        issue_apply_remark: this.openForm.issue_apply_remark,
        // issue_apply_attach_token: this.fileList.length > 0 ? this.fileList[0].file_token : '',
      };

      // 红冲的时候备注不要加原蓝票备注
      params.remark = '';

      const { data } = await issueRedInvoice({
        sys_id: this.SYS_ID,
        ...params,
      });
      // 返回
      if (data) {
        this.$message.success('提交成功，请耐心等待审核，预计T+10内完成');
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
          this.$message.warning('您输入的发票号码是红字发票，不支持红冲');
          return;
        }
        const data = res.data;
        // data
        this.ivcDetail = data;
        // 商品
        this.goods_infos = data.goods_infos || [];
        // 邮箱
        this.rec_ivc_email = [];
        this.rec_ivc_email_error = [];
        data.rec_ivc_email.forEach((email) => {
          this.rec_ivc_email.push(email);
          this.rec_ivc_email_error.push('');
        });
        this.disabled = false;
      } else {
        const defaultMessage = '发票号码错误或该发票非天府系统开具，请确认发票号码，或使用其他途径进行红冲';
        const message = res.resp_desc === '成功' ? defaultMessage : res.resp_desc;
        this.$message.warning(message);
        this.disabled = true;
      }
    },
    // rate
    getTaxRate(rate) {
      if (rate) {
        return (rate * 100).toFixed(0);
      } else {
        return '';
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
</style>
