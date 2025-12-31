<template>
  <div>
    <el-drawer
      ref="drawer"
      size="30%"
      :visible.sync="refParam.visible"
      :append-to-body="true"
      :destroy-on-close="true"
      :before-close="handleClose"
    >
      <span slot="title" class="draw-title">退款</span>
      <div style="height: 100%">
        <div class="top-sep-line" />
        <div class="drawer-container">
          <el-row size="small" label-width="230px" label-position="top">
            <div class="top-warning-container">
              <img class="warning-icon" src="@/assets/images/warning.png" align="absmiddle" />
              <div class="warning-msg-lb">本操作将引起资金变动，请谨慎操作。</div>
            </div>
          </el-row>
          <el-row size="small" label-width="230px">
            <el-form>
              <el-form-item label="可退款金额(元):">
                <span>{{ this.refParam.canRefAmt }}</span>
              </el-form-item>
            </el-form>
          </el-row>
          <el-row>
            <el-form ref="form" :rules="rules" :model="form" label-width="80px" label-position="top">
              <el-form-item label="交易退款金额(元)" prop="ref_amt">
                <el-input v-model="form.ref_amt" placeholder="请输入交易退款金额" clearable @input="refAmtMax">
                  <span slot="suffix">元</span>
                </el-input>
              </el-form-item>
              <el-form-item label="备注">
                <el-input v-model="form.remark" placeholder="请输入备注" clearable />
              </el-form-item>
            </el-form>
          </el-row>
        </div>
      </div>
      <div class="dialog-footer" style="margin-top: -85px">
        <div class="dialog-foot-line" />
        <el-button @click="closeDraw">取消</el-button>
        <el-button :disabled="submitBtnDisabled" type="primary" @click="submitForm()">确定</el-button>
      </div>
    </el-drawer>
    <el-dialog
      :visible.sync="refConfirm.visible"
      :append-to-body="true"
      :center="true"
      width="40%"
      :destroy-on-close="true"
      @open="confirmDialogOpen()"
    >
      <div slot="title" class="title">
        <img class="warning-icon-confirm" src="@/assets/images/warning.png" />
        <div class="warning-msg-lb-confirm">确定退款吗？</div>
      </div>
      <el-row type="flex" justify="center">
        <span>可退款金额(元)：</span>
        <span class="text-font">{{ this.refParam.canRefAmt }}</span>
      </el-row>
      <el-row type="flex" justify="center">
        <span>交易退款金额(元)：</span>
        <span class="text-font">{{ this.refConfirm.ref_amt }}</span>
      </el-row>
      <el-row type="flex" justify="center">
        <span>备注：</span>
        <span class="text-font">{{ this.refConfirm.remark }}</span>
      </el-row>
      <div slot="footer">
        <el-button @click="refConfirm.visible = false">取消</el-button>
        <el-button type="primary" :disabled="submitBtn.disable" @click="submitRef">
          {{ submitBtn.desc }}
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { transRefund } from '@/api/toptransapi/toptrans.js';
import { validateAmount } from '@/utils/validate.js';

export default {
  name: 'OrderRefund',
  components: {},
  props: {
    // dialog数据对象
    refParam: {
      type: Object,
      default: () => {
        return {
          visible: { type: Boolean, default: false }, // dialog状态
          canRefAmt: { type: String, default: '' }, // 可退金额
          transHfSeqId: { type: String, default: '' }, // 原交易全局流水号
          huifu_id: { type: String, default: '' },
          org_req_date: { type: String, default: '' },
          product_id: { type: String, default: '' },
          pay_type: { type: String, default: '' },
          trans_type: { type: String, default: '' },
          is_fq: { type: String, default: '' },
        };
      },
    },
  },
  data() {
    return {
      form: {
        ref_amt: '',
        remark: '',
      },
      rules: {
        ref_amt: [
          { required: true, message: '请输入交易退款金额', trigger: 'change' },
          { validator: validateAmount, message: '请正确输入交易退款金额', trigger: 'change' },
        ],
      },
      submitBtnDisabled: true,
      refConfirm: {
        visible: false,
        ref_amt: '',
        remark: '',
      },
      submitBtn: {
        disable: true,
        desc: '确定（5s）',
        count: 4,
      },
    };
  },
  methods: {
    refAmtMax(val) {
      if (parseFloat(val) > parseFloat(this.refParam.canRefAmt)) {
        this.form.ref_amt = this.refParam.canRefAmt;
      }
      // this.submitBtnDisabled = false;
      this.$refs.form.validate((valid) => {
        // 表单校验未通过
        if (valid) {
          this.submitBtnDisabled = false;
        } else {
          this.submitBtnDisabled = true;
        }
      });
    },
    submitForm() {
      this.$refs.form.validate((valid) => {
        // 表单校验未通过
        if (!valid) {
          return;
        }
        const { ref_amt, remark } = this.form;
        this.refConfirm.ref_amt = ref_amt;
        this.refConfirm.remark = remark;
        this.refConfirm.visible = true;
        this.closeDraw();
      });
    },
    closeDraw() {
      this.$refs.drawer.closeDrawer();
    },
    handleClose(done) {
      this.form = {};
      this.submitBtn = {
        disable: true,
        desc: '确定（5s）',
        count: 4,
      };
      done();
    },
    confirmDialogOpen() {
      const countDown = setInterval(() => {
        if (this.submitBtn.count < 1) {
          this.submitBtn.disable = false;
          this.submitBtn.desc = '确定';
          // this.submitBtn.count = 4;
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
      const { huifu_id, org_req_date, product_id, transHfSeqId } = this.refParam;
      const { remark, ref_amt } = this.refConfirm;
      const subData = {
        hf_seq_id: transHfSeqId,
        mark: remark,
        ord_amt: ref_amt,
        type: this.getOrderType(),
        huifu_id,
        org_req_date,
        product_id,
        role_sys_id: 'mercon',
      };
      transRefund(subData)
        .then(() => {
          loading.close();
        })
        .catch(() => {
          loading.close();
        });
      this.refConfirm.visible = false;
      // 关闭父页面
      this.$emit('closeOrderRefund');
    },
    // 获取交易类型
    getOrderType() {
      const { pay_type, trans_type, is_fq } = this.refParam;
      let type = '';
      if (pay_type === '100') {
        if (is_fq === 'Y') {
          type = '1';
        } else {
          type = '4';
        }
      }
      if ('101,102,103'.includes(pay_type) || 'JSAPI,MICROPAY,MINIAPP,NATIVE'.includes(pay_type)) {
        type = '3';
      }
      if (pay_type === '104') {
        type = '7';
      }
      if (pay_type === '105') {
        type = '8';
      }
      if (trans_type === 'ACCT_PAYMENT') {
        type = '6';
      }
      if (
        '3000,3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3016,3017,3018,3019,3020,3021,3013,3014,3022,3023'.includes(
          trans_type,
        )
      ) {
        type = '5';
      }
      return type;
    },
  },
};
</script>

<style lang="scss" scoped>
.top-sep-line {
  height: 1px;
  margin: -24px, -24px, -24px, 0;
  background-color: #e5e6eb;
}

.draw-title {
  opacity: 1;
  color: #1d2129;
  font-weight: 500;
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

.warning-msg-lb {
  margin-left: 9px;
  color: #1d2129;
  height: 22px;
  opacity: 1;
  font-size: 14px;
  font-weight: 400;
  font-family: 'PingFang SC';
  line-height: 22px;
}

.warning-icon {
  width: 14px;
  height: 14px;
  margin-left: 17px;
}

.warning-icon-confirm {
  width: 17.5px;
  height: 17.5px;
  opacity: 1;
}

.warning-msg-lb-confirm {
  margin-left: 9px;
  height: 24px;
  opacity: 1;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  font-family: 'PingFang SC';
  text-align: left;
  line-height: 24px;
}

::v-deep .el-descriptions .el-descriptions__header .el-descriptions__title {
  font-size: 16px;
  font-weight: 500;
}

.dialog-footer {
  text-align: center;
}

.dialog-foot-line {
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.title {
  display: flex;
  align-items: center;
  justify-content: center;
}

.el-row {
  margin-bottom: 5px;
  &:last-child {
    margin-bottom: 0;
  }
}

.text-font {
  font-weight: 500;
}
</style>
