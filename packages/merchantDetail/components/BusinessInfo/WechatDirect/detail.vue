<!-- 微信直连支付详情 -->
<template>
  <div class="content">
    <div v-if="openStatus === 'C'" class="top-box">
      <div class="tip-content">
        <p class="tip-title">
          <i class="tip-icon el-icon-warning"></i>
          微信直连业务开通进入待签约状态，请按如下步奏完成签约流程：
        </p>
        <p>1.点击右侧按钮分享签约链接或者二维码给商户管理员，确保为下方选中确认的管理员。</p>
        <p>2.确保使用绑定管理员身份的微信打开签约链接或扫描二维码</p>
        <p>3.等待管理员完成签约。</p>
        <p class="tip-title">注意此流程不会同步返回结果，请稍后刷新页面确认开通结果</p>
      </div>
      <div>
        <el-button @click="copyExample">复制签约链接</el-button>
        <el-popover v-model="popoverVisible" placement="bottom" width="166" trigger="manual">
          <div class="code-box">
            <normal-code
              ref="qrcodecc"
              class="code-box-fq"
              :text="wxDirectConfig.baseInfo.signUrl"
              width="142"
              height="142"
            ></normal-code>
          </div>
          <el-button slot="reference" type="primary" @click="popoverVisible = !popoverVisible">
            分享签约二维码
          </el-button>
        </el-popover>
      </div>
    </div>
    <div v-if="openStatus === 'Y' || wxDirectConfig.baseInfo.wxSubMchId" class="top-box-1">
      <el-button type="primary" size="mini" @click="innerDrawer = true">
        <span>信息变更</span>
        <el-tooltip class="item" effect="dark" content="变更银行账户需等待微信审核" placement="top-start" :tabindex="1">
          <i class="el-icon-question"></i>
        </el-tooltip>
      </el-button>
    </div>
    <el-descriptions class="cut-line">
      <el-descriptions-item label="申请单号">
        <template slot="label">
          <span>申请单号</span>
          <el-tooltip
            effect="light"
            content="此申请单号为微信支付宝返回单号，可在对应控台查询，非申请单号"
            placement="top-start"
          >
            <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </template>
        <span>{{ wxDirectConfig.baseInfo.orderNo }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="开通状态">
        <template slot="label">
          <span>开通状态</span>
          <el-tooltip
            effect="light"
            content="提交申请后请手动刷新页面更新开通状态，审核需要时间请耐心等待。如有问题可登录商户微信控台查看"
            placement="top-start"
          >
            <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </template>
        <el-tooltip
          v-if="openStatus === 'N' || (openStatus === 'F' && wxDirectConfig.baseInfo.wxSubMchId)"
          class="item"
          effect="dark"
          :content="wxDirectConfig.baseInfo.refuseReason"
          placement="top-start"
        >
          <span class="failed">{{ openStatus | configFlagFormat }}</span>
        </el-tooltip>
        <span v-else>{{ openStatus | configFlagFormat }}</span>
      </el-descriptions-item>
      <template v-if="openStatus === 'Y' || wxDirectConfig.baseInfo.wxSubMchId">
        <el-descriptions-item label="微信子商户号">{{ wxDirectConfig.baseInfo.wxSubMchId }}</el-descriptions-item>
        <!-- <el-descriptions-item label="关联品牌">
          <span>{{ wxDirectConfig.baseInfo.brand }}</span>
          <el-button
            v-if="propsMerchantDetailInfo.merType === '2'"
            class="descriptions-item-button"
            type="text"
            @click="dialogOfBrand = true"
          >
            设置
          </el-button>
        </el-descriptions-item> -->
      </template>
    </el-descriptions>
    <el-descriptions title="商户信息" class="cut-line">
      <el-descriptions-item label="商户名称">
        {{ propsMerchantDetailInfo.merName }}
      </el-descriptions-item>
      <el-descriptions-item label="商户身份">
        {{ propsMerchantDetailInfo.custType | custTypeFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="商户号">{{ propsMerchantDetailInfo.huifuId }}</el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="管理员信息">
      <el-descriptions-item label="管理员身份">
        {{ wxDirectConfig.managerInfo.type | managerTypeFormat }}
      </el-descriptions-item>
      <template v-if="wxDirectConfig.managerInfo.type === '2'">
        <el-descriptions-item label="管理员姓名">{{ wxDirectConfig.managerInfo.name }} </el-descriptions-item>
        <el-descriptions-item label="管理员证件类型">
          {{ wxDirectConfig.managerInfo.certType | certTypeFormat }}
        </el-descriptions-item>
        <el-descriptions-item label="管理员证件号码">{{ wxDirectConfig.managerInfo.certNo }}</el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions direction="vertical" :column="6" class="cut-line" :colon="false">
      <template v-if="wxDirectConfig.managerInfo.type === '2'">
        <el-descriptions-item v-for="(item, key) in managerFile" :key="key" :label="attachmentMap[key]">
          <ImagePreview :preview-pic-list="previewManagerList" :file-data="item"></ImagePreview>
        </el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions title="受益人信息">
      <el-descriptions-item label="企业受益人">
        {{ wxDirectConfig.isBenefitPerson | benefitPersonFormat }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions :column="1" class="cut-line" :colon="false">
      <el-descriptions-item v-if="wxDirectConfig.isBenefitPerson === 'N'">
        <el-table :data="wxDirectConfig.beneficiaryInfoList" style="width: 100%">
          <el-table-column type="index" width="50" label="序号"> </el-table-column>
          <el-table-column prop="uboIdDocName" label="姓名"></el-table-column>
          <el-table-column prop="uboIdDocType" label="证件类型">
            <template slot-scope="{ row }">
              {{ row.uboIdDocType | certTypeFormat }}
            </template>
          </el-table-column>
          <el-table-column prop="uboIdDocNumber" label="证件号码"> </el-table-column>
          <el-table-column label="证照有效期">
            <template slot-scope="{ row }">
              {{ legalCertDateFormat(row) }}
            </template>
          </el-table-column>
          <el-table-column prop="uboIdDocAddress" label="地址" width="200"> </el-table-column>
          <el-table-column prop="uboIdDocType" label="补充证件照" fixed="right" width="110">
            <template slot-scope="{ row }">
              <el-button type="text" @click="openDialog(row)">查看</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="费率信息">
      <el-descriptions-item label="基础费率(%)">
        <template slot="label">
          <span>基础费率(%)</span>
          <el-tooltip effect="light" content="不参与活动时的默认费率，由经营类目确定，不可配置" placement="top-start">
            <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </template>
        <span>{{ atCategoryInfo.wxFeeRate }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="参与活动">
        <template slot="label">
          <span>参与活动</span>
          <el-tooltip effect="light" content="不参与活动时的默认费率，由经营类目确定，不可配置" placement="top-start">
            <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </template>
        <span>{{ wxDirectConfig.settleFeeRateInfo.activityFlag | activityFlagFormat }}</span>
      </el-descriptions-item>
      <template v-if="wxDirectConfig.settleFeeRateInfo.activityFlag === 'Y'">
        <el-descriptions-item label="活动名称">泛行业活动</el-descriptions-item>
        <el-descriptions-item label="信用卡费率(%)">
          {{ wxDirectConfig.settleFeeRateInfo.creditActivitiesRate }}
        </el-descriptions-item>
        <el-descriptions-item label="非信用卡费率(%)">
          {{ wxDirectConfig.settleFeeRateInfo.debitActivitiesRate }}
        </el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions direction="vertical" :column="6" class="cut-line" :colon="false">
      <template v-if="wxDirectConfig.settleFeeRateInfo.activityFlag === 'Y'">
        <el-descriptions-item v-for="(item, key) in identityFile" :key="key" :label="attachmentMap[key]">
          <ImagePreview :preview-pic-list="previewIdentityList" :file-data="item"></ImagePreview>
        </el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions v-if="bankAccountInfo" title="结算银行账户信息" class="cut-line">
      <el-descriptions-item label="银行账户类型">
        <span>{{ bankAccountInfo.cardType | bankAccountTypeFormat }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="银行账户名称">
        <span>{{ bankAccountInfo.cardName }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="银行账户号">{{ bankAccountInfo.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="银行开户地区">
        {{ bankAddress }}
      </el-descriptions-item>
      <el-descriptions-item label="银行名称">
        {{ bankAccountInfo.bankName }}
      </el-descriptions-item>
      <el-descriptions-item label="支行名称">
        {{ bankAccountInfo.branchName }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="授权配置"></el-descriptions>
    <div v-for="(value, key, index) in salesScenesInfo" :key="key" :class="{ 'cut-line': index === 5 }">
      <el-descriptions>
        <el-descriptions-item :label="key">{{ value.flag | activityFlagFormat }} </el-descriptions-item>
        <el-descriptions-item :label="value.appIdKey">{{ value.id }} </el-descriptions-item>
      </el-descriptions>
      <el-descriptions v-if="value.flag === 'Y'" direction="vertical" :column="6" :colon="false">
        <template v-for="(item, keys) in salesScenesFile">
          <el-descriptions-item v-if="value[keys]" :key="keys" :label="attachmentMap[keys]">
            <ImagePreview :preview-pic-list="previewSalesScenesList" :file-data="item"></ImagePreview>
          </el-descriptions-item>
        </template>
      </el-descriptions>
    </div>
    <template v-if="wxDirectConfig.wxPaymentTypeInfo">
      <el-descriptions title="支付方式"></el-descriptions>
      <div class="cut-line">
        <el-form ref="formRef" label-position="top">
          <normal-form-item label="已开通支付方式">
            <el-checkbox
              v-if="wxDirectConfig.wxPaymentTypeInfo.microPayFlag"
              v-model="wxDirectConfig.wxPaymentTypeInfo.microPayFlag"
              true-label="Y"
              false-label="N"
            >
              付款码支付
            </el-checkbox>
            <el-checkbox
              v-if="wxDirectConfig.wxPaymentTypeInfo.jsapiFlag"
              v-model="wxDirectConfig.wxPaymentTypeInfo.jsapiFlag"
              true-label="Y"
              false-label="N"
            >
              <span>JSAPI支付</span>
              <el-tooltip class="item" effect="light" placement="top-start">
                <div slot="content">
                  <el-button
                    type="text"
                    :disabled="wxDirectConfig.salesScenesInfo.agentMpAppId === 'wxf3f3dd77f7a2c515'"
                    @click="dialogOfHlm = true"
                  >
                    汇来米台牌配置
                  </el-button>
                </div>
                <i class="el-icon-question"></i>
              </el-tooltip>
            </el-checkbox>
            <el-checkbox
              v-if="wxDirectConfig.wxPaymentTypeInfo.miniAppFlag"
              v-model="wxDirectConfig.wxPaymentTypeInfo.miniAppFlag"
              true-label="Y"
              false-label="N"
            >
              小程序支付
            </el-checkbox>
            <el-checkbox
              v-if="wxDirectConfig.wxPaymentTypeInfo.nativeFlag"
              v-model="wxDirectConfig.wxPaymentTypeInfo.nativeFlag"
              true-label="Y"
              false-label="N"
            >
              Native支付
            </el-checkbox>
            <el-checkbox
              v-if="wxDirectConfig.wxPaymentTypeInfo.appFlag"
              v-model="wxDirectConfig.wxPaymentTypeInfo.appFlag"
              true-label="Y"
              false-label="N"
            >
              APP支付
            </el-checkbox>
          </normal-form-item>
        </el-form>
      </div>
    </template>
    <el-descriptions title="补充材料">
      <el-descriptions-item label="商户微信结算规则ID">
        {{ atCategoryInfo.wxSettlementId }}
      </el-descriptions-item>
      <el-descriptions-item label="商户行业ID">
        {{ atCategoryInfo.wxIndustryName }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions direction="vertical" :column="6" :colon="false">
      <el-descriptions-item v-for="(item, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <ImagePreview :preview-pic-list="previewAttachmentList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
    <div v-if="wxDirectConfig.wxPaymentTypeInfo" class="drawer-footer">
      <el-button class="btn-plain" @click="$emit('closeDrawer')"> 取消</el-button>
      <el-button type="primary" :disabled="confirmDisable" @click="submitModify('pay')"> 确定</el-button>
    </div>
    <el-dialog title="受益人信息" :visible.sync="dialogVisible" width="30%" :modal="false">
      <el-descriptions :column="1">
        <el-descriptions-item label="姓名">
          {{ dialogBenefitInfo.uboIdDocName }}
        </el-descriptions-item>
        <el-descriptions-item label="证件类型">
          {{ dialogBenefitInfo.uboIdDocType | certTypeFormat }}
        </el-descriptions-item>
        <el-descriptions-item label="证件号码">{{ dialogBenefitInfo.uboIdDocNumber }}</el-descriptions-item>
        <el-descriptions-item label="证照有效期">{{ legalCertDateFormat(dialogBenefitInfo) }}</el-descriptions-item>
        <el-descriptions-item label="地址">{{ dialogBenefitInfo.uboIdDocAddress }}</el-descriptions-item>
      </el-descriptions>
      <el-descriptions direction="vertical" :column="4" :colon="false">
        <el-descriptions-item v-for="(item, key) in benefitFile" :key="key" :label="attachmentMap[key]">
          <ImagePreview :preview-pic-list="previewBenefitList" :file-data="item"></ImagePreview>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
    <el-dialog :visible.sync="dialogOfBrand" title="关联品牌" width="30%" :modal="false">
      <el-descriptions :column="1">
        <el-descriptions-item label="微信子商户号">{{ wxDirectConfig.baseInfo.wxSubMchId }}</el-descriptions-item>
      </el-descriptions>
      <el-form ref="brandRef" :model="form" :rules="fromRules">
        <normal-form-item label="品牌名称" prop="brandName">
          <el-input v-model="form.brandName" type="text" placeholder="请输入品牌名称"></el-input>
        </normal-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogOfBrand = false">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog :visible.sync="dialogOfHlm" title="汇来米台牌配置" width="30%" :append-to-body="true">
      <el-form>
        <normal-form-item label="是否使用汇来米台牌">
          <el-switch v-model="hlmOpenStatus"> </el-switch>
        </normal-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogOfHlm = false">取 消</el-button>
        <el-button type="primary" @click="dialogOfHlm = false">确 定</el-button>
      </span>
    </el-dialog>
    <el-drawer title="微信直连" direction="rtl" size="60%" :append-to-body="true" :visible.sync="innerDrawer">
      <div class="content">
        <el-descriptions title="商户信息" class="cut-line">
          <el-descriptions-item label="商户名称">
            {{ propsMerchantDetailInfo.merName }}
          </el-descriptions-item>
          <el-descriptions-item label="商户身份">
            {{ propsMerchantDetailInfo.custType | custTypeFormat }}
          </el-descriptions-item>
          <el-descriptions-item label="商户号">{{ propsMerchantDetailInfo.huifuId }}</el-descriptions-item>
        </el-descriptions>
        <el-descriptions title="结算账户信息"></el-descriptions>
        <el-form ref="formRef" :model="modifyForm" label-position="top">
          <el-row>
            <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
              <normal-form-item label="选择银行卡" prop="cardNo">
                <el-select v-model="modifyForm.accountNumber" placeholder="请选择银行卡" @change="settleCardChange">
                  <el-option
                    v-for="item in validCardList"
                    :key="item.cardNo"
                    :label="`${item.cardNoMask}  ${item.cardName}`"
                    :value="item.cardNo"
                  >
                  </el-option>
                </el-select>
              </normal-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div v-if="modifyForm.accountNumber" class="settle-card-container">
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
            <div class="card-type-lb-1">{{ settleCard.areaStr }}</div>
          </div>
        </div>
        <div class="drawer-footer">
          <el-button class="btn-plain" @click="innerDrawer = false"> 取消</el-button>
          <el-button type="primary" :disabled="confirmDisable" @click="submitModify('card')"> 确定</el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
// 枚举常量
import { GetAreaString, GetFileObj, validTimes, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
import { CUST_MAP, IDENTITY_MAP, MANAGER_TYPE_MAP } from '../../../../../src/config/enum-map/base-info-enum';
import { OPEN_STATUS_DIRECT_MAP, OPEN_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import { wxDirectConfigForm } from '../../../../../src/config/default-form/direct';
import { queryAreaString } from '../../../../../src/api/bffcustmng/common'; //调用bff OCR识别
import { openWxDirect } from '../../../../../src/api/bffcustmng/merchant'; // 枚举常量
import { setBrandName } from '../../../../../src/api/bffcustmng/merchant';
import { queryBindBankList } from '../../../../../src/api/bffcustmng/settle';
// 组件
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
import { cloneDeep } from 'lodash-es';
export default {
  name: 'WechatZlDetailBusiness',
  components: { ImagePreview },
  filters: {
    managerTypeFormat(value) {
      return MANAGER_TYPE_MAP[value] || value;
    },
    custTypeFormat(value) {
      return CUST_MAP[value] || value;
    },
    configFlagFormat(value) {
      return OPEN_STATUS_DIRECT_MAP[value] || '未开通';
    },
    activityFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    certTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
    benefitPersonFormat(value) {
      const map = {
        Y: '法人',
        N: '非法人',
      };
      return map[value] || value;
    },
    bankAccountTypeFormat(value) {
      const map = {
        0: '对公',
        1: '对私',
      };
      return map[value] || value;
    },
  },
  props: {
    propsMerchantDetailInfo: {
      type: Object,
      default: null,
    },
    propsWxDirectConfig: {
      type: Object,
      default: null,
    },
    atCategoryInfo: {
      type: Object,
      default: null,
    },
    huifuId: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      bankAccountInfo: {},
      validCardList: [],
      dialogOfHlm: false,
      hlmOpenStatus: false,
      confirmDisable: false,
      innerDrawer: false,
      settleCard: { areaStr: '' },
      modifyForm: { accountNumber: '' },
      popoverVisible: false,
      dialogVisible: false,
      dialogBenefitInfo: {},
      dialogOfBrand: false,
      attachmentMap: {
        certAvatarPicIdF28: '身份证人像面',
        certNationalEmblemPicIdF29: '身份证国徽面',
        wxBusinessF227: '微信业务办理授权函',
        uboCertPicIdF228: '证件照正面图片',
        uboCertPicIdF229: '证件照反面图片',
        uboPassportPicIdF35: '护照图片',
        identityF75: '特殊资质图片',
        identityF76: '特殊资质图片',
        identityF77: '特殊资质图片',
        identityF78: '特殊资质图片',
        identityF79: '特殊资质图片',
        appFrontPageF65: 'APP首页截图',
        appInnerF67: 'APP应用内截图',
        appLastPageF66: 'APP尾页截图',
        appPageF68: 'APP支付页截图',
        miniPicF60: '小程序截图',
        miniPicF61: '小程序截图',
        miniPicF62: '小程序截图',
        miniPicF63: '小程序截图',
        miniPicF64: '小程序截图',
        mpPicF95: '公众页面截图',
        mpPicF96: '公众页面截图',
        mpPicF97: '公众页面截图',
        mpPicF98: '公众页面截图',
        mpPicF99: '公众页面截图',
        storeFrontDoorPicF50: '店铺门头照',
        storeInnerPicF49: '店铺内景照',
        webAuthF6: '网站授权函',
        weworkPicF70: '企业微信页面截图',
        weworkPicF71: '企业微信页面截图',
        weworkPicF72: '企业微信页面截图',
        weworkPicF73: '企业微信页面截图',
        weworkPicF74: '企业微信页面截图',
        attachmentF85: '补充材料一',
        attachmentF86: '补充材料二',
        attachmentF87: '补充材料三',
        attachmentF88: '补充材料四',
        attachmentF89: '补充材料五',
      },
      form: {
        brandName: '',
        payWay: 'W',
        busiType: '01',
      },
      fromRules: {
        brandName: { required: true, message: '请输入品牌名称', trigger: 'blur' },
      },
      managerFile: {},
      previewManagerList: [],
      benefitFile: {},
      previewBenefitList: [],
      identityFile: {},
      previewIdentityList: [],
      salesScenesFile: {},
      previewSalesScenesList: [],
      attachmentFile: {},
      previewAttachmentList: [],
      wxDirectConfig: JSON.parse(JSON.stringify(wxDirectConfigForm)),
      channel_huifu_id: getChannelHuifuId(),
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    // 开通状态
    openStatus: function () {
      return this.wxDirectConfig?.baseInfo?.openStatus || '';
    },
    // 受益人
    benefitPerson: function () {
      const { custType, entBaseInfo } = this.propsMerchantDetailInfo;
      // 企业商户
      if (custType === '1') {
        return entBaseInfo?.legalCertInfo.isBenefitPerson === 'Y' ? '法人' : '非法人';
      }
      return '法人';
    },
    // 受益人列表
    beneficiaryInfoList: function () {
      return this.propsMerchantDetailInfo?.entBaseInfo?.legalCertInfo?.beneficiaryInfoList || [];
    },
    // 经营场景信息
    // eslint-disable-next-line max-lines-per-function
    salesScenesInfo: function () {
      const {
        appFlag,
        appId,
        appFrontPageF65,
        appInnerF67,
        appLastPageF66,
        appPageF68,
        miniFlag,
        miniAppId,
        miniPicF60,
        miniPicF61,
        miniPicF62,
        miniPicF63,
        miniPicF64,
        mpFlag,
        mpAppId,
        mpPicF95,
        mpPicF96,
        mpPicF97,
        mpPicF98,
        mpPicF99,
        storeFlag,
        storeAppId,
        storeFrontDoorPicF50,
        storeInnerPicF49,
        webAuthF69,
        webDomain,
        webFlag,
        weworkFlag,
        weworkCorpId,
        weworkPicF70,
        weworkPicF71,
        weworkPicF72,
        weworkPicF73,
        weworkPicF74,
      } = this.wxDirectConfig?.salesScenesInfo;
      return {
        线下场所对应商家: {
          flag: storeFlag,
          appIdKey: '线下场所对应商家AppID',
          id: storeAppId,
          storeFrontDoorPicF50,
          storeInnerPicF49,
        },
        公众号: {
          flag: mpFlag,
          appIdKey: '公众号AppID',
          id: mpAppId,
          mpPicF95,
          mpPicF96,
          mpPicF97,
          mpPicF98,
          mpPicF99,
        },
        小程序: {
          flag: miniFlag,
          appIdKey: '小程序AppID',
          id: miniAppId,
          miniPicF60,
          miniPicF61,
          miniPicF62,
          miniPicF63,
          miniPicF64,
        },
        应用App: {
          flag: appFlag,
          appIdKey: '应用AppID',
          id: appId,
          appFrontPageF65,
          appInnerF67,
          appLastPageF66,
          appPageF68,
        },
        授权网址: {
          id: webDomain,
          appIdKey: '授权网址',
          webAuthF69,
          flag: webFlag,
        },
        企业微信: {
          flag: weworkFlag,
          appIdKey: '企业微信CorpId',
          id: weworkCorpId,
          weworkPicF70,
          weworkPicF71,
          weworkPicF72,
          weworkPicF73,
          weworkPicF74,
        },
      };
    },
  },
  asyncComputed: {
    bankAddress: async function () {
      let str = '';
      //
      if (this.bankAccountInfo?.provId) {
        str = `${this.bankAccountInfo.provId}-${this.bankAccountInfo.areaId}`;
      }
      //
      if (str) {
        const list = await GetAreaString([str]);
        this.regAddress = list?.length ? list[0] : '';
        return list?.length ? list[0] : '';
      }
      return '';
    },
  },
  watch: {
    propsWxDirectConfig: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          Object.assign(this.wxDirectConfig, newValue);
        }
      },
    },
  },
  methods: {
    // 复制签约链接
    copyExample() {
      const signUrl = this.wxDirectConfig?.baseInfo?.signUrl || '';
      // navigator clipboard 需要https等安全上下文
      if (navigator.clipboard && window.isSecureContext) {
        // navigator clipboard 向剪贴板写文本
        return navigator.clipboard
          .writeText(signUrl || '')
          .then(() => {
            this.$message.success('复制成功');
          })
          .catch(() => {
            this.$message.warning('复制失败，请手动复制');
          });
      }
      // 创建text area
      const textArea = document.createElement('textarea');
      textArea.value = signUrl;
      // 使text area不在viewport，同时设置不可见
      textArea.style.position = 'absolute';
      textArea.style.opacity = 0;
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      return new Promise((res, rej) => {
        // 执行复制命令并移除文本框
        // eslint-disable-next-line no-unused-expressions
        document.execCommand('copy') ? res() : rej(new Error('复制失败，请手动复制'));
        this.$message.success('复制成功');
        textArea.remove();
      });
    },
    // 初始化数据
    async initData() {
      // 图片地址不存在
      this.previewManagerList = [];
      this.previewIdentityList = [];
      this.previewSalesScenesList = [];
      await this.queryBankCardList();
      await this.getFileUrl();
    },
    /**
     * 查询银行卡列表
     * @param {Object} params
     */
    async queryBankCardList() {
      const { huifuId, productInfo } = this.propsMerchantDetailInfo;
      const defaultParams = {
        huifuId: huifuId,
        productId: productInfo.productId,
        showAcctListFlag: 'Y',
      };
      try {
        this.isLoading = true;
        const { data = {} } = await queryBindBankList(defaultParams);
        this.isLoading = false;
        // 有银行卡
        if (data.resultList?.length) {
          // 有效银行卡
          this.validCardList = data.resultList.filter((item) => item.status === 'N');
          this.bankAccountInfo = this.validCardList.find(
            (item) => item?.cardNo === this.wxDirectConfig?.bankAccountInfo?.accountNumber,
          );
          await this.settleCardChange(this.wxDirectConfig?.bankAccountInfo?.accountNumber);
        }
      } catch (error) {
        this.isLoading = false;
      }
    },
    /**
     * 证照有效期format
     * @param {*} info
     * @return {*}
     */
    legalCertDateFormat(info) {
      const { uboPeriodBegin, uboPeriodEnd, uboValidityType } = info;
      return validTimes(uboPeriodBegin, uboPeriodEnd, uboValidityType);
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      this.previewBenefitList = [];
      for (const key in this.attachmentMap) {
        // 管理员信息材料
        if (this.wxDirectConfig?.managerInfo[key] && !this.managerFile[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.wxDirectConfig?.managerInfo[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.managerFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewManagerList.push(fileUrl);
          }
        }
        // 受益人材料
        if (this.dialogBenefitInfo[key] && !this.benefitFile[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.dialogBenefitInfo[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.benefitFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewBenefitList.push(fileUrl);
          }
        }
        // 经营场景信息
        if (this.wxDirectConfig?.salesScenesInfo[key] && !this.salesScenesFile[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.wxDirectConfig?.salesScenesInfo[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.salesScenesFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewSalesScenesList.push(fileUrl);
          }
        }
        // 特殊资质图片
        if (this.wxDirectConfig?.settleFeeRateInfo[key] && !this.identityFile[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.wxDirectConfig?.settleFeeRateInfo[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.identityFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewIdentityList.push(fileUrl);
          }
        }

        // 特殊资质图片
        if (this.wxDirectConfig?.additionalFileInfo[key] && !this.attachmentFile[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.wxDirectConfig?.additionalFileInfo[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.attachmentFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewAttachmentList.push(fileUrl);
          }
        }
      }
    },
    /**
     * 选择银行卡
     */
    settleCardChange(cardNo) {
      const settleCard = this.validCardList.find((item) => item.cardNo === cardNo) || [];
      this.settleCard = settleCard || {};
      this.modifyForm.accountNumber = cardNo;
      this.getBankArea();
    },
    // 获取银行地区
    async getBankArea() {
      // 获取所有银行名称的省市id
      // 根据省市id的数组，获取对应中文
      const res = await queryAreaString({
        addrList: [`${this.settleCard.provId}-${this.settleCard.areaId}`],
      });
      //
      if (res.data && res.data?.length > 0) {
        this.settleCard.areaStr = res.data[0];
      }
    },
    /**
     *
     * @param {*} type
     */
    getCardType(type) {
      const map = {
        0: '对公',
        1: '对私法人',
        2: '对私非法人',
      };
      return map[type] || type;
    },
    /**
     * 打开弹窗
     * @param {*} row
     * @return {*}
     */
    openDialog(row) {
      this.dialogBenefitInfo = row;
      this.dialogVisible = true;
      this.getFileUrl();
    },
    // 提交品牌设置
    submit() {
      this.$refs.brandRef.validate(async (valid) => {
        // 表单校验
        if (valid) {
          const { huifuId, productInfo } = this.propsMerchantDetailInfo;
          const { wxSubMchId: bankMerCode } = this.wxDirectConfig?.baseInfo;
          const reqData = { ...this.form, huifuId, productId: productInfo?.productId, bankMerCode };
          await setBrandName(reqData);
          this.wxDirectConfig.baseInfo.brand = this.form.brandName;
          this.$message.success('设置品牌成功');
          this.dialogOfBrand = false;
        }
      });
    },
    /**
     * 信息变更提交
     * @param {*} type
     * @return {*}
     */
    async submitModify(type) {
      try {
        this.confirmDisable = true;
        const { huifuId, productInfo } = this.propsMerchantDetailInfo;
        const reqData = cloneDeep(this.wxDirectConfig);
        reqData.huifuId = huifuId;
        reqData.productId = productInfo.productId;
        reqData.operateType = 'UPDATE';
        reqData.upperHuifuId = this.channel_huifu_id;
        reqData.operatorHuifuId = this.channel_huifu_id;
        // 结算卡变更
        if (type === 'card') {
          reqData.bankAccountInfo = { accountNumber: this.modifyForm.accountNumber };
          await openWxDirect(reqData);
          this.innerDrawer = false;
        }
        // 支付方式变更
        if (type === 'pay') {
          // 汇来米配置
          if (this.hlmOpenStatus) {
            reqData.salesScenesInfo.agentMpAppId = 'wxf3f3dd77f7a2c515';
            reqData.salesScenesInfo.agentWxWoaSecret = '2ee7eb527bb7b93cfcb3df9967165390';
          }
          delete reqData.bankAccountInfo;
          await openWxDirect(reqData);
        }
        this.$message.success('提交成功');
      } finally {
        this.confirmDisable = false;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  padding: 24px 24px 90px 24px;
  background: #fff;
  border-radius: 12px;

  .top-box {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 10px 24px 10px 48px;
    margin-bottom: 24px;
    background: #fff7e8;
    line-height: 22px;

    .tip-icon {
      padding-right: 8px;
      margin-left: -28px;
      color: #ff7d00;
    }

    .tip-content {
      padding-right: 48px;
    }

    .tip-title {
      color: #1d2129;
    }
  }

  .cut-line {
    padding-bottom: 16px;
    border-bottom: 1px dashed #e5e6ebff;
  }

  .top-box-1 {
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    margin-bottom: 14px;
  }
}

.tooltips-icon {
  padding-left: 4px;
}

.el-descriptions {
  margin-bottom: 0;
}

.img-box {
  width: 128px;
  height: 128px;
  background-color: #f7f8fa;
  border-radius: 2px;
}

.descriptions-item-button {
  padding: 0 0 0 10px;
  line-height: 22px;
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

.drawer-footer {
  position: absolute;
  z-index: 999;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 14px 0;
  border-top: 1px solid #e5e6eb;
  background: #fff;
  text-align: center;
}
</style>
