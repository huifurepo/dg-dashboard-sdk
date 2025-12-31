<template>
  <div>
    <common-card :header="sysId === '4' ? 'TS结算卡' : 'TS结算配置'" :is-fold="foldConfFlag === 'N' || !settleConfFlag"
      tooltip="结算周期为TS（笔笔到账）">
      <div v-if="checkSwithSettleConf" slot="left" class="switch-button">
        <span @click="switchSettleConfFlag">{{ settleConfFlag === 'N' || !settleConfFlag ? '开通' : '关闭' }}</span>
      </div>
      <!--      商户控台，如果已经开通过自动结算有结算卡，商户可以开通和关闭-->
      <div v-if="checkMerconState" slot="right" class="switch-button">
        <span @click="switchCustomersSettleConfFlag">{{ customersConfFlag === 'N' ? '开通' : '关闭' }}</span>
      </div>
      <div v-if="showFlod" slot="right" class="fold-button">
        <span @click="switchFoldFlag">{{ foldConfFlag === 'N' ? '展开' : '折叠'
        }}<i :class="foldConfFlag === 'N' ? 'el-icon-arrow-down' : 'el-icon-arrow-up'"></i></span>
      </div>
      <el-form ref="tsSettleConfigRef" :rules="rules" :model="form" label-position="top"
        :disabled="disabled || checkMerconState">
        <el-row :gutter="24">
          <el-col v-if="isChangeSettleAct" :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="选择银行卡" prop="tokenNo" required>
              <el-select v-model="form.tokenNo" placeholder="请选择银行卡" @change="settleCardChange">
                <el-option v-for="item in bankCardList" :key="item.tokenNo" :label="selectBankMsg"
                  :value="item.tokenNo">
                  <span style="float: left">
                    <div class="bank-card-container">
                      <img class="bank-icon" :src="item.bankLogoPic" />
                      <div class="bank-card-no-mask">{{ item.cardNoMask }}</div>
                      <div class="bank-card-holder">{{ item.cardName }}</div>
                    </div>
                  </span>
                </el-option>
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col v-if="checkSwithSettleConf" :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item prop="settleAbstract">
              <div slot="label" class="abstract-label">
                <div>结算摘要</div>
                <el-button type="text" @click="
                  () => {
                    $refs.SettleAbstractDialog.onShow();
                  }
                ">《配置示例说明》
                </el-button>
              </div>
              <el-input v-model="form.settleAbstract" type="textarea" placeholder="请输入结算摘要，若需参数定制请参考《配置示例说明》输入摘要格式。"
                resize="none" :maxlength="64" :autosize="{ minRows: 2, maxRows: 3 }" show-word-limit></el-input>
            </normal-form-item>
          </el-col>
        </el-row>
        <div v-if="settleCard.cardNoMask && isChangeSettleAct" class="settle-card-container">
          <div class="bank-card-container">
            <img class="bank-icon" :src="settleCard.bankLogoPic" />
            <div class="bank-card-no-mask">{{ settleCard.bankName }}</div>
          </div>
          <div class="card-no-mask-lb">
            {{ settleCard.cardNoMask }}
          </div>
          <div class="settler-container">
            <div class="card-name-lb">{{ settleCard.cardName }}</div>
            <div class="card-name-lb-1">{{ settleCard.mpMask }}</div>
          </div>
          <div class="settler-container">
            <div class="card-type-lb">{{ getCardType(settleCard.cardType) }}</div>
            <div class="card-type-lb-1"> {{ areaStr }}</div>
          </div>
        </div>
        <div v-if="isEdit && configData && checkSwithSettleConf" class="form-table-box">
          <div class="form-table-title">结算费率配置</div>
          <el-table v-if="form.feeTypeASettlementList.length > 0" highlight-current-row fit
            :data="form.feeTypeASettlementList">
            <el-table-column label="结算手续费类型" prop="feeType">
              <template slot-scope="scope">
                <el-form-item :prop="`feeTypeASettlementList.${scope.$index}.feeType`" :rules="rules.feeType">
                  <el-select v-model="form.feeTypeASettlementList[scope.$index].feeType">
                    <el-option label="通用" value="A"></el-option>
                    <el-option label="工作日" value="W"></el-option>
                    <el-option label="节假日" value="H"></el-option>
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="结算手续费固定值" prop="constantAmt">
              <template slot-scope="scope">
                <el-form-item :prop="`feeTypeASettlementList.${scope.$index}.constantAmt`" :rules="rules.constantAmt">
                  <el-input v-model="form.feeTypeASettlementList[scope.$index].constantAmt" placeholder="请输入"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                    maxlength="9">
                    <span slot="suffix">元</span>
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="结算手续费率" prop="fixedRatio">
              <template slot-scope="scope">
                <el-form-item :prop="`feeTypeASettlementList.${scope.$index}.fixedRatio`" :rules="rules.fixedRatio">
                  <el-input v-model="form.feeTypeASettlementList[scope.$index].fixedRatio" placeholder="请输入"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                    maxlength="6">
                    <span slot="suffix">%</span>
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100">
              <template slot-scope="scope">
                <el-button type="text" class="danger" @click="handleDeleteRow(scope.$index)"> 删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div v-if="!checkMerconState" class="add-box" @click="addRow">
            <i class="el-icon-plus add-btn"></i>
            <span>增加一行</span>
          </div>
        </div>
        <div v-if="checkSwithSettleConf" class="dashed-divider"></div>
        <!-- 手续费配置 -->
        <ServiceChargeBtn v-if="checkSwithSettleConf" :active-names="['TS结算手续费配置']" />
        <SettleAbstractDialog ref="SettleAbstractDialog"></SettleAbstractDialog>
      </el-form>
    </common-card>
  </div>
</template>

<script>
// import { mapGetters, mapMutations } from 'vuex';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import CommonCard from '@/components/CommonCard.vue';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import SettleAbstractDialog from './SettleAbstractDialog.vue';
import merDefaultForm from '@/config/default-form/merchant';
import { queryAreaString } from '@/api/bffcustmng/common';
import { getSysId } from '@/utils/auth';
import { cloneDeep } from 'lodash-es';

export default {
  name: 'SettleAcctsTsConfig',
  components: { CommonCard, ServiceChargeBtn, SettleAbstractDialog },
  props: {
    tsSettleCard: {
      type: Object,
      default: () => ({}),
    },
    configData: {
      type: Object,
      default: () => ({}),
    },
    tsFlag: {
      type: String,
      default: 'N',
    },
    bankCardList: {
      type: Array,
      default: () => [],
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    // 是否是结算配置编辑
    isEdit: {
      type: Boolean,
      default: false,
    },
    // 是否从结算信息变更过来的，只有从结算信息变更来的需要选择银行卡
    isChangeSettleAct: {
      type: Boolean,
      default: false,
    },
    // 是否开启折叠功能
    showFlod: {
      type: Boolean,
      default: false,
    },
    merLevel: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    /** 校验结算手续费率
     * @param {String} newValue
     */
    const validateFloorFeeRate = (rule, value, callback) => {
      const { rate } = this.channelFixedRatio;
      this.validFeeRate(value, callback, rate);
    };
    /** 校验结算手续费固定值
     * @param {String} newValue
     */
    const validateFloorFixAmt = (rule, value, callback) => {
      const { fixAmt } = this.channelFixedRatio;
      this.validFixAmt(value, callback, fixAmt);
    };
    return {
      form: {
        ...merDefaultForm.tsSettleConfig,
      },
      settleCard: {},
      areaStr: '',
      selectBankMsg: '',
      // 结算手续费率配置
      settleConfFlag: merDefaultForm.tsSettleStatus, //是否开通结算配置/默认N
      foldConfFlag: merDefaultForm.tsSettleStatus, //是否开通结算配置/默认N
      customersConfFlag: 'N', // 商户控台非总部商户只有开通和关闭按钮操作
      rules: {
        tokenNo: [
          {
            required: true,
            message: '请选择银行卡',
            trigger: ['change', 'blur'],
          },
        ],
        fixedRatio: [
          {
            required: true,
            message: '请输入结算手续费率',
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFeeRate,
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFloorFeeRate,
            trigger: ['blur', 'change'],
          },
        ],
        constantAmt: [
          {
            required: true,
            message: '请输入结算手续固定值',
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFeeAmount,
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFloorFixAmt,
            trigger: ['blur', 'change'],
          },
        ],
        feeType: [
          {
            required: true,
            message: '请选择结算手续费类型',
            trigger: 'change',
          },
        ],
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'mer_type']),
    mer_type() {
      return this.$hfStore.getters.mer_type;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    //判断当前系统  4 是商户控台
    sysId() {
      return getSysId();
    },
    //渠道商底价费率
    channelFloorFeeConfigList() {
      return this.channelDetail?.floorFeeConfigList || [];
    },
    //是否允许商户费率低设
    allowMerRateLowSignFlag() {
      return this.channelDetail?.allowMerRateLowSignFlag || 'N';
    },
    //获取渠道商底价结算费率
    channelFixedRatio() {
      const configItem = this.channelFloorFeeConfigList.find(({ busiType }) => busiType === 'MM03');
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
    // 判断商户控台是否展示开通/关闭按钮
    checkMerconState() {
      let checkState = false;
      const { tokenNo } = this.tsSettleCard || {};
      // 商户控台，且开通了结算卡，且
      if (this.sysId === '4' && tokenNo && this.currentMerType !== 'L0') {
        checkState = true;
      }
      return checkState;
    },
    //   判断商户控台
    checkSwithSettleConf() {
      let checkState = true;
      const { type } = this.$route.query;
      // 商户控台
      if (this.$SYS_ID === '4' && this.currentMerType !== 'L0') {
        checkState = false;
      } else {
        //
        if (this.currentMerType === 'L0' && type !== 'detail') {
          checkState = true;
        }
      }
      return checkState;
    },
    // 当前用户的层级
    currentMerType() {
      return this.merLevel || this.mer_type;
    },
  },
  watch: {
    configData: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        //
        if (Object.keys(newValue)?.length > 0) {
          this.form = { ...this.form, ...newValue };
        }
        //
        else {
          this.form = {
            feeChargeType: '1',
            outSettleAcctId: '',
            outSettleFlag: '2',
            outSettleHuifuId: '',
            settleAbstract: '',
            settleStatus: '',
            feeTypeASettlementList: [
              {
                constantAmt: '',
                feeType: '',
                fixedRatio: '',
              },
            ],
          };
        }
      },
      immediate: true,
    },
    tsSettleCard: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        //
        if (Object.keys(newValue)?.length > 0) {
          this.settleCard = newValue;
          this.selectBankMsg = this.settleCard?.cardNoMask + '  ' + this.settleCard?.cardName;

          //
          if (this.isChangeSettleAct) {
            this.form.tokenNo = this.settleCard.tokenNo;
          }
          const tempCard = this.bankCardList.find((item) => item.tokenNo === this.settleCard.tokenNo) || {};
          this.settleCard.bankLogoPic = tempCard.bankLogoPic;
          this.getBankArea();
        }
      },
      immediate: true,
    },
    tsFlag: {
      /**
       * 监听外部传进来的开关，回显开关是否展开
       * @param {String} newValue
       */
      handler(newValue) {
        // 非商户控台
        if (this.$SYS_ID !== '4') {
          this.settleConfFlag = newValue || 'N';
          // 判断是否关闭flod
          if (this.showFlod) {
            this.foldConfFlag = 'N';
          } else {
            this.foldConfFlag = this.settleConfFlag;
          }
        } else {
          //  商户控台默认关闭自动结算功能
          if (this.$SYS_ID === '4') {
            // 非总部
            if (this.currentMerType !== 'L0') {
              // 默认为关闭状态
              if (newValue === '') {
                this.settleConfFlag = 'N';
                this.foldConfFlag = 'N';
                this.customersConfFlag = 'N';
              } else {
                this.customersConfFlag = newValue;
              }
            } else {
              this.settleConfFlag = newValue || 'N';
              this.foldConfFlag = this.settleConfFlag;
            }
          }
        }
        // 同步给手续费抽屉使用
        // this.SET_SERVICE_CHARGE_FLAG({
        //   tsSettleConfFlag: this.settleConfFlag,
        // });
        this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG', {
          tsSettleConfFlag: this.settleConfFlag,
        })

      },
      immediate: true,
    },
  },

  methods: {
    // ...mapMutations('config', ['SET_SERVICE_CHARGE_FLAG']),
    // 商户控台非总部商户开通关闭自动结算交互
    switchCustomersSettleConfFlag() {
      // 关闭
      if (this.customersConfFlag === 'N') {
        this.settleConfFlag = 'Y';
      } else {
        this.settleConfFlag = 'N';
      }

      // 同步给手续费抽屉使用
      // this.SET_SERVICE_CHARGE_FLAG({
      //   tsSettleConfFlag: this.settleConfFlag,
      // });
      this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG', {
        tsSettleConfFlag: this.settleConfFlag,
      })

      this.$emit('customerChange', true);
    },
    // 切换结算信息开关
    switchSettleConfFlag() {
      let { settleConfFlag } = this;
      // 关闭
      if (settleConfFlag === 'N' || !settleConfFlag) {
        settleConfFlag = 'Y';
      } else {
        settleConfFlag = 'N';
      }
      this.settleConfFlag = settleConfFlag;
      this.foldConfFlag = this.settleConfFlag;
      // 同步给手续费抽屉使用
      this.SET_SERVICE_CHARGE_FLAG({
        tsSettleConfFlag: this.settleConfFlag,
      });
    },
    /**
     *
     */
    switchFoldFlag() {
      let { foldConfFlag } = this;
      // 关闭
      if (foldConfFlag === 'N' || !foldConfFlag) {
        foldConfFlag = 'Y';
      } else {
        foldConfFlag = 'N';
      }
      this.foldConfFlag = foldConfFlag;
    },
    /**
     *
     * @param {*} type
     */
    getCardType(type) {
      let cardType = '';
      //
      if (type === '0') {
        cardType = '对公';
      }
      //
      else if (type === '1') {
        cardType = '对私法人';
      }
      //
      else if (type === '2') {
        cardType = '对私非法人';
      }
      return cardType;
    },
    /**
     * 获取银行地区
     */
    async getBankArea() {
      // 获取所有银行名称的省市id
      // 根据省市id的数组，获取对应中文
      const res = await queryAreaString({
        addrList: [`${this.settleCard.provId}-${this.settleCard.areaId}`],
      });
      //
      if (res.data && res.data?.length > 0) {
        this.areaStr = res.data[0];
      }
    },
    // 表单校验
    validateForm() {
      // 关闭校验返回ture
      if (this.settleConfFlag === 'N' || !this.settleConfFlag) {
        return true;
      }
      // 商户控台不校验
      if (this.$SYS_ID !== '4' || this.currentMerType === 'L0') {
        let flag = false;
        //
        if (this.isEdit) {
          //
          if (this.form?.feeTypeASettlementList?.length <= 0) {
            this.$message.error('D1或T1结算周期时，结算手续费类型必填一个');
            return false;
          }
          //
          if (this.form?.feeTypeASettlementList?.length > 2) {
            this.$message.error('只允许通用或工作日+节假日');
            return false;
          }
          const feeItem = this.form?.feeTypeASettlementList[0];
          //
          if (feeItem.feeType === 'A' && this.form?.feeTypeASettlementList?.length > 1) {
            this.$message.error('只允许通用或工作日+节假日');
            return false;
          }
          //
          if ((feeItem.feeType === 'W' || feeItem.feeType === 'H') && this.form?.feeTypeASettlementList?.length !== 2) {
            this.$message.error('工作日和节假日必须成对出现');
            return false;
          }
          //
          if ((feeItem.feeType === 'W' || feeItem.feeType === 'H') && this.form?.feeTypeASettlementList?.length === 2) {
            //
            const secondItem = this.form?.feeTypeASettlementList[1];
            //
            if (feeItem.feeType === secondItem.feeType) {
              this.$message.error('工作日和节假日必须成对出现');
              return false;
            }
            //
            if (secondItem.feeType === 'A') {
              this.$message.error('只允许通用或工作日+节假日');
              return false;
            }
          }
          //
          if (feeItem.feeType === 'H' && this.form?.feeTypeASettlementList?.length !== 2) {
            this.$message.error('工作日和节假日必须成对出现');
            return false;
          }
        }

        this.$refs?.tsSettleConfigRef?.validate((valid) => {
          // 表单校验
          flag = valid;
        });
        return flag;
      }
      return true;
    },
    // 获取表单数据
    getFormData() {
      this.form.category = '0';
      this.form.settleCycle = 'TS';
      this.form.feeChargeType = '1';
      let formData = {};
      //
      if (this.configData.settleStatus === 'Y' || this.settleConfFlag === 'Y') {
        // 同步结算状态
        this.form.settleStatus = this.settleConfFlag;

        formData = {
          settleConf: cloneDeep(this.form),
          settleStatus: this.settleConfFlag,
          settleCard: this.settleCard,
          tsTokenNo: this.settleCard.tokenNo,
        };
        // 变更结算信息，有结算费率配置，入驻没有
        if (this.isEdit) {
          formData.settleConf.feeTypeASettlementList = this.form?.feeTypeASettlementList;
        }
      } else {
        formData = {};
      }
      return formData;
    },

    // 结算费率配置增加一行
    addRow() {
      this.$refs.tsSettleConfigRef?.validate((valid) => {
        // 表单校验
        if (valid) {
          //
          this.form.feeTypeASettlementList?.push({
            feeType: '',
            constantAmt: '',
            fixedRatio: '',
          });
        }
      });
    },

    /**
     * 删除一行表格
     * @param {number} index 行数
     */
    handleDeleteRow(index) {
      this.form.feeTypeASettlementList.splice(index, 1);
    },
    /**
     * 选择银行卡
     */
    settleCardChange(tokenNo) {
      const settleCardList = this.bankCardList.filter((item) => item.tokenNo === tokenNo) || [];
      this.settleCard = settleCardList[0] || {};
      this.selectBankMsg = this.settleCard?.cardNoMask + '  ' + this.settleCard?.cardName;
      this.form.tokenNo = tokenNo;
      this.getBankArea();
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validFeeRate(value, callback, feeRate) {
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error('结算手续费率不能低于渠道商底价' + feeRate + '%'));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('结算手续费率不能大于100!'));
      } else {
        callback();
      }
    },
    /**
     * 校验手续费固定值
     * @param {string} value
     * @param {string} feeRate
     */
    validFixAmt(value, callback, fixAmt) {
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error('结算手续费固定值不能低于渠道商底价' + fixAmt + '元'));
        //手续费固定值
      } else if (Number(value) > 100000) {
        callback(new Error('结算手续费固定值不能大于100000!'));
      } else {
        callback();
      }
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

::v-deep {
  .el-form-item__label {
    width: 100%;
  }

  .el-textarea textarea {
    padding-bottom: 11px;
  }

  .el-textarea .el-input__count {
    height: 10px;
    line-height: 10px;
  }
}

.licence-tooltip {
  display: flex;
  width: 300px;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    width: 300px;
    height: 250px;
    margin-top: 10px;
  }
}

.ser-charge-config {
  color: $--color-primary;
  cursor: pointer;
  font-size: 14px;
  font-weight: normal;
}

.switch-button {
  margin-left: 24px;
  color: $--color-primary;
  cursor: pointer;
  font-size: 14px;
}

.bank-card-container {
  display: flex;
  align-items: center;
}

.bank-icon {
  width: 16px;
  height: 16px;
}

.bank-card-no-mask {
  margin-left: 8px;
  color: #1d2129;
  font-size: 14px;
  font-weight: 400;
}

.bank-card-holder {
  margin-left: 8px;
  color: #1d2129;
  font-size: 14px;
  font-weight: 400;
}

.settle-card-container {
  width: 300px;
  height: 158px;
  padding: 14px;
  border: 1px solid #e5e6ebff;
  margin-bottom: 24px;
  border-radius: 8px;
  opacity: 1;
}

.card-no-mask-lb {
  margin-top: 16px;
  color: #1d2129;
  font-size: 20px;
}

.settler-container {
  display: flex;
  align-items: center;
  margin-top: 16px;
}

.card-name-lb {
  color: #1d2129;
  font-size: 14px;
}

.card-name-lb-1 {
  margin-left: 8px;
  color: #1d2129;
  font-size: 14px;
}

.card-type-lb {
  color: #86909c;
  font-size: 14px;
}

.card-type-lb-1 {
  margin-left: 8px;
  color: #86909c;
  font-size: 14px;
}

.tooltips-icon {
  position: relative;
  width: 12px;
  height: 12px;
}

.fold-button {
  display: flex;
  margin-left: 24px;
  color: $--color-primary;
  font-size: 14px;
}

.abstract-label {
  display: flex;
  height: 25px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  line-height: 22px;
}
</style>
