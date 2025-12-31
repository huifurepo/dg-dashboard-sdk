<template>
  <el-form ref="walletPayConfigFormRef" :model="form" :rules="rules" :disabled="disabled">
    <el-collapse v-if="channelDetail.allowMerWalletFlag === 'Y'" v-model="activeName">
      <common-collapse-item
        name="walletPayConfigUserFlag"
        head-title="用户钱包"
        head-bg-color="grey"
        data-section="用户钱包"
      >
        <el-row>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item
              label="允许商户给用户开通钱包类功能"
              prop="openWallet"
              class="label-width-auto custom_margin"
            >
              <el-switch v-model="form.openWallet" inactive-value="N" active-value="Y" />
            </normal-form-item>
          </el-col>
          <el-col v-if="showWalletConfig('user')" :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item label="钱包开户手续费" prop="userWalletInfo.openAcctFeeRate">
              <el-input v-model="form.userWalletInfo.openAcctFeeRate" placeholder="请输入钱包开户手续费" maxlength="9">
                <span slot="suffix">元/个</span>
              </el-input>
            </normal-form-item>
          </el-col>
        </el-row>
        <el-row v-if="showWalletConfig('user')">
          <div class="dashed-divider"></div>
          <div class="form-table-box">
            <div class="form-table-title">银行卡充值功能支持银行及费率列表</div>
            <el-table highlight-current-row fit :data="form.userWalletInfo.rechargeConfigList">
              <el-table-column label="费率" prop="feeRate">
                <template slot="header">
                  <span style="color: red">*</span>
                  <span>费率</span>
                </template>
                <template slot-scope="scope">
                  <el-form-item
                    :prop="`userWalletInfo.rechargeConfigList.${scope.$index}.feeRate`"
                    :rules="rules.fixedRatio"
                  >
                    <el-input
                      v-model="form.userWalletInfo.rechargeConfigList[scope.$index].feeRate"
                      placeholder="请输入费率"
                      oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                      maxlength="9"
                    >
                      <span slot="suffix">%</span>
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="单笔最低收取手续费" prop="fixAmt">
                <template slot="header">
                  <span style="color: red">*</span>
                  <span>单笔最低收取手续费</span>
                </template>
                <template slot-scope="scope">
                  <el-form-item
                    :prop="`userWalletInfo.rechargeConfigList.${scope.$index}.fixAmt`"
                    :rules="rules.constantAmt"
                  >
                    <el-input
                      v-model="form.userWalletInfo.rechargeConfigList[scope.$index].fixAmt"
                      placeholder="请输入单笔最低收取手续费"
                      oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                      maxlength="9"
                    >
                      <span slot="suffix">元/笔</span>
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="支持银行">
                <template slot="header">
                  <span style="color: red">*</span>
                  <span>支持银行</span>
                </template>
                <template slot-scope="scope">
                  <el-form-item
                    :rules="rules.bankList"
                    :prop="`userWalletInfo.rechargeConfigList.${scope.$index}.bankList`"
                  >
                    <el-select
                      v-model="form.userWalletInfo.rechargeConfigList[scope.$index].bankList"
                      placeholder="请选择"
                      multiple
                      @visible-change="
                        (val) => {
                          handleVisibleChange(val);
                        }
                      "
                    >
                      <el-option
                        v-if="originBankList.length"
                        :label="CHOOSEALLOPT"
                        :value="CHOOSEALLOPT"
                        @click.native="selectAll(scope.row, scope.$index)"
                      ></el-option>
                      <el-option
                        v-for="item in originBankList"
                        :key="item.bankCode"
                        :label="item.bankName"
                        :value="item.bankCode"
                        :disabled="item.disabled"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="80" align="center">
                <template slot-scope="scope">
                  <el-button type="text" class="danger" @click="handleDeleteRow(scope.$index)"> 删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div class="add-box" @click="handleAddRow">
              <i class="el-icon-plus add-btn"></i>
              <span>增加一行</span>
            </div>
          </div>
          <el-row v-if="channelDetail.allowMerWalletTransferRechargeFlag === 'Y'">
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
              <normal-form-item label="允许商户给用户开通转账充值" prop="userWalletInfo.openRecharge" class="with-tips">
                <el-switch v-model="form.userWalletInfo.openRecharge" inactive-value="N" active-value="Y" />
              </normal-form-item>
              <div v-show="form.userWalletInfo.openRecharge === 'Y'" class="label-tips">
                <span class="el-icon-warning"></span>
                两种手续费扣取方式至少填写一种
              </div>
            </el-col>
            <template v-if="form.userWalletInfo.openRecharge === 'Y'">
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
                <normal-form-item
                  label="转账充值手续费率"
                  prop="userWalletInfo.rechargeFeeRateInfo.feeRate"
                  :rules="rules.userFeeValidate"
                >
                  <el-input
                    v-model="form.userWalletInfo.rechargeFeeRateInfo.feeRate"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                    placeholder="请输入转账充值手续费率"
                    maxlength="9"
                  >
                    <span slot="suffix">%</span>
                  </el-input>
                </normal-form-item>
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
                <normal-form-item
                  label="转账充值固定手续费"
                  prop="userWalletInfo.rechargeFeeRateInfo.feeFixRate"
                  :rules="rules.userFeeValidate"
                >
                  <el-input
                    v-model="form.userWalletInfo.rechargeFeeRateInfo.feeFixRate"
                    placeholder="请输入转账充值固定手续费"
                    maxlength="9"
                  >
                    <span slot="suffix">元/笔</span>
                  </el-input>
                </normal-form-item>
              </el-col>
            </template>
          </el-row>
          <el-row v-if="channelDetail.allowMerWalletAtRechargeFlag === 'Y'">
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
              <!-- &新增记账簿功能& -->
              <normal-form-item
                label="允许商户给用户开通微信、支付宝充值"
                prop="userWalletInfo.openWalletAtRecharge"
                class="with-tips"
              >
                <el-switch v-model="form.userWalletInfo.openWalletAtRecharge" inactive-value="N" active-value="Y" />
              </normal-form-item>
            </el-col>
          </el-row>

          <el-row v-if="channelDetail.allowMerWalletCashWithdrawalD0Flag === 'Y'">
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
              <normal-form-item label="允许商户给用户开通D0提现" prop="userWalletInfo.openWithdrawal" class="with-tips">
                <el-switch v-model="form.userWalletInfo.openWithdrawal" inactive-value="N" active-value="Y" />
              </normal-form-item>
              <div v-show="form.userWalletInfo.openWithdrawal === 'Y'" class="label-tips">
                <span class="el-icon-warning"></span>
                两种手续费扣取方式至少填写一种
              </div>
            </el-col>
            <template v-if="form.userWalletInfo.openWithdrawal === 'Y'">
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
                <normal-form-item
                  label="提现手续费率"
                  prop="userWalletInfo.withdrawalFeeRateInfo.0.feeRate"
                  :rules="rules.userFeeValidate"
                >
                  <el-input
                    v-model="form.userWalletInfo.withdrawalFeeRateInfo[0].feeRate"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                    placeholder="请输入提现手续费率"
                    maxlength="9"
                  >
                    <span slot="suffix">%</span>
                  </el-input>
                </normal-form-item>
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
                <normal-form-item
                  label="提现固定手续费"
                  prop="userWalletInfo.withdrawalFeeRateInfo.0.feeFixRate"
                  :rules="rules.userFeeValidate"
                >
                  <el-input
                    v-model="form.userWalletInfo.withdrawalFeeRateInfo[0].feeFixRate"
                    placeholder="请输入提现固定手续费"
                    maxlength="9"
                  >
                    <span slot="suffix">元/笔</span>
                  </el-input>
                </normal-form-item>
              </el-col>
            </template>
          </el-row>
          <el-row v-if="channelDetail.allowMerWalletTransferAccountFlag === 'Y'">
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
              <normal-form-item label="允许商户给用户开通钱包转账" prop="userWalletInfo.openTransfer" class="with-tips">
                <el-switch v-model="form.userWalletInfo.openTransfer" inactive-value="N" active-value="Y" />
              </normal-form-item>
              <div v-show="form.userWalletInfo.openTransfer === 'Y'" class="label-tips">
                <span class="el-icon-warning"></span>
                两种手续费扣取方式至少填写一种
              </div>
            </el-col>
            <template v-if="form.userWalletInfo.openTransfer === 'Y'">
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
                <normal-form-item
                  label="转账手续费率"
                  prop="userWalletInfo.transferFeeRateInfo.feeRate"
                  :rules="rules.userFeeValidate"
                >
                  <el-input
                    v-model="form.userWalletInfo.transferFeeRateInfo.feeRate"
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                    placeholder="请输入转账手续费率"
                    maxlength="9"
                  >
                    <span slot="suffix">%</span>
                  </el-input>
                </normal-form-item>
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
                <normal-form-item
                  label="转账固定手续费"
                  prop="userWalletInfo.transferFeeRateInfo.feeFixRate"
                  :rules="rules.userFeeValidate"
                >
                  <el-input
                    v-model="form.userWalletInfo.transferFeeRateInfo.feeFixRate"
                    placeholder="请输入转账固定手续费"
                    maxlength="9"
                  >
                    <span slot="suffix">元/笔</span>
                  </el-input>
                </normal-form-item>
              </el-col>
            </template>
          </el-row>
          <template v-if="propsIsNeedMaterials && !propsControlFlags.hideWalletMaterialsModule">
            <div class="dashed-divider"></div>
            <!-- <BusinessMaterial
              ref="businessMaterialRef"
              material-type="walletPay"
              :config-data="materialData"
              :show-template-btn="true"
              :props-control-flags.sync="propsControlFlags"
            /> -->
            <BusinessMaterial
              ref="businessMaterialRef"
              material-type="walletPay"
              :show-template-btn="true"
              :config-data="materialData"
              :props-control-flags.sync="propsControlFlags"
            />
          </template>
        </el-row>
      </common-collapse-item>
    </el-collapse>
    <el-collapse v-if="channelDetail.allowMerWalletPaymentFlag === 'Y'" v-model="activeName">
      <common-collapse-item
        name="walletPayConfigMerchantFlag"
        head-title="商户收款(用户钱包付款)"
        head-bg-color="grey"
        data-section="商户收款(用户钱包付款)"
      >
        <el-row>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item
              label="允许商户接收用户钱包付款"
              label-position="right"
              prop="openPayWallet"
              class="label-width-auto custom_margin with-tips"
            >
              <el-switch v-model="form.openPayWallet" inactive-value="N" active-value="Y" />
            </normal-form-item>
            <div v-if="showWalletConfig('merchant')" class="label-tips">
              <span class="el-icon-warning"></span>
              两种手续费扣取方式至少填写一种
            </div>
          </el-col>
          <template v-if="showWalletConfig('merchant')">
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
              <normal-form-item label="付款手续费率" prop="payWalletInfo.feeRate" :rules="rules.userFeeValidate">
                <el-input
                  v-model="form.payWalletInfo.feeRate"
                  placeholder="请输入付款手续费率"
                  maxlength="9"
                  oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                >
                  <span slot="suffix">%</span>
                </el-input>
              </normal-form-item>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
              <normal-form-item label="付款固定手续费" prop="payWalletInfo.feeFixRate" :rules="rules.userFeeValidate">
                <el-input v-model="form.payWalletInfo.feeFixRate" placeholder="请输入付款固定手续费" maxlength="9">
                  <span slot="suffix">元/笔</span>
                </el-input>
              </normal-form-item>
            </el-col>
          </template>
        </el-row>
      </common-collapse-item>
    </el-collapse>
    <!-- 钱包配置记账簿显示逻辑 &新增记账簿功能&  -->
    <el-collapse v-if="channelDetail.allowMerWalletJzbFlag === 'Y'" v-model="activeName">
      <common-collapse-item name="accountBookConfigFlag" head-title="记账簿" head-bg-color="grey" data-section="记账簿">
        <el-row>
          <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item
              label="允许商户给用户开通记账簿"
              prop="openWalletJzb"
              class="label-width-auto custom_margin"
            >
              <el-switch v-model="form.openWalletJzb" inactive-value="N" active-value="Y" />
            </normal-form-item>
          </el-col>
          <el-col v-if="showWalletConfig('account')" :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item label="记账簿开户手续费" prop="openJzbFeeRate">
              <el-input v-model="form.openJzbFeeRate" placeholder="请输入记账簿开户手续费" maxlength="9">
                <span slot="suffix">元/个</span>
              </el-input>
            </normal-form-item>
          </el-col>
        </el-row>
        <template
          v-if="propsIsNeedMaterials && showWalletConfig('account') && !propsControlFlags.hideWalletMaterialsModule"
        >
          <div class="dashed-divider"></div>
          <!-- &新增记账簿功能& -->
          <BusinessMaterial
            ref="businessMaterialAccountRef"
            material-type="accountPay"
            :show-template-btn="true"
            :config-data="accountData"
            :props-control-flags.sync="propsControlFlags"
          />
        </template>
      </common-collapse-item>
    </el-collapse>
    <template v-if="showWalletConfig('charge') && !sourceName">
      <div class="dashed-divider"></div>
      <!-- 手续费配置 -->
      <ServiceChargeBtn :active-names="['钱包']" :sub-service-charge-flag="subServiceChargeFlag" />
    </template>
  </el-form>
</template>
<script>
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import CommonCollapseItem from '@/components/Common/CollapseItem.vue';
// import { mapGetters, mapMutations } from 'vuex';
import { defaultsDeep, isArray, isEmpty } from 'lodash-es';
import BusinessMaterial from '../../businessInfo/components/BusinessMaterial.vue';
import { EventBus, getDefineAttrsData } from '@/utils/comm';
import { queryChannelDetail } from '@/api/bffcustmng/channel.js';

export default {
  name: 'WalletPayConfig',
  components: {
    BusinessMaterial,
    CommonCollapseItem,
    ServiceChargeBtn,
  },
  props: {
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    configData: { type: Object, default: () => ({}) },
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], kycFlag: 'Y' }),
    },
    // 自助入驻不需要材料
    propsIsNeedMaterials: {
      type: Boolean,
      default: true,
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    // 业务信息
    businessInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    /**
     * 校验记账簿开户手续费底价 &新增记账簿功能&
     */
    const validateAcctFeeRate = (rule, value, callback) => {
      this.validAccountAmt(value, callback, this.feeRateData('UW07'));
    };
    /**
     * 校验钱包开户手续费底价
     */
    const validateOpenAcctFeeRate = (rule, value, callback) => {
      this.validFixAmt(value, callback, this.feeRateData('UW01'));
    };
    return {
      bankFloorFeeQBList: [],
      CHOOSEALLOPT: '全选',
      // 面板展开项
      activeName: ['walletPayConfigUserFlag', 'walletPayConfigMerchantFlag', 'accountBookConfigFlag'],
      form: { ...merDefaultForm.otherPayConf.walletConfig },
      // 可配置的手续费子项
      subServiceChargeFlag: {},
      materialData: {
        // 业务模式说明
        busiInstruction: '',
        // 资金流向说明
        capitalInstruction: '',
        // 功能用途说明
        functionInstruction: '',
        additionalF515: '',
      },
      // 记账簿数据 &新增记账簿功能&
      accountData: {
        additionalF527: '',
      },
      rules: {
        'userWalletInfo.openAcctFeeRate': [
          { required: true, message: '请输入钱包开户手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateOpenAcctFeeRate, trigger: ['blur', 'change'] },
        ],
        'openJzbFeeRate': [
          { required: true, message: '请输入记账簿开户手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: validateAcctFeeRate, trigger: ['blur', 'change'] },
        ],
        'feeFixAmt': [
          { required: true, message: '请输入余额支付固定手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
        ],
        'fixedRatio': [
          {
            required: true,
            message: '请输入费率',
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFeeRate,
            trigger: ['blur', 'change'],
          },
          // {
          //   validator: validateFloorFeeRate,
          //   trigger: ['blur', 'change'],
          // },
        ],
        'constantAmt': [
          {
            required: true,
            message: '请输入单笔最低收取手续费',
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFeeAmount,
            trigger: ['blur', 'change'],
          },
          // {
          //   validator: validateFloorFixAmt,
          //   trigger: ['blur', 'change'],
          // },
        ],
        'bankList': [{ required: true, message: '支持银行不能为空', trigger: 'change' }],
        'userFeeValidate': [
          {
            validator: this.validateUserFeeRate,
            trigger: ['blur', 'change'],
          },
        ],
      },
      syncState: false, // 数据同步状态
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'products', 'channelDetail']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 可配置银行列表
    originBankList() {
      let floorFeeList = [];
      // 银行列表存在
      if (this.bankFloorFeeQBList?.length) {
        floorFeeList = this.bankFloorFeeQBList.filter(({ floorType, bankName }) => floorType === 'QB' && bankName);
      }
      return floorFeeList;
    },
  },
  watch: {
    configData: {
      immediate: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 存在传入数据
        if (!isEmpty(newValue)) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form);
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, [
              'userWalletInfo.openAcctFeeRate',
              'userWalletInfo.rechargeFeeRateInfo.feeRate',
              'userWalletInfo.rechargeFeeRateInfo.feeFixRate',
              'userWalletInfo.withdrawalFeeRateInfo',
              'userWalletInfo.transferFeeRateInfo.feeRate',
              'userWalletInfo.transferFeeRateInfo.feeFixRate',
              'payWalletInfo.feeRate',
              'payWalletInfo.feeFixRate',
              'openJzbFeeRate',
            ]);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            this.form = Object.assign({}, newFormData);
          }
          const { userWalletInfo } = this.form;

          const {
            busiInstruction = '', // 业务模式说明
            capitalInstruction = '', // 资金流向说明
            functionInstruction = '', // 功能开通用途说明
            additionalF515 = '', // 纸质协议
            rechargeConfigList,
          } = userWalletInfo || {};
          this.materialData = {
            busiInstruction,
            capitalInstruction,
            functionInstruction,
            additionalF515,
          };

          this.accountData = {
            additionalF527: this.form.additionalF527 ?? '',
          };
          // 转换银行数据格式
          this.formatBankList(rechargeConfigList);
        }
      },
    },

    form: {
      immediate: true,
      deep: true,
      /**
       * 监听form表单数据
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 监听值存在
        if (newValue) {
          // 非同步状态
          if (!this.syncState) {
            const syncDataResult = {
              name: 'walletConfig',
              value: newValue,
            };
            // 业务配置修改时，则同步到权限数据模块
            if (!this.sourceName) {
              EventBus.$emit('businessOtherPayHandle', syncDataResult);
            }
          }
          this.syncState = false;
        }
        const { openPayWallet, openWallet, openWalletJzb } = this.form;
        let { openRecharge, openTransfer, openWithdrawal, openWalletAtRecharge } = this.form.userWalletInfo;

        // 判断用户钱包总开关
        if (openWallet !== 'Y') {
          openRecharge = openWalletAtRecharge = openTransfer = openWithdrawal = 'N';
        }
        // &新增记账簿功能& 手续费配置子项目  支付宝微信 记账簿
        this.subServiceChargeFlag = {
          openPayWallet, // 商户收款(用户钱包付款)
          openWallet, // 开户手续费
          openRecharge, // 转账充值
          openTransfer, // 交易转账
          openWithdrawal, // 提现交易
          openWalletJzb, // 开通记账簿
          openWalletAtRecharge, // 微信支付宝
        };
        // this.SET_SUB_SERVICE_CHARGE_FLAG(this.subServiceChargeFlag);
        this.$hfStore.commit('config/SET_SUB_SERVICE_CHARGE_FLAG',this.subServiceChargeFlag)

      },
    },
  },
  async mounted() {
    const { data } = await queryChannelDetail({
      huifuId: this.channel_huifu_id,
      productId: this.productId,
    });
    this.bankFloorFeeQBList = data?.bankFloorFeeDTOList || [];
  },
  methods: {
    // ...mapMutations('config', [
    //   'SET_SERVICE_CHARGE_VISIBLE',
    //   'SET_SERVICE_CHARGE_ACTIVE_NAMES',
    //   'SET_SUB_SERVICE_CHARGE_FLAG',
    // ]),
    /**
     * 格式化银行数据
     * @param {object} rechargeConfigList
     */
    formatBankList(rechargeConfigList) {
      rechargeConfigList?.forEach((v) => {
        const tem = [];
        v?.bankList?.forEach((item) => {
          tem.push(item.bankId);
        });
        v.bankList = tem;
      });
    },
    /**
     * 选择银行下拉框出现/隐藏时触发
     * @param {Boolean} val true-显示 false-隐藏
     */
    handleVisibleChange(val) {
      // val存在
      if (val) {
        // 已经选择的银行code 集合
        let disableBankCode = [];
        this.form.userWalletInfo.rechargeConfigList.forEach((item) => {
          item.bankList.forEach((v) => {
            disableBankCode = disableBankCode.concat(v);
          });
        });
        // 遍历银行列表 已经选择的银行 设置disabled为true
        this.originBankList.forEach((item) => {
          this.$set(item, 'disabled', disableBankCode.indexOf(item.bankCode) !== -1);
        });
      }
    },
    /**
     * 银行下拉选择 全选
     * @param {Object} row 操作的行
     */
    selectAll(row) {
      // 可用的银行列表
      const unDisableBankList = this.originBankList.filter(({ disabled = false }) => {
        return !disabled;
      });
      // 全选
      if (unDisableBankList.length) {
        const bankList = [];
        unDisableBankList.forEach((item) => {
          bankList.push(item.bankCode);
        });
        row.bankList = bankList;
      } else {
        // 取消全选
        row.bankList = [];
      }
    },
    // 根据type获取渠道商底价费率
    feeRateData(type) {
      return this.getFeeRate(type);
    },
    // 校验表单
    validateForm() {
      let flag = true;
      const {
        openPayWallet, // 是否允许接收用户付款 Y-是 N-否
        openWallet, // 是否允许开通钱包 Y-是 N-否
        openWalletJzb, // 是否允许开通记账簿 Y-是 N-否
      } = this.form;
      // 钱包有打开配置时校验参数
      if (openPayWallet === 'Y' || openWallet === 'Y' || openWalletJzb === 'Y') {
        // 此处为了兼容自主入驻不需要传材料的情况
        if (openWallet === 'Y' && this.propsIsNeedMaterials && !this.sourceName) {
          flag = this.$refs.businessMaterialRef?.validateForm();
        }

        // 此处为了兼容自主入驻不需要传材料的情况
        if (openWalletJzb === 'Y' && this.propsIsNeedMaterials && !this.sourceName) {
          flag = this.$refs.businessMaterialAccountRef?.validateForm();
        }

        // 钱包校验
        this.$refs.walletPayConfigFormRef.validate((valid) => {
          flag = flag && valid;
        });
      }

      return flag;
    },

    // 获取表单数据
    getFormData() {
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      const accountMaterialData = this.$refs.businessMaterialAccountRef?.getFormData() || {};
      const walletFormData = JSON.parse(JSON.stringify(this.form));
      const { openWallet, openPayWallet, openWalletJzb } = walletFormData;
      // 判断钱包用户钱包是否开启
      walletFormData.additionalF527 = accountMaterialData.additionalF527;
      if (!openWallet || openWallet !== 'Y') {
        delete walletFormData.userWalletInfo;
      } else {
        walletFormData.userWalletInfo = Object.assign(walletFormData.userWalletInfo, businessMaterialData);
        const {
          openRecharge,
          openTransfer,
          openWithdrawal,
          rechargeConfigList = [],
        } = walletFormData.userWalletInfo || {};

        // 开通转账充值取值
        if (!openRecharge || openRecharge !== 'Y') {
          delete walletFormData.userWalletInfo.rechargeFeeRateInfo;
        }

        // 判断钱包用户收款是否开启
        if (!openTransfer || openTransfer !== 'Y') {
          delete walletFormData.userWalletInfo.transferFeeRateInfo;
        }

        // 判断钱包用户收款是否开启
        if (!openWithdrawal || openWithdrawal !== 'Y') {
          walletFormData.userWalletInfo.withdrawalFeeRateInfo.map((item) => {
            item.switchState = 'N';
            return item;
          });
        } else {
          walletFormData.userWalletInfo.withdrawalFeeRateInfo.map((item) => {
            item.switchState = 'Y';
            return item;
          });
        }

        // 转换银行数据结构
        if (rechargeConfigList?.length) {
          rechargeConfigList.map((item) => {
            const tmpBankList = [];
            item.bankList.forEach((v) => {
              const bankData = this.originBankList.find((b) => {
                return b.bankCode === v;
              });
              //  找到对应的银行数据
              if (bankData) {
                const { bankCode, bankName } = bankData;
                tmpBankList.push({
                  bankId: bankCode,
                  bankName,
                });
              }
            });
            item.bankList = tmpBankList;
            return item;
          });
        }
      }

      // 判断商户收款配置是否开启
      if (!openPayWallet || openPayWallet !== 'Y') {
        delete walletFormData.payWalletInfo;
      }

      // &新增记账簿功能&
      if (!openWalletJzb || openWalletJzb !== 'Y') {
        delete walletFormData.openJzbFeeRate;
        delete walletFormData.additionalF527;
      }

      return {
        walletConfig: walletFormData,
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate) {
      const { rate } = feeRate;
      let validMsg = '余额支付手续费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '余额支付手续费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '余额支付手续费率不能低于商户业务价格' + rate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('余额支付手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验费率 &新增记账簿功能&
     * @param {string} value
     * @param {string} feeRate
     */
    validAccountAmt(value, callback, feeRate) {
      const { fixAmt, rate = '' } = feeRate;
      const rateInfo = parseFloat(fixAmt) > parseFloat(rate) ? parseFloat(fixAmt) : parseFloat(rate);

      let validMsg = '记账簿开户手续费不能低于渠道商底价' + rateInfo + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '记账簿开户手续费不能低于上级配置价格' + rateInfo + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '记账簿开户手续费不能低于商户业务价格' + rateInfo + '元';
      }

      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rateInfo) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validFixAmt(value, callback, feeRate) {
      const { fixAmt, rate = '' } = feeRate;
      const rareInfo = parseFloat(rate) > parseFloat(fixAmt) ? parseFloat(rate) : parseFloat(fixAmt);
      let validMsg = '钱包开户手续费不能低于渠道商底价' + rareInfo + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '钱包开户手续费不能低于上级配置价格' + rareInfo + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '钱包开户手续费不能低于商户业务价格' + rareInfo + '元';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rareInfo) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType) {
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === feeType);
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
    /**
     * 获取钱包配置开关状态
     * @param {string} configType
     */
    showWalletConfig(configType) {
      let state = false;
      const { openWallet, openPayWallet, openWalletJzb } = this.form;
      //   用户钱包
      if (configType === 'user') {
        state = openWallet === 'Y';
        //   商户钱包
      } else if (configType === 'merchant') {
        state = openPayWallet === 'Y';
        //   &新增记账簿功能&
      } else if (configType === 'account') {
        state = openWalletJzb === 'Y';
        //   手续费配置
      } else if (configType === 'charge') {
        state = openWallet === 'Y' || openPayWallet === 'Y' || openWalletJzb === 'Y';
      }
      return state;
    },
    /**
     * 获取费率表格中的银行列表
     * @param {Array} data
     */
    checkDisabled(currentList, idx) {
      const { bankFeeRate } = this;
      let currentBankCodeList = [];
      currentList.forEach((bank) => {
        currentBankCodeList.push(...bank);
      });
      // 去重
      currentBankCodeList = [...new Set(currentBankCodeList)];
      const newBankFeeRate = [];
      const { userWalletInfo } = this.form;
      const rechargeConfigList = userWalletInfo.rechargeConfigList || [];
      const rechargeConfigListLen = rechargeConfigList.length;
      bankFeeRate.forEach((propBank) => {
        const children = [];
        propBank.disabled = false;
        propBank.children.forEach((bank) => {
          bank.disabled = false;
          //已经选过的银行禁用
          if (currentBankCodeList.includes(bank.bankCode)) {
            bank.disabled = false;
          }
          for (let i = 0; i < rechargeConfigListLen; i++) {
            const { bankList } = rechargeConfigList[i];
            bankList.forEach((item) => {
              //已经选过的银行禁用
              if (item.includes(bank.bankCode) && i !== idx) {
                bank.disabled = true;
              }
            });
          }
          children.push(bank);
        });
        propBank.children = children;
        // 如果二级子元素都为disabled，则一级也不能选
        propBank.disabled = propBank.children.every((bank) => bank?.disabled);
        newBankFeeRate.push(propBank);
      });
      this.bankFeeRate = newBankFeeRate;
    },
    /**
     * 删除一行表格
     * @param {number} index 行数
     */
    handleDeleteRow(index) {
      const { userWalletInfo } = this.form;
      const rechargeConfigList = userWalletInfo.rechargeConfigList || [];
      const rechargeConfigListLen = rechargeConfigList.length;
      // 费率信息少于等于1条
      if (rechargeConfigListLen <= 1) {
        this.$message.warning('至少保留一条费率信息!');
        return;
      }
      this.form.userWalletInfo.rechargeConfigList.splice(index, 1);
    },
    //增加一行表格 并将其他行已经选中的银行设置为disabled
    handleAddRow() {
      const { userWalletInfo } = this.form;
      const rechargeConfigList = userWalletInfo.rechargeConfigList || [];
      const rechargeConfigListLen = rechargeConfigList.length;
      this.$set(this.form.userWalletInfo.rechargeConfigList, rechargeConfigListLen, {
        fixedRatio: '', // 费率
        constantAmt: '', // 单笔最底手续费
        bankList: [], // 支持银行
      });
    },
    /**
     * 钱包开功能手续费率和固定手续费二选一校验
     * @param {Function} rule
     * @param {String} value
     * @param {Function} callback
     */
    validateUserFeeRate(rule, value, callback) {
      // 获取当前验证的索引值
      const ruleFieldArr = rule.field.split('.');
      const ruleFieldName = ruleFieldArr[ruleFieldArr.length - 1];
      let ruleName = ruleFieldArr[0];
      // 用户钱包费率校验
      if (ruleFieldArr.length > 2) {
        ruleName = ruleFieldArr[1];
      }
      // 存在当前索引
      if (ruleName) {
        const enumKey = {
          rechargeFeeRateInfo: {
            name: '转账充值',
            typeId: 'UW05',
          },
          withdrawalFeeRateInfo: {
            name: '提现',
            typeId: 'UW04',
          },
          transferFeeRateInfo: {
            name: '转账',
            typeId: 'UW02',
          },
          payWalletInfo: {
            name: '付款',
            typeId: 'UW06',
          },
        };
        const { userWalletInfo, payWalletInfo } = this.form;
        let ruleData = userWalletInfo[ruleName] || payWalletInfo;
        // 数组格式
        if (isArray(ruleData)) {
          const ruleIndex = ruleFieldArr[2];
          ruleData = ruleData[ruleIndex];
        }

        const {
          feeFixRate, // 固定手续费(元)
          feeRate, // 手续费率(%)
        } = ruleData;
        const ruleCheckTxtData = enumKey[ruleName] || {};
        const errTxtName = ruleCheckTxtData.name;

        // 校验二选一
        if (!feeFixRate && !feeRate) {
          const errTxt = errTxtName + '手续费率或' + errTxtName + '固定手续费至少填写一种';
          callback(new Error(errTxt));
        } else {
          // let validateFiles = ['userWalletInfo.' + ruleName + '.feeRate', 'userWalletInfo.' + ruleName + '.feeFixRate'];
          // // 提现
          // if (ruleName === 'withdrawalFeeRateInfo') {
          //   validateFiles = [
          //     'userWalletInfo.' + ruleName + '.0.feeRate',
          //     'userWalletInfo.' + ruleName + '.0.feeFixRate',
          //   ];
          // }
          //
          // // 商户收款
          // if (ruleName === 'payWalletInfo') {
          //   validateFiles = [ruleName + '.feeRate', ruleName + '.feeFixRate'];
          // }

          // this.$refs.walletPayConfigFormRef?.clearValidate(validateFiles);
          const checkFeeType = ruleCheckTxtData.typeId;
          const checkFeeData = this.feeRateData(checkFeeType);
          const { rate, fixAmt } = checkFeeData;
          //不允许商户费率低签，且商户输入的费率低于渠道商底价
          if (this.allowMerRateLowSignFlag === 'N') {
            let validMsg = errTxtName + '手续费率不能低于渠道商底价' + rate + '%';
            // 下级商户
            if (this.channelDetail.isSubMerchant) {
              validMsg = errTxtName + '手续费率不能低于上级配置价格' + rate + '%';
              // 总部
            } else if (this.sourceName) {
              validMsg = errTxtName + '手续费率不能低于商户业务价格' + rate + '%';
            }
            // 手续费率
            if (ruleFieldName === 'feeRate' && feeRate && Number(feeRate) < Number(rate)) {
              return callback(new Error(validMsg));
            }

            validMsg = errTxtName + '固定手续费不能低于渠道商底价' + fixAmt + '元';
            // 下级商户
            if (this.channelDetail.isSubMerchant) {
              validMsg = errTxtName + '固定手续费不能低于上级配置价格' + fixAmt + '元';
              // 总部
            } else if (this.sourceName) {
              validMsg = errTxtName + '固定手续费不能低于商户业务价格' + fixAmt + '元';
            }

            //   固定手续费
            if (ruleFieldName === 'feeFixRate' && feeFixRate && Number(feeFixRate) < Number(fixAmt)) {
              return callback(new Error(validMsg));
            }

            callback();
          } else {
            callback();
          }
        }
      } else {
        callback();
      }
      return true;
    },
  },
};
</script>
<style scoped lang="scss">
.form-table-box {
  margin-bottom: 20px;
}

.template-download {
  position: absolute;
  bottom: 20px;
}

.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}

.label-tips {
  color: #ec8f39;
}

::v-deep {
  .with-tips {
    margin-bottom: 0;
  }
}
</style>
