<template>
  <div>
    <el-drawer
      ref="srf"
      direction="rtl"
      title="分账退款"
      :visible.sync="splitRefundParam.splitRefundVisible"
      size="70%"
      @open="initSplitRefundList"
    >
      <div class="top-sep-line" style="margin-left: 20px; margin-right: 20px">
        <el-form size="small" label-width="100px" label-position="top">
          <div class="top-warning-container">
            <img class="warning-icon" src="@/assets/images/warning.png" align="absmiddle" />
            <div class="warning-msg-lb">本操作将引起资金变动，请谨慎操作。</div>
          </div>
        </el-form>
        <el-form size="small" :model="form" label-width="100px">
          <el-form-item label="备注：">
            <el-input v-model="form.remark" placeholder="请输入备注" clearable />
          </el-form-item>
        </el-form>
        <el-table :data="div_acct_detail_list">
          <el-table-column prop="in_huifu_id" label="分账退款商户号"> </el-table-column>
          <el-table-column prop="in_mer_name" label="分账退款名称"> </el-table-column>
          <el-table-column prop="in_acct_id" label="分账退款账户号"> </el-table-column>
          <el-table-column prop="ref_amt" label="可退金额(元)" />
          <el-table-column label="分账退款金额">
            <template slot-scope="scope">
              <el-input
                v-model.trim="scope.row.refAmt"
                size="small"
                style="width: 80px"
                maxlength="7"
                @input="formatRefAmt(scope)"
                placeholder="0.00"
              />
            </template>
          </el-table-column>
          <el-table-column>
            <template slot="header">
              <el-button size="mini" type="text" @click="allRefundBtn()"> 全部退款 </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div slot="footer" class="dialog-footer">
          <div class="dialog-foot-line" />
          <el-button @click="closeDialog">取消</el-button>
          <el-button :disabled="saveBtnDisabled" type="primary" @click="onSubmit">确定</el-button>
        </div>
      </div>
      <SplitRefundConfirm :split-ref-confirm-param="splitRefConfirmParam" @close="close"></SplitRefundConfirm>
    </el-drawer>
  </div>
</template>

<script>
import SplitRefundConfirm from './SplitRefundConfirm.vue';
import { querySplitAcctDetailList } from '@/api/bff/transBff';
export default {
  name: 'SplitRefund',
  components: { SplitRefundConfirm },
  props: {
    // dialog数据对象
    splitRefundParam: {
      type: Object,
      default: () => {
        return {
          splitRefundVisible: { type: Boolean, default: false }, // dialog状态
          product_id: { type: String, default: '' },
          huifu_id: { type: String, default: '' }, // 商户号
          hfSeqId: { type: String, default: '' }, // 分账全局流水号
          transHfSeqId: { type: String, default: '' }, // 原交易全局流水号
        };
      },
    },
  },
  data() {
    return {
      drawer: false,
      saveBtnDisabled: true,
      form: {
        hf_seq_id: '', //全局流水号
        huifu_id: '', //商户号
        mer_order_id: '', //商户订单号
        product_id: '', //产品号
        remark: '',
      },
      div_acct_detail_list: [],
      splitRefConfirmParam: {
        visible: false,
        div_acct_detail_list: [],
        remark: '',
      },
      moneyReg: /^([1-9]\d{0,1})([.]?|(\.\d{1,2})?)$|100$/, // 正则1-100，小数保留两位
    };
  },
  methods: {
    created() {
      this.initSplitRefundList();
    },
    close() {
      // 关闭当前页面
      this.splitRefundParam.splitRefundVisible = false;
      // 关闭父页面
      this.$emit('closeSplitRefund');
    },
    //初始化用户列表
    async initSplitRefundList() {
      const { data } = await querySplitAcctDetailList({
        hf_seq_id: this.splitRefundParam.hfSeqId,
        out_huifu_id: this.splitRefundParam.outHuifuId,
      });
      this.div_acct_detail_list = data?.result || [];
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then((_) => {
          done();
        })
        .catch((_) => {});
    },
    /**
     * 提交
     */
    onSubmit() {
      const { remark } = this.form;
      //过滤退款金额为0的数据
      const div_acct_detail_list = [];
      this.div_acct_detail_list.forEach((item) => {
        if (item.refAmt && item.refAmt != 0.0) {
          div_acct_detail_list.push(item);
        }
      });
      console.log(div_acct_detail_list);
      const data = {
        visible: true,
        div_acct_detail_list: div_acct_detail_list,
        remark: remark,
        huifu_id: this.splitRefundParam.huifu_id,
        product_id: this.splitRefundParam.product_id,
        req_seq_id: this.splitRefundParam.req_seq_id,
        mer_ord_id: this.splitRefundParam.mer_ord_id,
        org_req_date: this.splitRefundParam.org_req_date,
      };
      this.splitRefConfirmParam = data;
      this.$refs.srf.closeDrawer();
    },
    /**
     * 分账比例输入实时触发，来计算本次分账金额
     * @param {String} e 输入的值
     * @param {Object} row 这条数据对象
     * @returns
     */
    formatRefAmt(scope) {
      const { row } = scope;
      if (isNaN(row.refAmt)) {
        row.refAmt = '';
      }
      if (Number(row.refAmt) == 0) {
        this.saveBtnDisabled = true;
      } else {
        this.saveBtnDisabled = false;
      }
      if (Number(row.refAmt) > Number(row.ref_amt)) {
        row.refAmt = row.ref_amt;
        this.saveBtnDisabled = false;
      }
      row.refAmt = row.refAmt;
    },
    /**
     * dialog关闭
     * @param {String} type 操作类型 submit：提交
     * @return {void}
     */
    closeDialog() {
      this.$refs.srf.closeDrawer();
    },
    allRefundBtn() {
      let sumNum = 0;
      this.div_acct_detail_list.forEach((item) => {
        this.$set(item, 'refAmt', item.ref_amt);
        sumNum += Number(item.ref_amt);
      });
      if (!isNaN(sumNum)) {
        this.saveBtnDisabled = false;
      }
      console.log(this.div_acct_detail_list);
    },
  },
};
</script>

<style lang="scss" scoped>
.top-sep-line {
  height: 1px;
  background-color: #e5e6eb;
}

.drawer-container {
  padding: 24px;
}

.dash-line {
  height: 1px;
  margin-top: 24px;
  background: linear-gradient(to left, transparent 0%, transparent 50%, #ccc 50%, #ccc 100%);
  background-repeat: repeat-x;
  background-size: 10px 1px;
}
.top-warning-container {
  display: flex;
  height: 40px;
  align-items: center;
  border: 1px solid rgba(255, 125, 0, 1);
  margin-bottom: 24px;
  background-color: #fff7e8;
  border-radius: 4px;
  opacity: 1;
}
.warning-icon {
  width: 14px;
  height: 14px;
  margin-left: 17px;
}
.warning-msg-lb {
  margin-left: 9px;
  color: #ff7d00;
  line-height: 40px;
}
</style>
