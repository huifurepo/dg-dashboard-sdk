<template>
  <div style="margin-top: -30px">
    <!-- 退款列表 -->
    <el-row v-show="refund_table_data && refund_table_data.length > 0">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <el-divider content-position="center" />
        <span style="color: rgba(0, 0, 0, 0.85); font-size: 14px">退款信息</span>
        <!-- <span style="color: rgba(0, 0, 0, 0.45); font-size: 14px">（全额退款）</span> -->
      </el-col>
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <el-table :data="refund_table_data" style="width: 100%" highlight-current-row fit>
          <el-table-column type="index" :index="refund_table_index" label="序号" />
          <el-table-column prop="create_time" label="退款时间" />
          <el-table-column prop="ord_amt" label="退款金额(元)" />
          <el-table-column label="操作" width="60px" fixed="right">
            <template slot-scope="scope">
              <el-button size="mini" type="text" @click="refundInfoHref(scope.row)">详情</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-show="pagination_data.total_count > 10"
          v-model="pagination_data"
          background
          layout="total, sizes, prev, pager, next"
          :current-page.sync="pagination_data.page_num"
          :page-sizes="[10]"
          :total="pagination_data.total_count"
          :page-size.sync="pagination_data.page_size"
          @prev-click="handlePageNum"
          @next-click="handlePageNum"
          @size-change="handleSizeChange"
          @current-change="handlePageNum"
        />
      </el-col>
    </el-row>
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
            <span class="val-class">{{ handleVal(cost_info.huifu_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户名称">
            <span class="val-class">{{ handleVal(cost_info.mer_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户简称">
            <span class="val-class">{{ handleVal(cost_info.mer_short_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="总部商户号">
            <el-tooltip
              v-if="!handleVal(cost_info.chains_id)"
              class="tooltip-class"
              content="商户无对应总部展示为空"
              placement="top"
            >
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ handleVal(cost_info.chains_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="false" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="总部商户名称">
            <el-tooltip
              v-if="!handleVal(cost_info.chains_name)"
              class="tooltip-class"
              content="商户无对应总部展示为空"
              placement="top"
            >
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ handleVal(cost_info.chains_name) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>订单信息</h3>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商户订单号">
            <span class="val-class">{{ handleVal(cost_info.mer_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="16" :md="16" :lg="16" :xl="16">
          <el-form-item label="全局流水号">
            <span class="val-class">{{ handleVal(cost_info.hf_seq_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="终端订单号">
            <span class="val-class">{{ handleVal(cost_info.out_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="通道流水号">
            <span class="val-class">{{ handleVal(cost_info.party_order_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="checkTransFlag(cost_info.trans_type)" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="原交易订单号">
            <span class="val-class">{{ handleVal(cost_info.org_mer_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-else :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="原交易订单号">
            <span class="val-class">{{ handleVal(cost_info.org_ord_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xl="8">
          <el-form-item label="外部交易流水号">
            <span class="val-class">{{ handleVal(cost_info.req_seq_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item :label="online_banking_recharge_flag ? '银行订单号' : '微信/支付宝/银行订单号'">
            <span class="val-class">{{ cost_info.out_trans_id }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易时间">
            <span class="val-class">{{ handleVal(cost_info.create_time) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="入账时间">
            <span class="val-class">{{ acctCoverTime(handleVal(cost_info.acct_finish_time)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="showPayType21Computed" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="汇款订单号">
            <span class="val-class">{{ handleVal(trans_remittance.channel_order_id) }}</span>
          </el-form-item>
        </el-col>

        <el-col :xl="8" v-if="pdDeType(cost_info)">
          <el-form-item label="是否差错补入账订单">
            <span class="val-class">{{ pdErrorOrder(cost_info.out_trans_id) }}</span>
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
            <span class="val-class">{{ formatTransType(handleVal(cost_info.trans_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="支付方式" v-if="cost_info.trans_type === 'ACCT_PAYMENT'">
            <span class="val-class">{{ formatPayType(handleVal(cost_info.trans_type), '') }}</span>
          </el-form-item>
          <el-form-item v-else label="支付方式">
            <span class="val-class">{{
              formatPayType(handleVal(cost_info.pay_type), handleVal(cost_info.console_pay_type))
            }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易状态">
            <span v-if="handleVal(cost_info.trans_stat) === 'P'" class="val-class" style="color: #faad14">{{
              formatTransStat(handleVal(cost_info.trans_stat))
            }}</span>
            <span v-if="handleVal(cost_info.trans_stat) === 'S'" class="val-class" style="color: #6ccc3c">{{
              formatTransStat(handleVal(cost_info.trans_stat))
            }}</span>
            <span v-if="handleVal(cost_info.trans_stat) === 'F'" class="val-class" style="color: #ff6769">{{
              formatTransStat(handleVal(cost_info.trans_stat))
            }}</span>
            <span v-if="handleVal(cost_info.trans_stat) === 'C'" class="val-class" style="color: #aae81a">{{
              formatTransStat(handleVal(cost_info.trans_stat))
            }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="cost_info.fq_mer_discount_flag === '1'" :xl="8">
          <el-form-item label="商户贴息金额(元)">
            <span class="val-class">{{ handleVal(cost_info.subsidy_amount) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item :label="online_banking_recharge_flag ? '充值金额(元)' : '订单金额(元)'">
            <span class="val-class">{{ formatNum(handleVal(cost_info.ord_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="应收手续费(元)">
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">
                消费应收手续费：正向（消费）成功交易订单手续费金额-正向（消费）补贴手续费金额-正向（消费）后收手续费金额。注：仅包含交易手续费
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ formatNum(handleVal(cost_info.fee_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col
          v-if="determineTypeDaifa(cost_info.trans_type) && !online_banking_recharge_flag"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
        >
          <el-form-item label="买家实付金额(元)">
            <span class="val-class">{{ formatNum(handleVal(cost_info.pay_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col
          v-if="determineTypeDaifa(cost_info.trans_type) && !online_banking_recharge_flag"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
        >
          <el-form-item label="优惠金额(元)">
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">仅支持部分地区的银联二维码和刷卡交易</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class">{{ formatNum(handleVal(cost_info.discount_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="determineTypeDaifa(cost_info.trans_type)" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商家实收金额(元)">
            <span class="val-class">{{ formatNum(handleVal(cost_info.act_ord_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="可退金额(元)">
            <span class="val-class">{{ formatNum(handleVal(cost_info.ref_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="终端类型">
            <span class="val-class">{{ handleVal(cost_info.device_type_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="终端号(终端别名)">
            <span class="val-class"
              >{{ handleVal(cost_info.devs_id)
              }}{{ `${propsInfoQueryCondition.deviceName ? '(' + propsInfoQueryCondition.deviceName + ')' : ''}` }}
            </span>
          </el-form-item>
        </el-col>
        <el-col v-if="!showPayType21Computed" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="卡类型">
            <span class="val-class">{{ formatDcType(handleVal(cost_info.dc_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="cost_info.trans_stat === 'F'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="结果描述">
            <span class="val-class" style="color: red; font-weight: 700">
              {{ formatErrMsg(cost_info.bank_resp_desc, cost_info.cash_resp_desc) }}
            </span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="商品描述">
            <span class="val-class">{{ handleVal(cost_info.goods_desc) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="备注">
            <span class="val-class">{{ handleVal(cost_info.remark) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否分账">
            <span class="val-class">{{ formatAcctDivFlag(handleVal(cost_info.is_acct_div)) }}</span>
            <span v-if="isShowDiv(cost_info.is_acct_div)" class="val-class">
              &nbsp;&nbsp;&nbsp;&nbsp;
              <a class="divide-a" @click="divideAccountInfoHandle(cost_info)">分账详情</a>
            </span>
          </el-form-item>
        </el-col>
        <el-col v-if="cost_info.trans_type === 'ACCT_PAYMENT'" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否开通灵工模式">
            <span class="val-class">{{ formatHycflag(handleVal(cost_info.transaction_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col
          v-if="isShowHz(cost_info.trans_type, cost_info.transaction_flag)"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
        >
          <el-form-item label="合作平台">
            <span class="val-class">{{ formatHZType(handleVal(cost_info.transaction_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费收费方式">
            <span class="val-class">{{ formatFeeFlag(handleVal(cost_info.fee_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费扣款商户号" v-if="isShowFeeFz()">
            <span class="val-class">{{ handleVal(cost_info.fee_huifu_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费扣款账户号" v-if="isShowFeeFz()">
            <span class="val-class">{{ handleVal(cost_info.fee_acct_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="是否分期">
            <span class="val-class">{{ formatIsFq(handleVal(cost_info.is_fq)) }}</span>
          </el-form-item>
        </el-col>
        <template v-if="cost_info.is_fq == 'Y'">
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="分期类型">
              <span class="val-class">{{ escapeFqType(cost_info.fq_type) }}</span>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="分期金额(元)">
              <span v-if="viewBt(cost_info.trans_type)" class="val-class">
                {{ handleVal(cost_info.ord_amt) }}
              </span>
              <span v-else class="val-class">{{ handleVal(cost_info.fq_ord_amt) }}</span>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="分期金额手续费(元)">
              <span v-if="viewBtSt(cost_info.fq_mer_discount_flag, cost_info.trans_type)" class="val-class">{{
                handleVal(cost_info.fq_fee_amt)
              }}</span>
              <span v-else class="val-class">{{ handleVal(cost_info.fq_acq_fee_amt) }}</span>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="分期外金额(元)">
              <span class="val-class">{{ handleVal(cost_info.oth_ord_amt) }}</span>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <el-form-item label="分期外金额手续费(元)">
              <span class="val-class">{{ handleVal(cost_info.oth_fee_amt) }}</span>
            </el-form-item>
          </el-col>
        </template>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="分期数">
            <span class="val-class">{{ handleVal(cost_info.fq_num) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费扣款商户名称" v-if="isShowFeeFz()">
            <span class="val-class">{{ handleVal(cost_info.fee_mer_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="POS凭证号">
            <span class="val-class">{{ handleVal(cost_info.posp_seq_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="支付卡号">
            <span class="val-class">{{ handleVal(cost_info.pay_card_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="银行活动手续费补贴">
            <span class="val-class">{{ formatSubsidyFlag(handleVal(cost_info.fee_allowance_flag)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="手续费收取类型">
            <span class="val-class">{{ formatFeeRecType(handleVal(cost_info.fee_rec_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="交易场景">
            <span class="val-class">{{ wxTradeSceneMap[cost_info.wx_trade_scene] || '' }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item v-if="isCleanSplitShow(cost_info)" label="是否净值">
            <span class="val-class">是</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="云闪付付款" v-if="cost_info.pay_channel == 'T'">
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content">微信与云闪付支持互联互通，在微信内付款选择云闪付，跳转云闪付完成的交易</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
            <span class="val-class" v-if="cost_info.bank_type == 'UPQUICKPAS'">是</span>
            <span class="val-class" v-else>否</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="资金管控标识">
            <span class="val-class">{{ formatFundFreezeStat(handleVal(cost_info.fund_freeze_stat)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="资金解冻金额(元)">
            <span class="val-class">{{ formatNum(handleVal(cost_info.unfreeze_amt)) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="资金解冻时间">
            <span class="val-class">{{ cost_info.unfreeze_time }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="获取付款码方式">
            <span class="val-class">{{ cost_info.auth_code_type }}</span>
          </el-form-item>
        </el-col>
        <el-col v-if="!online_banking_recharge_flag" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="付款人标识">
            <span class="val-class">{{ cost_info.user_id }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="卡组织" v-if="cost_info.console_pay_type == '01'">
            <span class="val-class">{{ formatCardChannelType(handleVal(cost_info.card_channel_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="卡标识" v-if="cost_info.console_pay_type == '01'">
            <span class="val-class">{{ formatCardSign(handleVal(cost_info.card_sign)) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="showPayType21Computed">
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="付款方银行号">
            <span class="val-class">{{ handleVal(trans_remittance.pay_bank_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="付款网关类型">
            <span class="val-class">{{ formatCardType(handleVal(trans_remittance.pay_card_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="付款方银行账户">
            <span class="val-class">{{ handleVal(trans_remittance.pay_card_no_mask) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="付款方银行账户名">
            <span class="val-class">{{ handleVal(trans_remittance.pay_card_acct_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="收款银行卡号">
            <span class="val-class">{{ handleVal(trans_remittance.payee_card_no_mask) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="收款银行卡户名">
            <span class="val-class">{{ handleVal(trans_remittance.payee_card_acct_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="收款银行代号">
            <span class="val-class">{{ handleVal(trans_remittance.payee_bank_id) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="收款银行名称">
            <span class="val-class">{{ handleVal(trans_remittance.payee_bank_name) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="收款银行卡类型">
            <span class="val-class">{{ formatCardType(handleVal(trans_remittance.payee_card_type)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="汇款备注">
            <span class="val-class">{{ handleVal(trans_remittance.remark) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="showOutInJudge">
        <el-col v-bind="$customizedColGrids(24)">
          <el-divider content-position="center" />
          <h3>出金商户</h3>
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
      <el-row v-if="isJumpRef() && !online_banking_recharge_flag">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>退款信息</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="refund_list_data" style="width: 100%" max-height="800" highlight-current-row fit loading>
            <el-table-column type="index" :index="refund_table_index" label="序号" />
            <el-table-column prop="create_time" label="交易时间" />
            <el-table-column prop="trans_finish_time" label="完成时间" />
            <el-table-column prop="mer_ord_id" label="商户退款订单号" />
            <el-table-column prop="req_seq_id" label="外部交易流水号" />
            <el-table-column prop="hf_seq_id" label="全局退款流水号" />
            <el-table-column prop="ord_amt" label="退款金额(元)" :formatter="formatVOrdAmt" />
            <el-table-column prop="fee_amt" label="应退手续费(元)" :formatter="formatFeeAmt" />
            <el-table-column prop="actual_ref_amt" label="商家实际退款金额(元)" :formatter="formatActualAmt" />
            <el-table-column prop="refund_information" label="退款信息" :formatter="formatInformation" />
            <el-table-column prop="trans_stat" label="交易状态" :formatter="formatTransStatToName" />
          </el-table>
        </el-col>
      </el-row>
      <!-- 预授权列表 -->
      <el-row v-if="isJumpPreAuthRefFlag">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>预授权信息</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="pre_auth_list_data" style="width: 100%" max-height="800" highlight-current-row fit loading>
            <el-table-column type="index" :index="pre_auth_list_index" label="序号" />
            <el-table-column prop="create_time" label="交易时间" />
            <el-table-column prop="trans_finish_time" label="交易完成时间" />
            <el-table-column prop="mer_ord_id" label="商户订单号" />
            <el-table-column prop="req_seq_id" label="外部交易流水号" />
            <el-table-column prop="hf_seq_id" label="全局流水号" />
            <el-table-column prop="pre_auth_type_ch" label="预授权标记" />
            <el-table-column prop="ord_amt" label="订单金额(元)" :formatter="formatAuthOrdAmt" />
            <el-table-column prop="fee_amt" label="手续费(元)" :formatter="formatAuthFeeAmt" />
            <el-table-column prop="actual_amt" label="商家实收金额(元)" :formatter="formatAuthActualAmt" />
            <el-table-column prop="trans_stat" label="交易状态" :formatter="formatTransStatToName" />
          </el-table>
        </el-col>
      </el-row>
      <el-row v-if="isShowDivList()">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>分账信息</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="table_data" style="width: 100%" highlight-current-row fit loading>
            <el-table-column prop="huifu_id" label="分账接收方编号" show-overflow-tooltip />
            <el-table-column prop="huifu_name" label="分账接收方名称" show-overflow-tooltip />
            <el-table-column prop="acct_id" label="账户名称" show-overflow-tooltip />
            <el-table-column :formatter="formatDivAmt" prop="div_amt" label="分账金额(元)" show-overflow-tooltip />
            <el-table-column prop="sub_account_time" label="分账时间" show-overflow-tooltip />
          </el-table>
        </el-col>
      </el-row>
      <el-row v-if="!isShowFeeFz()">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-divider content-position="center" />
          <h3>手续费信息</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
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
      <el-row v-if="!online_banking_recharge_flag">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <h3>补贴支付</h3>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-table :data="cost_info.combinedpay_data_dtos" style="width: 100%" highlight-current-row fit loading>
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
          <el-table :data="cost_info.combinedpay_fee_data_dtos" style="width: 100%" highlight-current-row fit loading>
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
      :detail="cost_info"
      @close="closeReceiptDialog"
    ></electronic-receipt>
  </div>
</template>

<script>
import { queryConsumDetail } from '@/api/bff/trans';
import { queryChannelRefundList, associationOrderQuery } from '@/api/trans';
import { cutOutNum, transStat } from '@/utils/comm';
import {
  formatUserType,
  wxTradeSceneMap,
  transTypeMap,
  payTypeMap,
  payTypeList,
  CARD_CHANNEL_TYPE,
} from './commonEnum.js';
import ElectronicReceipt from './components/ElectronicReceipt/index.vue';
import globalData from '@/global.conf';

export default {
  name: 'TradeCostInfo',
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
      online_banking_recharge: ['3002', '3003', '3020', '3021'],
      online_banking_recharge_flag: false,
      pagination_data: {
        page_size: 20,
        page_num: 1,
        total_count: 0,
      },
      queryForm: {
        actual_pay_channel: '',
        create_time: '',
        mer_huifu_id: '',
        ord_id: '',
        product_id: '',
      },
      refund_table_index: 1, // 退款列表的初始化序号
      refund_total_count: 0, // 退款列表的tableCount
      refund_table_data: [], // 退款列表tableData
      isJumpPreAuthRefFlag: false,
      refund_list_data: [],
      refund_list_index: 1,
      pre_auth_list_data: [],
      pre_auth_list_index: 1,
      cost_info: {}, //订单详情
      trans_remittance: {}, //交易转账明细
      out_merchants: {},
      table_data: [], //分账列表
      transFee_data: [], //手续费列表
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
    //如果是【请参pay_type为21-平台收款资金归集】，【返参pay_type为201】就显示相关字段
    showPayType21Computed() {
      return this.cost_info.pay_type === '201' || this.cost_info.pay_type === '202';
    },
    //如果是用户转出
    showOutInJudge() {
      return (
        this.cost_info.out_in_judge === '3' &&
        (this.propsInfoQueryCondition.pay_type === '12' || this.propsInfoQueryCondition.pay_type === 'A2')
      );
    },
  },
  watch: {
    'cost_info.trans_type': {
      deep: true,
      immediate: true,
      handler(newVal) {
        this.isJumpPreAuthRef(newVal);
        if (this.online_banking_recharge.includes(newVal)) {
          this.online_banking_recharge_flag = true;
        } else {
          this.online_banking_recharge_flag = false;
        }
      },
    },
  },
  created() {
    this.queryForm.actual_pay_channel = this.propsInfoQueryCondition.actual_pay_channel;
    this.queryForm.create_time = this.propsInfoQueryCondition.create_time;
    this.queryForm.mer_huifu_id = this.propsInfoQueryCondition.huifu_id;
    this.queryForm.ord_id = this.propsInfoQueryCondition.ord_id;
    this.queryForm.product_id = this.propsInfoQueryCondition.product_id;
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
      *消费   微信   预授权完成（调用新的查询接口）
      消费   微信   非预授权  可查询出详情（批量）

      退款   支付宝   预授权        （调用新的查询接口）
      消费   支付宝   预授权完成   可查询出详情（批量接口）
      消费   支付宝   非预授权       可查询出详情（批量接口）
      *消费   支付宝   预授权        （调用新的查询接口）
      */
    //pay_type: 04-微信 05-支付宝
    //pre_auth_flag 1-预授权 2-预授权完成
    // if (
    //   ((this.propsInfoQueryCondition.pay_type) &&
    //     this.propsInfoQueryCondition.pay_type == '04' &&
    //     (this.propsInfoQueryCondition.pre_auth_flag) &&
    //     this.propsInfoQueryCondition.pre_auth_flag == '2') ||
    //   ((this.propsInfoQueryCondition.pay_type) &&
    //     this.propsInfoQueryCondition.pay_type == '05' &&
    //     (this.propsInfoQueryCondition.pre_auth_flag) &&
    //     this.propsInfoQueryCondition.pre_auth_flag == '1')
    // ) {
    queryConsumDetail({
      ...this.propsInfoQueryCondition,
    })
      .then((res) => {
        loading.close();
        this.cost_info = res.data || {};
        this.trans_remittance = this.cost_info.trans_remittance || {};
        this.table_data = this.cost_info.fz_list || [];
        const { trans_fee_list, out_merchants } = this.cost_info;
        this.transFee_data = trans_fee_list || {};
        this.out_merchants = out_merchants || {};
        this.$emit('getDetail', this.cost_info);
      })
      .catch(() => {
        loading.close();
      });

    //this.handleRefundList();
    queryChannelRefundList({
      ...this.propsInfoQueryCondition,
    })
      .then((res) => {
        loading.close();
        const refdata = res;
        // eslint-disable-next-line @fone/if-annotation
        if (refdata.result_list && refdata.result_list.length > 0) {
          this.refund_list_data = refdata.result_list;
        } else {
          this.refund_list_data = [];
        }
        // this.pagination_data.total_count = Number(newdata.total);
      })
      .catch(() => {
        loading.close();
      });
    associationOrderQuery({
      org_ord_id: this.propsInfoQueryCondition.org_ord_id,
      org_hf_seq_id: this.propsInfoQueryCondition.hf_seq_id,
      huifu_id: this.propsInfoQueryCondition.huifu_id,
      table_name: this.propsInfoQueryCondition.table_name,
    })
      .then((res) => {
        loading.close();
        const prerefdata = res;
        if (prerefdata.result_list && prerefdata.result_list.length > 0) {
          this.pre_auth_list_data = prerefdata.result_list;
        } else {
          this.pre_auth_list_data = [];
        }
      })
      .catch(() => {
        loading.close();
      });
  },
  methods: {
    /**
     * 转义分期类型
     * @param {object} row 原子分期类型
     * @return {string}
     */
    escapeFqType(fq_type = '') {
      const fqTypes = {
        HB: '花呗',
        HBCREDIT: '花呗信用卡',
        HBCOMBINE: '花呗组合支付',
      };

      return fqTypes[fq_type] || '';
    },
    //格式化借贷记卡类型
    // eslint-disable-next-line consistent-return
    formatCardType(val) {
      if (!val) {
        return '';
      }
      const value = String(val);
      if (value === 'C') {
        return '贷记';
      } else if (value === 'D') {
        return '借记';
      }
      return '';
    },
    // 格式化用户类型
    formatUserType,
    /**
     * 点击 退款 详情按钮
     * @param {Object} row 表格行数据
     */
    refundInfoHref(row) {
      //alert("Hello\nHow are you?");
      const params = {
        hf_seq_id: row.hf_seq_id,
        huifu_id: row.mer_huifu_id,
        product_id: row.product_id,
        trans_date: row.trans_date,
      };
      const href = this.$router.resolve({
        path: '/service/trade/trade-refund-info-href',
        query: {
          query: encodeURIComponent(JSON.stringify(params)),
        },
      });
      window.open(href.href, '_blank');
    },
    isCleanSplitShow(row) {
      const data = row;
      // is_acct_div是否分账 0=实时不分账；1=实时分账；2:延迟分账
      if (data.is_acct_div === '1' || data.is_acct_div === '实时分账') {
        //实时分账
        if (data.is_clean_split === 'Y') {
          return true;
        }
      }
      if (data.is_acct_div === '2' || data.is_acct_div === '延迟分账') {
        //延迟分账 去除余额支付、预授权相关 +内扣

        if (data.trans_type === 'ACCT_PAYMENT') {
          // 余额支付交易不展示
          return false;
        }

        if (this.checkTransFlag(data.trans_type)) {
          // 预授权交易不展示
          return false;
        }
        return true;
      }

      return false;
    },
    /**
     * 分页，当前页面值改变
     * @param {number} val 当前页数
     */
    handlePageNum(val) {
      this.pagination_data.page_num = val;
      this.queryChannelRefundList();
    },
    /**
     * 分页-每页条数变化
     * @param {number} val 每页条数
     */
    handleSizeChange(val) {
      this.pagination_data.page_size = val;
      this.pagination_data.page_num = 1;
      this.queryChannelRefundList();
    },
    // 交易退款列表
    // handleRefundList() {
    //   const data = {
    //     actual_pay_channel: this.queryForm.actual_pay_channel,
    //     create_time: this.queryForm.create_time,
    //     mer_huifu_id: this.queryForm.mer_huifu_id,
    //     ord_id: this.queryForm.ord_id,
    //     product_id: this.queryForm.product_id,
    //     page_number: this.pagination_data.page_num,
    //     page_size: this.pagination_data.page_size,
    //   };
    //   queryRefundList(data)
    //     .then((res) => {
    //       const newdata = res;
    //       // eslint-disable-next-line @fone/if-annotation
    //       if (newdata.result_list && newdata.result_list.length > 0) {
    //         this.refund_table_data = newdata.result_list;
    //       } else {
    //         this.refund_table_data = [];
    //       }
    //       this.pagination_data.total_count = Number(newdata.total);
    //     })
    //     .catch((err) => {
    //       console.log(err, 'err==========');
    //     });
    // },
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
    acctCoverTime(val) {
      if (val === '2000-01-01 00:00:00') {
        return '';
      }
      return val;
    },
    pdErrorOrder(val) {
      if (val) {
        return '是';
      }
      return '否';
    },
    pdDeType(detail) {
      if ('202' === detail.pay_type) {
        return true;
      }
      return false;
    },
    //处理预授权详情接口字段
    // eslint-disable-next-line @fone/func-annotation
    handlePreAuthField(res) {
      //商户订单号
      if (res.term_ord_id) {
        this.cost_info.mer_ord_id = res.term_ord_id;
      }
      //交易时间
      if (res.trans_time) {
        this.cost_info.create_time = res.trans_time;
      }
      //订单金额(元)
      if (res.trans_amt) {
        this.cost_info.ord_amt = res.trans_amt;
      }
      //手续费(元)
      if (res.mer_fee) {
        this.cost_info.fee_amt = res.mer_fee;
      }
      //卡类型
      if (res.debit_flag) {
        this.cost_info.dc_type = res.debit_flag;
      }
      //结果描述
      if (res.resp_desc) {
        this.cost_info.cash_resp_desc = res.resp_desc;
      }
      //商品描述
      if (res.order_title) {
        this.cost_info.goods_desc = res.order_title;
      }
    },
    /**
     * 判断代发交易
     */
    determineTypeDaifa(val) {
      if (val !== 'SURROGATE') {
        return true;
      }
      return false;
    },
    /**
     * 格式化订单金额数字
     * @param {Object} row 行数据
     */
    formatAuthOrdAmt(row) {
      const pre_auth_type = row.pre_auth_type || '';
      if (isNaN(row.ord_amt) || (!row.ord_amt && row.ord_amt !== 0)) {
        return '--';
      }
      if (pre_auth_type === 'PRE_AUTH_CANCEL' || pre_auth_type === 'PRE_AUTH_PAY_CANCEL') {
        return '-' + cutOutNum(row.ord_amt);
      }
      return cutOutNum(row.ord_amt);
    },
    /**
     * 格式化手续费金额数字
     * @param {Object} row 行数据
     */
    formatAuthFeeAmt(row) {
      const pre_auth_type = row.pre_auth_type || '';
      if (isNaN(row.fee_amt) || (!row.fee_amt && row.fee_amt !== 0)) {
        return '--';
      }
      if (pre_auth_type === 'PRE_AUTH_CANCEL' || pre_auth_type === 'PRE_AUTH_PAY_CANCEL') {
        return '-' + cutOutNum(row.fee_amt);
      }
      return cutOutNum(row.fee_amt);
    },

    /**
     * 格式化实退金额数字
     * @param {Object} row 行数据
     */
    formatAuthActualAmt(row) {
      const pre_auth_type = row.pre_auth_type || '';
      if (isNaN(row.actual_amt) || (!row.actual_amt && row.actual_amt !== 0)) {
        return '--';
      }
      if (pre_auth_type === 'PRE_AUTH_CANCEL' || pre_auth_type === 'PRE_AUTH_PAY_CANCEL') {
        return '-' + cutOutNum(row.actual_amt);
      }
      return cutOutNum(row.actual_amt);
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
     * @param {Object} row 行数据
     */
    formatDivAmt(row) {
      return cutOutNum(row.div_amt);
    },
    /**
     * 格式化实退金额数字
     * @param {Object} row 行数据
     */
    formatActualAmt(row) {
      return cutOutNum(row.actual_ref_amt);
    },
    /**
     * 格式化订单金额数字
     * @param {Object} row 行数据
     */
    formatVOrdAmt(row) {
      return cutOutNum(row.ord_amt);
    },
    /**
     * 格式化手续费金额数字
     * @param {Object} row 行数据
     */
    formatFeeAmt(row) {
      return cutOutNum(row.fee_amt);
    },

    formatTransStatToName(row) {
      return transStat(row.trans_stat);
    },
    /**
     * 交易信息转换
     */
    formatInformation(row) {
      let ordAmt = this.cost_info.ord_amt || '';
      if (ordAmt !== '') {
        if (ordAmt == row.ord_amt) {
          return '全额退款';
        } else {
          return '有部分退款';
        }
      } else {
        return '';
      }
    },
    /**
     * 交易类型code转名称
     * @param {String} code
     * @returns {String} desc
     */
    formatTransType(code) {
      return transTypeMap[code] || '消费';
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
    // eslint-disable-next-line @fone/func-annotation
    checkPayTypeFlag(code) {
      return ['101', '102', '70', '71', '72', '73'].includes(code);
    },
    // 关闭电子签购单弹框
    closeReceiptDialog() {
      this.$emit('closeReceiptDialog');
    },
    // 展示失败原因
    // eslint-disable-next-line @fone/func-annotation
    formatErrMsg(msg1, msg2) {
      // 存在msg1和msg2
      if (msg1 && msg2) {
        return msg1 + '-' + msg2;
      }
      return msg1 || msg2;
    },

    // 是否展示分账明细
    isShowDiv(is_acct_div) {
      const { pre_auth_flag } = this.propsInfoQueryCondition;
      //alert(pre_auth_flag);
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
    divideAccountInfoHandle({ huifu_id, hf_seq_id, create_time }) {
      const { product_id } = this.propsInfoQueryCondition;
      // const routeUrl = this.$mainRouter.resolve({
      //   path: "/revenue/service/trade/sub-account",
      //   query: {
      //     huifu_id: huifu_id,
      //     hf_seq_id: hf_seq_id,
      //     product_id: product_id,
      //     rang_date: create_time,
      //   },
      // });
      // return routeUrl.href;
      const query = {
        huifu_id,
        hf_seq_id,
        product_id,
        rang_date: create_time,
      };
      console.log('---costInfo--', query);
      this.$emit('costDivideAccountDetai', query);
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
      if (pay_type === '12' && this.cost_info.trans_fee_list && this.cost_info.trans_fee_list.length) {
        return false;
      } else {
        return true;
      }
    },

    // 是否展示退款列表（ATU扫码交易展示（不含预授权））
    isJumpRef() {
      const { pay_type, pre_auth_flag, bank_mode } = this.propsInfoQueryCondition;
      if (pre_auth_flag === '0') {
        if (pay_type === '05' || pay_type === '04' || pay_type === '02' || pay_type === '23') {
          return true;
        } else if (pay_type === '22') {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    // 是否展示预授权列表
    isJumpPreAuthRef(trans_type) {
      if (trans_type === '1010' || trans_type === '4004' || trans_type === '4006' || trans_type === 'PRE_AUTH') {
        this.isJumpPreAuthRefFlag = true;
      } else {
        this.isJumpPreAuthRefFlag = false;
      }
    },
    viewBtSt(fq_mer_discount_flag, trans_type) {
      return fq_mer_discount_flag === '1' && trans_type === '3022';
    },
    viewBt(trans_type) {
      return trans_type === '3022';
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

.tooltip-class {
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
