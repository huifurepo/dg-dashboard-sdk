<!-- 商户详情微信支付信息 -->
<template>
  <div v-loading="loadingFlag" class="content">
    <el-descriptions>
      <el-descriptions-item label="是否开通微信预授权">
        {{ merchantDetail.wechat_pay_pre_auth_flag | configFlagFormat }}
      </el-descriptions-item>
      <el-descriptions-item
        v-if="merchantDetail && merchantDetail.wechat_payment_conf && merchantDetail.wechat_payment_conf.fee_min_amt"
        label="最低收取手续费"
      >
        {{ merchantDetail.wechat_payment_conf.fee_min_amt }}元
      </el-descriptions-item>
    </el-descriptions>
    <!-- merType -->
    <SwitchPayChannel
      :huifu-id="huifu_id"
      :mer-type="merType"
      pay-way="W"
      :product-id="product_id"
      channel="微信"
      :current-chains-flag="currentChainsFlag"
      @refresh="refresh"
    ></SwitchPayChannel>

    <el-collapse v-for="(info, key) in wechatDetailInfo" :key="key" class="info-collapse" :value="key">
      <CommonCollapseItem :head-title="`微信渠道号  ${key}`" head-bg-color="grey" :name="key">
        <div v-for="(config, index) in info" :key="key + index">
          <el-descriptions :title="`业务开通类型：${feeType[config.fee_type]}`" :colon="false">
            <template v-if="showReuseConfig">
              <el-descriptions-item v-if="!fromMyFlag" label="">
                <el-button type="text" @click="openWeixinConfig(config)">微信配置</el-button>
              </el-descriptions-item>
              <!-- <el-descriptions-item v-if="!fromMyFlag" label="">
                <el-button type="text" @click="openPrivateSecretDrawer(config)">微信秘钥配置</el-button>
              </el-descriptions-item>
              <el-descriptions-item v-if="!fromMyFlag" label="">
                <el-button type="text" @click="openAuthPathDrawer(config)">支付授权目录配置</el-button>
              </el-descriptions-item>
              <el-descriptions-item v-if="!fromMyFlag" label="">
                <el-button type="text" @click="openAppIdDrawer(config)">特约商户AppID配置</el-button>
              </el-descriptions-item> -->
            </template>
          </el-descriptions>
          <el-descriptions>
            <el-descriptions-item label="二级商户号">
              {{ config.sub_mer_id || '--' }}
            </el-descriptions-item>
            <el-descriptions-item label="微信子商户号">
              {{ config.bank_mer_code || '--' }}
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :column="1">
            <el-descriptions-item label="微信行业类目">
              <template slot="label">
                <span>微信行业类目</span>
                <el-tooltip effect="light" content="有活动报名生效记录时，不允许修改微信行业类目" placement="top-start">
                  <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
                </el-tooltip>
              </template>
              <el-tooltip
                v-if="['756', '761', '773', '774'].includes(config.fee_rule_id)"
                content="提供网上交易场所或信息服务的业务、通讯业务、财经类业务及其他平台服务、医疗、交通出行等实体业务"
                placement="top-start"
                effect="light"
              >
                <span class="val-class">{{ config.fee_rule_name }}</span>
              </el-tooltip>
              <span v-else>
                {{ config.fee_rule_name || '--' }}
              </span>
              <template v-if="showReuseConfig">
                <el-button
                  v-if="showWxMccBtn"
                  type="text"
                  class="descriptions-button"
                  :disabled="config.application_state === 'PROCESSING' || config.effective_state === 'Y'"
                  @click="openCategoryDrawer(config)"
                >
                  <span v-if="config.effective_state === 'Y'">审核中</span>
                  <span v-else>
                    <span v-if="config.application_state === 'PASSED'">审核通过，再次修改</span>
                    <span v-if="config.application_state === 'PROCESSING'">审核中</span>
                    <span v-if="config.application_state === 'FAILED'">审核失败，再次修改</span>
                    <span v-if="!config.application_state">修改</span>
                  </span>
                </el-button>
              </template>
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions>
            <template v-if="config.business_stat == 'S' && !fromMyFlag && showReuseConfig">
              <el-descriptions-item label="实名认证授权状态">
                {{ config.wx_realname_auth_stat | wxRealnameAuthStatFormat }}
              </el-descriptions-item>
              <el-descriptions-item label="实名认证申请单状态">
                <span class="val-class">{{ config.applyment_state | applymentStateFormat }}</span>
                <span>
                  <el-tooltip class="item" effect="light" placement="top-start">
                    <div slot="content">{{ config.applyment_state | applymentStateTipFormat }}</div>
                    <i class="el-icon-question"></i>
                  </el-tooltip>
                </span>
              </el-descriptions-item>
              <template v-if="config.business_stat == 'S' && config.wx_realname_auth_stat == '0'">
                <el-descriptions-item label="实名认证">
                  <el-button class="descriptions-button-only" type="text" @click="hrefWxRealName(config)">
                    实名认证
                  </el-button>
                </el-descriptions-item>
                <el-descriptions-item v-if="config.applyment_state == 'APPLYMENT_STATE_REJECTED'" label="驳回原因">
                  <span class="val-class">{{ config.reject_reason }}</span>
                </el-descriptions-item>
              </template>
              <el-descriptions-item
                v-if="
                  (config.qrcode_data && config.applyment_state === 'APPLYMENT_STATE_PASSED') ||
                  config.applyment_state === 'APPLYMENT_STATE_WAITTING_FOR_CONFIRM_CONTACT'
                "
                label="二维码信息"
              >
                <el-button class="descriptions-button-only" type="text" @click="wxQrcodeWxShow(config)">
                  查看二维码
                </el-button>
              </el-descriptions-item>
            </template>
            <el-descriptions-item v-if="!fromMyFlag && showReuseConfig" label="入驻状态">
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
            <el-descriptions-item label="是否默认通道">
              {{ config.is_default | isDefaultFormat }}
              <span v-if="config.business_stat === 'S' && config.is_default !== '1'" class="val-class">
                <el-button
                  class="descriptions-button"
                  type="text"
                  :disabled="config.wx_realname_auth_stat !== '1' || !showReuseConfig"
                  @click="openChangeDefaultDialog(config)"
                >
                  切换为默认通道
                </el-button>
                <el-tooltip
                  v-if="config.wx_realname_auth_stat !== '1'"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <div slot="content">该通道尚未完成微信实名认证，请完成认证后进行通道切换</div>
                  <i class="el-icon-question"></i>
                </el-tooltip>
              </span>
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :column="1" :colon="false">
            <el-descriptions-item v-if="config.wechat_payment_conf">
              <el-table :data="config.wechat_payment_conf.qry_wechat_payment_conf_list" style="width: 90%">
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
          <el-descriptions
            v-if="config.wechat_payment_conf"
            :key="`key_${key}_${config.fee_rule_id}_${config.fee_type}`"
            title=""
          >
            <el-descriptions-item label="手续费内外扣标记">
              {{ config.wechat_payment_conf.out_fee_flag | outFeeFlagFormat }}
            </el-descriptions-item>
            <template v-if="config.wechat_payment_conf.out_fee_flag === '1'">
              <el-descriptions-item label="手续费外扣ID">
                {{ config.wechat_payment_conf.out_fee_huifuid }}
              </el-descriptions-item>
              <el-descriptions-item label="手续费外扣子账户号">
                {{ config.wechat_payment_conf.out_fee_acctid }}
              </el-descriptions-item>
            </template>
            <el-descriptions-item label="手续费收取类型">
              {{ config.wechat_payment_conf.fee_charge_type | feeChargeTypeFormat }}
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </CommonCollapseItem>
    </el-collapse>

    <el-divider v-if="wechatDetailInfo2"></el-divider>
    <SwitchPayChannel
      v-if="wechatDetailInfo2"
      :mer-type="merType"
      :huifu-id="huifu_id"
      pay-way="W"
      :product-id="product_id"
      channel="微信"
      :current-chains-flag="currentChainsFlag2"
      :hide="showReuseConfig"
      type="isReadonly"
      @refresh="refresh"
    ></SwitchPayChannel>

    <el-collapse v-for="(info, key) in wechatDetailInfo2" :key="key" class="info-collapse" :value="key">
      <CommonCollapseItem :head-title="`微信渠道号  ${key}`" head-bg-color="grey" :name="key">
        <div v-for="(config, index) in info" :key="key + index">
          <el-descriptions :title="`业务开通类型：${feeType[config.fee_type]}`" :colon="false">
            <el-descriptions-item v-if="!fromMyFlag" label="">
              <el-button type="text" @click="openWeixinConfig(config)">微信配置</el-button>
            </el-descriptions-item>
            <!-- <el-descriptions-item v-if="!fromMyFlag" label="">
              <el-button type="text" @click="openPrivateSecretDrawer(config)">微信秘钥配置</el-button>
            </el-descriptions-item>
            <el-descriptions-item v-if="!fromMyFlag" label="">
              <el-button type="text" @click="openAuthPathDrawer(config)">支付授权目录配置</el-button>
            </el-descriptions-item>
            <el-descriptions-item v-if="!fromMyFlag" label="">
              <el-button type="text" @click="openAppIdDrawer(config)">特约商户AppID配置</el-button>
            </el-descriptions-item> -->
          </el-descriptions>
          <el-descriptions>
            <el-descriptions-item label="二级商户号">
              {{ config.sub_mer_id || '--' }}
            </el-descriptions-item>
            <el-descriptions-item label="微信子商户号">
              {{ config.bank_mer_code || '--' }}
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :column="1">
            <el-descriptions-item label="微信行业类目">
              <template slot="label">
                <span>微信行业类目</span>
                <el-tooltip effect="light" content="有活动报名生效记录时，不允许修改微信行业类目" placement="top-start">
                  <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
                </el-tooltip>
              </template>
              <el-tooltip
                v-if="['756', '761', '773', '774'].includes(config.fee_rule_id)"
                content="提供网上交易场所或信息服务的业务、通讯业务、财经类业务及其他平台服务、医疗、交通出行等实体业务"
                placement="top-start"
                effect="light"
              >
                <span class="val-class">{{ config.fee_rule_name }}</span>
              </el-tooltip>
              <span v-else>
                {{ config.fee_rule_name || '--' }}
              </span>
              <el-button
                v-if="showWxMccBtn"
                type="text"
                class="descriptions-button"
                :disabled="config.application_state === 'PROCESSING' || config.effective_state === 'Y'"
                @click="openCategoryDrawer(config)"
              >
                <span v-if="config.effective_state === 'Y'">审核中</span>
                <span v-else>
                  <span v-if="config.application_state === 'PASSED'">审核通过，再次修改</span>
                  <span v-if="config.application_state === 'PROCESSING'">审核中</span>
                  <span v-if="config.application_state === 'FAILED'">审核失败，再次修改</span>
                  <span v-if="!config.application_state">修改</span>
                </span>
              </el-button>
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions>
            <template v-if="config.business_stat == 'S' && !fromMyFlag">
              <el-descriptions-item label="实名认证授权状态">
                {{ config.wx_realname_auth_stat | wxRealnameAuthStatFormat }}
              </el-descriptions-item>
              <el-descriptions-item label="实名认证申请单状态">
                <span class="val-class">{{ config.applyment_state | applymentStateFormat }}</span>
                <span>
                  <el-tooltip class="item" effect="light" placement="top-start">
                    <div slot="content">{{ config.applyment_state | applymentStateTipFormat }}</div>
                    <i class="el-icon-question"></i>
                  </el-tooltip>
                </span>
              </el-descriptions-item>
              <template v-if="config.business_stat == 'S' && config.wx_realname_auth_stat == '0'">
                <el-descriptions-item label="实名认证">
                  <el-button class="descriptions-button-only" type="text" @click="hrefWxRealName(config)">
                    实名认证
                  </el-button>
                </el-descriptions-item>
                <el-descriptions-item v-if="config.applyment_state == 'APPLYMENT_STATE_REJECTED'" label="驳回原因">
                  <span class="val-class">{{ config.reject_reason }}</span>
                </el-descriptions-item>
              </template>
              <el-descriptions-item
                v-if="
                  (config.qrcode_data && config.applyment_state === 'APPLYMENT_STATE_PASSED') ||
                  config.applyment_state === 'APPLYMENT_STATE_WAITTING_FOR_CONFIRM_CONTACT'
                "
                label="二维码信息"
              >
                <el-button class="descriptions-button-only" type="text" @click="wxQrcodeWxShow(config)">
                  查看二维码
                </el-button>
              </el-descriptions-item>
            </template>
            <el-descriptions-item v-if="!fromMyFlag" label="入驻状态">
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
            <el-descriptions-item label="是否默认通道">
              {{ config.is_default | isDefaultFormat }}
              <span v-if="config.business_stat === 'S' && config.is_default !== '1'" class="val-class">
                <el-button
                  class="descriptions-button"
                  type="text"
                  :disabled="config.wx_realname_auth_stat !== '1'"
                  @click="openChangeDefaultDialog(config)"
                >
                  切换为默认通道
                </el-button>
                <el-tooltip
                  v-if="config.wx_realname_auth_stat !== '1'"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <div slot="content">该通道尚未完成微信实名认证，请完成认证后进行通道切换</div>
                  <i class="el-icon-question"></i>
                </el-tooltip>
              </span>
            </el-descriptions-item>
          </el-descriptions>
          <el-descriptions :column="1" :colon="false">
            <el-descriptions-item v-if="config.wechat_payment_conf">
              <el-table :data="config.wechat_payment_conf.qry_wechat_payment_conf_list" style="width: 90%">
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
          <el-descriptions
            v-if="config.wechat_payment_conf"
            :key="`key_${key}_${config.fee_rule_id}_${config.fee_type}`"
            title=""
          >
            <el-descriptions-item label="手续费内外扣标记">
              {{ config.wechat_payment_conf.out_fee_flag | outFeeFlagFormat }}
            </el-descriptions-item>
            <template v-if="config.wechat_payment_conf.out_fee_flag === '1'">
              <el-descriptions-item label="手续费外扣ID">
                {{ config.wechat_payment_conf.out_fee_huifuid }}
              </el-descriptions-item>
              <el-descriptions-item label="手续费外扣子账户号">
                {{ config.wechat_payment_conf.out_fee_acctid }}
              </el-descriptions-item>
            </template>
            <el-descriptions-item label="手续费收取类型">
              {{ config.wechat_payment_conf.fee_charge_type | feeChargeTypeFormat }}
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </CommonCollapseItem>
    </el-collapse>

    <!-- 防断联子商户 -->
    <el-table v-if="tableData.length" :data="tableData">
      <el-table-column prop="sub_mer_code" label="微信子商户号"></el-table-column>
      <el-table-column label="实名申请状态">
        <template slot-scope="{ row }">
          {{ row.real_name_apply_status | realNameApplyStatusFormat }}
        </template>
      </el-table-column>
      <el-table-column label="实名授权状态">
        <template slot-scope="{ row }">
          {{ row.real_name_authorize_status | wxRealnameAuthStatFormat }}
        </template>
      </el-table-column>
    </el-table>
    <!-- 复用上级商户信息 -->

    <el-drawer :title="drawerTitle" :append-to-body="true" :visible.sync="wechatDrawer" size="50%">
      <div class="drawer-box">
        <WechatConfigAll v-if="drawerTitle === '微信配置'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
        <WechatPrivateSecret v-if="drawerTitle === '微信秘钥配置'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
        <WechatAuthPath v-if="drawerTitle === '支付授权目录配置'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
        <WechatAppId v-if="drawerTitle === '特约商户AppID配置'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
        <WechatIndustryCategory
          v-if="drawerTitle === '修改微信行业类目'"
          :props-info="propsInfo"
          @closeDrawer="closeDrawer"
        />
        <WechatReapply v-if="drawerTitle === '微信重新申请'" :props-info="propsInfo" @closeDrawer="closeDrawer" />
      </div>
    </el-drawer>
    <!-- 微信切换为默认通道提示弹窗 -->
    <el-dialog title="切换为默认通道提示" :visible.sync="wxChangeDialogVisible" width="400px" center :modal="false">
      <div>
        <span>您确定要切换为默认通道吗？切换后交易会走此通道，并且费率会发生变化，请确认是否切换！</span>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="wxChangeDialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="wxChangeDisable" @click="wxChangeSubmit">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="微信实名认证"
      :visible.sync="wxQrcodeDialogVisible"
      destroy-on-close
      width="500px"
      centers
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
import { queryModifyWxCategory } from '../../../../../src/partners-src/api/bff/merchant';
import { defaultMerRegSwitch, querySubMerInfoList } from '../../../../../src/api/merchant';
// vuex

// import { mapGetters } from 'vuex'; // 枚举常量
import global from '../../../../../src/global.conf';
import { wxApplymentStateTip } from '../../../../../src/partners-src/api/comm';
import {
  FEE_CHARGE_MAP,
  OPEN_STATUS_MAP,
  OUT_FEE_MAP,
  REALME_STATE_MAP,
  WECHAT_FEE_MAP,
  YES_STATUS_MAP,
} from '../../../../../src/config/enum-map/business-info-enum'; // 组件
import { REAL_APPLY_STATUS_MODE } from '../../../../../src/config/enum-map/base-info-enum';
import CommonCollapseItem from '../../../../../src/components/Common/CollapseItem';
import WechatPrivateSecret from './components/WechatPrivateSecret.vue';
import WechatAuthPath from './components/WechatAuthPath.vue';
import WechatAppId from './components/WechatAppId.vue';
import WechatIndustryCategory from './components/WechatIndustryCategory.vue';
import WechatReapply from './components/WechatReapply.vue'; // 商户切换支付按钮组件
import SwitchPayChannel from './components/SwitchPayChannel.vue';
import WechatConfigAll from './components/WechatConfigAll.vue'; // 商户切换支付按钮组件

export default {
  name: 'MerchantDetailWechatPay',
  components: {
    CommonCollapseItem,
    WechatPrivateSecret,
    WechatAuthPath,
    WechatAppId,
    WechatIndustryCategory,
    WechatReapply,
    SwitchPayChannel,
    WechatConfigAll,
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
    wxRealnameAuthStatFormat(value) {
      const map = { 0: '未授权', 1: '已授权' };
      return map[value] || value;
    },
    applymentStateFormat(value) {
      return REALME_STATE_MAP[value] || value;
    },
    businessStatFormat(value) {
      const map = { P: '审核中', S: '成功', F: '失败' };
      return map[value] || value;
    },
    isDefaultFormat(value) {
      return YES_STATUS_MAP[value] || value;
    },
    applymentStateTipFormat(value) {
      return wxApplymentStateTip(value);
    },
    contactNameFormat(value) {
      //
      if (value) {
        const lastChar = value[value.length - 1]; // 获取最后一个字符
        return '*'.repeat(value.length - 1) + lastChar;
      }
      return '';
    },
    realNameApplyStatusFormat(value) {
      return REAL_APPLY_STATUS_MODE[value].text || value;
    },
  },
  props: {
    propsWechatPayConfig: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
    merType: {
      type: String,
      default: '',
    },
    currentMerRow: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      wxQrcodeDialogVisible: false,
      wxChangeDialogVisible: false,
      drawerTitle: '',
      wechatDetailInfo: {},
      wechatDetailInfo2: null,
      feeType: WECHAT_FEE_MAP,
      wechatDrawer: false,
      privateSecretForm: {},
      huifu_id: '',
      product_id: '',
      propsInfo: {},
      wxChangeDisable: false,
      changeDefaultInfo: {},
      merchantDetail: {},
      qrCodeData: '',
      loadingFlag: false,
      fromMyFlag: false,
      currentChainsFlag: '', // 复用/自主标记
      currentChainsFlag2: '',
      showReuseConfig: true, // 复用上级商户号时需要隐藏的配置项
      tableData: [],
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_level', 'mer_huifu_id', 'products', 'channel_huifu_id']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    channel_level() {
      return this.$hfStore.getters.channel_level;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    // // 判断是否是顶级渠道商
    showWxMccBtn() {
      return this.channel_level === '1';
    },
    // 是否仅支持借记卡
    sustainDebit() {
      const { qry_wechat_payment_conf_list } = this.merchantDetail?.wechat_payment_conf;
      // qry_wechat_payment_conf_list
      if (qry_wechat_payment_conf_list?.length) {
        const flag = qry_wechat_payment_conf_list.some(({ sustain_debit }) => sustain_debit === '1');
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
     * refresh
     * @return {void}
     */
    refresh() {
      this.getMerchantDetail();
    },
    /**
     * 微信二维码信息
     * @param {string} key
     * @param {string} key2
     * @return {void}
     */
    wxQrcodeWxShow(config) {
      this.wxQrcodeDialogVisible = true;
      const { qrcode_data, bank_mer_code, contract_name } = config;
      const { license_info, manage_info, indv_info, cust_type } = this.merchantDetail;
      const qrcode = qrcode_data ? `data:image/jpeg;base64,${qrcode_data}` : '';
      // 企业商户
      if (cust_type === '1') {
        this.qrCodeData = {
          bank_mer_code,
          qrcode,
          reg_name: license_info?.reg_name || '',
          short_name: manage_info?.short_name || '',
          contact_name: contract_name || '',
        };
      } else {
        this.qrCodeData = {
          bank_mer_code,
          qrcode,
          reg_name: indv_info?.name || '',
          short_name: indv_info?.short_name || '',
          contact_name: contract_name || '',
        };
      }
    },
    /**
     * 关闭弹窗
     * @param {*} type
     * @return {*}
     */
    closeDrawer(type) {
      this.wechatDrawer = false;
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
        await this.getWechatDetail(data);
        await this.getSubMerInfo();
        this.loadingFlag = false;
      } catch (error) {
        this.loadingFlag = false;
      }
    },
    /**
     * 微信行业类目查询
     * @param {Object} itemChild 当前数据
     */
    async queryWxModifyWxCategory(fee_type) {
      const params = {
        fee_type,
        huifu_id: this.huifu_id,
        product_id: this.product_id,
      };
      const { data } = await queryModifyWxCategory(params);
      return data?.wx_category_infos?.length ? data?.wx_category_infos[0] : {};
    },
    /**
     * 实名认证
     * @param {string} fee_type
     * @param {string} sub_mer_id
     * @param {string} apply_status
     * @return {void}
     */
    hrefWxRealName(config) {
      const { fee_type, sub_mer_id, applyment_state } = config;
      const map = { APPLYMENT_STATE_REJECTED: '1', APPLYMENT_STATE_NOAPPLY: '0' };
      //微信实名认证
      const param = {
        fee_type: fee_type,
        sub_mer_id: sub_mer_id,
        apply_status: map[applyment_state], //0 未申请 1已拒绝
        huifu_id: this.huifu_id,
        product_id: this.product_id,
        expand_id: this.channelDetail?.channelEntInfo?.huifuId || this.channel_huifu_id, //渠道商id
      };
      const path =
        this.$SYS_ID === '2' ? '/service/merch/paymentConfWxRealName' : '/member/merch/paymentConfWxRealName';
      this.$mainRouter.push({
        path,
        query: {
          query: encodeURIComponent(JSON.stringify(param)),
        },
      });
    },
    /**
     * 微信配置三合一
     * @param {*} config
     * @return {*}
     */
    openWeixinConfig(config) {
      this.drawerTitle = '微信配置';
      const {
        fee_type,
        sub_mer_id,
        wx_woa_path,
        wx_woa_app_id,
        wx_woa_secret,
        wx_applet_app_id,
        wx_applet_secret,
        micro_sub_appid,
      } = config;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        sub_mer_id,
        wx_woa_path,
        wx_woa_app_id,
        wx_woa_secret,
        wx_applet_app_id,
        wx_applet_secret,
        micro_sub_appid,
      };
      this.wechatDrawer = true;
    },
    /**
     *  打开弹窗
     * @description:
     * @param {*} config
     * @return {*}
     */
    openPrivateSecretDrawer(config) {
      this.drawerTitle = '微信秘钥配置';
      const {
        fee_type,
        sub_mer_id,
        wx_woa_path,
        wx_woa_app_id,
        wx_woa_secret,
        wx_applet_app_id,
        wx_applet_secret,
        micro_sub_appid,
      } = config;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        sub_mer_id,
        wx_woa_path,
        wx_woa_app_id,
        wx_woa_secret,
        wx_applet_app_id,
        wx_applet_secret,
        micro_sub_appid,
      };
      this.wechatDrawer = true;
    },
    /**
     * 打开授权目录设置
     * @param {*} config
     * @return {*}
     */
    openAuthPathDrawer(config) {
      this.drawerTitle = '支付授权目录配置';
      const { all_wx_woa_path, fee_type, sub_mer_id } = config;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        all_wx_woa_path,
        sub_mer_id,
      };
      this.wechatDrawer = true;
    },
    /**
     * 打开appid设置
     * @param {*} config
     * @return {*}
     */
    openAppIdDrawer(config) {
      this.drawerTitle = '特约商户AppID配置';
      const { sub_mer_id, fee_type, all_wx_woa_app_id, all_wx_applet_app_id } = config;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        sub_mer_id,
        all_wx_woa_app_id,
        all_wx_applet_app_id,
      };
      this.wechatDrawer = true;
    },
    /**
     * 打开appid设置
     * @param {*} config
     * @return {*}
     */
    openCategoryDrawer(config) {
      this.drawerTitle = '修改微信行业类目';
      const { fee_type, fee_rule_id, bank_channel_no } = config;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        fee_rule_id,
        bank_channel_no,
        cust_type: this.merchantDetail?.cust_type,
        floor_fee_config_list: this.channelDetail?.floorFeeConfigList,
      };
      this.wechatDrawer = true;
    },
    /**
     * 微信重新申请
     * @param {*} config
     * @return {*}
     */
    openReapplyDrawer(config) {
      this.drawerTitle = '微信重新申请';
      const { fee_type, fee_rule_id, wechat_payment_conf } = config;
      const { cust_type, big_area_code, small_area_code, business_code, manage_info } = this.merchantDetail;
      this.propsInfo = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type,
        fee_rule_id,
        cust_type,
        business_code,
        big_area: big_area_code,
        small_area: small_area_code,
        wechat_mcc: wechat_payment_conf?.wechat_mcc,
        qry_wechat_payment_conf_list: wechat_payment_conf?.qry_wechat_payment_conf_list || [],
        detail_addr: manage_info?.detail_addr,
        upper_huifu_id: this.channelDetail.channelEntInfo.huifuId, //渠道商id
      };
      this.wechatDrawer = true;
    },
    /**
     获取微信详情，老接口
     * @param {*} data
     * @return {*}
     */
    async getWechatDetail(data) {
      const { wx_reg_list, wechat_payment_conf, at_mer_info_list } = data;
      // CHAINS("1", "复用全部入驻信息（AT）"),
      // DISSOLVE("2", "不复用入驻信息"),
      // WX("3", "复用微信入驻信息"),
      // ALI("4", "复用支付宝入驻信息"),
      let target = null;
      this.wechatDetailInfo = {};
      this.wechatDetailInfo2 = null;
      // 判空
      if (at_mer_info_list) {
        target = at_mer_info_list.find((item) => item.chain_flag === 'W');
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
      // 微信渠道号列表存在
      if (wx_reg_list?.length) {
        for (let index = 0; index < wx_reg_list.length; index++) {
          const item = wx_reg_list[index];
          item.wechat_payment_conf = this.getWechatConfig(item.fee_type, wechat_payment_conf);
          item.fee_rule_name = this.formatWxIndustryCategory(item?.fee_rule_id);
          // eslint-disable-next-line no-await-in-loop
          const category = await this.queryWxModifyWxCategory(item.fee_type);
          item.application_state = category?.application_state || '';
          item.effective_state = category?.effective_state || '';

          // 只在服务商控台or商户控台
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
      this.wechatDetailInfo = info;
      // 只在服务商控台
      if (!this.isEmpty(info2)) {
        this.wechatDetailInfo2 = info2;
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
        channel_type: 'W',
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
     * 获取微信配置
     * @param {*} feeType
     * @param {*} config
     * @return {*}
     */
    getWechatConfig(feeType, config) {
      const info = JSON.parse(JSON.stringify(config));
      const { qry_wechat_payment_conf_list } = info;
      // 费率列表存在
      if (qry_wechat_payment_conf_list?.length) {
        let feeList = [];
        switch (feeType) {
          case '01':
            // 标准费率线上
            feeList = ['C06', 'C07', 'C23', 'C30'];
            break;
          case '02':
            // 标准费率线下
            feeList = ['C03', 'C04', 'C05'];
            break;
          case '03':
            // 非盈利
            //feeList = ['W103', 'W203', 'W303'];
            feeList = ['C14'];
            break;
          case '04':
            // 缴费
            //feeList = ['W104', 'W204', 'W304'];
            feeList = ['C15'];
            break;
          case '05':
            // 保险
            //feeList = ['W105', 'W205', 'W305'];
            feeList = ['C16'];
            break;
          case '08':
            // 中小幼
            //feeList = ['W108', 'W208', 'W308'];
            feeList = ['C19'];
            break;
          case '13':
            // 游戏
            feeList = ['W113', 'W213', 'W313'];
            break;

          default:
            break;
        }
        info.qry_wechat_payment_conf_list = qry_wechat_payment_conf_list.filter(({ busi_type }) =>
          feeList.includes(busi_type),
        );
      }
      return info;
    },
    /**
     * 根据微信行业类目code获取相应的value
     * @param {Object} fee_rule_id 当前数据 769
     */
    formatWxIndustryCategory(fee_rule_id) {
      // 如果存在微信行业类目code
      if (fee_rule_id) {
        let classTxt;
        // 企业
        if (this.merchantDetail?.cust_type === '1') {
          const groupBitsList = global.WX_INDUSTRY_GROUPS;
          const wxIndustryCategoryDataList = global.WX_INDUSTRY_CATEGORY_OPTIONS;
          global.WX_INDUSTRY_CATEGORY_ENUMS.forEach((v) => {
            const { key, pid, feeType } = v;
            // 如果当前的类目相等
            if (key === fee_rule_id) {
              const groupData = groupBitsList.find((val) => {
                return val.feeType === feeType;
              });

              const CategoryName = wxIndustryCategoryDataList.find((category) => {
                return category.key === pid;
              });
              // 查找到大类
              if (groupData && CategoryName) {
                classTxt = groupData.label + '-' + CategoryName.label;
              }
            }
          });
        } else {
          const xwCategory = {
            770: '线下-小微',
            775: '线上-小微',
          };
          classTxt = xwCategory[fee_rule_id];
        }
        const { getEnumsLabelForKey, WX_INDUSTRY_CATEGORY_ENUMS } = global;
        const feeRuleName = getEnumsLabelForKey(WX_INDUSTRY_CATEGORY_ENUMS, fee_rule_id);
        return `${classTxt}-${fee_rule_id}-${feeRuleName}`;
      }
      return '';
    },
    /**
     * 打开切换通道弹窗
     * @param {*} config
     * @return {*}
     */
    openChangeDefaultDialog(config) {
      this.changeDefaultInfo = config;
      this.wxChangeDialogVisible = true;
    },
    // 切换为默认通道wx
    async wxChangeSubmit() {
      const { fee_type, sub_mer_id, pay_way } = this.changeDefaultInfo;
      const param = {
        huifu_id: this.huifu_id, //huifuId
        product_id: this.product_id, //产品编号
        fee_type, //业务开通类型
        sub_mer_id, //二级商户号
        pay_way, //通道类型, A:支付宝 W:微信 U:银联
      };
      try {
        this.wxChangeDisable = true;
        const response = await defaultMerRegSwitch(param);
        // 接口返回成功
        const { order_id } = response;
        const apply_desc = order_id ? `已受理，请等待审核，申请单号：${order_id}` : '操作成功';
        this.wxChangeDialogVisible = false;
        this.$message.success(apply_desc);
        this.wxChangeDisable = false;
        this.getMerchantDetail();
      } catch (error) {
        this.wxChangeDisable = false;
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

::v-deep .el-collapse-item__content {
  padding-top: 0 !important;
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
  background: url('~@/img/bg-wechat.png') top no-repeat;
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
