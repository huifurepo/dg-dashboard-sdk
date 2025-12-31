<template>
  <el-drawer :visible.sync="serviceChargeVisible" title="手续费配置" direction="rtl" size="60%" @close="cancel">
    <span slot="title" class="drawer-title">手续费配置</span>
    <div class="drawer-container">
      <el-collapse v-model="activeNames">
        <template v-for="(item, index) in form.outFeeConfigList">
          <common-collapse-item
            v-if="serviceChargeFlag[item.showFlag] === 'Y'"
            :id="item.name"
            :key="index"
            :head-title="item.name"
            head-bg-color="grey"
            :name="item.name"
          >
            <template v-if="item.subConfigList">
              <el-collapse v-model="activeSubNames">
                <template v-for="(subItem, sIndex) in item.subConfigList">
                  <common-collapse-item
                    v-if="subServiceChargeFlag[subItem.flagName] === 'Y'"
                    :id="subItem.name"
                    :key="subItem.name"
                    :head-title="subItem.name"
                    head-bg-color="grey"
                    :name="subItem.name"
                  >
                    <el-form
                      :ref="`subServiceChargeConfig${sIndex}`"
                      label-position="top"
                      :model="subItem"
                      label-width="100px"
                      :disabled="disabled"
                      class="out-box_height"
                    >
                      <el-row>
                        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                          <el-form-item label="手续费内外扣标记" prop="outFeeFlag" :rules="formRule.outFeeFlag">
                            <el-select
                              v-model="subItem.outFeeFlag"
                              placeholder="请选择结算手续费内外扣标记"
                              @change="
                                (value) => {
                                  handleOutFeeFlagChange(value, index);
                                }
                              "
                            >
                              <el-option v-if="showInFeeOpt(subItem.name)" label="内扣" value="2"></el-option>
                              <el-option
                                v-if="showOutFeeOpt(subItem.name, item.name)"
                                label="外扣"
                                value="1"
                              ></el-option>
                            </el-select>
                          </el-form-item>
                        </el-col>
                        <el-col
                          v-if="type === 'create' && subItem.outFeeFlag === '1'"
                          :xs="24"
                          :sm="12"
                          :md="8"
                          :lg="8"
                          :xl="8"
                        >
                          <el-form-item label="外扣规则" prop="chargeMode" :rules="formRule.chargeMode">
                            <el-select
                              v-model="subItem.chargeMode"
                              placeholder="请选择结算手续费外扣规则"
                              @change="
                                (value) => {
                                  handleChargeModeChange(value, subItem);
                                }
                              "
                            >
                              <el-option label="指定方承担" value="1"></el-option>
                              <el-option label="当前商户承担" value="2"></el-option>
                            </el-select>
                          </el-form-item>
                        </el-col>
                        <template v-if="subItem.outFeeFlag === '1' && subItem.chargeMode !== '2'">
                          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                            <el-form-item label="手续费外扣汇付ID" prop="outFeeHuifuId" :rules="formRule.outFeeHuifuId">
                              <el-input
                                v-model="subItem.outFeeHuifuId"
                                type="text"
                                placeholder="请输入手续费外扣汇付ID"
                                :maxlength="18"
                                show-word-limit
                                @blur="outFeeHuifuIdBlurHandle(subItem)"
                              ></el-input>
                            </el-form-item>
                          </el-col>
                          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                            <el-form-item label="手续费外扣子账户号" prop="outFeeAcctId" :rules="formRule.outFeeAcctId">
                              <el-select
                                v-model="subItem.outFeeAcctId"
                                placeholder="请选择手续费外扣子账户号"
                                @focus="
                                  (value) => {
                                    handleOutFeeFlagFocus(value, index);
                                  }
                                "
                                @change="
                                  (value) => {
                                    handleOutFeeFlagChange(value, index);
                                  }
                                "
                              >
                                <el-option
                                  v-for="outFeeAcctItem in subItem.outFeeHuifuIdList"
                                  :key="outFeeAcctItem.acctId"
                                  :label="`${outFeeAcctItem.acctName}-${outFeeAcctItem.acctId}`"
                                  :value="outFeeAcctItem.acctId"
                                ></el-option>
                                <div slot="empty" class="empty">
                                  <p>无法查到符合条件的子账户号，</p>
                                  <p>请检查外扣ID是否正确</p>
                                </div>
                              </el-select>
                              <!-- <el-input
                              v-model="item.outFeeAcctId"
                              type="text"
                              placeholder="请输入手续费外扣子账户号"
                              :maxlength="18"
                              show-word-limit
                            ></el-input> -->
                            </el-form-item>
                          </el-col>
                        </template>
                        <el-col v-if="showFeeChargeType(subItem.name)" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                          <el-form-item label="交易手续费收取类型" prop="feeChargeType">
                            <el-select v-model="subItem.feeChargeType" placeholder="请选择交易手续费收取类型">
                              <el-option label="实收" value="1"></el-option>
                              <el-option
                                v-if="feeChargeShow(item)"
                                label="后收"
                                value="2"
                                :disabled="channelDetail && channelDetail.allowFeeChargeAfter === 'N'"
                              ></el-option>
                            </el-select>
                          </el-form-item>
                        </el-col>
                      </el-row>
                    </el-form>
                  </common-collapse-item>
                </template>
              </el-collapse>
            </template>
            <template v-else>
              <el-form
                :ref="`serviceChargeConfig${index}`"
                label-position="top"
                :model="item"
                label-width="100px"
                :disabled="disabled || (item.showFlag === 'outOrderFundsFlag' && outOrderFundsDisabled)"
                class="out-box_height"
              >
                <el-row>
                  <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                    <el-form-item label="手续费内外扣标记" prop="outFeeFlag" :rules="formRule.outFeeFlag">
                      <el-select
                        v-model="item.outFeeFlag"
                        placeholder="请选择结算手续费内外扣标记"
                        @change="
                          (value) => {
                            handleOutFeeFlagChange(value, index);
                          }
                        "
                      >
                        <el-option label="内扣" value="2"></el-option>
                        <el-option v-if="showOutFeeOpt(item.name, '', item)" label="外扣" value="1"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :xs="1" :sm="1" :md="1" :lg="1" :xl="1"></el-col>
                  <template v-if="item.showFlag === 'flexiblePayFlag'">
                    <el-col v-if="item.outFeeFlag === '1'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                      <el-form-item label="外扣规则" prop="chargeMode" :rules="formRule.chargeMode">
                        <el-select
                          v-model="item.chargeMode"
                          placeholder="请选择结算手续费外扣规则"
                          @change="
                            (value) => {
                              handleOutFeeFlagChange(value, index);
                            }
                          "
                        >
                          <el-option label="指定方承担" value="10"></el-option>
                          <el-option label="出款方承担" value="11"></el-option>
                        </el-select>
                      </el-form-item>
                    </el-col>
                  </template>
                  <!-- 内扣外扣规则 开始-->
                  <template v-if="item.showFlag === 'balancePayConfigFlag'">
                    <el-col v-if="item.outFeeFlag === '1'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                      <el-form-item label="外扣规则" prop="chargeMode" :rules="formRule.chargeMode">
                        <el-select
                          v-model="item.chargeMode"
                          placeholder="请选择结算手续费外扣规则"
                          @change="
                            (value) => {
                              handleOutFeeFlagChange(value, index);
                            }
                          "
                        >
                          <el-option label="指定方承担" value="10"></el-option>
                          <el-option label="出款方承担" value="11"></el-option>
                          <el-option label="接口指定承担方" value="12"></el-option>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="item.outFeeFlag === '2'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                      <el-form-item label="内扣规则" prop="chargeMode" :rules="formRule.chargeMode">
                        <div style="display: flex">
                          <el-select v-model="item.chargeMode" placeholder="请选择结算手续费内扣规则">
                            <el-option label="默认规则" value="01"></el-option>
                            <el-option label="收款方分摊" value="02"></el-option>
                            <el-option label="接口指定承担方" value="03"></el-option>
                          </el-select>
                          <el-tooltip
                            v-if="item.chargeMode === '01'"
                            popper-class="normal-tooltips"
                            effect="light"
                            content="一出多入：分账串首位承担；一出一入：出款方承担"
                            placement="top"
                          >
                            <span style="margin-left: 5px" class="tooltips-icon"
                              ><svg-icon icon-class="question"
                            /></span>
                          </el-tooltip>
                        </div>
                      </el-form-item>
                    </el-col>
                  </template>
                  <!-- 内扣外扣规则 结束-->

                  <el-col
                    v-if="
                      item.outFeeFlag === '1' &&
                      ((item.showFlag !== 'balancePayConfigFlag' && item.showFlag !== 'flexiblePayFlag') ||
                        item.chargeMode === '10')
                    "
                    :xs="24"
                    :sm="12"
                    :md="8"
                    :lg="8"
                    :xl="8"
                  >
                    <el-form-item label="手续费外扣汇付ID" prop="outFeeHuifuId" :rules="formRule.outFeeHuifuId">
                      <el-input
                        v-model="item.outFeeHuifuId"
                        type="text"
                        placeholder="请输入手续费外扣汇付ID"
                        :maxlength="18"
                        show-word-limit
                        @blur="outFeeHuifuIdBlurHandle(item)"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col
                    v-if="
                      item.outFeeFlag === '1' &&
                      ((item.showFlag !== 'balancePayConfigFlag' && item.showFlag !== 'flexiblePayFlag') ||
                        item.chargeMode === '10')
                    "
                    :xs="24"
                    :sm="12"
                    :md="8"
                    :lg="8"
                    :xl="8"
                  >
                    <el-form-item label="手续费外扣子账户号" prop="outFeeAcctId" :rules="formRule.outFeeAcctId">
                      <el-select
                        v-model="item.outFeeAcctId"
                        placeholder="请选择手续费外扣子账户号"
                        @focus="
                          (value) => {
                            handleOutFeeFlagFocus(value, index);
                          }
                        "
                        @change="
                          (value) => {
                            handleOutFeeFlagChange(value, index);
                          }
                        "
                      >
                        <el-option
                          v-for="outFeeAcctItem in item.outFeeHuifuIdList"
                          :key="outFeeAcctItem.acctId"
                          :label="`${outFeeAcctItem.acctName}-${outFeeAcctItem.acctId}`"
                          :value="outFeeAcctItem.acctId"
                        ></el-option>
                        <div slot="empty" class="empty">
                          <p>无法查到符合条件的子账户号，</p>
                          <p>请检查外扣汇付ID是否正确</p>
                        </div>
                      </el-select>
                      <!-- <el-input
                        v-model="item.outFeeAcctId"
                        type="text"
                        placeholder="请输入手续费外扣子账户号"
                        :maxlength="18"
                        show-word-limit
                      ></el-input> -->
                    </el-form-item>
                  </el-col>
                  <el-col v-if="showFeeChargeType(item.name)" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
                    <el-form-item label="交易手续费收取类型" prop="feeChargeType">
                      <el-select v-model="item.feeChargeType" placeholder="请选择交易手续费收取类型">
                        <el-option label="实收" value="1"></el-option>
                        <el-option
                          v-if="feeChargeShow(item)"
                          label="后收"
                          value="2"
                          :disabled="channelDetail && channelDetail.allowFeeChargeAfter === 'N'"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </template>
          </common-collapse-item>
        </template>
      </el-collapse>
    </div>
    <div class="demo-drawer__footer">
      <el-button size="small" @click="cancel">取 消</el-button>
      <el-button size="small" type="primary" @click="confirm">确 定</el-button>
    </div>
  </el-drawer>
</template>
<script>
import CommonCollapseItem from '@/components/Common/CollapseItem';
// import { mapGetters, mapMutations } from 'vuex';
import { queryAcctInfoList } from '@/api/bffcustmng/merchant.js';
import { uniqBy } from 'lodash-es';

export default {
  name: 'ServiceChargeConfig',
  components: {
    CommonCollapseItem,
  },
  props: {
    configData: {
      type: Array,
      default: () => [],
    },
    //所有信息配置
    merInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    propsProductId: {
      type: String,
      default: '',
    },
    propsSketchType: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      type: '', // 三种状态 create-待提交 detail-审核中 modify-退回待修改  edit
      // 当前展开面板
      activeNames: [],
      // 当前展开的子面板
      activeSubNames: [],
      form: {
        outFeeConfigList: [],
      },
      formOrigin: {
        outFeeConfigList: [],
      },
      formRule: {
        outFeeFlag: [
          {
            required: true,
            message: '请选择结算手续费外扣标记',
            trigger: 'change',
          },
        ],
        chargeMode: [
          {
            required: true,
            message: '请选择结算手续费规则',
            trigger: 'change',
          },
        ],
        outFeeHuifuId: [
          {
            required: true,
            message: '请输入手续费外扣汇付ID',
            trigger: ['blur', 'change'],
          },
        ],
        outFeeAcctId: [
          {
            required: true,
            message: '请选择手续费外扣子账户号',
            trigger: ['change'],
          },
        ],
      },
      mapConfig: {
        0: { name: '自动结算手续费配置', showFlag: 'settleConfFlag' },
        1: { name: '微信支付', showFlag: 'wechatPayConfigFlag' },
        2: { name: '支付宝支付', showFlag: 'alipayConfigFlag' },
        3: { name: '银联二维码支付', showFlag: 'unionPayQrPaymentConfigFlag' },
        4: { name: 'POS刷卡支付', showFlag: 'bankcardPaymentConfigFlag' },
        5: { name: '补贴支付', showFlag: 'combinePayConfigFlag' },
        6: { name: '手动取现', showFlag: 'cashConfigFlag' },
        7: { name: '余额支付', showFlag: 'balancePayConfigFlag', payConfType: '7' },
        8: { name: '快捷支付', showFlag: 'quickPayConfigFlag' },
        9: { name: '网银支付', showFlag: 'onlinePayConfigFlag' },
        10: { name: '手机WAP支付', showFlag: 'wapPayConfigFlag' },
        11: { name: '银行大额转账支付', showFlag: 'largeTransPayFlag' },
        12: { name: '代发支付', showFlag: 'agentPayConfigFlag' },
        13: { name: '多方分账支付', showFlag: 'splitConfigFlag' },
        14: { name: 'TS结算手续费配置', showFlag: 'tsSettleConfFlag' },
        15: { name: '全域资金管理配置', showFlag: 'outOrderFundsFlag' },
        22: { name: '跨境支付', showFlag: 'crossBorderPayConfigFlag', payConfType: '22' },
        16: {
          name: '钱包',
          showFlag: 'walletConfigFlag',
          // &新增记账簿功能&
          feeConfigList: [
            {
              name: '开户手续费',
              payConfType: '21',
              flagName: 'openWallet',
              groupFlag: 'walletConfigFlag',
            },
            {
              name: '银行卡充值',
              payConfType: '16',
              flagName: 'openWallet',
              groupFlag: 'walletConfigFlag',
            },
            {
              name: '转账充值',
              payConfType: '17',
              flagName: 'openRecharge',
              groupFlag: 'walletConfigFlag',
            },
            // &新增记账簿功能&
            {
              name: '微信支付宝充值',
              payConfType: '24',
              flagName: 'openWalletAtRecharge',
              groupFlag: 'walletConfigFlag',
            },
            {
              name: '提现交易',
              payConfType: '18',
              flagName: 'openWithdrawal',
              groupFlag: 'walletConfigFlag',
            },
            {
              name: '转账交易',
              payConfType: '19',
              flagName: 'openTransfer',
              groupFlag: 'walletConfigFlag',
            },
            {
              name: '商户收款(用户钱包付款)',
              payConfType: '20',
              flagName: 'openPayWallet',
              groupFlag: 'walletConfigFlag',
            },
            // &新增记账簿功能&
            {
              name: '记账簿开户手续费',
              payConfType: '23',
              flagName: 'openWalletJzb',
              groupFlag: 'walletConfigFlag',
            },
          ],
        },
        25: { name: '银联线上收银台', showFlag: 'uniAppPaymentConfFlag' },
        30: { name: '灵工支付', showFlag: 'flexiblePayFlag', payConfType: '30' },
        31: { name: '网银充值', showFlag: 'onlineRechargeConfigFlag', payConfType: '31' },
      },
      checkOnece: true,
    };
  },
  computed: {
    // ...mapGetters([
    //   'channelDetail',
    //   'serviceChargeVisible',
    //   'serviceChargeActiveNames',
    //   'serviceChargeFlag',
    //   'subServiceChargeFlag',
    //   'outOrderFundsDisabled',
    // ]),
    serviceChargeVisible() {
      return this.$hfStore.getters.serviceChargeVisible;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    serviceChargeActiveNames() {
      return this.$hfStore.getters.serviceChargeActiveNames;
    },
    serviceChargeFlag() {
      return this.$hfStore.getters.serviceChargeFlag;
    },
    subServiceChargeFlag() {
      return this.$hfStore.getters.subServiceChargeFlag;
    },
    outOrderFundsDisabled() {
      return this.$hfStore.getters.outOrderFundsDisabled;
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
      handler(newValue = []) {
        const flatFeeListData = this.flatFeeList();
        // eslint-disable-next-line complexity
        const outFeeConfigList = Object.keys(flatFeeListData).map((key) => {
          // 当前对象值
          const cData = flatFeeListData[key];
          const { name, showFlag, groupFlag, flagName, payConfType } = cData;
          const index = key === '24' ? '' : key;
          const findVal = payConfType || index;
          // const findVal = payConfType || '';
          const existFee = newValue.find((item) => item.payConfType === findVal) || null;
          // if(flagName === 'openWalletAtRecharge'){

          // }
          // 存在费率
          if (existFee) {
            existFee.name = name;
            existFee.showFlag = showFlag;
            // 存在分组
            if (flagName && groupFlag) {
              existFee.flagName = flagName;
              existFee.groupFlag = groupFlag;
            }
          }

          const returnData = {
            name: name,
            showFlag,
            outFeeAcctId: '',
            outFeeHuifuId: '',
            payConfType: findVal,
            feeChargeType: '1', // 默认实收
          };

          // 存在分组
          if (flagName && groupFlag) {
            returnData.flagName = flagName;
            returnData.groupFlag = groupFlag;
          }

          const returnFeeData = existFee || returnData;
          // 特判余额支付需要默认设置chargeMode
          if (returnFeeData.payConfType === '7') {
            //
            if (!returnFeeData.outFeeFlag && this.propsSketchType === 'A15') {
              returnFeeData.outFeeFlag = '1';
              returnFeeData.chargeMode = '11';
            }
            // 区别外扣内扣
            // 无值的时候
            if (!returnFeeData.chargeMode) {
              // 1外扣
              if (returnFeeData.outFeeFlag === '1') {
                returnFeeData.chargeMode = '10'; // 指定方承担
                // 2内扣
              } else {
                // 默认值
                returnFeeData.chargeMode = '01'; // 默认规则
              }
            }
          }

          //
          if (!returnFeeData.outFeeFlag) {
            // 特判钱包开户只支持外扣  支付宝微信  记账簿   银行卡充值
            if (
              returnFeeData.payConfType === '21' ||
              returnFeeData.payConfType === '24' ||
              returnFeeData.payConfType === '23' ||
              returnFeeData.payConfType === '16'
            ) {
              returnFeeData.outFeeFlag = '1';
            } else {
              returnFeeData.outFeeFlag = '2';
            }
          }
          // 特判钱包开户只支持外扣  支付宝微信  记账簿   银行卡充值
          // 钱包开户, 钱包AT充值, 钱包记账簿开户,钱包充值默认外扣，只支持外扣，tb任务id：WDIH-22077
          if (
            returnFeeData.payConfType === '21' ||
            returnFeeData.payConfType === '24' ||
            returnFeeData.payConfType === '23' ||
            returnFeeData.payConfType === '16'
          ) {
            returnFeeData.outFeeFlag = '1';
          }
          // 钱包外扣规则
          if (groupFlag === 'walletConfigFlag' && this.type === 'create') {
            returnFeeData.chargeMode =
              !returnFeeData?.outFeeHuifuId || returnFeeData?.outFeeHuifuId === '{self}' ? '2' : '1';
          }
          return returnFeeData;
        });
        // 还原子级手续费配置
        const viewFeeConfigList = this.viewConfigList(outFeeConfigList, 'groupFlag');
        this.form.outFeeConfigList = JSON.parse(JSON.stringify(viewFeeConfigList));
        this.formOrigin.outFeeConfigList = JSON.parse(JSON.stringify(viewFeeConfigList));
      },
    },
    /**
     * 监听抽屉是否显示
     * @param {Boolean} visible
     */
    serviceChargeVisible: function (visible) {
      // 抽屉显示
      if (visible) {
        this.activeNames = this.serviceChargeActiveNames;
        // 查找到当前费率配置项下是否存在多项子费率配置
        let activeNameConfig = null;
        Object.keys(this.mapConfig).forEach((key) => {
          const cData = this.mapConfig[key];
          // 查找对应name的配置项
          if (cData.name === this.serviceChargeActiveNames[0] && cData.feeConfigList?.length) {
            activeNameConfig = cData;
          }
        });

        // 查找到了存在多项子费率配置对象
        if (activeNameConfig) {
          const subActiveName = [];
          activeNameConfig.feeConfigList.forEach((v) => {
            subActiveName.push(v.name);
          });
          this.activeSubNames = subActiveName;
        }
        setTimeout(() => {
          const section = document.getElementById(this.activeNames[0]);
          // 平滑滚动至该章节
          if (section) {
            section.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }
        }, 300);
      } else {
        this.$nextTick(() => {
          this.validateForm();
        });
      }
    },
  },
  mounted() {
    const { type } = this.$route.query;
    this.type = type;
  },
  methods: {
    // ...mapMutations('config', [
    //   'SET_SERVICE_CHARGE_VISIBLE',
    //   'SET_SERVICE_CHARGE_ACTIVE_NAMES',
    //   'SET_SUB_SERVICE_CHARGE_FLAG',
    // ]),

    /**
     * 如果是入驻模式，未开通不展示后收
     */
    feeChargeShow(item) {
      let statusFlag = true;
      // 入驻模式
      if (this.type === 'create') {
        // 关闭后收功能
        if (this.channelDetail?.allowFeeChargeAfter === 'N') {
          statusFlag = false;
        }
      }
      // '记账簿开户手续费', '微信支付宝充值' 只支持
      if (item.showFlag === 'walletConfigFlag') {
        statusFlag = false;
      }
      return statusFlag;
    },
    // 手续费外扣失焦查询外扣子账户号
    /**
     * 设置展示子费率数据层级
     * @param {object} listData
     * @param {string} filed
     */
    viewConfigList(listData, filed) {
      const temObj = {};
      const defGroupName = '__flagName__';
      for (let i = 0; i < listData.length; i++) {
        const item = listData[i];
        const filedName = item[filed] || defGroupName;
        //
        if (!temObj[filedName]) {
          temObj[filedName] = [item];
        } else {
          temObj[filedName].push(item);
        }
      }

      let resArr = [];
      Object.keys(temObj).forEach((key) => {
        //   未分组的数据
        if (key === defGroupName) {
          resArr = temObj[key];
        } else {
          let groupName = '';
          let payConfType = '';
          Object.keys(this.mapConfig).forEach((v) => {
            const groupData = this.mapConfig[v];
            //   查找组的名称及索引
            if (groupData.showFlag === key) {
              groupName = groupData.name;
              payConfType = v;
            }
          });
          const vData = {
            name: groupName,
            showFlag: key,
            payConfType,
            subConfigList: temObj[key],
          };
          resArr.push(vData);
        }
      });
      return resArr;
    },
    // 子费率数据扁平处理
    flatFeeList() {
      let returnFeeList = [];
      Object.keys(this.mapConfig).forEach((key) => {
        // 当前对象值
        const cData = this.mapConfig[key];

        // 存在多个子费率配置
        if (cData.feeConfigList?.length) {
          returnFeeList = returnFeeList.concat(cData.feeConfigList);
        } else {
          returnFeeList.push(cData);
        }
      });
      return returnFeeList;
    },
    /**
     * 是否有内扣
     */
    showInFeeOpt(name) {
      let resultStat = true;
      switch (name) {
        case '开户手续费':
          resultStat = false;
          break;
        // &新增记账簿功能&
        case '记账簿开户手续费':
          resultStat = false;
          break;
        case '银行卡充值':
          resultStat = false;
          break;
        // &新增记账簿功能&
        case '微信支付宝充值':
          resultStat = false;
          break;
        default:
      }
      return resultStat;
    },
    /**
     * 是否有外扣
     * @param { string } name,
     * @param { string } parentName,
     */
    showOutFeeOpt(name, parentName, item) {
      let resultStat = false;
      let checkName = name;
      // 存在父级
      if (parentName) {
        checkName = parentName;
      }
      switch (checkName) {
        case '手动取现':
          // 判断
          if (this.channelDetail?.allowCashOutFeeFlag === 'Y') {
            resultStat = true;
          }
          break;
        case '自动结算手续费配置':
        case 'TS结算手续费配置':
          // 判断
          if (this.channelDetail?.allowSettleOutFeeFlag === 'Y') {
            resultStat = true;
          }
          break;
        case '代发支付':
          // 判断
          if (this.channelDetail?.allowAgentpayOutFeeFlag === 'Y') {
            resultStat = true;
            // 下级商户
            if (this.channelDetail?.isSubMerchant) {
              // 是否关闭
              if (this.channelDetail?.transFeeOutFlag !== 'Y') {
                resultStat = false;
              }
            }
          }
          break;
        case '钱包':
          // 判断
          if (this.channelDetail?.allowMerWalletFlag === 'Y') {
            resultStat = true;
          }
          break;
        case '余额支付':
          // 判断
          if (this.channelDetail?.transFeeOutFlag === 'Y') {
            resultStat = true;
          }
          // 没有外口权限
          if (this.channelDetail?.transFeeOutFlag === 'N') {
            item.outFeeFlag = '2';
            item.chargeMode = '01';
          }
          break;
        default:
          // 判断
          if (this.channelDetail?.transFeeOutFlag === 'Y') {
            resultStat = true;
          }
      }

      return resultStat;
    },

    /**
     * 是否有手续费收取类型
     */
    showFeeChargeType(name) {
      let resultStat = true;
      switch (name) {
        case '自动结算手续费配置':
        case '余额支付':
        case 'TS结算手续费配置':
        case '灵工支付':
          resultStat = false;
          break;
        default:
      }

      return resultStat;
    },
    /**
     * @Description: item
     * @param {*} item
     * @return {*}
     */
    async outFeeHuifuIdBlurHandle(item) {
      this.$set(item, 'outFeeAcctId', '');
      //
      if (item.outFeeHuifuId) {
        const params = {
          nature: '2',
          huifuId: item.outFeeHuifuId,
          productId: this.propsProductId,
        };

        const res = await queryAcctInfoList(params);
        //
        if (res.data.acctList?.length) {
          const outFeeHuifuIdList = res.data.acctList.map((ele) => ({
            acctName: ele.acctName,
            acctId: ele.acctId,
          }));
          this.$set(item, 'outFeeHuifuIdList', outFeeHuifuIdList);
        }
      }
    },
    /**
     * 处理内外扣标记切换
     * @param {String}  value 当前切换的数据
     * @param {Number}  index 当前配置数据在配置列表的index
     */
    handleOutFeeFlagChange(value, index) {
      // 如果是内扣清空外扣数据
      // 如果是外扣模式中的 11: 出款方承担 12: 接口指定承担方 也要清空数据
      if (value === '2' || value === '11' || value === '12') {
        this.form.outFeeConfigList[index].outFeeAcctId = '';
        this.form.outFeeConfigList[index].outFeeHuifuId = '';
      }
      // 余额支付
      if (this.form.outFeeConfigList[index].showFlag === 'balancePayConfigFlag') {
        // 外扣
        if (value === '1') {
          this.form.outFeeConfigList[index].chargeMode = '10';
          // 内扣
        } else if (value === '2') {
          this.form.outFeeConfigList[index].chargeMode = '01';
        }
      }
    },
    /**
     * 钱包外扣规则改变
     * @param {*} value
     * @param {*} subItem
     * @return {*}
     */
    handleChargeModeChange(value, subItem) {
      subItem.outFeeAcctId = subItem.outFeeAcctId === '{self}' ? '' : subItem.outFeeAcctId;
      subItem.outFeeHuifuId = subItem.outFeeHuifuId === '{self}' ? '' : subItem.outFeeHuifuId;
    },

    // 确认
    confirm() {
      // 校验表单
      if (this.validateForm()) {
        this.formOrigin.outFeeConfigList = JSON.parse(JSON.stringify(this.form.outFeeConfigList));
        // this.SET_SERVICE_CHARGE_VISIBLE(false);
        this.$hfStore.commit('config/SET_SERVICE_CHARGE_VISIBLE', false);
      }
    },
    // 取消
    cancel() {
      //点击取消或者关闭按钮，还原数据
      this.form.outFeeConfigList = JSON.parse(JSON.stringify(this.formOrigin.outFeeConfigList));
      // this.SET_SERVICE_CHARGE_VISIBLE(false);
      this.$hfStore.commit('config/SET_SERVICE_CHARGE_VISIBLE', false);
    },

    // 表单校验
    validateForm() {
      let validateFormState = true;
      this.form.outFeeConfigList.forEach((item, key) => {
        const { subConfigList } = item;
        // 查找是否配置了更多子手续费配置
        if (subConfigList && subConfigList.length) {
          subConfigList.forEach((subItem, index) => {
            this.$refs[`subServiceChargeConfig${index}`]?.[0]?.validate((valid) => {
              //
              if (!valid) {
                // eslint-disable-next-line max-nested-callbacks
                setTimeout(() => {
                  let errStr = '';
                  errStr = item.name + '配置下的' + subItem.name + '外扣手续费配置内容填写错误，请重新填写';
                  this.$message.error(errStr);
                }, 1000);
              }
              // 表单校验
              validateFormState = validateFormState && valid;
            });
          });
        } else {
          this.$refs[`serviceChargeConfig${key}`]?.[0]?.validate((valid) => {
            //
            if (!valid) {
              setTimeout(() => {
                let errStr = '';
                errStr = item.name + '外扣手续费配置内容填写错误，请重新填写';
                this.$message.error(errStr);
              }, 1000);
            }
            // 表单校验
            validateFormState = validateFormState && valid;
          });
        }
      });
      const configList = this.getFormData();
      // 验证隐藏的手续配置
      const outFeeFlagItem = configList?.outFeeConfigList?.find((v) => v.outFeeFlag === '1');
      const me = this;

      // 判断外扣手续费
      function setFalse() {
        validateFormState = false;
        // 已经弹出了，二次需要手动触发
        if (!me.checkOnece) {
          me.checkOnece = true;
          //点击按钮时，保存当前展开的手续费名称
          // me.SET_SERVICE_CHARGE_ACTIVE_NAMES(['钱包']);
          // 保存子手续费展示名称
          // me.SET_SUB_SERVICE_CHARGE_FLAG(me.subServiceChargeFlag);
          // me.SET_SERVICE_CHARGE_VISIBLE(true);
          me.$hfStore.commit('config/SET_SERVICE_CHARGE_VISIBLE', true);
          me.$hfStore.commit('config/SET_SUB_SERVICE_CHARGE_FLAG', me.subServiceChargeFlag);
          me.$hfStore.commit('config/SET_SERVICE_CHARGE_ACTIVE_NAMES', ['钱包']);
        }

        setTimeout(() => {
          me.$message.error('外扣手续费配置内容填写错误，请重新填写');
        }, 1000);
      }

      // 存在
      if (outFeeFlagItem) {
        // 余额支付 灵工支付 且 chargeMode=10时才校验outFeeHuifuId
        if (outFeeFlagItem.payConfType === '7' || outFeeFlagItem.payConfType === '30') {
          // 只有10: 指定方承担 时候需要必填outFeeHuifuId
          if (outFeeFlagItem.chargeMode === '10' && !outFeeFlagItem.outFeeHuifuId) {
            setFalse();
          }
        } else {
          // 非余额支付走老逻辑
          if (!outFeeFlagItem.outFeeHuifuId && outFeeFlagItem?.chargeMode !== '2') {
            setFalse();
          }
        }
      }
      return validateFormState;
    },

    // 获取表单数据
    getFormData() {
      const configList = [];
      this.form.outFeeConfigList.forEach((item) => {
        const {
          outFeeFlag,
          outFeeAcctId = '',
          outFeeHuifuId = '',
          payConfType,
          feeChargeType,
          subConfigList,
          chargeMode,
        } = item;
        let outFeeFlagTemp = outFeeFlag;
        // 若无值。默认内扣
        if (!outFeeFlag) {
          outFeeFlagTemp = '2';
        }
        const { showFlag = '' } = this.mapConfig[payConfType] || {};
        // walletConfigFlag
        const serviceChargeData = this.serviceChargeFlag[showFlag];
        // 有开通
        if (serviceChargeData && serviceChargeData === 'Y') {
          // 存在多个子手续费配置
          if (subConfigList && subConfigList.length) {
            subConfigList.forEach((subItem) => {
              const { flagName } = subItem;
              //   开启了子手续费配置
              if (this.subServiceChargeFlag[flagName] === 'Y') {
                //
                if (subItem.chargeMode === '2' && subItem.outFeeFlag === '1') {
                  subItem.outFeeAcctId = '{self}';
                  subItem.outFeeHuifuId = '{self}';
                }
                configList.push(subItem);
              }
            });
          } else {
            const obj = {
              outFeeFlag: outFeeFlagTemp,
              outFeeAcctId,
              outFeeHuifuId,
              payConfType,
              feeChargeType,
            };
            // 余额支付有内扣外扣规则
            if (payConfType === '7') {
              obj.chargeMode = chargeMode;
            }
            // 灵工支付
            else if (payConfType === '30') {
              obj.chargeMode = chargeMode;
              // 出款方
              if (item.chargeMode === '11') {
                obj.outFeeAcctId = '{self}';
                obj.outFeeHuifuId = '{self}';
              }
            }
            configList.push(obj);
          }
        }
      });
      const resultConfigList = uniqBy(configList, 'payConfType');
      return { outFeeConfigList: resultConfigList };
    },
    // eslint-disable-next-line @fone/func-annotation
    handleOutFeeFlagFocus(value, index) {
      //
      if (!this.form.outFeeConfigList[index]?.outFeeHuifuId) {
        this.$refs[`serviceChargeConfig${index}`]?.[0]?.validateField('outFeeHuifuId');
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.drawer-title {
  font-size: 18px;
}

::v-deep .el-drawer__body {
  display: flex;
  flex-direction: column;

  .drawer-container {
    flex: 1;
    padding: 0 24px 24px;
  }

  .demo-drawer__footer {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
  }
}

.empty {
  padding: 5px;
  font-size: 12px;
  line-height: 16px;
}

::v-deep .out-box_height .el-form-item__content {
  overflow: hidden;
  height: 36px;
}

.out-fee_height .el-select {
  line-height: 32px;
}
</style>
