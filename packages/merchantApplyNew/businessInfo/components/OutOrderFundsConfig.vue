<template>
  <div>
    <el-form ref="outOrderFundsConfigRef" v-loading="checkLoading" :model="form" :disabled="disabled" :rules="rules">
      <el-row>
        <!-- 渠道商银行通道为众邦显示银行平台商账号 -->
        <el-col v-if="outFundsGateId === 'zb1'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="银行平台商账号" prop="outOrderFundsConfig.platformMerId">
            <!-- 全域资金云账户已开通后 则不可编辑 -->
            <el-select
              v-model="form.outOrderFundsConfig.platformMerId"
              filterable
              clearable
              placeholder="请选择银行平台商账号"
              :disabled="
                disabled ||
                (type === 'edit' &&
                  baseInfo.otherPayConf.outOrderFundsFlag === 'Y' &&
                  baseInfo.otherPayConf.outOrderFundsConfig.outOrderFundsStatus === 'S')
              "
              @change="getPlatformMerId"
            >
              <el-option
                v-for="item in channelOutFundConfigDTOs"
                :key="item.outFundConfigId"
                :label="item.outFundConfigId"
                :value="item.outFundConfigId"
              >
              </el-option>
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="全域支付手续费率" prop="outOrderFundsConfig.feeRate">
            <el-input
              v-model="form.outOrderFundsConfig.feeRate"
              placeholder="请输入全域支付手续费率"
              maxlength="14"
              @input="handleInput($event, 'outOrderFundsConfig.feeRate', 100)"
            >
              <span slot="suffix">%</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="全域支付保底手续费" prop="outOrderFundsConfig.feeMinAmt">
            <el-input
              v-model="form.outOrderFundsConfig.feeMinAmt"
              placeholder="请输入全域支付保底手续费"
              maxlength="14"
              @input="handleInput($event, 'outOrderFundsConfig.feeMinAmt', 100000)"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="form.outOrderFundsConfig.outOrderAutoAcctFlag === '1' ? 8 : 12"
          :xl="form.outOrderFundsConfig.outOrderAutoAcctFlag === '1' ? 8 : 12"
        >
          <normal-form-item
            label="是否开通自动入账"
            label-position="right"
            prop="outOrderAutoAcctFlag"
            class="label-width-auto custom_margin"
          >
            <el-switch v-model="form.outOrderFundsConfig.outOrderAutoAcctFlag" inactive-value="0" active-value="1" />
            <div v-if="form.outOrderFundsConfig.outOrderAutoAcctFlag === '0'" class="auto_acct_tip">
              关闭后将会影响资金实时入账，请关闭前及时对接相关接口
              <a href="https://paas.huifu.com/partners/api/#/dejy/api_dejy_lztz" class="acct_link">接口链接</a>
            </div>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.outOrderFundsConfig.outOrderAutoAcctFlag === '1'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item
            label="是否开通批次入账"
            label-position="right"
            prop="batchAutoAcctFlag"
            class="label-width-auto custom_margin"
          >
            <el-switch v-model="form.outOrderFundsConfig.batchAutoAcctFlag" inactive-value="0" active-value="1" />
          </normal-form-item>
        </el-col>
        <el-col
          v-if="
            form.outOrderFundsConfig.outOrderAutoAcctFlag === '1' && form.outOrderFundsConfig.batchAutoAcctFlag === '1'
          "
          :xs="24"
          :sm="24"
          :md="12"
          :lg="8"
          :xl="8"
        >
          <normal-form-item label="批次入账时间" prop="outOrderFundsConfig.batchNoList">
            <el-select v-model="form.outOrderFundsConfig.batchNoList" multiple placeholder="请选择批次入账时间">
              <el-option label="10时" value="10:00"></el-option>
              <el-option label="16时" value="16:00"></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="资金模式" prop="outOrderFundsConfig.businessModel">
            <el-select
              v-model="form.outOrderFundsConfig.businessModel"
              placeholder="请选择模式"
              style="width: 100%"
              @change="changeBusinessModel"
            >
              <el-option v-if="outFundsGateId === 'zb1'" label="充值模式" value="rechargeMode"></el-option>
              <el-option label="收单模式" value="acquiringMode"></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
      </el-row>
      <!-- <div class="dashed-divider"></div> -->
      <!-- 准入或者电子户未开通成功展示 -->
      <template v-if="propsSketchType !== 'A12' && !editDisabled && type !== 'detail'">
        <div class="dashed-divider"></div>
        <div class="prompt-message">
          <i class="el-icon-warning-outline" style="color: #0d6eff"></i>
          开通全域资金管理功能需要先开通专属账户，为商户存管交易结算资金，您需要提供一张实体卡开通专属账户。
        </div>
      </template>
      <el-row>
        <!-- 变更的时候才展示选择卡信息 -->
        <el-col
          v-if="propsSketchType !== 'A12' && type === 'edit' && !editDisabled"
          :xs="24"
          :sm="24"
          :md="12"
          :lg="8"
          :xl="8"
        >
          <normal-form-item label="选择卡信息" prop="selectCard">
            <el-select
              v-model="form.outOrderAcctCard.selectCard"
              placeholder="请选择银行卡"
              style="width: 100%"
              @change="settleCardChange"
            >
              <el-option
                v-for="item in cardList"
                :key="item.bankCode"
                :label="`${item.bankName}${item.cardNoMask}`"
                :value="item.bankCode"
              >
                <span style="float: left">
                  <div class="bank-card-container">
                    <img class="bank-icon" :src="item.bankLogoPic" />
                    <div class="bank-card-holder">{{ item.bankName }}</div>
                    <div class="bank-card-no-mask">{{ item.cardNoMask }}</div>
                  </div>
                </span>
              </el-option>
              <el-option label="新增一张卡" value="new"></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col v-if="propsSketchType !== 'A12'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item prop="outOrderAcctCard.cardType">
            <div slot="label" class="form-item-label">
              <div>
                <span class="normal-label-txt">账户类型</span>
                <el-tooltip
                  placement="top"
                  :offset="8"
                  popper-class="normal-tooltips"
                  effect="light"
                  :content="cardTypeToolTip"
                >
                  <span class="tooltips-icon"><svg-icon icon-class="question" /></span
                ></el-tooltip>
              </div>
              <el-checkbox v-if="showReuseFlag" v-model="reuseFlag" @change="assignCardForm()">复用卡信息</el-checkbox>
            </div>
            <el-select
              v-model="form.outOrderAcctCard.cardType"
              placeholder="请选择银行账户类型"
              :disabled="cardTypeDisabled"
              @change="changeCardType"
            >
              <el-option
                v-for="item in cardTypeList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
        <!-- 普通入驻只展示一个字段 -->
        <!-- 预设模式展示对公和对私两个字段 -->
        <el-col
          v-if="
            (propsSketchType === 'A12' || (propsSketchType !== 'A12' && form.outOrderAcctCard.cardType === '0')) &&
            !editDisabled
          "
          :xs="24"
          :sm="24"
          :md="12"
          :lg="8"
          :xl="8"
        >
          <normal-form-item label="对公专属账户开户费" prop="outOrderAcctOpenFees.publicFeeFixAmt">
            <el-input
              v-if="
                (propsSketchType === 'A12' || (propsSketchType !== 'A12' && form.outOrderAcctCard.cardType === '0')) &&
                !editDisabled
              "
              v-model="form.outOrderAcctOpenFees.publicFeeFixAmt"
              placeholder="请输入对公专属账户开户费"
              maxlength="10"
              @input="handleInput($event, 'outOrderAcctOpenFees.publicFeeFixAmt', 100000)"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <el-col
          v-if="
            (propsSketchType === 'A12' || (propsSketchType !== 'A12' && form.outOrderAcctCard.cardType === '1')) &&
            !editDisabled
          "
          :xs="24"
          :sm="24"
          :md="12"
          :lg="8"
          :xl="8"
        >
          <normal-form-item label="对私专属账户开户费" prop="outOrderAcctOpenFees.privateFeeFixAmt">
            <el-input
              v-if="
                (propsSketchType === 'A12' || (propsSketchType !== 'A12' && form.outOrderAcctCard.cardType === '1')) &&
                !editDisabled
              "
              v-model="form.outOrderAcctOpenFees.privateFeeFixAmt"
              placeholder="请输入对私专属账户开户费"
              maxlength="10"
              @input="handleInput($event, 'outOrderAcctOpenFees.privateFeeFixAmt', 100000)"
            >
              <span slot="suffix">元</span>
            </el-input>
          </normal-form-item>
        </el-col>
        <template v-if="propsSketchType !== 'A12'">
          <el-col v-if="!editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="账户名称" prop="outOrderAcctCard.cardName">
              <el-input
                v-if="!editDisabled"
                v-model="form.outOrderAcctCard.cardName"
                placeholder="请输入账户名称"
                :maxlength="64"
                show-word-limit
                :disabled="disabled || editDisabled || cardNameDisabled"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col v-if="!editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="账户号" prop="outOrderAcctCard.cardNo">
              <el-input
                v-if="!editDisabled"
                v-model.trim="form.outOrderAcctCard.cardNo"
                placeholder="请输入账户号"
                :maxlength="32"
                show-word-limit
                :disabled="disabled || editDisabled"
                oninput="value = value.replace(/\s+/g, '')"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col v-if="!editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="开户行名称" prop="outOrderAcctCard.bankCode">
              <el-select
                v-if="!editDisabled"
                v-model="form.outOrderAcctCard.bankCode"
                placeholder="请选择/搜索开户行名称"
                filterable
                :disabled="disabled || editDisabled"
                @change="selectBank"
              >
                <el-option v-for="item in bankList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col v-if="!editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="开户行省市" prop="outOrderAcctCard.areaData">
              <el-cascader
                v-if="!editDisabled && isShowAddressInfo"
                v-model="form.outOrderAcctCard.areaData"
                :props="areaProps"
                placeholder="请选择开户行省市"
                @change="cascaderChange"
              />
            </normal-form-item>
          </el-col>
          <el-col v-if="editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="专属账户银行名称" prop="outOrderAcctCard.cardName">
              <el-input
                v-if="editDisabled"
                v-model="accountName"
                placeholder="请输入专属账户银行名称"
                :maxlength="32"
                show-word-limit
                :disabled="disabled || editDisabled"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col v-if="editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="专属账户卡号" prop="outOrderAcctCard.cardNo">
              <el-input
                v-if="editDisabled"
                v-model="accountNoEnc"
                placeholder="请输入专属账户卡号"
                :maxlength="32"
                show-word-limit
                :disabled="disabled || editDisabled"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col v-if="editDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item label="专属账户户名" prop="outOrderAcctCard.bankCode">
              <el-input
                v-if="editDisabled"
                v-model="bankName"
                placeholder="请输入专属账户户名"
                :maxlength="32"
                show-word-limit
                :disabled="disabled || editDisabled"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col
            v-if="form.outOrderAcctCard.cardType === '0' && !editDisabled"
            :xs="24"
            :sm="24"
            :md="12"
            :lg="8"
            :xl="8"
          >
            <normal-form-item label="支行" prop="outOrderAcctCard.branchName">
              <el-select
                v-model="form.outOrderAcctCard.branchName"
                :loading="branchListLoading"
                placeholder="请选择开户支行"
                filterable
                @change="selectBranch"
              >
                <el-option
                  v-for="(branchInf, index) in branchList"
                  :key="index"
                  :label="branchInf.label"
                  :value="branchInf.value"
                />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col
            v-if="form.outOrderAcctCard.cardType === '0' && !editDisabled"
            :xs="24"
            :sm="24"
            :md="12"
            :lg="8"
            :xl="8"
          >
            <normal-form-item label="开户许可证核准号" prop="outOrderAcctCard.openLicenceNo">
              <el-input
                v-model="form.outOrderAcctCard.openLicenceNo"
                placeholder="请输入开户许可证核准号"
                maxlength="14"
                :disabled="disabled || editDisabled"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col
            v-if="form.outOrderAcctCard.cardType === '1' && !editDisabled"
            :xs="24"
            :sm="24"
            :md="12"
            :lg="8"
            :xl="8"
          >
            <normal-form-item label="银行卡绑定手机号" prop="outOrderAcctCard.mp">
              <el-input
                v-model="form.outOrderAcctCard.mp"
                placeholder="请输入绑定手机号"
                :maxlength="11"
                show-word-limit
              >
              </el-input>
            </normal-form-item>
          </el-col>
        </template>
      </el-row>
      <div v-if="propsSketchType !== 'A12'" class="dashed-divider"></div>
      <el-row
        v-if="
          type !== 'edit' ||
          (type === 'edit' &&
            baseInfo.otherPayConf.outOrderFundsFlag === 'Y' &&
            baseInfo.otherPayConf.outOrderFundsConfig.outOrderFundsStatus === 'F') ||
          (type === 'edit' && baseInfo.otherPayConf.outOrderFundsFlag !== 'Y')
        "
      >
        <!-- 对公 对私开户费如果没有或者0 则不显示 -->
        <template v-if="showOutFeeFlag">
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="开户费扣取标识" prop="outOrderAcctOpenFees.outFeeFlag">
              <el-select
                v-model="form.outOrderAcctOpenFees.outFeeFlag"
                :disabled="editDisabled"
                placeholder="请选择开户费扣取标识"
              >
                <el-option label="外扣" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="外扣客户号" prop="outOrderAcctOpenFees.outFeeHuifuid">
              <el-input
                v-model.trim="form.outOrderAcctOpenFees.outFeeHuifuid"
                :disabled="editDisabled"
                type="text"
                placeholder="请输入外扣客户号"
                :maxlength="18"
                show-word-limit
                @blur="outFeeHuifuIdBlurHandle()"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="外扣子账户号" prop="outOrderAcctOpenFees.outFeeAcctid">
              <el-select
                v-model="form.outOrderAcctOpenFees.outFeeAcctid"
                :disabled="editDisabled"
                placeholder="请选择外扣子账户号"
              >
                <el-option
                  v-for="outFeeAcctItem in outFeeHuifuIdList"
                  :key="outFeeAcctItem.acctId"
                  :label="`${outFeeAcctItem.acctName}-${outFeeAcctItem.acctId}`"
                  :value="outFeeAcctItem.acctId"
                ></el-option>
                <div slot="empty" class="empty">
                  <p>无法查到符合条件的子账户号，</p>
                  <p>请检查外扣ID是否正确</p>
                </div>
              </el-select>
            </el-form-item>
          </el-col>
        </template>
      </el-row>
      <el-row v-if="propsSketchType !== 'A12' && form.outOrderFundsConfig.businessModel === 'acquiringMode'">
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <normal-form-item
            label="商户与其他机构签署的收单协议或证明材料"
            prop="outOrderFundsConfig.fileF504"
            tooltip="支持文件上传，最大支持10M。"
          >
            <div class="upload-block">
              <normal-upload v-model="form.outOrderFundsConfig.fileF504" type="doc"></normal-upload>
            </div>
          </normal-form-item>
        </el-col>
      </el-row>
      <div class="dashed-divider"></div>
      <ServiceChargeBtn ref="serviceChargeBtn" :active-names="['全域资金管理配置']" />
    </el-form>
  </div>
</template>
<script>
// import { mapGetters, mapMutations } from 'vuex';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import merDefaultForm from '@/config/default-form/merchant';
import { corpInfo } from '@/api/bffcustmng/common';
import { queryBankList, queryBranchList } from '@/api/bankInfo.js';
import { queryAreaList } from '@/api/address.js';
import { queryBindBankList } from '@/api/bffcustmng/settle';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate.js';
import { queryAcctInfoList } from '@/api/bffcustmng/merchant.js';
import { EventBus, formatFeeRate } from '@/utils/comm';

export default {
  name: 'OutOrderFundsConfig',
  components: {
    ServiceChargeBtn,
  },
  props: {
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    businessInfo: {
      type: Object,
      default: () => ({}),
    },
    outOrderFundsConfigData: {
      type: Object,
      default: () => ({}),
    },
    outOrderAcctCardData: {
      type: Object,
      default: () => ({}),
    },
    outOrderAcctOpenFeesData: {
      type: Object,
      default: () => ({}),
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    huifuId: {
      type: String,
      default: '',
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    // 开关
    outOrderFundsFlag: {
      type: String,
      default: '',
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
    // 顶级渠道商详情
    topChannelInfo: {
      type: Object,
      default: () => ({}),
    },
    stepActive: {
      type: Number,
      default: 1,
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      type: '',
      bankList: [],
      cardList: [],
      cardTypeList: [
        { label: '对公', value: '0' },
        { label: '对私法人', value: '1' },
      ],
      indvBusiFlag: '', //公司类型 是否个体工商户 Y-是N-否
      checkLoading: false,
      branchList: [],
      bankName: '',
      accountNoEnc: '',
      accountName: '',
      branchListLoading: false,
      outFeeHuifuIdList: [],
      reuseFlag: false,
      showReuseFlag: false,
      cardNameDisabled: false,
      cardTypeDisabled: false,
      isShowAddressInfo: true,
      form: {
        outOrderFundsConfig: { ...merDefaultForm.otherPayConf.outOrderFundsConfig },
        outOrderAcctCard: { ...merDefaultForm.otherPayConf.outOrderAcctCard },
        outOrderAcctOpenFees: { ...merDefaultForm.otherPayConf.outOrderAcctOpenFees },
      },
      areaProps: {
        lazy: true,
        async lazyLoad(node, callBack) {
          const { level } = node;
          const params = { area_type: String(level) };
          // eslint-disable-next-line @fone/if-annotation
          if (level === 1) {
            params.parent_code = node.value;
          }
          const response = await queryAreaList({
            data: JSON.stringify(params),
          });
          const { result_list } = JSON.parse(response.data);
          const result = result_list.map(({ area_name: label, area_code: value }) => {
            return { label, value, leaf: level >= 1 ? true : false };
          });
          callBack(result);
        },
      },
      rules: {
        'outOrderFundsConfig.feeRate': [
          { required: true, message: '请填写全域支付手续费率', trigger: ['blur', 'change'] },
          { validator: validateFeeRate, trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              this.validFeeRate(null, value, callback);
            },
            trigger: ['blur', 'change'],
          },
        ],
        'outOrderFundsConfig.feeMinAmt': [
          { required: true, message: '请填写全域支付保底手续费', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              this.validFeeMinAmt(null, value, callback);
            },
            trigger: ['blur', 'change'],
          },
        ],
        'outOrderAcctOpenFees.privateFeeFixAmt': [
          { required: true, message: '请输入对私专属账户开户费', trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              this.validFeeFixAmt('privateFeeFixAmt', value, callback);
            },
            trigger: ['blur', 'change'],
          },
        ],
        'outOrderAcctOpenFees.publicFeeFixAmt': [
          { required: true, message: '请输入对公专属账户开户费', trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              this.validFeeFixAmt('publicFeeFixAmt', value, callback);
            },
            trigger: ['blur', 'change'],
          },
        ],
        'outOrderFundsConfig.batchNoList': [{ required: true, message: '请填写批次入账时间', trigger: 'blur' }],
        'outOrderFundsConfig.businessModel': [{ required: true, message: '请选择资金模式', trigger: 'blur' }],
        'outOrderAcctCard.cardType': [{ required: true, message: '请选择账户类型', trigger: 'change' }],
        'outOrderAcctCard.cardName': [{ required: true, message: '请设置专属账户户名', trigger: 'blur' }],
        'outOrderAcctCard.cardNo': [{ required: true, message: '请设置专属账户卡号', trigger: 'blur' }],
        'outOrderAcctCard.areaData': [{ required: true, message: '请选择开户行省市', trigger: 'change' }],
        'outOrderAcctCard.bankCode': [{ required: true, message: '请选择专属账户银行名称', trigger: 'change' }],
        'outOrderAcctCard.branchName': [{ required: true, message: '请选择支行', trigger: 'change' }],
        'outOrderAcctCard.openLicenceNo': [{ required: true, message: '请设置开户许可证核准号', trigger: 'blur' }],
        'outOrderAcctCard.mp': [{ required: true, message: '请设置银行卡绑定手机号', trigger: 'blur' }],
        'outOrderFundsConfig.platformMerId': [{ required: true, message: '请选择银行平台商账号', trigger: 'blur' }],
        'outOrderAcctOpenFees.outFeeFlag': [{ required: true, message: '请选择开户费扣取标识', trigger: 'blur' }],
        'outOrderAcctOpenFees.outFeeHuifuid': [{ required: true, message: '请输入外扣客户号', trigger: 'blur' }],
        'outOrderAcctOpenFees.outFeeAcctid': [{ required: true, message: '请选择外扣子账户号', trigger: 'blur' }],
        'outOrderFundsConfig.fileF504': [{ required: true, message: '请上传协议文件', trigger: 'blur' }],
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 显示开户费
    showOutFeeFlag() {
      // 对公卡
      if (this.form.outOrderAcctCard.cardType === '0') {
        return (
          this.form.outOrderAcctOpenFees.publicFeeFixAmt && Number(this.form.outOrderAcctOpenFees.publicFeeFixAmt) > 0
        );
      }
      return (
        this.form.outOrderAcctOpenFees.privateFeeFixAmt && Number(this.form.outOrderAcctOpenFees.privateFeeFixAmt) > 0
      );
    },

    /**
     * @description:
     * @return {*}
     */
    // eslint-disable-next-line vue/return-in-computed-property
    editDisabled() {
      // 商户变更状态下判断账户信息是否存在
      if (
        this.type === 'edit' &&
        this.baseInfo?.otherPayConf?.outOrderFundsFlag === 'Y' &&
        ['S', 'P'].includes(this.baseInfo?.otherPayConf?.outOrderFundsConfig?.outOrderFundsStatus) &&
        this.outOrderAcctCardData.cardName &&
        this.outOrderAcctCardData.cardNo
      ) {
        this.getCloudAcctInfo();
        return true;
      }
      return false;
    },
    // 银行通道
    outFundsGateId() {
      return this.topChannelInfo?.channelOutFundGateId || 'ht1';
    },
    // 账户类型提示信息
    cardTypeToolTip() {
      return this.outFundsGateId === 'zb1'
        ? '开通专属账户提供的实体卡的账户类型，企业商户需提供对公卡，如无对公卡的个体工商户可提供法人卡，小微商户需提供店主本人卡'
        : '企业商户需提供一张对公卡开通专属账户';
    },
    // 银行平台商账号列表
    channelOutFundConfigDTOs() {
      const { channelOutFundConfigDTOs, channelOutFundGateId } = this.topChannelInfo;
      // 众邦通道 银行平台商账号列表为空
      if (!channelOutFundConfigDTOs?.length && channelOutFundGateId === 'zb1') {
        this.$message.error('一级渠道商未配置银行平台商账号，请联系客户经理为一级渠道商配置!');
      }
      return channelOutFundConfigDTOs || [];
    },
  },
  watch: {
    outOrderFundsConfigData: {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          this.form.outOrderFundsConfig = Object.assign(this.form.outOrderFundsConfig, newValue);
          this.form.outOrderFundsConfig.batchNoList = this.form.outOrderFundsConfig.batchNo
            ? this.form.outOrderFundsConfig.batchNo.split(',')
            : [];
          // 变更
          if (this.$route.query.type === 'edit') {
            this.form.outOrderAcctOpenFees.outFeeFlag = newValue.outFeeFlag;
            this.form.outOrderAcctOpenFees.outFeeHuifuid = newValue.outFeeHuifuid;
            this.form.outOrderAcctOpenFees.outFeeAcctid = newValue.outFeeAcctid;
          }
          // this.form.outOrderFundsConfig.platformMerIdList = this.form.outOrderFundsConfig.platformMerId
          //   ? this.form.outOrderFundsConfig.platformMerId.split(',')
          //   : [];
          //
        }
      },
    },
    outOrderAcctCardData: {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue.bankCode) {
          this.form.outOrderAcctCard = Object.assign(this.form.outOrderAcctCard, newValue);
          this.form.outOrderAcctCard.areaData = [newValue?.provId, newValue?.areaId];
          const bankObj = this.cardList.find((item) => item.bankCode === this.form.outOrderAcctCard.bankCode);
          this.form.outOrderAcctCard.selectCard = bankObj ? { ...bankObj } : 'new';
          //开通成功 取云账户
          if (
            this.type === 'edit' &&
            this.baseInfo?.otherPayConf?.outOrderFundsFlag === 'Y' &&
            this.baseInfo?.otherPayConf?.outOrderFundsConfig?.outOrderFundsStatus !== 'F'
          ) {
            this.form.outOrderAcctCard.cardNo =
              this.baseInfo?.otherPayConf?.outOrderFundsConfig?.cloudAcctInfo?.accountNoEnc || '';
            this.form.outOrderAcctCard.cardName =
              this.baseInfo?.otherPayConf?.outOrderFundsConfig?.cloudAcctInfo?.accountName || '';
            this.form.outOrderAcctCard.bankCode =
              this.baseInfo?.otherPayConf?.outOrderFundsConfig?.cloudAcctInfo?.bankCode || '';
          }
        }
      },
    },
    outOrderAcctOpenFeesData: {
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          this.form.outOrderAcctOpenFees = Object.assign(this.form.outOrderAcctOpenFees, newValue);
          this.$set(this.form.outOrderAcctOpenFees, 'outFeeFlag', '1');
        }
      },
    },
    'form.outOrderFundsConfig.outOrderAutoAcctFlag': {
      // eslint-disable-next-line @fone/func-annotation
      handler(val) {
        //
        if (val === '0') {
          this.form.outOrderFundsConfig.batchAutoAcctFlag = '0';
          this.form.outOrderFundsConfig.batchNoList = [];
        }
      },
      deep: true,
      immediate: true,
    },
    'form.outOrderFundsConfig.batchAutoAcctFlag': {
      // eslint-disable-next-line @fone/func-annotation
      handler(val) {
        //
        if (val === '0') {
          this.form.outOrderFundsConfig.batchNoList = [];
        }
      },
      deep: true,
    },
    'form.outOrderAcctCard.areaData': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        this.getBranchList();
      },
      deep: true,
      immediate: true,
    },
    baseInfo: {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        this.handleCardCheck();
      },
      deep: true,
      immediate: true,
    },
    disabled: {
      // eslint-disable-next-line @fone/func-annotation
      handler(val) {
        // this.SET_OUT_ORDER_FUNDS_DISABLED(val);
        this.$hfStore.commit('config/SET_OUT_ORDER_FUNDS_DISABLED', onlineSceneFlag);
      },
      immediate: true,
    },
    form: {
      // eslint-disable-next-line @fone/func-annotation
      handler: function (newValue) {
        // 非同步时
        const syncDataResult = {
          name: 'outOrderFundsConfig',
          value: newValue,
        };
        // 业务配置修改时，则同步到权限数据模块
        EventBus.$emit('businessOtherPayHandle', syncDataResult);
      },
      deep: true,
      immediate: true,
    },
  },
  async mounted() {
    await this.getBankList();
    const { type } = this.$route.query;
    this.type = type;
    // 变更获取卡包信息
    if (this.type === 'edit' && !this.editDisabled) {
      await this.getCardList();
    }
    // 是否开通成功
    else if (this.type === 'edit' && this.editDisabled) {
      this.handleCheckReg();
    }
    // 准入
    if (this.type === 'create') {
      this.handleCheckReg();
    }
  },
  methods: {
    // ...mapMutations('config', ['SET_OUT_ORDER_FUNDS_DISABLED']),
    /**
     * @description:
     * @return {*}
     */
    handleCardCheck() {
      //小微商户时，账户类型和账户名称不可修改，账户类型默认对私法人，账户名称默认店主姓名，返显银行卡绑卡信息。
      if (this.baseInfo.custType === '2') {
        // 账户类型默认对私法人
        this.form.outOrderAcctCard.cardType = '1';
        // 店主同名卡
        this.form.outOrderAcctCard.cardName = this.baseInfo?.indvBaseInfo?.name || '';
        // 账户名称不可修改
        this.cardNameDisabled = true;
        //  账户类型不可修改
        this.cardTypeDisabled = true;
        // 展示复用卡信息   变更小微不展示复用卡信息
        this.showReuseFlag = this.$route.query.type === 'edit' ? false : true;
      } else {
        //  根据营业执照号查询当前公司类型
        if (this.baseInfo?.entBaseInfo?.licenseInfo?.licenseCode) {
          const orgCode = this.baseInfo.entBaseInfo.licenseInfo.licenseCode;
          //获取当前公司类型  indvBusiFlag 是否个体工商户 Y-是N-否
          corpInfo({ orgCode }).then((response) => {
            const { data } = response;
            this.indvBusiFlag = data.indvBusiFlag || '';
            //  商户变更判断卡包
            // if (this.type === 'edit') {
            //   this.getCardList();
            // }
            //准入判断规则
          });
        }
        //准入判断规则
        if (this.type === 'create') {
          this.handleCheckReg();
        }
      }
    },
    /**
     * @description: 根据企业类型判断显示隐藏以及数据赋值
     * @return {*}
     */
    handleCheckReg() {
      // 华通银行通道按非个体户处理
      if (this.outFundsGateId === 'ht1') {
        this.indvBusiFlag = '';
      }
      //公司类型为企业类的客户（个体工商户除外，以调用的realme校验公司类型为准），只能使用企业同名对公卡开电子户。
      // 公司类型为非个体户的企业商户，账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称；
      // this.indvBusiFlag 没有值按非个体户处理
      if (this.baseInfo.custType === '1' && this.indvBusiFlag !== 'Y') {
        // 直接赋值商户注册名称
        this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
        // 账户类型默认对公
        this.form.outOrderAcctCard.cardType = '0';
        // 账户名称不可修改
        this.cardNameDisabled = true;
        // 账户类型不可修改
        this.cardTypeDisabled = true;
        // 获取当前银行卡绑定信息
        this.$emit('getCardData');
        //银行卡绑卡有填对公卡，则展示“复用卡信息”
        if (this.businessInfo?.cardInfo?.cardType === '0') {
          this.showReuseFlag = true;
        }
      }
      // 个体户时，如银行卡绑卡有填对公卡，则账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称。
      else if (this.baseInfo.custType === '1' && this.indvBusiFlag === 'Y') {
        // 获取当前银行卡绑定信息
        this.$emit('getCardData');
        //当前银行卡绑定为对公
        if (this.businessInfo?.cardInfo?.cardType === '0') {
          // 展示复用卡信息
          this.showReuseFlag = true;
          // 账户名称不可修改
          this.cardNameDisabled = true;
          //  账户类型不可修改
          this.cardTypeDisabled = true;
          //账户类型默认对公
          this.form.outOrderAcctCard.cardType = '0';
          // 直接赋值商户注册名称
          this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
        } // 个体户时，如银行卡绑卡未填或填的是非对公卡，则账户类型可选对公、对私法人，如填写的是对私法人卡，则返显卡信息，
        else if (this.businessInfo?.cardInfo?.cardType !== '0') {
          // 账户名称不可修改
          this.cardNameDisabled = true;
          // 账户类型不可修改
          this.cardTypeDisabled = false;
          // 直接赋值法人姓名
          this.form.outOrderAcctCard.cardName = this.baseInfo.entBaseInfo.legalCertInfo.legalName || '';

          // 第二步再弹出来信息
          if (this.stepActive === 2 && this.form.outOrderAcctCard.cardType !== '1') {
            this.changeCardType('1');
          }
          //账户类型默认对私法人
          this.form.outOrderAcctCard.cardType = '1';
          // 选择对私法人卡时 可展示 复用卡信息
          this.showReuseFlag = this.businessInfo?.cardInfo?.cardType === '1' ? true : false;
        }
      }
      // 小微商户
      else if (this.baseInfo.custType === '2') {
        this.form.outOrderAcctCard.cardName = this.baseInfo?.indvBaseInfo?.name || '';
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
    /**
     * @description:
     * @param {*} e
     * @return {*}
     */
    getPlatformMerId() {
      this.$forceUpdate();
    },
    /**
     * @description:
     * @return {*}
     */
    assignCardForm() {
      //取消复用
      if (!this.reuseFlag) {
        this.cardNameDisabled = false;
        this.resetCardData();
        this.handleCheckReg();
        return;
      }
      this.$emit('getCardData');
      // 准入看绑卡，变更的新开功能看卡包
      const { cardInfo } = this.businessInfo;
      // const { businessInfo } = this.baseInfo.entBaseInfo;
      // 个体户时，如银行卡绑卡有填对公卡，则账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称。
      if (this.baseInfo.custType === '1' && this.indvBusiFlag === 'Y' && cardInfo && cardInfo?.cardType === '0') {
        // 直接赋值商户注册名称
        this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
        this.form.outOrderAcctCard.cardType = '0';
        // 账户名称不可修改
        this.cardNameDisabled = true;
        //账户类型不可修改
        this.cardTypeDisabled = true;
      }
      //  && !this.form.outOrderAcctCard.cardNo
      // 绑定银行卡信息存在  并且当前全域资金未配置卡信息时 默认回填绑定银行卡信息
      if (cardInfo && cardInfo?.cardType !== '2') {
        this.checkLoading = true;
        const {
          openLicenceNo,
          areaId,
          provId,
          bankCode,
          bankName,
          branchCode,
          branchName,
          cardName,
          cardNo,
          cardType,
          mp,
        } = cardInfo;
        this.$nextTick(() => {
          this.form.outOrderAcctCard.areaData = [provId, areaId];
          this.form.outOrderAcctCard.areaId = areaId;
          this.form.outOrderAcctCard.provId = provId;
          this.form.outOrderAcctCard.bankCode = bankCode;
          this.form.outOrderAcctCard.bankName = bankName;
          this.form.outOrderAcctCard.branchCode = branchCode;
          this.form.outOrderAcctCard.branchName = branchName;
          this.form.outOrderAcctCard.cardName = cardName;
          this.form.outOrderAcctCard.cardNo = cardNo;
          this.form.outOrderAcctCard.cardType = cardType || '0';
          this.form.outOrderAcctCard.mp = mp;
          this.form.outOrderAcctCard.openLicenceNo = openLicenceNo;
          this.isShowAddressInfo = false;
          // 这里搞个定时器重新载入一下组件就可以触发组件拉取数据
          setTimeout(() => {
            this.isShowAddressInfo = true;
            this.checkLoading = false;
          }, 0);
        });
      }
    },
    // 获取卡列表
    getCardList() {
      // 新入驻没有huifuid 不调接口
      if (this.huifuId && this.productId) {
        queryBindBankList({
          huifuId: this.huifuId,
          productId: this.productId,
        }).then((res) => {
          let dataArr = [];
          // resultList有值 只展示对公和对私法人的卡
          if (res.data?.resultList?.length) {
            dataArr = res.data?.resultList?.filter((item) => {
              return item.cardType === '0' || item.cardType === '1';
            });
          }
          const arr0 = dataArr?.filter((item) => {
            return item.cardType === '0';
          });
          const arr1 = dataArr?.filter((item) => {
            return item.cardType === '1';
          });
          // 华通银行通道按非个体户处理
          if (this.outFundsGateId === 'ht1') {
            this.indvBusiFlag = '';
          }
          // 企业商户-个体工商户有对公卡或者非个体工商户
          const flag =
            this.baseInfo.custType === '1' &&
            ((this.indvBusiFlag === 'Y' && arr0.length > 0) || this.indvBusiFlag !== 'Y');
          // 企业商户时 个体工商户有对公卡或者非个体工商户
          if (flag) {
            // 个体工商户开全域资金功能时，卡包有对公卡，只能使用对公卡开电子户，没有对公卡时，只能使用对私法人卡开电子户，且法人证件只能是身份证
            this.cardList = [...arr0];
            this.form.outOrderAcctCard.cardType = '0';
            // 账户类型不可修改
            this.cardTypeDisabled = true;
            // 直接赋值商户注册名称
            this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
            // 账户名称不可修改
            this.cardNameDisabled = true;
          }
          // 没有对公卡 选择对私法人
          else {
            this.cardList = [...arr1];
          }
        });
      }
    },
    // 获取银行列表
    async getBankList() {
      const response = await queryBankList({
        data: JSON.stringify({}),
      });
      const { result_list } = JSON.parse(response.data);
      // 返回的是数组且长度大于0
      if (result_list?.length) {
        this.bankList = result_list.map(({ bank_name: label, bank_code: value }) => ({ label, value }));
      }
    },
    //
    getCloudAcctInfo() {
      this.bankList.forEach((item) => {
        // 判断银行value
        if (item.value === this.baseInfo?.otherPayConf?.outOrderFundsConfig?.cloudAcctInfo?.bankCode) {
          this.bankName = item.label;
        }
      });
      this.accountNoEnc = this.baseInfo?.otherPayConf?.outOrderFundsConfig?.cloudAcctInfo?.accountNoEnc || '';
      this.accountName = this.baseInfo?.otherPayConf?.outOrderFundsConfig?.cloudAcctInfo?.accountName || '';
    },
    /**
     * 获取支行
     */
    getBranchList() {
      const { areaData, bankCode } = this.form.outOrderAcctCard;
      // 判断银行开户地区长度
      if (!areaData || areaData.length !== 2 || !bankCode) {
        return;
      }
      this.branchListLoading = true;
      this.branchList = [];
      queryBranchList({
        data: JSON.stringify({
          prov_code: areaData[0],
          city_code: areaData[1],
          bank_code: bankCode,
        }),
      }).then((response) => {
        this.branchListLoading = false;
        const { result_list } = JSON.parse(response.data);
        // 返回的是数组且长度大于0
        if (result_list && Array.isArray(result_list) && result_list.length) {
          this.branchList = result_list.map(({ branch_name: label, branch_code: value }) => ({ label, value }));
        }
      });
    },
    /**
     * @description:
     * @param {*} val
     * @return {*}
     */
    settleCardChange(val) {
      // cardType 结算卡类型 0对公 1对私法人 2对私非法人
      // legalCertType 00 身份证  01护照  11港澳台通行证  07其他
      if (val && val !== 'new') {
        const bankObj = this.cardList.find((item) => item.bankCode === val);
        const { areaId, bankCode, bankName, branchCode, branchName, cardName, cardNo, cardType, mp, provId } = bankObj;
        const { entBaseInfo } = this.channelDetail;
        // 对私法人账户的证件类型只支持身份证；对私法人证件类型为非身份证情况，选择卡需在选择对私法人卡时提示，新增一张卡需在选择账户类型为对私法人时提示，5s提示文案：对私法人账户不允许使用非身份证的法人证件，您需将法人证件类型修改为身份证或使用对公账户。
        if (cardType === 1 && entBaseInfo.legalCertInfo.legalCertType !== '00') {
          this.$message.error(
            '对私法人账户不允许使用非身份证的法人证件，您需将法人证件类型修改为身份证或使用对公账户!',
          );
          this.resetCardData();
          this.handleCheckReg();
        } else {
          this.form.outOrderAcctCard.areaData = [provId, areaId];
          this.form.outOrderAcctCard.areaId = areaId;
          this.form.outOrderAcctCard.provId = provId;
          this.form.outOrderAcctCard.bankCode = bankCode;
          this.form.outOrderAcctCard.bankName = bankName;
          this.form.outOrderAcctCard.branchCode = branchCode;
          this.form.outOrderAcctCard.branchName = branchName;
          this.form.outOrderAcctCard.cardName = cardName;
          this.form.outOrderAcctCard.cardNo = cardNo;
          this.form.outOrderAcctCard.cardType = cardType;
          this.form.outOrderAcctCard.mp = mp;
          this.isShowAddressInfo = false;
          // 这里搞个定时器重新载入一下组件就可以触发组件拉取数据
          setTimeout(() => {
            this.isShowAddressInfo = true;
          }, 0);
        }
      }
      // 新增一张卡 字段重置
      else if (val === 'new') {
        this.resetCardData();
        this.handleCheckReg();
      }
    },
    /**
     * @description: 重置银行卡信息
     * @return {*}
     */
    resetCardData() {
      this.form.outOrderAcctCard.areaData = [];
      this.form.outOrderAcctCard.areaId = '';
      this.form.outOrderAcctCard.provId = '';
      this.form.outOrderAcctCard.bankCode = '';
      this.form.outOrderAcctCard.bankName = '';
      this.form.outOrderAcctCard.branchCode = '';
      this.form.outOrderAcctCard.branchName = '';
      this.form.outOrderAcctCard.cardName = '';
      this.form.outOrderAcctCard.cardNo = '';
      this.form.outOrderAcctCard.mp = '';
      this.form.outOrderAcctCard.openLicenceNo = '';
      // 清空开户费数据
      this.form.outOrderAcctOpenFees.publicFeeFixAmt = '';
      this.form.outOrderAcctOpenFees.privateFeeFixAmt = '';
      this.$nextTick(() => {
        this.$refs.outOrderFundsConfigRef.clearValidate();
      });
    },
    /**
     * @description:
     * @param {*} val
     * @return {*}
     */
    changeCardType(val) {
      this.resetCardData();
      const { entBaseInfo } = this.baseInfo;
      //对私法人账户不允许使用非身份证的法人证件
      if (
        val === '1' &&
        entBaseInfo?.legalCertInfo?.legalCertType &&
        entBaseInfo?.legalCertInfo?.legalCertType !== '00'
      ) {
        this.$message.error('对私法人账户不允许使用非身份证的法人证件，您需将法人证件类型修改为身份证或使用对公账户!');
        this.form.outOrderAcctCard.cardType = '0';
      }
      //开对私法人电子户时，校验卡信息必填【账户名称、账户号、开户行名称、开户行省市、银行卡绑定手机号】，账户名称不可修改，取法人姓名，M做同人校验。
      else if (
        val === '1' &&
        entBaseInfo?.legalCertInfo?.legalCertType &&
        entBaseInfo?.legalCertInfo?.legalCertType === '00'
      ) {
        this.form.outOrderAcctCard.cardType = val;
        // 取法人姓名
        this.form.outOrderAcctCard.cardName = entBaseInfo.legalCertInfo.legalName;
      }
      // 开对公电子户时，校验卡信息必填【账户名称、账户号、开户行名称、开户行省市、支行、开户许可证核准号】，且账户名称不可修改，必须与商户注册名称相同。
      else if (val === '0') {
        this.form.outOrderAcctCard.cardType = val;
        // 取商户注册名称
        this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
        // 账户名称不可修改
        this.cardNameDisabled = true;
      }
    },
    /**
     * 银行名称
     * @params {String} val 选择的银行code
     */
    selectBank(val) {
      this.branchList = [];
      this.form.outOrderAcctCard.branchName = '';
      this.form.outOrderAcctCard.branchCode = '';
      this.form.outOrderAcctCard.bankCode = val;
      this.bankList.forEach((item) => {
        // 判断银行value
        if (item.value === val) {
          this.form.outOrderAcctCard.bankName = item.label;
        }
      });
    },
    /**
     * 银行开户地区
     * @params {Array} val 省市
     */
    cascaderChange(val) {
      this.branchList = [];
      this.form.outOrderAcctCard.provId = val[0];
      this.form.outOrderAcctCard.areaId = val[1];
      this.form.outOrderAcctCard.branchName = '';
      this.form.outOrderAcctCard.branchCode = '';
    },
    /**
     * 选择支行
     * @params {String} 支行code
     */
    selectBranch(val) {
      this.form.outOrderAcctCard.branchName = val;
      this.branchList.forEach((item) => {
        // 判断支行value
        if (item.value === val) {
          this.form.outOrderAcctCard.branchCode = item.value;
          this.form.outOrderAcctCard.branchName = item.label;
        }
      });
    },
    /**
     * 开户费金额校验
     * @param {string} value
     * @param {string} feeRate
     */
    validFeeFixAmt(type, value, callback) {
      const busiType = type === 'publicFeeFixAmt' ? 'F103' : 'F104';
      const { fixAmt } = this.getFeeRate(busiType);
      const typeStr = type === 'publicFeeFixAmt' ? '对公专属账户开户费' : '对私专属账户开户费';
      let validMsg = typeStr + '不能低于底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = typeStr + '不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = typeStr + '不能低于商户业务价格' + fixAmt + '元';
      }
      //不允许开户费低签，且商户输入的开户费低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < Number(fixAmt)) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    /**
     * @description: 保底手续费底价校验
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @return {*}
     */
    validFeeMinAmt(rule, value, callback) {
      // 根据是否开通批次判断
      const busiType = this.form.outOrderFundsConfig.batchAutoAcctFlag === '0' ? 'F101' : 'F102';
      const { floorAmt } = this.getFeeRate(busiType);
      let validMsg = '保底手续费不能低于底价' + floorAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '保底手续费不能低于上级配置价格' + floorAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '保底手续费不能低于商户业务价格' + floorAmt + '元';
      }
      //不允许保底手续费低签，且商户输入的保底手续费低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < Number(floorAmt)) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    /**
     * @description: 手续费率底价校验
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @return {*}
     */
    validFeeRate(rule, value, callback) {
      // 根据是否开通批次判断
      const busiType = this.form.outOrderFundsConfig.batchAutoAcctFlag === '0' ? 'F101' : 'F102';
      const { rate } = this.getFeeRate(busiType);
      let validMsg = '手续费率不能低于底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '手续费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '手续费率不能低于商户业务价格' + rate + '%';
      }
      //不允许手续费率低签，且商户输入的手续费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < Number(rate)) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(busiType) {
      //F103-全域资金开户手续费（企业电子账户），F104-全域资金开户手续费（个人电子账户）
      // F101-全域资金管理单笔入账底价 F102-全域资金管理批次入账底价
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === busiType);
      const { rate = '', fixAmt = '', floorAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt, floorAmt };
    },
    // 校验表单
    validateForm() {
      // 不许编辑状态 表单不校验
      if (this.disabled) {
        return true;
      }
      let flag = false;
      this.$refs.outOrderFundsConfigRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    /**
     * 获取ref数据
     * @param {string} ref ref值
     */
    getRef(ref) {
      return Array.isArray(this.$refs[ref]) ? this.$refs[ref]?.[0] : this.$refs[ref];
    },

    // 获取全域资金数据
    getFormData() {
      this.form.outOrderFundsConfig.batchNo = JSON.parse(
        JSON.stringify(this.form.outOrderFundsConfig.batchNoList),
      ).join(','); // 组装批次入账时间
      // this.form.outOrderFundsConfig.platformMerId = JSON.parse(
      //   JSON.stringify(this.form.outOrderFundsConfig.platformMerIdList),
      // ).join(','); // 组装平台商户账户
      // 设置全域资金银行通道
      this.form.outOrderFundsConfig.outFundsGateId = this.outFundsGateId;
      return {
        outOrderAcctCard: { ...this.form.outOrderAcctCard },
        outOrderFundsConfig: { ...this.form.outOrderFundsConfig },
        outOrderAcctOpenFees: { ...this.form.outOrderAcctOpenFees },
      };
    },
    /**
     * @Description: item
     * @param {*} item
     * @return {*}
     */
    outFeeHuifuIdBlurHandle() {
      //
      if (this.form.outOrderAcctOpenFees.outFeeHuifuid) {
        const params = {
          nature: '2',
          huifuId: this.form.outOrderAcctOpenFees.outFeeHuifuid,
          productId: this.productId,
        };
        queryAcctInfoList(params).then((res) => {
          //
          if (res.data.acctList?.length) {
            const outFeeHuifuIdList = res.data.acctList.map((ele) => ({
              acctName: ele.acctName,
              acctId: ele.acctId,
            }));
            this.$set(this, 'outFeeHuifuIdList', outFeeHuifuIdList);
          }
        });
      }
    },
    /**
     * 更新绑定银行卡信息
     * @param {*} e
     * @return {*}
     */
    updateCardType(e) {
      //公司类型为个体户的企业商户，账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称；
      if (this.baseInfo.custType === '1') {
        // 绑定银行卡信息为对公时 或者通道为华通
        if (e === '0') {
          // 直接赋值商户注册名称
          this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
          // 账户类型默认对公
          this.form.outOrderAcctCard.cardType = '0';
          // 账户名称不可修改
          this.cardNameDisabled = true;
          //账户类型不可修改
          this.cardTypeDisabled = true;
          // 是否展示复用卡信息
          this.showReuseFlag = true;
        }
        // 个体户 只能对私法人开卡  不展示复用卡信息
        else if (e !== '0') {
          // 个体户
          if (this.indvBusiFlag === 'Y') {
            //账户类型默认对私法人
            // this.form.outOrderAcctCard.cardType = '1';
            // 对私法人卡
            if (e === '1') {
              // 直接赋值商户注册名称
              this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.legalCertInfo?.legalName || '';
              // 账户名称不可修改
              this.cardNameDisabled = true;
              //账户类型不可修改
              this.cardTypeDisabled = false;
              // 不展示复用卡信息
              this.showReuseFlag = true;
            }
            // 对私非法人
            if (e === '2') {
              // 账户名称不可修改
              this.cardNameDisabled = false;
              //账户类型不可修改
              this.cardTypeDisabled = false;
              // 不展示复用卡信息
              this.showReuseFlag = false;
            }
          } else {
            // 账户类型默认对公
            this.form.outOrderAcctCard.cardType = '0';
            // 直接赋值商户注册名称
            this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
            // 账户名称不可修改
            this.cardNameDisabled = true;
            //账户类型不可修改
            this.cardTypeDisabled = true;
            // 不展示复用卡信息
            this.showReuseFlag = false;
          }
        }
        // 华通 非对公卡 不显示复用卡信息
        if (this.outFundsGateId === 'ht1') {
          this.form.outOrderAcctCard.cardName = this.baseInfo?.entBaseInfo?.licenseInfo?.regName || '';
          // 账户类型默认对公
          this.form.outOrderAcctCard.cardType = '0';
          // 账户名称不可修改
          this.cardNameDisabled = true;
          //账户类型不可修改
          this.cardTypeDisabled = true;
          // 不展示复用卡信息
          this.showReuseFlag = e === '0' ? true : false;
        }
      }
    },
    /**
     * @description: 更新资金模式
     * @return {*}
     */
    changeBusinessModel(e) {
      this.$set(this.form.outOrderFundsConfig, 'businessModel', e);
      this.$forceUpdate();
    },
  },
};
</script>
<style lang="scss" scoped>
.auto_acct_tip {
  color: red;
}

.acct_link {
  margin-left: 10px;
  color: rgb(0, 170, 255);
}

.custom_margin {
  margin-top: 20px;
  margin-bottom: 20px;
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

.upload-block {
  width: 130px;
  margin-top: 10px;
  margin-left: 10px;
}

.prompt-message {
  height: 40px;
  padding-left: 10px;
  margin-bottom: 15px;
  background: #e8f3ffff;
  border-radius: 4px;
  color: #1d2129ff;
  font-size: 14px;
  font-weight: 400;
  line-height: 40px;
  opacity: 1;
  text-align: left;
}

.form-item-label {
  display: flex;
  width: 100%;
  justify-content: space-between;
}

.form-item-label .normal-label-txt::before {
  margin-right: 4px;
  color: #f53f3f;
  content: '*';
}

.tooltips-icon {
  position: relative;
  z-index: 100;
  margin-left: 5px;
  font-size: 14px;
}

.empty {
  padding: 5px;
  font-size: 12px;
  line-height: 16px;
}

::v-deep.el-row {
  display: flex;
  flex-wrap: wrap;
}
</style>
