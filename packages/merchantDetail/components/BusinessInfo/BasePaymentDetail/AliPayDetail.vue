<!-- 商户详情支付宝支付信息 -->
<template>
  <div v-loading="loadingFlag" class="content">
    <el-descriptions>
      <el-descriptions-item label="是否开通支付宝预授权">
        {{ merchantDetail.alipay_pre_auth_flag | configFlagFormat }}
      </el-descriptions-item>
      <el-descriptions-item
        v-if="merchantDetail && merchantDetail.alipay_payment_conf && merchantDetail.alipay_payment_conf.fee_min_amt"
        label="最低收取手续费"
      >
        {{ merchantDetail.alipay_payment_conf.fee_min_amt }}元
      </el-descriptions-item>
    </el-descriptions>
    <el-button type="text" style="padding-bottom: 20px" @click="openAliMerLogoDrawer()"
      >支付成功页商户LOGO配置
    </el-button>

    <SwitchPayChannel
      :huifu-id="huifu_id"
      pay-way="A"
      :product-id="product_id"
      channel="支付宝"
      :current-chains-flag="currentChainsFlag"
      :mer-type="merType"
      @refresh="refresh"
    ></SwitchPayChannel>
    <el-collapse v-for="(info, key) in aliDetailInfo" :key="key" class="info-collapse" :value="key">
      <CommonCollapseItem :head-title="`支付宝渠道号  ${key}`" head-bg-color="grey" :name="key">
        <div v-for="(config, index) in info" :key="key + index">
          <el-descriptions v-if="index === 0" :column="1">
            <el-descriptions-item label="二级商户号">
              {{ config.sub_mer_id || '--' }}
            </el-descriptions-item>
            <el-descriptions-item label="支付经营类目">
              {{
                `${config.alipay_payment_conf.alipay_cls_code || ''}-${
                  config.alipay_payment_conf.alipay_cls_code_name || ''
                } `
              }}
            </el-descriptions-item>
            <el-descriptions-item label="MCC">
              {{ `${config.alipay_payment_conf.alipay_mcc || ''}-${config.alipay_payment_conf.alipay_mcc_name || ''}` }}
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :title="`业务开通类型：${feeType[config.fee_type]}`" :column="1">
            <el-descriptions-item label="是否默认通道">
              {{ config.is_default | isDefaultFormat }}
              <span v-if="config.business_stat === 'S' && config.is_default !== '1'" class="val-class">
                <el-button
                  class="descriptions-button"
                  type="text"
                  :disabled="config.ali_apply_info.order_status !== 'AUDIT_PASS' || !showReuseConfig"
                  @click="openChangeDefaultDialog(config)"
                >
                  切换为默认通道
                </el-button>
                <el-tooltip
                  v-if="config.ali_apply_info.order_status !== 'AUDIT_PASS'"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <div slot="content">该通道尚未完成支付宝实名认证，请完成认证后进行通道切换</div>
                  <i class="el-icon-question"></i>
                </el-tooltip>
              </span>
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :column="1" :colon="false">
            <el-descriptions-item v-if="config.alipay_payment_conf">
              <el-table :data="config.alipay_payment_conf.qry_alipay_payment_config_list" style="width: 100%">
                <el-table-column prop="busi_type_desc" label="支付类型"></el-table-column>
                <el-table-column label="开关标记">
                  <template slot-scope="{ row }">
                    {{ row.switch_state | configFlagFormat }}
                  </template>
                </el-table-column>
                <el-table-column prop="rate" label="手续费率">
                  <template slot-scope="{ row }">
                    <span v-if="row.query_fee_formula_info_list.length">
                      {{ row.query_fee_formula_info_list[0].formula_desc }}
                    </span>
                    <span v-else>--</span>
                  </template>
                </el-table-column>
                <el-table-column label="是否仅支持借记卡">
                  <template slot-scope="{ row }">
                    {{ row.sustain_debit | isDefaultFormat }}
                  </template>
                </el-table-column>
              </el-table>
            </el-descriptions-item>
          </el-descriptions>
          <template v-if="index === info.length - 1">
            <el-descriptions v-if="!fromMyFlag && showReuseConfig">
              <el-descriptions-item label="实名认证申请单状态">
                {{ config.ali_apply_info.order_status | orderApplyFormat }}
              </el-descriptions-item>
              <template v-if="showAliRealNameBtn(config.ali_apply_info.order_status)">
                <el-descriptions-item label="实名认证">
                  <el-button class="descriptions-button-only" type="text" @click="hrefWxRealName(config)">
                    实名认证
                  </el-button>
                </el-descriptions-item>
                <el-descriptions-item v-if="showRejectReason(config.ali_apply_info.order_status)" label="驳回原因">
                  <span class="val-class">{{ config.ali_apply_info.reject_reason }}</span>
                </el-descriptions-item>
              </template>
              <el-descriptions-item v-if="showQrcodeBtn(config.ali_apply_info.order_status)" label="二维码信息">
                <el-button class="descriptions-button-only" type="text" @click="aliQrcodeWxShow(config)">
                  查看二维码
                </el-button>
              </el-descriptions-item>
              <el-descriptions-item label="入驻状态">
                <span
                  class="val-class"
                  :class="{
                    'success-green': config.business_stat == 'S',
                    'error-red': config.business_stat == 'F',
                    'load-blue': config.business_stat == 'P',
                  }"
                >
                  {{ config.business_stat | businessStatFormat }}
                </span>
                <template v-if="config.business_stat == 'F'">
                  <span>
                    <el-tooltip class="item" effect="light" placement="top-start">
                      <div slot="content">{{ config.resp_desc }}</div>
                      <i class="el-icon-question"></i>
                    </el-tooltip>
                  </span>
                  <!-- <el-button type="text" class="descriptions-button" @click="openReapplyDrawer(config)">
                    重新申请
                  </el-button> -->
                </template>
              </el-descriptions-item>
              <el-descriptions-item v-if="config.indirect_level === 'INDIRECT_LEVEL_M1'" label="">
                <template slot="label">
                  <span>支付宝等级</span>
                  <el-link
                    type="primary"
                    :underline="false"
                    href="https://doc.open.alipay.com/docs/doc.htm?docType=1&articleId=106509"
                    target="_blank"
                  >
                    <i class="el-icon-question"></i>
                  </el-link>
                </template>
                <span>{{ config.indirect_level | indirectLevelFormat }}</span>
                <el-button class="descriptions-button-only" type="text" @click="updateDialog(config, key)">
                  升级
                </el-button>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions v-if="config.ali_apply_info.check_result_list" :column="1" :colon="false">
              <el-descriptions-item>
                <el-table :data="config.ali_apply_info.check_result_list" style="width: 100%">
                  <el-table-column prop="bank_mer_code" label="支付宝子商户号" />
                  <el-table-column prop="channel_type" label="通道类型">
                    <template slot-scope="{ row }">
                      {{ row.channel_type | channelTypeFormat }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="check_result" label="实名认证授权状态">
                    <template slot-scope="{ row }">
                      {{ row.check_result | checkResultFormat }}
                    </template>
                  </el-table-column>
                </el-table>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions v-if="config.alipay_payment_conf">
              <el-descriptions-item label="手续费内外扣标记">
                {{ config.alipay_payment_conf.out_fee_flag | outFeeFlagFormat }}
              </el-descriptions-item>
              <template v-if="config.alipay_payment_conf.out_fee_flag === '1'">
                <el-descriptions-item label="手续费外扣ID">
                  {{ config.alipay_payment_conf.out_fee_huifuid }}
                </el-descriptions-item>
                <el-descriptions-item label="手续费外扣子账户号">
                  {{ config.alipay_payment_conf.out_fee_acctid }}
                </el-descriptions-item>
              </template>
              <el-descriptions-item label="手续费收取类型">
                {{ config.alipay_payment_conf.fee_charge_type | feeChargeTypeFormat }}
              </el-descriptions-item>
            </el-descriptions>
          </template>
        </div>
      </CommonCollapseItem>
    </el-collapse>

    <el-divider v-if="aliDetailInfo2"></el-divider>

    <SwitchPayChannel
      v-if="aliDetailInfo2"
      :mer-type="merType"
      :huifu-id="huifu_id"
      pay-way="A"
      :product-id="product_id"
      channel="支付宝"
      :current-chains-flag="currentChainsFlag2"
      :hide="showReuseConfig"
      type="isReadonly"
      @refresh="refresh"
    ></SwitchPayChannel>
    <el-collapse
      v-for="(info, key) in aliDetailInfo2"
      :key="info.sub_mer_id"
      class="info-collapse"
      :value="info.sub_mer_id"
    >
      <CommonCollapseItem :head-title="`支付宝渠道号  ${key}`" head-bg-color="grey" :name="info.sub_mer_id">
        <div v-for="(config, index) in info" :key="key + index">
          <el-descriptions v-if="index === 0" :column="1">
            <el-descriptions-item label="二级商户号">
              {{ config.sub_mer_id || '--' }}
            </el-descriptions-item>
            <el-descriptions-item label="支付经营类目">
              {{
                `${config.alipay_payment_conf.alipay_cls_code || ''}-${
                  config.alipay_payment_conf.alipay_cls_code_name || ''
                } `
              }}
            </el-descriptions-item>
            <el-descriptions-item label="MCC">
              {{ `${config.alipay_payment_conf.alipay_mcc || ''}-${config.alipay_payment_conf.alipay_mcc_name || ''}` }}
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :title="`业务开通类型：${feeType[config.fee_type]}`" :column="1">
            <el-descriptions-item label="是否默认通道">
              {{ config.is_default | isDefaultFormat }}
              <span v-if="config.business_stat === 'S' && config.is_default !== '1'" class="val-class">
                <el-button
                  class="descriptions-button"
                  type="text"
                  :disabled="config.ali_apply_info.order_status !== 'AUDIT_PASS'"
                  @click="openChangeDefaultDialog(config)"
                >
                  切换为默认通道
                </el-button>
                <el-tooltip
                  v-if="config.ali_apply_info.order_status !== 'AUDIT_PASS'"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <div slot="content">该通道尚未完成支付宝实名认证，请完成认证后进行通道切换</div>
                  <i class="el-icon-question"></i>
                </el-tooltip>
              </span>
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :column="1" :colon="false">
            <el-descriptions-item v-if="config.alipay_payment_conf">
              <el-table :data="config.alipay_payment_conf.qry_alipay_payment_config_list" style="width: 100%">
                <el-table-column prop="busi_type_desc" label="支付类型"></el-table-column>
                <el-table-column label="开关标记">
                  <template slot-scope="{ row }">
                    {{ row.switch_state | configFlagFormat }}
                  </template>
                </el-table-column>
                <el-table-column prop="rate" label="手续费率">
                  <template slot-scope="{ row }">
                    <span v-if="row.query_fee_formula_info_list.length">
                      {{ row.query_fee_formula_info_list[0].formula_desc }}
                    </span>
                    <span v-else>--</span>
                  </template>
                </el-table-column>
                <el-table-column label="是否仅支持借记卡">
                  <template slot-scope="{ row }">
                    {{ row.sustain_debit | isDefaultFormat }}
                  </template>
                </el-table-column>
              </el-table>
            </el-descriptions-item>
          </el-descriptions>
          <template v-if="index === info.length - 1">
            <el-descriptions v-if="!fromMyFlag">
              <el-descriptions-item label="实名认证申请单状态">
                {{ config.ali_apply_info.order_status | orderApplyFormat }}
              </el-descriptions-item>
              <template v-if="showAliRealNameBtn(config.ali_apply_info.order_status)">
                <el-descriptions-item label="实名认证">
                  <el-button class="descriptions-button-only" type="text" @click="hrefWxRealName(config)">
                    实名认证
                  </el-button>
                </el-descriptions-item>
                <el-descriptions-item v-if="showRejectReason(config.ali_apply_info.order_status)" label="驳回原因">
                  <span class="val-class">{{ config.ali_apply_info.reject_reason }}</span>
                </el-descriptions-item>
              </template>
              <el-descriptions-item v-if="showQrcodeBtn(config.ali_apply_info.order_status)" label="二维码信息">
                <el-button class="descriptions-button-only" type="text" @click="aliQrcodeWxShow(config)">
                  查看二维码
                </el-button>
              </el-descriptions-item>
              <el-descriptions-item label="入驻状态">
                <span
                  class="val-class"
                  :class="{
                    'success-green': config.business_stat == 'S',
                    'error-red': config.business_stat == 'F',
                    'load-blue': config.business_stat == 'P',
                  }"
                >
                  {{ config.business_stat | businessStatFormat }}
                </span>
                <template v-if="config.business_stat == 'F'">
                  <span>
                    <el-tooltip class="item" effect="light" placement="top-start">
                      <div slot="content">{{ config.resp_desc }}</div>
                      <i class="el-icon-question"></i>
                    </el-tooltip>
                  </span>
                  <!-- <el-button type="text" class="descriptions-button" @click="openReapplyDrawer(config)">
                    重新申请
                  </el-button> -->
                </template>
              </el-descriptions-item>
              <el-descriptions-item v-if="config.indirect_level === 'INDIRECT_LEVEL_M1'" label="">
                <template slot="label">
                  <span>支付宝等级</span>
                  <el-link
                    type="primary"
                    :underline="false"
                    href="https://doc.open.alipay.com/docs/doc.htm?docType=1&articleId=106509"
                    target="_blank"
                  >
                    <i class="el-icon-question"></i>
                  </el-link>
                </template>
                <span>{{ config.indirect_level | indirectLevelFormat }}</span>
                <el-button class="descriptions-button-only" type="text" @click="updateDialog(config, key)">
                  升级
                </el-button>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions v-if="config.ali_apply_info.check_result_list" :column="1" :colon="false">
              <el-descriptions-item>
                <el-table :data="config.ali_apply_info.check_result_list" style="width: 100%">
                  <el-table-column prop="bank_mer_code" label="支付宝子商户号" />
                  <el-table-column prop="channel_type" label="通道类型">
                    <template slot-scope="{ row }">
                      {{ row.channel_type | channelTypeFormat }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="check_result" label="实名认证授权状态">
                    <template slot-scope="{ row }">
                      {{ row.check_result | checkResultFormat }}
                    </template>
                  </el-table-column>
                </el-table>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions v-if="config.alipay_payment_conf">
              <el-descriptions-item label="手续费内外扣标记">
                {{ config.alipay_payment_conf.out_fee_flag | outFeeFlagFormat }}
              </el-descriptions-item>
              <template v-if="config.alipay_payment_conf.out_fee_flag === '1'">
                <el-descriptions-item label="手续费外扣ID">
                  {{ config.alipay_payment_conf.out_fee_huifuid }}
                </el-descriptions-item>
                <el-descriptions-item label="手续费外扣子账户号">
                  {{ config.alipay_payment_conf.out_fee_acctid }}
                </el-descriptions-item>
              </template>
              <el-descriptions-item label="手续费收取类型">
                {{ config.alipay_payment_conf.fee_charge_type | feeChargeTypeFormat }}
              </el-descriptions-item>
            </el-descriptions>
          </template>
        </div>
      </CommonCollapseItem>
    </el-collapse>
    <!-- 防断联子商户 -->
    <el-table v-if="tableData.length" :data="tableData">
      <el-table-column prop="sub_mer_code" label="支付宝子商户号"></el-table-column>
      <el-table-column label="通道类型">
        <template slot-scope="{ row }">
          {{ row.sub_channel_type | channelTypeFormat }}
        </template>
      </el-table-column>
      <el-table-column label="实名申请状态">
        <template slot-scope="{ row }">
          {{ row.real_name_apply_status | realNameApplyStatusFormat }}
        </template>
      </el-table-column>
      <el-table-column label="实名授权状态">
        <template slot-scope="{ row }">
          {{ row.real_name_authorize_status | realnameAuthStatFormat }}
        </template>
      </el-table-column>
    </el-table>
    <el-drawer :title="drawerTitle" :append-to-body="true" :visible.sync="aliDrawer" size="50%">
      <AliReapply v-if="drawerTitle === '支付宝重新申请'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
      <AliMerLogo v-if="drawerTitle === '支付成功页商户LOGO配置'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
    </el-drawer>
    <!-- 支付宝等级升级提示弹窗 -->
    <el-dialog title="支付宝等级升级" :visible.sync="aliUpdateDialogVisible" width="400px" center :modal="false">
      <el-alert title="" type="warning" :closable="false" show-icon>
        <template slot="title">
          <span>支付宝等级升级，默认升级至M3 </span>
          <el-link
            type="primary"
            :underline="false"
            href="https://doc.open.alipay.com/docs/doc.htm?docType=1&articleId=106509"
            target="_blank"
          >
            支付宝等级说明
          </el-link>
        </template>
      </el-alert>
      <div style="padding: 20px 0">当前支付宝等级：{{ updateDialogInfo.indirect_level | indirectLevelFormat }}</div>
      <div v-if="updateDialogInfo.last_upgrade_fail_msg">
        升级失败原因：{{ updateDialogInfo.last_upgrade_fail_msg }}
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="aliUpdateDialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="aliChangeDisable" @click="aliUpdateSubmit()">去升级</el-button>
      </span>
    </el-dialog>
    <!-- 支付宝切换为默认通道提示弹窗 -->
    <el-dialog title="切换为默认通道提示" :visible.sync="aliChangeDialogVisible" width="400px" center :modal="false">
      <div>
        <span>您确定要切换为默认通道吗？切换后交易会走此通道，并且费率会发生变化，请确认是否切换！</span>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="aliChangeDialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="aliChangeDisable" @click="aliChangeSubmit">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="支付宝实名认证"
      :visible.sync="aliQrcodeDialogVisible"
      destroy-on-close
      width="500px"
      center
      :modal="false"
    >
      <div class="top-box">
        <p class="p-1">待确认联系信息</p>
        <p class="p-2">
          请联系人
          <span v-if="qrCodeData.contact_name" class="p-2-name">
            {{ qrCodeData.contact_name | contactNameFormat }}
          </span>
          扫描下方二维码，确认联系信息
        </p>
      </div>
      <div class="code-box">
        <div class="code-box-fq">
          <el-avatar ref="qrcodecc" shape="square" fit="contain" :src="qrCodeData.qrcode" :size="230"></el-avatar>
        </div>
        <div class="code-box-device">
          <div>
            注册名称 <span class="device-name">{{ qrCodeData.reg_name }}</span>
          </div>
          <div>
            商户简称 <span class="device-name">{{ qrCodeData.short_name }}</span>
          </div>
          <div>
            子商户号 <span class="device-name">{{ qrCodeData.bank_mer_code }}</span>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { queryMerchDetail } from '../../../../../src/api/bff/merchant';
import { modifyMerAliLeve } from '../../../../../src/api/bffcustmng/merchant';
import { queryApplyInfo } from '../../../../../src/partners-src/api/bff/merchant';
import { defaultMerRegSwitch, querySubMerInfoList } from '../../../../../src/api/merchant';
// import { mapGetters } from 'vuex'; // 枚举常量
import {
  FEE_CHARGE_MAP,
  OPEN_STATUS_MAP,
  OUT_FEE_MAP,
  WECHAT_FEE_MAP,
  YES_STATUS_MAP,
} from '../../../../../src/config/enum-map/business-info-enum'; // 组件
import CommonCollapseItem from '../../../../../src/components/Common/CollapseItem.vue';
import AliReapply from './components/AliReapply.vue';
import AliMerLogo from './components/AliMerLogo.vue'; // 商户切换支付按钮组件
import SwitchPayChannel from './components/SwitchPayChannel.vue';
import { REAL_APPLY_STATUS_MODE } from '../../../../../src/config/enum-map/base-info-enum';

export default {
  name: 'MerchantDetailAliPay',
  components: {
    CommonCollapseItem,
    AliReapply,
    AliMerLogo,
    SwitchPayChannel,
  },
  filters: {
    configFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
    orderApplyFormat(value) {
      const map = {
        AUDITING: '审核中',
        CONTACT_CONFIRM: '待联系人确认',
        LEGAL_CONFIRM: '待法人确认',
        AUDIT_PASS: '审核通过',
        AUDIT_REJECT: '审核失败',
        AUDIT_FREEZE: '已冻结',
        CANCELED: '已撤回',
        UN_SUBMIT_APPLICATION: '待申请',
        NOT_APPLY: '未申请',
      };
      return map[value] || value;
    },
    businessStatFormat(value) {
      const map = { P: '审核中', S: '成功', F: '失败' };
      return map[value] || value;
    },
    isDefaultFormat(value) {
      return YES_STATUS_MAP[value] || value;
    },
    channelTypeFormat(value) {
      const channelTypeMap = { U: '银联', N: '网联' };
      return channelTypeMap[value] || value;
    },
    checkResultFormat(value) {
      const checkResultMap = {
        AUTHORIZED: '已授权',
        UNAUTHORIZED: '未授权',
        CLOSED: '已销户',
      };
      return checkResultMap[value] || '未授权';
    },
    contactNameFormat(value) {
      // value
      if (value) {
        const lastChar = value[value.length - 1]; // 获取最后一个字符
        return '*'.repeat(value.length - 1) + lastChar;
      }
      return '';
    },
    indirectLevelFormat(value) {
      const map = {
        INDIRECT_LEVEL_M1: 'M1',
        INDIRECT_LEVEL_M2: 'M2',
        INDIRECT_LEVEL_M3: 'M3',
        INDIRECT_LEVEL_M4: 'M4',
      };
      return map[value] || value;
    },
    realnameAuthStatFormat(value) {
      const map = { 0: '未授权', 1: '已授权' };
      return map[value] || value;
    },
    realNameApplyStatusFormat(value) {
      return REAL_APPLY_STATUS_MODE[value].text || value;
    },
  },
  props: {
    propsMerName: {
      type: String,
      default: '',
    },
    merType: {
      type: String,
      default: '',
    },
    propsAliPayConfig: {
      type: Object,
      default: () => ({}),
    },
    currentMerRow: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      updateDialogInfo: {},
      aliUpdateForm: {},
      aliUpdateDialogVisible: false,
      aliChangeDialogVisible: false,
      aliDetailInfo: {},
      aliDetailInfo2: null,
      feeType: WECHAT_FEE_MAP,
      aliDrawer: false,
      drawerTitle: '',
      huifu_id: '',
      product_id: '',
      propsInfo: {},
      aliChangeDisable: false,
      changeDefaultInfo: {},
      merchantDetail: {},
      qrCodeData: {},
      aliQrcodeDialogVisible: false,
      loadingFlag: false,
      fromMyFlag: false,
      currentChainsFlag: '', // 复用/自主标记
      currentChainsFlag2: '',
      showReuseConfig: true, // 复用上级商户号时需要隐藏的配置项
      tableData: [],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'mer_huifu_id', 'products', 'channel_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },

    // 是否仅支持借记卡
    sustainDebit() {
      const { qry_alipay_payment_config_list } = this.merchantDetail?.alipay_payment_conf;
      // qry_alipay_payment_config_list
      if (qry_alipay_payment_config_list?.length) {
        const flag = qry_alipay_payment_config_list.some(({ sustain_debit }) => sustain_debit === '1');
        return flag ? '1' : '0';
      }
      return '';
    },
  },
  watch: {
    currentMerRow: {
      deep: true,
      immediate: true,
      /**
       * @description:
       * @return {*}
       */
      handler(newValue) {
        //
        if (newValue?.huifuId && newValue?.productId) {
          this.huifu_id = newValue?.huifuId;
          this.product_id = newValue?.productId;
          this.getMerchantDetail();
        }
      },
    },
  },
  async created() {
    // 判断是不是从我的信息页进来的
    this.fromMyFlag = this.$route.fullPath.includes('/mercon-merch/myinfo');
    // 我的信息页进入
    if (this.fromMyFlag) {
      this.huifu_id = this.mer_huifu_id;
      this.product_id = this.products[0].product_id;
      await this.getMerchantDetail();
    } else {
      const { query, params } = this.$route;
      const routerData = query?.query || params?.query;
      const queryData = routerData ? JSON.parse(decodeURIComponent(routerData)) : {};
      //
      if (queryData.mer_huifu_id && queryData.product_id) {
        this.huifu_id = queryData.mer_huifu_id;
        this.product_id = queryData.product_id;
        await this.getMerchantDetail();
      }
    }
  },
  methods: {
    /**
     * 显示实名认证
     * @description:
     * @param {*} order_status
     * @return {*}
     */
    showAliRealNameBtn(order_status) {
      const validArr = ['UN_SUBMIT_APPLICATION', 'AUDIT_REJECT', 'CANCELED', 'NOT_APPLY'];
      return validArr.includes(order_status);
    },
    /**
     * 显示二维码
     * @param {*} order_status
     * @return {*}
     */
    showQrcodeBtn(order_status) {
      const validArr = ['AUDIT_PASS', 'LEGAL_CONFIRM', 'CONTACT_CONFIRM', 'AUDIT_FREEZE'];
      return validArr.includes(order_status);
    },
    /**
     * 是否显示驳回原因
     * @return {*}
     */
    showRejectReason(order_status) {
      const validArr = ['AUDIT_REJECT', 'AUDIT_FREEZE'];
      return validArr.includes(order_status);
    },
    /**
     * 支付宝升级弹窗
     * @param {*} row
     * @return {*}
     */
    updateDialog(config, bankChannelNo) {
      const { sub_mer_id, indirect_level, last_upgrade_fail_msg } = config;
      this.updateDialogInfo = {
        indirect_level,
        last_upgrade_fail_msg,
      };
      this.aliUpdateForm.payWay = 'A';
      this.aliUpdateForm.bankChannelNo = bankChannelNo;
      this.aliUpdateForm.feeType = '02';
      this.aliUpdateForm.subMerId = sub_mer_id;
      this.aliUpdateDialogVisible = true;
    },
    // z支付宝升级提交
    async aliUpdateSubmit() {
      const reqData = {
        huifuId: this.huifu_id,
        productId: this.product_id,
        indirectLevel: 'INDIRECT_LEVEL_M3',
        ...this.aliUpdateForm,
      };
      await modifyMerAliLeve(reqData);
      this.$message.success('商户升级成功');
      this.aliUpdateDialogVisible = false;
      this.refresh();
    },
    /**
     * refresh
     * @return {void}
     */
    refresh() {
      this.getMerchantDetail();
    },
    /**
     * 打开弹窗
     * @param {*} config
     * @return {*}
     */
    openAliMerLogoDrawer() {
      this.drawerTitle = '支付成功页商户LOGO配置';
      let aliDetail;
      if (Object.values(this.aliDetailInfo)[0]) {
        aliDetail = Object.values(this.aliDetailInfo)[0][0];
      } else if (Object.values(this.aliDetailInfo2)[0]) {
        aliDetail = Object.values(this.aliDetailInfo2)[0][0];
      }
      if (aliDetail) {
        const { sub_mer_id, ali_mer_logo } = aliDetail;
        if (sub_mer_id) {
          this.propsInfo = {
            huifu_id: this.huifu_id, //huifuId
            product_id: this.product_id, //产品编号
            mer_name: this.propsMerName,
            fee_type: '02',
            sub_mer_id,
            ali_mer_logo,
          };
          this.aliDrawer = true;
        } else {
          this.$message.warning('您尚未入驻渠道，请先入渠道');
        }
      } else {
        this.$message.warning('您尚未入驻渠道，请先入驻渠道');
      }
    },
    /**
     * 关闭弹窗
     * @param {*} type
     * @return {*}
     */
    closeDrawer(type) {
      this.aliDrawer = false;
      // 提交数据 更新详情
      if (type === 'submit') {
        this.getMerchantDetail();
      }
    },
    // 获取商户详情
    async getMerchantDetail() {
      try {
        this.loadingFlag = true;
        const { data } = await queryMerchDetail({
          huifu_id: this.huifu_id,
          product_id: this.product_id,
        });
        this.merchantDetail = data;
        await this.getAliDetail(data);
        await this.getSubMerInfo();
        this.loadingFlag = false;
      } catch (error) {
        this.loadingFlag = false;
      }
    },
    /**
     * 实名认证
     * @param {Object} config
     * @return {void}
     */
    hrefWxRealName(config) {
      const { fee_type, sub_mer_id } = config;
      //支付宝实名认证
      const param = {
        fee_type: fee_type,
        sub_mer_id: sub_mer_id,
        apply_status: '0', //0 未申请 1已拒绝
        huifu_id: this.huifu_id,
        product_id: this.product_id,
        expand_id: this.channelDetail?.channelEntInfo?.huifuId || this.channel_huifu_id, //渠道商id
      };
      const path =
        this.$SYS_ID === '2' ? '/service/merch/paymentConfAliRealName' : '/member/merch/paymentConfWxRealName';
      this.$mainRouter.push({
        path,
        query: {
          query: encodeURIComponent(JSON.stringify(param)),
        },
      });
    },
    /**
     * 支付宝二维码信息
     * @return {void}
     */
    aliQrcodeWxShow(config) {
      // 查找有实名人信息的数据
      if (!config.contract_name) {
        for (const confDetailKey in this.aliDetailInfo) {
          const confDetailData = this.aliDetailInfo[confDetailKey];
          const contractItem = confDetailData.find((v) => v.contract_name);
          //
          if (contractItem) {
            config.contract_name = contractItem.contract_name;
          }
        }
      }

      //支付宝二维码信息
      this.aliQrcodeDialogVisible = true;
      const { ali_apply_info, bank_mer_code, contract_name } = config;
      const { license_info, manage_info, indv_info, cust_type } = this.merchantDetail;
      // 企业商户
      if (cust_type === '1') {
        this.qrCodeData = {
          bank_mer_code,
          qrcode: ali_apply_info?.qrcode,
          reg_name: license_info?.reg_name || '',
          short_name: manage_info?.short_name || '',
          contact_name: contract_name || '',
        };
      } else {
        this.qrCodeData = {
          bank_mer_code,
          qrcode: ali_apply_info?.qrcode,
          reg_name: indv_info?.name || '',
          short_name: indv_info?.short_name || '',
          contact_name: contract_name || '',
        };
      }
    },
    /**
     * 支付宝重新申请
     * @param {*} config
     * @return {*}
     */
    openReapplyDrawer(config) {
      this.drawerTitle = '支付宝重新申请';
      const { fee_type, fee_rule_id, alipay_payment_conf } = config;
      const {
        cust_type,
        big_area_code,
        small_area_code,
        business_code,
        manage_info,
        bank_channel_no,
        is_default,
        trade_route,
      } = this.merchantDetail;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        fee_rule_id,
        cust_type,
        business_code,
        bank_channel_no,
        is_default,
        trade_route,
        big_area: big_area_code,
        small_area: small_area_code,
        alipay_mcc: alipay_payment_conf?.alipay_mcc,
        alipay_cls_code: alipay_payment_conf?.alipay_cls_code,
        qry_alipay_payment_config_list: alipay_payment_conf?.qry_alipay_payment_config_list || [],
        detail_addr: manage_info?.detail_addr,
        upper_huifu_id: this.channelDetail.channelEntInfo.huifuId, //渠道商id
      };
      this.aliDrawer = true;
    },
    /**
     获取支付宝详情，老接口
     * @param {*} data
     * @return {*}
     */
    async getAliDetail(data) {
      const { ali_reg_list, alipay_payment_conf, at_mer_info_list, product_info_list } = data;
      this.aliDetailInfo = {};
      this.aliDetailInfo2 = null;
      let target = null;

      // 判空
      if (at_mer_info_list) {
        target = at_mer_info_list.find((item) => item.chain_flag === 'A');
        // 有target就是复用
        if (target) {
          this.currentChainsFlag = 'Y';
          this.currentChainsFlag2 = 'N';
          // 如果是复用，需要隐藏一些上级商户号配置和信息
          this.showReuseConfig = false;
        } else {
          this.currentChainsFlag = 'N';
          this.currentChainsFlag2 = 'Y';
          this.showReuseConfig = true;
        }
        // at_mer_info_list 不存在。就是自主
      } else {
        this.currentChainsFlag = 'N';
        this.currentChainsFlag2 = 'N';
        this.showReuseConfig = true;
      }

      const info = {};
      const info2 = {};
      let ali_mer_logo = '';
      //
      if (product_info_list?.length > 0) {
        const productInfo = product_info_list[0];
        const businessFileList = productInfo.file_business_info_list || [];
        const file_list = businessFileList.filter((file) => file.file_type === 'F524');
        //
        if (file_list?.length > 0) {
          ali_mer_logo = file_list[0].file_id;
        }
      }
      // 支付宝渠道号列表存在
      if (ali_reg_list?.length) {
        for (let index = 0; index < ali_reg_list.length; index++) {
          const item = ali_reg_list[index];
          item.alipay_payment_conf = this.getAliConfig(item.fee_type, alipay_payment_conf);
          // 成功状态调用接口
          if (item.business_stat === 'S') {
            // eslint-disable-next-line no-await-in-loop
            item.ali_apply_info = await this.getAlipayStatusInfo(item.sub_mer_id, item.fee_type);
          } else {
            item.ali_apply_info = {};
          }

          item.ali_mer_logo = ali_mer_logo;
          // 只在服务商控台
          if (item.using_flag && item.using_flag === 'Y') {
            // 标记相同
            if (info[item.bank_channel_no]) {
              info[item.bank_channel_no].push(item);
            } else {
              info[item.bank_channel_no] = [item];
            }
            // 标记不相同
          } else {
            // info2
            if (info2[item.bank_channel_no]) {
              info2[item.bank_channel_no].push(item);
            } else {
              info2[item.bank_channel_no] = [item];
            }
          }
        }
      }
      this.aliDetailInfo = info;
      // 只在服务商控台
      // 判空
      if (!this.isEmpty(info2)) {
        this.aliDetailInfo2 = info2;
      }
    },
    // 防断联配置
    async getSubMerInfo() {
      const requestData = {
        page_num: 1,
        page_size: 100, //目前防断链开通上限为100
        mer_id: this.huifu_id,
        product_id: this.product_id,
        fee_type: '', //固定02 线下; 若通过商户详情页跳转, 该条件传参则为空
        sub_merchant_flag: 'N', //是否包含下级商户=N, 只查自身
        prevent_flag: 'Y', //防断链标记
        channel_type: 'A',
      };
      const { data } = await querySubMerInfoList(requestData);
      this.tableData = data?.sub_mer_info_list || [];
    },
    /**
     * 对象判空
     * @param {*} obj
     * @return {*}
     */
    isEmpty(obj) {
      return Object.keys(obj).length === 0;
    },
    /**
     * 查询认证状态
     * @param {*} sub_mer_id
     * @return {*}
     */
    async getAlipayStatusInfo(sub_mer_id, fee_type) {
      const { data } = await queryApplyInfo({ huifu_id: this.huifu_id, sub_mer_id, fee_type });
      return data || {};
    },
    /**
     * 获取支付宝配置
     * @param {*} feeType
     * @param {*} config
     * @return {*}
     */
    getAliConfig(feeType, config) {
      const info = JSON.parse(JSON.stringify(config));
      const { qry_alipay_payment_config_list } = info;
      // 费率列表存在
      if (qry_alipay_payment_config_list?.length) {
        const FEE_TYPE_01 = ['D22', 'D23', 'D24'];
        const FEE_TYPE_02 = ['D02', 'D03', 'D04'];
        // 标准费率线上
        if (feeType === '01') {
          info.qry_alipay_payment_config_list = qry_alipay_payment_config_list.filter(({ busi_type }) =>
            FEE_TYPE_01.includes(busi_type),
          );
        }
        // 标准费率线下
        if (feeType === '02') {
          info.qry_alipay_payment_config_list = qry_alipay_payment_config_list.filter(({ busi_type }) =>
            FEE_TYPE_02.includes(busi_type),
          );
        }
      }
      return info;
    },
    /**
     * 打开切换通道弹窗
     * @param {*} config
     * @return {*}
     */
    openChangeDefaultDialog(config) {
      this.changeDefaultInfo = config;
      this.aliChangeDialogVisible = true;
    },
    // 切换为默认通道wx
    async aliChangeSubmit() {
      const { fee_type, sub_mer_id, pay_way } = this.changeDefaultInfo;
      const param = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type, //业务开通类型
        sub_mer_id, //二级商户号
        pay_way, //通道类型, A:支付宝 W:支付宝 U:银联
      };
      try {
        this.aliChangeDisable = true;
        const response = await defaultMerRegSwitch(param);
        // 接口返回成功
        const { order_id } = response;
        const apply_desc = order_id ? `已受理，请等待审核，申请单号：${order_id}` : '操作成功';
        this.aliChangeDialogVisible = false;
        this.$message.success(apply_desc);
        this.aliChangeDisable = false;
        this.getMerchantDetail();
      } catch (error) {
        this.aliChangeDisable = false;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.el-table--fit {
  border-right: 1px solid #e5e6eb;
}

.el-icon-question {
  color: #0d6eff;
  vertical-align: super;
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}

.drawer-box {
  padding: 24px;

  &-footer {
    display: flex;
    justify-content: center;
  }
}

::v-deep .el-drawer__header {
  height: 48px;
  padding: 0 24px;
  border-bottom: 1px solid #e5e6eb;
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  line-height: 48px;
}

.descriptions-button {
  padding: 0;
  margin-left: 8px;
}

.descriptions-button-only {
  padding: 3px 0;
}

.success-green {
  color: #67c23a;
}

.error-red {
  color: #f56c6c;
}

.load-blue {
  color: #409eff;
}

.qr-code-box {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.top-box {
  width: 100%;
  height: 420px;
  background: url('~@/img/bg-ali.png') top no-repeat;
  background-size: 450px, 387px;

  .p-1 {
    padding-top: 152px;
    padding-left: 20px;
    color: #fff;
    font-size: 32px;
    font-weight: 500;
    letter-spacing: 0.38px;
  }

  .p-2 {
    padding-left: 20px;
    color: #fff;
    font-size: 18px;
    letter-spacing: 0;
    text-align: justify;

    .p-2-name {
      padding: 0 5px;
      font-size: 24px;
      font-weight: 500;
    }
  }
}

.code-box {
  position: relative;
  height: 490px;
  margin: -124px 24px 0 24px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 40px 0 #00000012;
  opacity: 1;

  &-fq {
    display: block;
    width: 230px;
    padding-top: 60px;
    margin: 0 auto;

    img {
      border-radius: 10px;
    }
  }

  &-device {
    padding: 20px;
    margin: 40px 20px;
    border-radius: 12px;
    color: #666;
    font-size: 14px;

    .device-name {
      padding-left: 10px;
      color: #333;
    }
  }
}
</style>
