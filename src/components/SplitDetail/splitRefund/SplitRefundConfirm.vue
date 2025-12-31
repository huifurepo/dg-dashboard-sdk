<template>
  <div>
    <el-dialog
      title="分账退款确认"
      :visible.sync="splitRefConfirmParam.visible"
      :append-to-body="true"
      :center="true"
      width="80%"
      :destroy-on-close="true"
      @opened="confirmDialogOpened()"
    >
      <el-form ref="formRef" :model="form" style="margin-left:24px;margin-right: 24px">
          <el-descriptions>
            <el-descriptions-item label="备注">{{splitRefConfirmParam.remark }}</el-descriptions-item>
          </el-descriptions>
          <el-table :data="splitRefConfirmParam.div_acct_detail_list">
            <el-table-column prop="in_huifu_id" label="分账退款商户号">
            </el-table-column>
            <el-table-column prop="in_mer_name" label="分账退款名称">
            </el-table-column>
            <el-table-column prop="in_acct_id" label="分账退款账户号">
            </el-table-column>
            <el-table-column prop="ref_amt" label="可退金额(元)" />
            <el-table-column prop="refAmt" label="分账退款金额"  />
          </el-table>
      </el-form>
      <div slot="footer">
        <el-button @click="splitRefConfirmParam.visible = false">取消</el-button>
        <el-button type="primary" :disabled="submitBtn.disable" @click="submitRef">
          {{ submitBtn.desc }}
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { payConfirmRefund } from '@/api/bff/transBff';
export default {
  name: 'SplitRefundConfirm',
  components: {},
  props: {
    // dialog数据对象
    splitRefConfirmParam: {
      type: Object,
      default: () => {
        return {
          visible: { type: Boolean, default: false }, // dialog状态
          huifu_id: { type: String, default: '' }, // 商户号
          product_id: { type: String, default: '' }, // 产品号
          remark: { type: String, default: '' }, // 备注
        };
      },
    },
  },
  data() {
    return {
      submitBtn: {
        desc: '确定',
        count: 5,
        disable: true,
      },
      div_acct_detail_list:[],
      form: {
        hf_seq_id: '', //全局流水号
        huifu_id: '', //商户号
        mer_order_id: '', //商户订单号
        product_id: '', //产品号
        remark:'',
      },
    };
  },
  computed: {},
  watch: {},
  methods: {
    confirmDialogOpened() {
      const countDown = setInterval(() => {
        if (this.submitBtn.count < 1) {
          this.submitBtn.disable = false;
          this.submitBtn.desc = '确定';
          this.submitBtn.count = 5;
          clearInterval(countDown);
        } else {
          this.submitBtn.disable = true;
          this.submitBtn.desc = '确定（' + this.submitBtn.count-- + 's）';
        }
      }, 1000);
    },
    // 提交退款
    submitRef() {
      const loading = this.$loading({
        lock: true,
        text: '处理中',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      });
      const acct_infos=[];
      let {acct_info}='';
      this.splitRefConfirmParam.div_acct_detail_list.forEach((item)=> {
        const {in_huifu_id,in_acct_id,refAmt} =item;
        const div_list = {
          huifu_id: in_huifu_id,
          acct_id: in_acct_id,
          div_amt :refAmt,
        };
        acct_infos.push(div_list);
      });
      acct_info={acct_infos};
      payConfirmRefund({
          product_id: this.splitRefConfirmParam.product_id,
          huifu_id: this.splitRefConfirmParam.huifu_id,
          org_req_seq_id: this.splitRefConfirmParam.req_seq_id,
          mer_ord_id:this.splitRefConfirmParam.mer_ord_id,
          org_req_date:this.splitRefConfirmParam.org_req_date,
          acct_split_bunch: acct_info,

      }).then((response) => {
        const newdata = JSON.parse(response.data);
        // 成功
        if (response.resp_code === '000000' && newdata.result_code === 'SUCCESS') {

        }
        loading.close();
      }).catch(() => {
          loading.close();
        });
      console.log('submit:' + this.splitRefConfirmParam);

      this.splitRefConfirmParam.visible = false;
      // 关闭父页面
      this.$emit('close');
    },
  },
};
</script>

<style lang="scss" scoped>
.title {
  display: flex;
  align-items: center;
  justify-content: center;
}

.warning-msg-lb {
  margin-left: 9px;
  color: #ff7d00;
  line-height: 40px;
}

.warning-icon {
  width: 14px;
  height: 14px;
  margin-left: 17px;
}
</style>
