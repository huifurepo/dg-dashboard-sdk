<template>
  <div>
    <common-card
      :header="sysId === '4' ? '自动结算卡' : '自动结算配置'"
      :is-fold="foldConfFlag === 'N' || !settleConfFlag"
      tooltip="结算周期为T1或D1"
    >
      <div v-if="checkSwithSettleConf" slot="left" class="switch-button">
        <span @click="switchSettleConfFlag">{{ settleConfFlag === 'N' ? '开通' : '关闭' }}</span>
      </div>
      <div v-if="checkMerconState" slot="right" class="switch-button">
        <span @click="switchCustomersSettleConfFlag">{{ customersConfFlag === 'N' ? '开通' : '关闭' }}</span>
      </div>
      <div v-if="showFlod" slot="right" class="fold-button">
        <span @click="switchFoldFlag"
          >{{ foldConfFlag === 'N' ? '展开' : '折叠'
          }}<i :class="foldConfFlag === 'N' ? 'el-icon-arrow-down' : 'el-icon-arrow-up'"></i
        ></span>
      </div>
      <el-form
        ref="settleConfigRef"
        :rules="rules"
        :model="form"
        label-position="top"
        :disabled="disabled || checkMerconState"
      >
        <el-row v-if="isEdit && isChangeSettleAct && form.settleType !== '2'" :gutter="24">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="选择银行卡" prop="tokenNo">
              <el-select v-model="form.tokenNo" placeholder="请选择银行卡" @change="settleCardChange">
                <el-option
                  v-for="item in bankCardList"
                  :key="item.tokenNo"
                  :label="selectBankMsg"
                  :value="item.tokenNo"
                >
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
        </el-row>
        <div v-if="settleCard.cardNoMask && isChangeSettleAct && form.settleType !== '2'" class="settle-card-container">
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
            <div class="card-type-lb-1">{{ areaStr }}</div>
          </div>
        </div>
        <el-row v-if="checkSwithSettleConf" :gutter="24" class="settlement_row_box">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="结算周期" prop="settleCycle">
              <el-select v-model="form.settleCycle" placeholder="请选择结算周期" @change="settleCycleChange()">
                <el-option
                  v-if="channelDetail && channelDetail.allowSettleOpenFlagT1 === 'Y'"
                  label="T1"
                  value="T1"
                ></el-option>
                <el-option
                  v-if="channelDetail && channelDetail.allowSettleOpenFlagD1 === 'Y'"
                  label="D1"
                  value="D1"
                ></el-option>
                <!-- <el-option v-if="channelDetail.allowSettleOpenFlagTS === 'Y'" label="TS" value="TS"></el-option> -->
              </el-select>
            </normal-form-item>
          </el-col>
          <template v-if="!isEdit">
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
              <normal-form-item label="结算手续费率" prop="fixedRatio">
                <el-input
                  v-model="form.fixedRatio"
                  placeholder="请输入结算手续费率"
                  maxlength="9"
                  @input="handleInput($event, 'fixedRatio', 100)"
                >
                  <span slot="suffix">%</span>
                </el-input>
              </normal-form-item>
            </el-col>
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
              <normal-form-item label="结算手续费固定值" prop="constantAmt">
                <el-input
                  v-model="form.constantAmt"
                  placeholder="请输入结算手续费固定值"
                  maxlength="9"
                  @input="handleInput($event, 'constantAmt', 100000)"
                >
                  <span slot="suffix">元</span>
                </el-input>
              </normal-form-item>
            </el-col>
          </template>
          <template v-else>
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
              <normal-form-item label="起结金额" prop="minAmt">
                <el-input
                  v-model="form.minAmt"
                  placeholder="请输入起结金额"
                  maxlength="9"
                  @input="handleInput($event, 'minAmt', 100000)"
                >
                  <span slot="suffix">元</span>
                </el-input>
              </normal-form-item>
            </el-col>
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
              <normal-form-item label="留存金额" prop="remainedAmt">
                <el-input
                  v-model="form.remainedAmt"
                  placeholder="请输入留存金额"
                  maxlength="9"
                  @input="handleInput($event, 'remainedAmt', 1000000)"
                >
                  <span slot="suffix">元</span>
                </el-input>
              </normal-form-item>
            </el-col>
          </template>
          <!-- 结算方式 -->
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="结算方式" prop="settleType">
              <span slot="labelEnd">
                <el-checkbox v-if="showPrioritySettle" v-model="form.prioritySettleFlag" true-label="Y" false-label="N">
                  是否优先结算
                </el-checkbox>
              </span>
              <el-select
                v-model="form.settleType"
                placeholder="请选择结算方式"
                :disabled="disableSettleType"
                @change="settleTypeChange"
              >
                <el-option label="批次结算" value="0"></el-option>
                <el-option
                  v-if="channelDetail && channelDetail.allowMerTimingSettleFlag === 'Y'"
                  label="定时结算"
                  value="1"
                ></el-option>
                <!-- 总部商户准入的时候不显示E账户 -->
                <el-option v-if="showSettleTypeElec" label="斗拱E账户" value="2"></el-option>
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col v-if="form.settleType === '1'" :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="结算时间" prop="settleTime">
              <el-time-picker v-model="form.settleTime" format="HH:mm" value-format="HH:mm" placeholder="选择时间">
              </el-time-picker>
            </normal-form-item>
          </el-col>
          <el-col v-if="form.settleType === '0'" :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="结算批次" prop="settleBatchNo">
              <el-select v-model="form.settleBatchNo" placeholder="请选择结算批次">
                <el-option v-for="item in settleBatchNoList" :key="item.key" :label="item.label" :value="item.key" />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="" prop="settleAbstract">
              <div slot="label" class="abstract-box">
                <div>结算摘要</div>
                <el-button
                  type="text"
                  :disabled="false"
                  @click="
                    () => {
                      $refs.SettleAbstractDialog.onShow();
                    }
                  "
                  >《配置示例说明》
                </el-button>
              </div>
              <el-input
                v-model="form.settleAbstract"
                type="textarea"
                placeholder="请输入结算摘要，若需参数定制请参考《配置示例说明》输入摘要格式。"
                resize="none"
                :maxlength="64"
                :autosize="{ minRows: 2, maxRows: 3 }"
                show-word-limit
              ></el-input>
            </normal-form-item>
          </el-col>
        </el-row>
        <div v-if="isEdit && checkSwithSettleConf" class="form-table-box">
          <div class="form-table-title">结算费率配置</div>
          <el-table
            v-if="form.feeTypeASettlementList.length > 0"
            highlight-current-row
            fit
            :data="form.feeTypeASettlementList"
          >
            <el-table-column label="结算手续费类型" prop="feeType">
              <template slot-scope="scope">
                <el-form-item :prop="`feeTypeASettlementList.${scope.$index}.feeType`" :rules="rules.feeType">
                  <el-select v-model="form.feeTypeASettlementList[scope.$index].feeType">
                    <el-option label="通用" value="A"></el-option>
                    <el-option v-if="form.settleCycle === 'D1'" label="工作日" value="W"></el-option>
                    <el-option v-if="form.settleCycle === 'D1'" label="节假日" value="H"></el-option>
                    <!-- <el-option v-if="form.settleCycle === 'D1'" label="手续费垫资" value="D"></el-option> -->
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="结算手续费固定值" prop="constantAmt">
              <template slot-scope="scope">
                <el-form-item :prop="`feeTypeASettlementList.${scope.$index}.constantAmt`" :rules="rules.constantAmt">
                  <el-input
                    v-model="form.feeTypeASettlementList[scope.$index].constantAmt"
                    placeholder="请输入"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                    maxlength="9"
                  >
                    <span slot="suffix">元</span>
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="结算手续费率" prop="fixedRatio">
              <template slot-scope="scope">
                <el-form-item :prop="`feeTypeASettlementList.${scope.$index}.fixedRatio`" :rules="rules.fixedRatio">
                  <el-input
                    v-model="form.feeTypeASettlementList[scope.$index].fixedRatio"
                    placeholder="请输入"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                    maxlength="9"
                  >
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
        <ServiceChargeBtn v-if="checkSwithSettleConf" :active-names="['自动结算手续费配置']" :disabled="false" />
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
import { default as global_enum } from '@/global.conf';
import merDefaultForm from '@/config/default-form/merchant';
import { queryAreaString } from '@/api/bffcustmng/common';
import { getSysId } from '@/utils/auth';
import { EventBus, formatFeeRate } from '@/utils/comm';
import { cloneDeep, every, isEmpty, uniqBy } from 'lodash-es';
import { queryMerUpChlInfo } from '@/api/bffcustmng/user.js';

export default {
  name: 'SettleConfigForDraft',
  components: { CommonCard, ServiceChargeBtn, SettleAbstractDialog },
  props: {
    propSettleCard: {
      type: Object,
      default: () => ({}),
    },
    configData: {
      type: Object,
      default: () => ({}),
    },
    settleFlag: {
      type: String,
      default: 'Y',
    },
    foldFlag: {
      type: String,
      default: 'Y',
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
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    spinAcctType: {
      type: String,
      default: '01',
    },
    merLevel: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    /**
     * 获取当前校验字段的索引值
     */
    const getValidIndex = (rule) => {
      // 获取当前校验字段全名称
      const { field, fullField } = rule;
      const fieldName = fullField || field;
      // 根据字段全名称分割出当前的index索引号
      const ruleFullFieldSplit = fieldName.split('.');
      // 获取index值
      const rowIndex = ruleFullFieldSplit[1];
      return rowIndex;
    };
    /** 校验结算手续费率
     * @param {String} newValue
     */
    var validateFloorFeeRate = (rule, value, callback) => {
      const { rate } = this.fixedRatio;
      const rowIndex = getValidIndex(rule);
      this.validfeeRate(value, callback, rate, rowIndex);
    };
    /** 校验结算手续费固定值
     * @param {String} newValue
     */
    var validateFloorFixAmt = (rule, value, callback) => {
      const { fixAmt } = this.fixedRatio;
      const rowIndex = getValidIndex(rule);
      this.validFixAmt(value, callback, fixAmt, rowIndex);
    };
    return {
      top_huifu_id: '',
      whiteAllowList: ['6666000140646212'],
      syncPropSuffix: 'S_', // 同步字段名前缀
      syncState: false, // 同步状态
      waitSyncSettleData: null, // 等待同步的数据
      settleAbstractDialogVisible: false,
      form: {
        ...merDefaultForm.settleConfig,
      },
      areaStr: '',
      settleConfFlag: 'N', //是否开通结算配置/默认N
      foldConfFlag: 'N', //是否折叠/默认N
      customersConfFlag: 'N', // 商户控台非总部商户只有开通和关闭按钮操作
      settleBatchNoList: global_enum.settle_batch_no_list_enums || [],
      settleCard: {},
      selectBankMsg: '',
      rules: {
        // 结算时间的校验规则
        settleTime: [
          {
            required: true,
            message: '请选择结算时间',
            trigger: ['change', 'blur'],
          },
        ],
        tokenNo: [
          {
            required: true,
            message: '请选择银行卡',
            trigger: ['change', 'blur'],
          },
        ],
        // 结算方式的校验规则
        settleType: [
          {
            required: true,
            message: '请选择结算方式',
            trigger: 'change',
          },
        ],
        settleCycle: [
          {
            required: true,
            message: '请选择结算周期',
            trigger: 'change',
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
        settleBatchNo: [
          {
            required: true,
            message: '请选择结算批次',
            trigger: 'change',
          },
        ],
        feeType: [
          {
            required: true,
            message: '请选择结算手续费类型',
            trigger: 'change',
          },
        ],
        mp: [],
        openLicenceNo: [],
      },
      disableSettleType: false,
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'mer_type', 'channel_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    mer_type() {
      return this.$hfStore.getters.mer_type;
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
    fixedRatio() {
      return this.getFeeRate();
    },
    //判断当前系统  4 是商户控台
    sysId() {
      return getSysId();
    },
    // 判断商户控台是否展示开通/关闭按钮
    checkMerconState() {
      let checkState = false;
      const { tokenNo } = this.propSettleCard || {};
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
      const limit =
        this.channelDetail?.allowSettleOpenFlagT1 === 'Y' || this.channelDetail?.allowSettleOpenFlagD1 === 'Y';
      // 白名单
      if (this.whiteAllowList.includes(this.top_huifu_id)) {
        // 判断D1权限设置默认值
        if (this.channelDetail?.allowSettleOpenFlagD1 === 'Y') {
          this.form.settleCycle = this.form.settleCycle || 'D1';
        }
      }

      // 商户控台
      if (this.$SYS_ID === '4') {
        // 非总部不展示该按钮
        if (this.currentMerType !== 'L0') {
          checkState = false;
          // 有权限
        } else if (limit) {
          checkState = true;
        }
      } else {
        //
        if (this.currentMerType === 'L0' && type !== 'detail') {
          checkState = true;
          // 商户控台，如果用户已经打开了自动结算则展开结算配置
          if (this.form?.settleStatus === 'Y') {
            this.foldConfFlag = 'Y';
            this.settleConfFlag = 'Y';
          }
        }
      }
      return checkState;
    },
    // 显示斗拱e账户
    showSettleTypeElec() {
      //
      if (this.channelDetail && this.channelDetail.allowElectronicAcctFlag === 'Y') {
        const merType =
          this.baseInfo?.custType === '1' ? this.baseInfo?.entBaseInfo?.merType : this.baseInfo?.indvBaseInfo?.merType;
        //
        if (!this.isEdit && merType === 'L0') {
          return false;
        }
        return true;
      }
      return false;
    },
    // 展示优先结算
    showPrioritySettle() {
      let result = false;
      //
      if (this.form?.settleType === '0' && this.channelDetail?.allowMerPriorSettleFlag === 'Y') {
        this.form.prioritySettleFlag =
          this.configData?.prioritySettleFlag || this.channelDetail?.allowMerPriorDefaultFlag || 'N';
        result = true;
      } else {
        //
        if (!isEmpty(this.configData) && this.configData?.prioritySettleFlag !== 'Y') {
          this.form.prioritySettleFlag = '';
        }
      }

      // 不展示则清空值
      if (!result) {
        this.form.prioritySettleFlag = '';
      }

      return result;
    },
    // 当前用户的层级
    currentMerType() {
      return this.merLevel || this.mer_type;
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 权限配置关闭了所有开关
        if (newValue.closed) {
          const initVal = {
            fixedRatio: '',
            constantAmt: '',
            settleCycle: '',
          };
          this.form = Object.assign(this.form, initVal);
          this.foldConfFlag = 'N';
          this.settleConfFlag = 'N';
          return;
        }
        //
        if (Object.keys(newValue)?.length > 0) {
          // 添加feeTypeASettlementList
          if (!newValue.feeTypeASettlementList) {
            newValue.feeTypeASettlementList = [
              {
                constantAmt: '',
                feeType: '',
                fixedRatio: '',
              },
            ];
          }
          // this.form = { ...this.form, ...newValue };
          this.form = cloneDeep(newValue);
          const { settleTime, settleType, prioritySettleFlag, settleBatchNo } = newValue;
          let timeFormate = '';
          // 后台返回格式 HHmmss 160200，需转成 16:02 格式
          if (settleTime?.length > 5) {
            timeFormate = settleTime.substring(0, 2) + ':' + settleTime.substring(2, 4);
          }
          //
          if (timeFormate) {
            this.$set(this.form, 'settleTime', timeFormate);
          }

          this.$set(this.form, 'settleType', settleType || '');
          this.$set(this.form, 'prioritySettleFlag', prioritySettleFlag || '');
          this.$set(this.form, 'settleBatchNo', settleBatchNo || '');
          // 变更状态下
        } else if (this.isEdit) {
          this.form = Object.assign(merDefaultForm.settleConfig, {
            feeChargeType: '1',
            outSettleAcctId: '',
            outSettleFlag: '2',
            outSettleHuifuId: '',
            settleAbstract: '',
            settleStatus: 'N',
            feeTypeASettlementList: [
              {
                constantAmt: '',
                feeType: '',
                fixedRatio: '',
              },
            ],
          });
        }
        // 总部商户，现金归集户只有默认E1一种结算方式，不支持切换；
        if (this.isEdit && newValue?.settleType === '2' && this.spinAcctType === '02' && this.currentMerType === 'L0') {
          this.disableSettleType = true;
        } else {
          this.disableSettleType = false;
        }
        // 白名单
        if (this.whiteAllowList.includes(this.top_huifu_id)) {
          this.$nextTick(() => {
            this.$set(this.form, 'fixedRatio', this.form.fixedRatio || '0');
            this.$set(this.form, 'constantAmt', this.form.constantAmt || '0');
          });
        }

        this.$nextTick(() => {
          // 默认结算方式为批次结算
          if (isEmpty(this.form.settleType)) {
            this.form.settleType = '0';
            this.form.settleBatchNo = '0';
          }
        });
      },
    },
    settleFlag: {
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
          //   商户控台默认关闭自动结算功能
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

        // // 无权限配置自动结算卡
        // if (this.mer_type === '1') {
        //   this.settleConfFlag = 'N';
        // }

        // 同步给手续费抽屉使用
        // this.SET_SERVICE_CHARGE_FLAG({
        //   settleConfFlag: this.settleConfFlag,
        // });
        this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG', {
          settleConfFlag: this.settleConfFlag,
        });
        this.$emit('refreshAnchor');
      },
      immediate: true,
    },
    propSettleCard: {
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
    },
    form: {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 非同步状态
        if (!this.syncState) {
          const { settleCycle, fixedRatio, constantAmt } = newValue;
          const syncProp = this.syncPropSuffix + settleCycle;
          const syncData = {
            selectedCashList: [syncProp],
          };
          syncData[syncProp] = {
            feeRate: fixedRatio,
            fixAmt: constantAmt,
          };
          // 业务配置修改时，则同步到权限数据模块
          if (!this.sourceName) {
            EventBus.$emit('businessSettlementPayHandle', syncData);
          }
        }
        this.syncState = false;
      },
    },
    'form.settleType': {
      immediate: true,
      /**
       *
       * @param {Object} newValue
       */
      handler(newValue, oldValue) {
        // E账户切换为其他的
        if (oldValue === '2') {
          this.$confirm(
            '下一个结算周期开始资金将不再走银行电子账户，改为备付金结算！当前的电子账户的默认提现卡会成为结算账户，可以手工修改。',
            '提示',
            {
              confirmButtonText: '确定',
              cancelButtonText: '放弃',
              type: 'warning',
            },
          ).catch(() => {
            this.form.settleType = oldValue;
          });
        }
        this.$emit('settleTypeChange', newValue);
      },
    },
  },
  async mounted() {
    await this.queryMerUpChlInfo();
  },
  methods: {
    // ...mapMutations('config', ['SET_SERVICE_CHARGE_FLAG']),
    // 查询顶级渠道商
    async queryMerUpChlInfo() {
      const { data } = await queryMerUpChlInfo({ huifu_id: this.channel_huifu_id });
      this.top_huifu_id = data?.top_channel_huifu_id || this.channel_huifu_id;
      // 白名单
      if (this.whiteAllowList.includes(this.top_huifu_id)) {
        this.$nextTick(() => {
          this.$set(this.form, 'fixedRatio', this.form.fixedRatio || '0');
          this.$set(this.form, 'constantAmt', this.form.constantAmt || '0');
        });
      }
    },
    /**
     * @description: 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type, max) {
      this.form[type] = formatFeeRate(val, max);
    },
    // 切换结算信息开关
    switchSettleConfFlag() {
      const { settleConfFlag } = this;
      // 关闭
      if (settleConfFlag === 'N') {
        this.settleConfFlag = 'Y';
      } else {
        this.settleConfFlag = 'N';
      }
      this.foldConfFlag = this.settleConfFlag;
      // 同步给手续费抽屉使用
      // this.SET_SERVICE_CHARGE_FLAG({
      //   settleConfFlag: this.settleConfFlag,
      // });
      this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG', {
        settleConfFlag: this.settleConfFlag,
      });
    },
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
      //   settleConfFlag: this.settleConfFlag,
      // });
      this.$hfStore.commit('config/SET_SERVICE_CHARGE_FLAG', {
        settleConfFlag: this.settleConfFlag,
      });

      this.$emit('customerChange', true);
    },
    /**
     *
     */
    switchFoldFlag() {
      let { foldConfFlag } = this;
      // 关闭
      if (foldConfFlag === 'N') {
        foldConfFlag = 'Y';
      } else {
        foldConfFlag = 'N';
      }
      this.foldConfFlag = foldConfFlag;
    },
    // 表单校验
    // eslint-disable-next-line complexity
    validateForm() {
      // 关闭校验返回ture
      if (this.settleConfFlag === 'N') {
        return true;
      }
      // 商户控台不校验
      if (this.$SYS_ID !== '4' || this.currentMerType === 'L0') {
        let flag = false;
        //
        if (this.isEdit) {
          const { feeTypeASettlementList = [], settleCycle } = this.form || {};
          //
          if (feeTypeASettlementList.length <= 0) {
            this.$message.error('D1或T1结算周期时，结算手续费类型必填一个');
            return false;
          }
          //
          if (feeTypeASettlementList.length > 2) {
            this.$message.error('结算手续费类型仅支持通用或工作日+节假日');
            return false;
          }

          const feeItem = feeTypeASettlementList[0] || {};
          const uniqueArray = uniqBy(feeTypeASettlementList, 'feeType');
          const feeTypes = [];
          uniqueArray.forEach((item) => feeTypes.push(item.feeType));
          // 结算手续费类型不能相同
          if (feeTypeASettlementList.length !== uniqueArray.length) {
            this.$message.error('同一手续费类型只能选择一个');
            return false;
          }
          //
          if (feeItem.feeType === 'A' && feeTypeASettlementList.length > 1) {
            this.$message.error('只允许通用或工作日+节假日');
            return false;
          }
          //
          if ((feeItem.feeType === 'W' || feeItem.feeType === 'H') && feeTypeASettlementList.length !== 2) {
            this.$message.error('工作日和节假日必须成对出现');
            return false;
          }
          //
          if ((feeItem.feeType === 'W' || feeItem.feeType === 'H') && feeTypeASettlementList.length === 2) {
            //
            const secondItem = feeTypeASettlementList[1];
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
          if (feeItem.feeType === 'H' && feeTypeASettlementList.length !== 2) {
            this.$message.error('工作日和节假日必须成对出现');
            return false;
          }

          // T1结算周期只支持通用
          if (settleCycle === 'T1' && (feeTypes.includes('W') || feeTypes.includes('H'))) {
            this.$message.error('T1结算周期手续费类型只支持通用');
            return false;
          }
        }
        this.$refs.settleConfigRef.validate((valid) => {
          // 表单校验
          flag = valid;
        });
        return flag;
      }
      return true;
    },
    // 获取表单数据
    getFormData() {
      let formData = {};
      //
      if (this.configData.settleStatus === 'Y' || this.settleConfFlag === 'Y') {
        // 批次结算
        if (this.form.settleType === '0') {
          this.form.settleTime = '';
          // 定时结算
        } else if (this.form.settleType === '1') {
          this.form.settleBatchNo = '';
          this.form.prioritySettleFlag = 'N';
        }

        // 同步结算状态
        this.form.settleStatus = this.settleConfFlag;

        formData = {
          settleConfig: cloneDeep(this.form),
          settleConfFlag: this.settleConfFlag,
          tokenNo: this.settleCard?.tokenNo,
        };
        // 变更结算信息，有结算费率配置，入驻没有
        if (this.isEdit && this.form?.feeTypeASettlementList) {
          let feeTypeItemEmpty = false;
          for (let i = 0; i < this.form.feeTypeASettlementList.length; i++) {
            const feeTypeItem = this.form.feeTypeASettlementList[i];
            const allFeeTypeEmpty = every(feeTypeItem, (val) => isEmpty(val));
            //
            if (allFeeTypeEmpty) {
              feeTypeItemEmpty = true;
              break;
            }
          }

          // 自定义了费率信息
          if (!feeTypeItemEmpty) {
            formData.settleConfig.feeTypeASettlementList = cloneDeep(this.form.feeTypeASettlementList);
          } else {
            formData.settleConfig.feeTypeASettlementList = null;
          }
        }
      } else {
        // 草稿箱时需要传结算状态
        if (!this.isEdit) {
          formData = {
            settleConfFlag: this.settleConfFlag,
          };
        } else {
          formData = {};
        }
      }
      return formData;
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
    // 结算费率配置增加一行
    addRow() {
      this.$refs.settleConfigRef.validate((valid) => {
        // 表单校验
        if (valid) {
          this.form.feeTypeASettlementList.push({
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
     * 结算方式修改重置对应的数据
     * @param {String} settleType
     */
    settleTypeChange(settleType) {
      // E管家类型提示信息
      if (settleType === '2') {
        this.$notify({
          title: '提示',
          type: 'warning',
          message: '选择斗拱E账户结算，结算账户信息将送交合作银行负责结算',
          duration: 0,
        });
      }
      // 批次结算
      if (settleType === '0') {
        this.form.settleTime = '';
        this.form.settleBatchNo = '0';
        // 定时结算
      } else if (settleType === '1') {
        this.form.settleBatchNo = '';
        this.form.prioritySettleFlag = 'N';
      }
      // 切换结算方式时清除表单校验信息
      this.$refs.settleConfigRef.clearValidate();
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
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     * @param {string} rowIndex
     */
    validfeeRate(value, callback, feeRate, rowIndex) {
      const { settleCycle, feeTypeASettlementList } = this.form;
      let feeTypeASettlement = null;
      // 判断当前index是否有值
      if (rowIndex) {
        feeTypeASettlement = feeTypeASettlementList[rowIndex];
      }
      //如果没有选择结算周期，不进行校验
      // 如果结算周期是D1且结算手费费类型为工作日，不进行校验
      if (!settleCycle || (settleCycle === 'D1' && feeTypeASettlement?.feeType === 'W')) {
        callback();
        return;
      }

      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < feeRate) {
        callback(new Error('结算手续费率不能低于渠道商底价' + feeRate + '%'));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('结算手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验手续费固定值
     * @param {string} value
     * @param {string} feeRate
     * @param {string} rowIndex
     */
    validFixAmt(value, callback, fixAmt, rowIndex) {
      const { settleCycle, feeTypeASettlementList } = this.form;
      let feeTypeASettlement = null;
      // 判断当前index是否有值
      if (rowIndex) {
        feeTypeASettlement = feeTypeASettlementList[rowIndex];
      }
      // 如果结算周期是D1且结算手费费类型为工作日，不进行校验
      if (settleCycle === 'D1' && feeTypeASettlement?.feeType === 'W') {
        callback();
        return;
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error('结算手续费固定值不能低于渠道商底价' + fixAmt + '元'));
        //手续费固定值
      } else if (Number(value) > 100000) {
        callback(new Error('结算手续费固定值不能大于100000！'));
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate() {
      let busiType = '';
      busiType = this.form.settleCycle === 'T1' ? 'MM01' : 'MM02';
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === busiType);
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
    //结算周期变化
    settleCycleChange() {
      // 存在等待同步数据
      if (this.waitSyncSettleData) {
        const syncProp = this.syncPropSuffix + this.form.settleCycle;
        const syncSettleData = this.waitSyncSettleData[syncProp];
        // 存在同步数据
        if (syncSettleData) {
          const { feeRate, fixAmt } = syncSettleData;
          this.form.constantAmt = fixAmt;
          this.form.fixedRatio = feeRate;
        }
      }
      this.validateForm();
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../../src/element-variables.scss';

::v-deep {
  .el-form-item__label {
    width: 100%;
  }

  .el-date-editor.el-input,
  .el-date-editor.el-input__inner {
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

.fold-button {
  display: flex;
  margin-left: 24px;
  color: $--color-primary;
  font-size: 14px;
}

.settlement_row_box {
  display: flex;
  flex-wrap: wrap;

  ::v-deep .el-col {
    min-height: 84px;
  }
}

.abstract-box {
  display: flex;
  height: 25px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  line-height: 22px;
}
</style>
