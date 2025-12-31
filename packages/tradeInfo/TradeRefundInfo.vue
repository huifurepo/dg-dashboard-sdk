<template>
  <div style="margin-top: -30px">
    <el-form v-if="special_flag">
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <h3 style="display: block; height: 100px; margin-top: 100px; text-align: center">暂无数据</h3>
        </el-col>
      </el-row>
    </el-form>
    <el-form v-else class="cost-info-area" label-suffix="：" label-position="left">
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <h3>交易信息</h3>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户号">
            <span class="val-class">{{ handleVal(refund_info.huifu_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户名称">
            <span class="val-class">{{ handleVal(refund_info.mer_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户简称">
            <span class="val-class">{{ handleVal(refund_info.mer_short_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="总部商户号">
            <el-tooltip
              v-if="!handleVal(refund_info.chains_id)"
              class="tooltip-info"
              content="商户无对应总部展示为空"
              placement="top"
            >
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ handleVal(refund_info.chains_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="false" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="总部商户名称">
            <el-tooltip
              v-if="!handleVal(refund_info.chains_name)"
              class="tooltip-info"
              content="商户无对应总部展示为空"
              placement="top"
            >
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ handleVal(refund_info.chains_name) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>订单信息</h3>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户退款订单号">
            <span class="val-class">{{ handleVal(refund_info.mer_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="通道退款订单号">
            <span class="val-class">{{ handleVal(refund_info.ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="checkTransFlag(refund_info.trans_type)" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="原交易订单号">
            <span class="val-class">{{ handleVal(refund_info.org_mer_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-else :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="原交易订单号">
            <span class="val-class">{{ handleVal(refund_info.org_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xl="8">
          <el-form-item label="外部交易流水号">
            <span class="val-class">{{ handleVal(refund_info.req_seq_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="16" :md="16" :lg="16" :xl="16">
          <el-form-item label="全局退款流水号">
            <span class="val-class">{{ handleVal(refund_info.hf_seq_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易时间">
            <span class="val-class">{{ handleVal(refund_info.create_time) }}</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">具体退款资金到账时效以银行为准，一般为5-7工作日，请注意关注到账情况</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="16" :md="16" :lg="16" :xl="16">
          <el-form-item label="原全局流水号">
            <span class="val-class">{{ handleVal(refund_info.org_hf_seq_id) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>支付信息</h3>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易类型">
            <span class="val-class">{{ formatTransType(handleVal(refund_info.trans_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="支付方式" v-if="refund_info.trans_type === 'ACCT_PAYMENT'">
            <span class="val-class">{{ formatPayType(handleVal(refund_info.trans_type), '') }}</span>
          </el-form-item>
          <el-form-item v-else label="支付方式">
            <span class="val-class">{{
              formatPayType(handleVal(refund_info.pay_type), handleVal(refund_info.console_pay_type))
            }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易状态">
            <span v-if="handleVal(refund_info.trans_stat) === 'P'" class="val-class" style="color: #faad14">{{
              formatTransStat(handleVal(refund_info.trans_stat))
            }}</span>
            <span v-if="handleVal(refund_info.trans_stat) === 'S'" class="val-class" style="color: #6ccc3c">{{
              formatTransStat(handleVal(refund_info.trans_stat))
            }}</span>
            <span v-if="handleVal(refund_info.trans_stat) === 'F'" class="val-class" style="color: #ff6769">{{
              formatTransStat(handleVal(refund_info.trans_stat))
            }}</span>
            <span v-if="handleVal(refund_info.trans_stat) === 'C'" class="val-class" style="color: #aae81a">{{
              formatTransStat(handleVal(refund_info.trans_stat))
            }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="退款金额(元)">
            <span class="val-class">{{ formatNum(handleVal(refund_info.ord_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="应退手续费(元)">
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">
                退款应退手续费(元)：反向（退款）交易订单手续费金额-反向（消费）补贴手续费金额。注：1 仅包含交易手续费，2
                若为后收或外扣，则手续费为0
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ formatNum(handleVal(refund_info.fee_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商家实际退款金额(元)">
            <span class="val-class">{{ formatNum(handleVal(refund_info.actual_ref_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="买家实收金额(元)">
            <span class="val-class">{{ formatNum(handleVal(refund_info.ord_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="可退款金额(元)">
            <span class="val-class">{{ formatNum(handleVal(refund_info.ref_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="终端类型">
            <span class="val-class">{{ handleVal(refund_info.device_type_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="终端号(终端别名)">
            <span class="val-class"
              >{{ handleVal(refund_info.devs_id)
              }}{{ `${propsInfoQueryCondition.deviceName ? '(' + propsInfoQueryCondition.deviceName + ')' : ''}` }}
            </span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="卡类型">
            <span class="val-class">{{ formatDcType(handleVal(refund_info.dc_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="refund_info.trans_stat === 'F'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="结果描述">
            <span class="val-class" style="color: red; font-weight: 700">
              {{ formatErrMsg(refund_info.bank_resp_desc, refund_info.cash_resp_desc) }}
            </span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商品描述">
            <span class="val-class">{{ handleVal(refund_info.goods_desc) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="备注">
            <span class="val-class">{{ handleVal(refund_info.remark) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费收费方式">
            <span class="val-class">{{ formatFeeFlag(handleVal(refund_info.fee_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费扣款商户号" v-if="isShowFeeFz()">
            <span class="val-class">{{ handleVal(refund_info.fee_huifu_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费扣款账户号" v-if="isShowFeeFz()">
            <span class="val-class">{{ handleVal(refund_info.fee_acct_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费扣款商户名称" v-if="isShowFeeFz()">
            <span class="val-class">{{ handleVal(refund_info.fee_mer_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="POS凭证号">
            <span class="val-class">{{ handleVal(refund_info.posp_seq_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="支付卡号">
            <span class="val-class">{{ handleVal(refund_info.pay_card_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="银行活动手续费补贴">
            <span class="val-class">{{ formatSubsidyFlag(handleVal(refund_info.is_subsidy)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费收取类型">
            <span class="val-class">{{ formatFeeRecType(handleVal(refund_info.fee_rec_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易场景">
            <span class="val-class">{{ wxTradeSceneMap[refund_info.wx_trade_scene] || '' }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否分账">
            <span class="val-class">{{
              showDiv(getDivStatus(refund_info.is_delay_acct, refund_info.is_acct_div))
            }}</span>
            <span v-if="isShowDiv(getDivStatus(refund_info.is_delay_acct, refund_info.is_acct_div))" class="val-class">
              &nbsp;&nbsp;&nbsp;&nbsp;
              <a class="divide-a" @click="divideAccountInfoHandle(refund_info)">分账详情</a>
            </span>
          </el-form-item>
        </el-col>
        <!-- <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="云闪付付款" v-if="refund_info.pay_type == '102'">
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">
                微信与云闪付支持互联互通，在微信内付款选择云闪付，跳转云闪付完成的交易              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class" v-if="refund_info.bank_type == 'UPQUICKPAS'">是</span>
            <span class="val-class" v-else>否</span>
          </el-form-item>
        </el-col> -->
        <el-col v-if="refund_info.trans_type === 'ACCT_PAYMENT'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否开通灵工模式">
            <span class="val-class">{{ formatHycflag(handleVal(refund_info.transaction_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col
          v-if="isShowHz(refund_info.trans_type, refund_info.transaction_flag)"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
        >
          <el-form-item label="合作平台">
            <span class="val-class">{{ formatHZType(handleVal(refund_info.transaction_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="资金管控标识">
            <span class="val-class">{{ formatFundFreezeStat(handleVal(refund_info.fund_freeze_stat)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="获取付款码方式">
            <span class="val-class">{{ refund_info.auth_code_type }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="付款人标识">
            <span class="val-class">{{ refund_info.user_id }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="卡组织" v-if="refund_info.console_pay_type == '01'">
            <span class="val-class">{{ formatCardChannelType(handleVal(refund_info.card_channel_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="卡标识" v-if="refund_info.console_pay_type == '01'">
            <span class="val-class">{{ formatCardSign(handleVal(refund_info.card_sign)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否垫资退款">
            <span class="val-class">{{ refund_info.is_loan_refund === 'Y' ? '是' : '否' }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="垫资承担方">
            <span class="val-class">{{ handleVal(refund_info.loan_contractor_huifu_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="垫资账户">
            <span class="val-class">{{ handleVal(refund_info.loan_acct_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易来源">
            <span class="val-class">{{ formatRequestSource(handleVal(refund_info.request_source)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否退还手续费">
            <span class="val-class">{{ formatIsRefundFee(refund_info.is_refund_fee) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="showOutInJudge">
        <el-col v-bind="$customizedColGrids(24)">
          <el-divider content-position="center" />
          <h3>原交易出金商户</h3>
        </el-col>
        <el-col :xl="8">
          <el-form-item label="出金方商户号">
            <span class="val-class">{{ handleVal(out_merchants.out_huifu_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xl="8">
          <el-form-item label="出金方商户名称">
            <span class="val-class">{{ handleVal(out_merchants.huifu_name) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="isShowDivList()">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>分账信息</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="table_data" style="width: 100%" highlight-current-row fit loading>
            <el-table-column prop="split_huifu_id" label="分账退款方商户号" show-overflow-tooltip />
            <el-table-column prop="split_huifu_name" label="分账退款方商户名" show-overflow-tooltip />
            <el-table-column prop="split_acct_id" label="分账退款方账户号" show-overflow-tooltip />
            <el-table-column :formatter="formatDivAmt" prop="div_amt" label="分账金额(元)" show-overflow-tooltip />
            <el-table-column prop="sub_account_time" label="分账时间" show-overflow-tooltip />
          </el-table>
        </el-col>
      </el-row>
      <el-row v-if="!isShowFeeFz() && showShareTable">
        <el-col v-bind="$customizedColGrids(24)">
          <el-divider content-position="center" />
          <h3>手续费信息</h3>
        </el-col>
        <el-col v-bind="$customizedColGrids(24)">
          <el-table :data="transFee_data" style="width: 100%" highlight-current-row fit loading>
            <el-table-column prop="trans_fee_huifu_id" label="手续费承担方商户号" show-overflow-tooltip />
            <el-table-column prop="huifu_name" label="手续费承担方商户名称" show-overflow-tooltip />
            <el-table-column prop="trans_fee_acct_id" label="手续费承担账户号" show-overflow-tooltip />
            <el-table-column
              :formatter="formatDivAmt1"
              prop="trans_fee_amt"
              label="手续费金额(元)"
              show-overflow-tooltip
            />
          </el-table>
        </el-col>
      </el-row>
      <!-- 补贴支付 -->
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <h3>补贴支付</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="refund_info.combinedpay_data_dtos" style="width: 100%" highlight-current-row fit loading>
            <el-table-column prop="huifu_id" label="商户号/机构号" show-overflow-tooltip />
            <el-table-column prop="acct_id" label="账户号" show-overflow-tooltip />
            <el-table-column prop="user_type" label="用户类型" :formatter="formatUserType" show-overflow-tooltip />
            <el-table-column prop="amount" label="金额" show-overflow-tooltip />
          </el-table>
        </el-col>
      </el-row>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <h3>补贴手续费承担信息</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="refund_info.combinedpay_fee_data_dtos" style="width: 100%" highlight-current-row fit loading>
            <el-table-column prop="fee_huifu_id" label="商户号/机构号" show-overflow-tooltip />
            <el-table-column prop="fee_acct_id" label="账户号" show-overflow-tooltip />
            <el-table-column prop="fee_user_type" label="用户类型" show-overflow-tooltip />
            <el-table-column prop="pay_fee_amt" label="金额" show-overflow-tooltip />
          </el-table>
        </el-col>
      </el-row>
    </el-form>
    <!-- 电子签购单弹框 -->
    <electronic-receipt
      :visible="showRecipeDialog"
      :detail="refund_info"
      @close="closeReceiptDialog"
    ></electronic-receipt>
  </div>
</template>

<script>
import { queryRefundDetail } from '@/api/bff/trans';
import { cutOutNum } from '@/utils/comm';
import {
  formatUserType,
  wxTradeSceneMap,
  transTypeMap,
  payTypeMap,
  payTypeList,
  CARD_CHANNEL_TYPE,
  request_source_list,
} from './commonEnum.js';
import ElectronicReceipt from './components/ElectronicReceipt/index.vue';
import globalData from '@/global.conf';

export default {
  name: 'TradeRefundInfo',
  components: { ElectronicReceipt },
  props: {
    propsInfoQueryCondition: {
      type: Object,
      default() {
        return {};
      },
    },
    propsTransMajorCategoryList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsPayTypeList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsTransStatList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsAcctDivFlagList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsFeeFlagList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsFeeRecTypeList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsDcTypeList: {
      type: Array,
      default() {
        return [];
      },
    },
    propsSubsidyFlagList: {
      type: Array,
      default() {
        return [];
      },
    },
    // 是否显示电子签购单
    showRecipeDialog: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      refund_info: {}, //订单详情
      table_data: [], //分账列表
      transFee_data: [], //手续费列表
      out_merchants: {},
      special_flag: false, //由于预授权详情接口不支持，所以先在详情页做特殊处理，不展示详情，直接展示文字描述
      subsidy_flag_list: [
        {
          key: '0',
          label: '不补贴',
        },
        {
          key: '1',
          label: '部分补贴',
        },
        {
          key: '2',
          label: '补贴',
        },
      ],
      wxTradeSceneMap,
    };
  },
  computed: {
    //如果是用户转出
    showOutInJudge() {
      return (
        this.refund_info.out_in_judge === '3' &&
        (this.propsInfoQueryCondition.pay_type === '12' || this.propsInfoQueryCondition.pay_type === 'A2')
      );
    },
  },
  created() {
    //查询订单详情
    const loading = this.$loading({
      lock: true,
      text: '处理中',
      spinner: 'el-icon-loading',
      background: 'rgba(0, 0, 0, 0.7)',
    });

    //产品袁佳定义的查询规则：2021.10.15
    /*
      消费   微信   预授权  可查询出详情（批量）
      退款   微信   预授权  可查询出详情（批量）
      消费   微信   预授权完成（调用新的查询接口）
      消费   微信   非预授权  可查询出详情（批量）

      退款   支付宝   预授权        （调用新的查询接口）
      消费   支付宝   预授权完成   可查询出详情（批量接口）
      消费   支付宝   非预授权       可查询出详情（批量接口）
      消费   支付宝   预授权        （调用新的查询接口）
      */
    //pay_type: 04-微信 05-支付宝
    //pre_auth_flag 1-预授权 2-预授权完成
    // if (
    //   (this.propsInfoQueryCondition.pay_type) &&
    //   this.propsInfoQueryCondition.pay_type == '05' &&
    //   (this.propsInfoQueryCondition.pre_auth_flag) &&
    //   this.propsInfoQueryCondition.pre_auth_flag == '1'
    // ) {

    queryRefundDetail({
      ...this.propsInfoQueryCondition,
    })
      .then((res) => {
        loading.close();
        this.refund_info = res.data || {};
        this.table_data = this.refund_info.fz_list || [];
        const { trans_fee_list, out_merchants } = this.refund_info;
        this.out_merchants = out_merchants || {};
        this.transFee_data = trans_fee_list || {};
        this.$emit('getDetail', this.refund_info);
      })
      .catch(() => {
        loading.close();
      });
  },
  methods: {
    // 格式化用户类型
    formatUserType, // 格式化用户类型
    /**
     * 处理默认值为空
     * @param {String} val
     */
    handleVal(val) {
      // val存在
      if (val) {
        return val;
      }
      return '';
    },
    /**
     * 判断微信云闪付
     * @param {String} val
     */
    pdBankType(val) {
      if (val === 'UPQUICKPAS') {
        return '是';
      }
      return '否';
    },
    // 展示失败原因
    // eslint-disable-next-line @fone/func-annotation
    formatErrMsg(msg1, msg2) {
      // 存在msg1和msg2
      if (msg1) {
        return msg1;
      }
      if (msg2) {
        return msg2;
      }
      return msg1 || msg2;
    },
    //处理预授权详情接口字段
    // eslint-disable-next-line @fone/func-annotation
    handlePreAuthField(res) {
      //商户退款订单号
      if (res.term_ord_id) {
        this.refund_info.mer_ord_id = res.term_ord_id;
      }
      //退款金额(元)
      if (res.trans_amt) {
        this.refund_info.ord_amt = res.trans_amt;
      }
      //手续费(元)
      if (res.mer_fee) {
        this.refund_info.fee_amt = res.mer_fee;
      }
      //卡类型
      if (res.debit_flag) {
        this.refund_info.dc_type = res.debit_flag;
      }
      //结果描述
      if (res.resp_desc) {
        this.refund_info.cash_resp_desc = res.resp_desc;
      }
      //商品描述
      if (res.order_title) {
        this.refund_info.goods_desc = res.order_title;
      }
    },
    /**
     * 格式化金额数字
     * @param {Number} num
     */
    formatNum(num) {
      return cutOutNum(num);
    },
    /**
     * 格式化金额数字
     * @param {Object} 行数据
     */
    formatDivAmt(row) {
      return cutOutNum(row.div_amt);
    },
    /**
     * 交易类型code转名称
     * @param {String} code
     * @returns {String} desc
     */
    formatTransType(code) {
      // 微信支付分类型在退款交易中展示为微信支付分退款
      if (code === '5001') {
        return '微信支付分退款';
      } else if (code === '5002') {
        return '支付宝先享后付退款';
      }
      return transTypeMap[code] || '';
    },
    /**
     * 支付方式code转名称
     * @param {String} code
     * @returns {String} desc
     */
    formatPayType(payType, consolePayType) {
      if (payTypeMap[payType]) {
        return payTypeMap[payType] || '';
      } else {
        return payTypeList['a' + consolePayType] || '';
      }
    },
    /**
     * 交易状态code转名称
     * @param {*} code
     * @returns {String} desc
     */
    formatTransStat(code) {
      let desc = '';
      this.propsTransStatList.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // eslint-disable-next-line @fone/if-annotation
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    //是否分账
    // eslint-disable-next-line @fone/func-annotation
    formatAcctDivFlag(code) {
      let desc = '';
      this.propsAcctDivFlagList.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // eslint-disable-next-line @fone/if-annotation
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    //卡类型
    // eslint-disable-next-line @fone/func-annotation
    formatDcType(code) {
      let desc = '';
      this.propsDcTypeList.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // eslint-disable-next-line @fone/if-annotation
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    //手续费收费方式
    // eslint-disable-next-line @fone/func-annotation
    formatFeeFlag(code) {
      let desc = '';
      this.propsFeeFlagList.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // eslint-disable-next-line @fone/if-annotation
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    //手续费收费类型
    // eslint-disable-next-line @fone/func-annotation
    formatFeeRecType(code) {
      let desc = '';
      this.propsFeeRecTypeList.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // eslint-disable-next-line @fone/if-annotation
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    //是否分期
    // eslint-disable-next-line @fone/func-annotation
    formatIsFq(code) {
      // eslint-disable-next-line @fone/if-annotation
      if (code === 'Y') {
        return '是';
        // eslint-disable-next-line @fone/if-annotation
      } else if (code === 'N' || !code) {
        return '否';
      }
      return code;
    },
    //是否补贴
    // eslint-disable-next-line @fone/func-annotation
    formatSubsidyFlag(code) {
      let desc = '';
      this.subsidy_flag_list.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // eslint-disable-next-line @fone/if-annotation
      if (desc === '') {
        // eslint-disable-next-line @fone/if-annotation
        if (!code) {
          desc = '不参与补贴';
        } else {
          desc = code;
        }
      }
      return desc;
    },
    formatFundFreezeStat(code) {
      let desc = '';
      globalData.fund_freeze_stat_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      return desc;
    },
    formatCardChannelType(code) {
      if (code === '') {
        return '银联';
      }
      return CARD_CHANNEL_TYPE[code] || '银联';
    },
    formatCardSign(code) {
      if (code === '1') {
        return '境外卡';
      }
      return '境内卡';
    },
    // eslint-disable-next-line @fone/func-annotation
    checkTransFlag(code) {
      return ['4000', '4001', '4002', '4003', '4004', '4005', '4006', '4007'].includes(code);
    },
    // 关闭电子签购单弹框
    closeReceiptDialog() {
      this.$emit('closeReceiptDialog');
    },

    // 获取分账状态
    getDivStatus(is_delay_acct, is_acct_div) {
      if (is_delay_acct === '1') {
        return '2';
      } else if (is_delay_acct === '0' && is_acct_div === '1') {
        return '1';
      } else if (is_acct_div === '0') {
        return '0';
      } else {
        return '';
      }
    },
    formatHycflag(code) {
      if (code === 'H' || code === 'L') {
        return '是';
      }
      return '否';
    },
    formatHZType(code) {
      if (code === 'H') {
        return '汇优财';
      } else if (code === 'L') {
        return '乐接活';
      }
      return '';
    },
    isShowHz(v1, v2) {
      if (v1 === 'ACCT_PAYMENT') {
        if (v2 === 'H' || v2 === 'L') {
          return true;
        }
      }
      return false;
    },
    // 展示分账文字
    showDiv(div_status) {
      if (div_status === '1') {
        return '实时分账';
      } else if (div_status === '2') {
        return '延迟分账';
      } else if (div_status === '0') {
        return '不分账';
      } else {
        return '';
      }
    },
    // 是否展示分账明细
    isShowDiv(is_acct_div) {
      const { pre_auth_flag } = this.propsInfoQueryCondition;
      //alert(pre_auth_flag)
      const { pay_type } = this.propsInfoQueryCondition;
      if (pay_type === '21' || pay_type === '13' || pay_type === '12') {
        return false;
      } else if (pre_auth_flag === '1') {
        return false;
      } else if (is_acct_div === '1' || is_acct_div === '2') {
        return true;
      } else {
        return false;
      }
    },
    // 跳转到分账明细
    divideAccountInfoHandle({ huifu_id, hf_seq_id, org_create_time }) {
      const { product_id } = this.propsInfoQueryCondition;
      // const routeUrl = this.$mainRouter.resolve({
      //   path: "/revenue/service/trade/sub-account",
      //   query: {
      //     huifu_id: huifu_id,
      //     hf_seq_id: hf_seq_id,
      //     product_id: product_id,
      //     rang_date: org_create_time,
      //   },
      // });
      // return routeUrl.href;
      const query = {
        huifu_id: huifu_id,
        hf_seq_id: hf_seq_id,
        product_id: product_id,
        rang_date: org_create_time,
      };
      console.log('--refundInfo--', query);
      this.$emit('refundDivideAccountDetail', query);
    },
    isShowDivList() {
      const { pay_type } = this.propsInfoQueryCondition;
      //alter(pay_type);
      if (pay_type === '12') {
        return true;
      } else {
        return false;
      }
    },
    isShowFeeFz() {
      const { pay_type } = this.propsInfoQueryCondition;
      //alter(pay_type);
      if (pay_type === '12' && this.refund_info.trans_fee_list && this.refund_info.trans_fee_list.length) {
        return false;
      } else {
        return true;
      }
    },
    formatRequestSource(code) {
      let desc = '';
      request_source_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      return desc;
    },
    formatIsRefundFee(value) {
      if (value === 'N') {
        return '否';
      } else {
        return '';
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.cost-info-area .el-form-item {
  margin-bottom: 5px;
}

.val-class {
  color: rgb(96, 98, 102);
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 14px;
}

.tooltip-info {
  color: gray;
}

::v-deep .el-table__empty-block {
  min-height: 180px;
}
.divide-a {
  color: blue;
}
.divide-el {
  margin-bottom: 10px;
}
</style>
