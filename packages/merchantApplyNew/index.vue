<template>
  <div ref="merchantMainBox" style="height: 100%; overflow-y: auto">
    <div class="merchant-apply-normal">
      <div ref="merchantApplyRef" class="merchant-apply-content">
        <steps :step-active="stepActive" :step-list="stepList" />
        <!-- 入驻第一步，基础信息 -->
        <merchant-apply-base-info
          v-show="stepActive === 1"
          ref="baseInfoRef"
          :props-product-id="productId"
          :props-create-mode="mode"
          :base-info="baseInfo"
          :scroll-ref="applyRef"
          :step-active="stepActive"
          :props-control-flags.sync="controlFlags"
          :props-option-id="optionId"
          :net-work-state-list="netWorkStateList"
          @update-change-flag="updateChangeFlag"
          @copyInfoInit="copyInfoInit"
        />
        <!-- 入驻第二步，业务信息 -->
        <merchant-apply-business-info
          v-show="stepActive === 2"
          ref="businessInfoRef"
          :mode="mode"
          :base-info="baseInfo"
          :business-info="businessInfo"
          :exit-area-business="exitAreaBusiness"
          :exit-flag="exitFlag"
          :scroll-ref="applyRef"
          :step-active="stepActive"
          :props-control-flags.sync="controlFlags"
          :open-permission-config-flag-list="openPermissionConfigFlagList"
          :all-permission-config-flag-list="allPermissionConfigFlagList"
          :is-permission-sys="isPermissionSys"
          :settle-conf-flag="settleConfFlag"
          :props-option-id="optionId"
          :props-related-huifu-id="relatedHuifuId"
          :mer-type-change-flag="merTypeChangeFlag"
          :apply-id="applyId"
          @getChannelDetailStatus="getChannelDetailStatus"
          @syncFeeRateTemplateCallBack="syncFeeRateTemplateCallBack"
          @syncSphereModuleChange="syncSphereModuleChange"
        />
        <!-- 入驻第三步，入驻成功 -->
        <div
          v-if="stepActive === 3"
          class="apply-success"
          :style="{ width: windowWidth + 'px' }"
        >
          <normal-card :show-border="false">
            <p>
              <img :src="$URL_JFILE_CONFIG.PAGE_SUCCESS" alt="成功" />
            </p>
            <p>{{ applyDesc }}</p>
          </normal-card>
        </div>
        <!-- 底部按钮 -->
        <div v-if="stepActive !== 3" class="footer">
          <el-button v-if="stepActive === 2" @click="previous()"
            >上一步</el-button
          >
          <!-- 入驻详情查看，不可编辑 -->
          <template v-if="mode === 'detail'">
            <el-button type="primary" @click="$router.back()">退出</el-button>
            <el-button
              v-if="stepActive === 1"
              type="primary"
              @click="stepActive = 2"
              >下一步</el-button
            >
          </template>
          <!-- 入驻，可编辑 -->
          <template v-else>
            <el-button type="primary" :loading="buttonLoading" @click="save()"
              >保存</el-button
            >
            <el-button
              type="primary"
              :loading="buttonLoading"
              :disabled="!netWorkRead || nextLock"
              @click="handleBeforeNextStep()"
            >
              {{
                `保存，${stepActive === 1 ? "并跳转至下一步" : "并提交入驻"}`
              }}
            </el-button>
          </template>
          <!-- <el-button v-else type="primary" @click="activeSuccess">完成</el-button> -->
        </div>
        <AgreementSignConfig
          :visible.sync="agreementVisible"
          :base-info="submitDataInfo"
          :template-list="templateList"
          :sign-verify-way-list="signVerifyWayList"
          :exit-flag="exitFlag"
          :only-ele-flag="onlyEleFlag"
          :show-out-order-funds-tip="outOrderFundsStat"
          :offline-gateway-bank-pay-stat="offlineGatewayBankPayStat"
          :only-legal-flag="onlyLegalFlag"
          :not-same-name-card="notSameNameCard"
          call-from="normalApply"
          @confirm="agreementConfirm"
        />
      </div>
    </div>
    <el-dialog title="电子商户配置" :visible.sync="elecacctflag" width="30%">
      <div class="dialog-content">
        您未勾选中信银行e管家业务平台子商户服务协议,不生成协议编号会影响中信开户
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="elecacctflag = false">去勾选</el-button>
        <el-button type="primary" @click="handleSubmit">继续入驻</el-button>
      </span>
    </el-dialog>
    <el-drawer
      title="中信银行e管家业务平台子商户服务协议"
      size="40%"
      :visible.sync="isshowDeal"
      class="drawerbox"
    >
      <div class="drawer-box">
        <el-form
          ref="dealformRef"
          :model="dealform"
          :rules="dealformRules"
          label-width="120px"
          label-position="left"
        >
          <normal-form-item label="联系人手机号">
            <el-input
              v-model="dealform.phone"
              style="width: 300px"
              autocomplete="off"
              disabled
            ></el-input>
          </normal-form-item>
          <normal-form-item label="验证码" prop="code">
            <el-input
              ref="telCode"
              v-model="dealform.code"
              type="text"
              placeholder="请输入短信验证码"
              name="password"
              tabindex="2"
              auto-complete="on"
              maxlength="6"
              style="width: 300px"
              class="tel__login-code"
            />
            <span
              class="tel__login-codebtn"
              :class="{
                'tel__login-codebtned': disabled,
              }"
              @click="bindforgetSendCode"
              >{{ btnText }}</span
            >
          </normal-form-item>
        </el-form>
        <div class="drawer-footer">
          <el-button class="half-btn">取消</el-button>
          <el-button type="primary" class="half-btn" @click="handleSubmit"
            >确定</el-button
          >
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script>
// import { mapGetters, mapMutations } from 'vuex'; // 组件
import MerchantApplyBaseInfo from "./baseInfo";
import MerchantApplyBusinessInfo from "./businessInfo";
import AgreementSignConfig from "@/components/AgreementSignConfig";
import Steps from "@/components/Common/Steps"; // 接口
import { loginNmExistInsp } from "@/api/bffcustmng/user.js";
import {
  checkFourFactor,
  queryExemptAndSupplement,
  queryExitArea,
  queryExpandableBusiInfos,
} from "@/api/bffcustmng/merchant.js";
import {
  applyDraftDetail,
  draftSave,
  draftSubmit,
} from "@/api/bffcustmng/draft.js";
import { checkTriggerRule } from "@/api/bffcustmng/contract"; // 方法
import { openMessageBox } from "@/utils/role-utils";
import { cloneDeep, debounce, indexOf, union } from "lodash-es";
import { EventBus } from "@/utils/comm";
import {
  queryMerchantAuthAndPrice,
  queryMerchantDetail,
} from "@/api/bffcustmng/merchant";
import {
  getSettleStatus,
  syncAgentPayConfigFeeRateList,
  syncCashPayConfigFeeRateList,
  syncOutOrderConfigFeeRateList,
  syncOutOrderNewNetConfigFeeRateList,
  syncOutOrderSuShangConfigFeeRateList,
  syncPermissionConfigFlagList,
  syncPermissionDetailToChannelDetail,
} from "@/utils/syncPermissionFeeRate";
import { sendDealTelVerifyCode } from "@/spin-api/user";
import { getSysId } from "@/utils/auth"; // api
export default {
  name: "MerchantApply",
  components: {
    MerchantApplyBaseInfo,
    MerchantApplyBusinessInfo,
    AgreementSignConfig,
    Steps,
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      isverify: "N", // 是否通过了短信验证
      dealformRules: {
        code: [{ required: true, message: "请输入验证码", trigger: "blur" }],
      },
      disabled: false, // 发送验证码按钮是否禁用
      btnText: "发送验证码",
      dealform: {
        phone: "",
        code: "",
        elecAcctSignSeqId: "",
      },
      smsCodeHas: false, // 短信验证码是否存在
      isshowDeal: false, // 协议弹框是否展示
      elecacctflag: false, // 电子商户配置弹框
      onlyLegalFlag: "N",
      netWorkTimer: null, // 网络超时时，默认处理
      netWorkStateList: {
        queryApplyDetail: false, // 草稿详情查询
        queryExemptInfo: false, // 白名单查询
        queryChannelDetail: false, // 渠道商详情
      }, // 网络数据接口依赖完成列表
      netWorkRead: false, // 网络数据依赖已经完成
      nextLock: false, // 上级商户未配置权限时，禁用保存并下一步操作
      outOrderFundsStat: false, // 是否展示全域资金协议提示信息
      offlineGatewayBankPayStat: false, // 大额支付银行模式
      windowWidth: "1224", //当前屏幕宽度
      // 步骤
      stepActive: 1,
      // 步骤列表
      stepList: ["1 基础信息", "2 业务信息", "3 确认提交"],
      // 三种状态 create-待提交 detail-审核中 modify-退回待修改
      mode: "create",
      // 申请编号
      applyId: "",
      merchantBaseInfo: {}, //商户基本信息
      // 基本信息
      baseInfo: {
        indvBaseInfo: {}, //小微商户
        entBaseInfo: {}, //小微商户
      },
      submitDataInfo: {}, //
      templateList: [],
      // 电子协议签约能力
      signVerifyWayList: [],
      // 业务信息
      businessInfo: {},
      // 返回的申请单号
      orderId: "",
      // 申请展示描述
      applyDesc: "",
      // 退出地区业务，U-银联二维码，B-POS刷卡，A-支付宝，W-微信
      exitAreaBusiness: [],
      // 是否是退出地区 Y-是退出地区 N-非退出地区
      exitFlag: "N",
      // 提交按钮loading
      buttonLoading: false,
      // 协议弹框是否展示
      agreementVisible: false,
      applyRef: null,
      // 各种特殊判断集合
      controlFlags: {
        materialExemptFlags: [], // 材料免除配置
        orgMaterialExemptFlags: [], // 原始服务材料免除配置
        supplementList: [], // 补充材料单个免除配置列表
        filsConfigInfos: [], // 补充材料规则配置
        entType: "", // 公司类型提交的时候用来判断营业执照注册资本是否必填
        licenseCode: "", // 营业执照号用来判断材料免除功能
        certNo: "", // 证件号用来判断材料免除功能
        cardType: "", //结算卡类型 0:对公结算 1:对私法人结算 2:对私非法人结算
        wechatPayPreAuthFlag: "", //微信支付预授权标识
        alipayPreAuthFlag: "", //支付宝支付预授权标识
        preAuthorization: "", //POS刷卡支付预授权标识
        balancePayConfigFlag: "", //余额支付开关标识
        splitConfigFlag: "", //多方分账开关标识
        regName: "",
        legalName: "",
        legalPhone: "",
        name: "",
        mobileNo: "",
        openLicenceF08: "",
        authorizationF15: "",
        isUseBalancePaySupplementExempt: true, // 根据材料后补规则命中设置余额支付材料单个必填判断
        isUseSplitPaySupplementExempt: true, // 根据材料后补规则命中设置分账支付材料单个必填判断
        // 材料后补是否可后补扩展字段（业务模式说明，资金流向说明，功能开通用途说明）开关
        supplementExemptExplain: true,
        mcc: "",
      },
      huifuId: this.$route.query.huifuId, // 用来校验是否需要校验管理员账号
      signUserInfo: {}, //签约人信息
      onlyEleFlag: "N", // 协议签属，支持合利宝协议
      filsAgreementFlag: "N", // 协议是否命中了后补规则
      noticeFlag: "", // 协议通知标识
      openPermissionConfigFlagList: [], // 总部商户权限配置开关列表
      allPermissionConfigFlagList: [], // 所有总部商户权限配置开关列表
      isPermissionSys: false, // 是否是总部商户配置控台
      optionId: "", // 总部方案id
      relatedHuifuId: "", // 上级商户id
      allowUseUpperMerAuth: false,
      productId: "",
      settleConfFlag: "",
      notSameNameCard: false, // 是否是对公非同名卡
      merTypeChangeFlag: false, // 商户类型是否改变
      handleSubmiting: false, // 是否是正在提交数据中
      queryExemptInfoDebounce: null, // 节流查询材料白名单及后补规则
      sphereModuleFlagData: {}, // 各领域支付开关状态数据
      sphereModuleRuleFlagData: {}, // 各领域支付配置规则命中状态数据
    };
  },
  computed: {
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    electRolesInfoTree() {
      return this.$hfStore.getters.electRolesInfoTree;
    },
    user_id() {
      return this.$hfStore.getters.user_id;
    },
    // ...mapGetters(['channel_huifu_id', 'mer_huifu_id', 'channelDetail', 'electRolesInfoTree', 'user_id']),
    // 将材料免除的功能的参数弄成一个集合便于触发接口查询
    materialExemptParams: function () {
      const { licenseCode, certNo, cardType } = this.controlFlags;
      return { licenseCode, certNo, cardType };
    },
    //上级渠道商号，可以为上级渠道商或者上级平台商户
    upperHuifuId: function () {
      return this.mer_huifu_id || this.channel_huifu_id;
    },
  },
  watch: {
    materialExemptParams: {
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function () {
        // 方法存在
        if (!this.queryExemptInfoDebounce) {
          this.queryExemptInfoDebounce = debounce(
            this.queryExemptAndSupplement,
            1500
          );
        }
        this.queryExemptInfoDebounce();
      },
    },
    netWorkStateList: {
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        const stateList = [];
        const netWorkStateKeys = Object.keys(newValue);
        netWorkStateKeys.forEach((key) => {
          // 查询草稿详情
          if (key === "queryApplyDetail") {
            // 存在查询草稿id
            if (this.applyId) {
              stateList.push(newValue[key]);
            }
          } else {
            stateList.push(newValue[key]);
          }
        });
        // 存在等待处理
        if (this.netWorkTimer) {
          clearTimeout(this.netWorkTimer);
        }
        // 判断依赖的服务数据是否都已经加载成功
        if (!stateList.includes(false)) {
          this.netWorkTimer = setTimeout(() => {
            // 交互优化处理
            this.netWorkRead = true;
            this.buttonLoading = false;
          }, 1000);
        } else {
          this.netWorkTimer = setTimeout(() => {
            // 交互优化处理
            this.netWorkRead = true;
            this.buttonLoading = false;
          }, 31000);
        }
      },
    },
  },
  // eslint-disable-next-line max-lines-per-function
  mounted() {
    this.init();
    this.applyRef = this.$refs.merchantApplyRef;
    const traceId = "0087_00008057";
    window.sessionStorage.setItem("traceId", traceId);
    // 商户身份配置监听事件
    EventBus.$on("platformMerInfoConfigHandle", async (syncVal) => {
      // 还原默认值
      if (this.channelDetail) {
        this.channelDetail.isSubMerchant = false;
      }

      // 存在等待处理
      if (this.netWorkTimer) {
        clearTimeout(this.netWorkTimer);
      }

      this.netWorkTimer = setTimeout(() => {
        // 正在提交中
        if (!this.handleSubmiting) {
          // 交互优化处理
          this.netWorkRead = true;
          this.buttonLoading = false;
        }
      }, 3000);
      this.netWorkRead = false;
      this.nextLock = false;

      // 总部商户权限
      const {
        authDetail,
        merType,
        optionId,
        relatedHuifuId,
        upperProductId,
        useBusinessFlag,
        isConfirmAction,
        handleDialogConfirm,
      } = syncVal || {};
      this.optionId = optionId;
      this.relatedHuifuId = relatedHuifuId;

      // 如果是总部商户且为渠道商控台
      if (merType === "L0" && this.$SYS_ID === "2") {
        this.isPermissionSys = true;
      } else {
        this.isPermissionSys = false;
      }
      // 存在总部商户权限配置
      if (
        authDetail &&
        authDetail.headMerOptionConfigList &&
        authDetail.headMerOptionConfigList.length
      ) {
        const obj = authDetail.headMerOptionConfigList.find(
          ({ attributeType }) => attributeType === "allowMerRegFlag"
        );
        // 总部权限方案没有商户进件权限
        if (obj?.attributeValue !== "Y" && merType === "L0") {
          this.$message.warning(
            "所选总部权限方案没有商户进件权限，影响当前总部商户进件。"
          );
          this.netWorkRead = false;
          return;
        }
        // 查找出需要渲染的权限配置项
        this.openPermissionConfigFlagList = [];
        this.allPermissionConfigFlagList = [];
        authDetail.headMerOptionConfigList.forEach((item) => {
          const { attributeValue } = item;
          // 开启的
          if (attributeValue === "Y") {
            this.openPermissionConfigFlagList.push(item);
          }
          // 所有的
          this.allPermissionConfigFlagList.push(item);
        });
        // 手动切换
        if (isConfirmAction) {
          await this.$hfStore.dispatch("channel/getChannelDetail", {
            productId: this.productId,
            huifuId: this.channel_huifu_id,
          });
        }
        // 合并业务与配置权限开关交集
        syncPermissionConfigFlagList(
          this.openPermissionConfigFlagList,
          this.channelDetail
        );
        this.netWorkRead = true;
      }
      // 下级商户
      if (relatedHuifuId && merType === "LXX" && upperProductId) {
        await this.getUpperMerchant(
          {
            huifuId: relatedHuifuId,
            productId: upperProductId,
          },
          useBusinessFlag,
          handleDialogConfirm
        );
      }

      // 还原普通商户渠道商信息
      if (merType === "LX") {
        // 手动切换
        if (isConfirmAction) {
          await this.$hfStore.dispatch("channel/getChannelDetail", {
            productId: this.productId,
            huifuId: this.channel_huifu_id,
          });
        }
        this.netWorkRead = true;
      }

      // 查询材料后补规则
      await this.queryExemptAndSupplement();
      this.upSettleConfigStatus();
    });
    // 缓存数据是否存在
    if (!this.electRolesInfoTree?.length) {
      this.$hfStore.dispatch("areaInfo/getElectRolesInfoTree");
    }
  },
  destroyed() {
    this.$hfStore.commit("channel/SET_CHANNEL_DETAIL");
    // this.SET_CHANNEL_DETAIL({});
    EventBus.$off("platformMerInfoConfigHandle");
  },
  methods: {
    // ...mapMutations('channel', ['SET_CHANNEL_DETAIL']),
    /**
     * 发送短信验证码
     */
    bindforgetSendCode() {
      // 未开始发送倒计时
      if (!this.disabled) {
        const { phone } = this.dealform;
        const submitData = this.getSubmitData();
        sendDealTelVerifyCode({
          phone: phone,
          huifuId:
            submitData.custType === "1"
              ? submitData.entBaseInfo.relatedHuifuId
              : submitData.indvBaseInfo.relatedHuifuId,
          verifyType: "elecAcctSign",
          signAgreementId:
            submitData.otherPayConf.elecAcctConfig.signAgreementId,
          operationType: "sendSmsCode",
          sysId: getSysId(),
        })
          .then((res) => {
            this.dealform.elecAcctSignSeqId = res.data.elecAcctSignSeqId;
            this.$alert("请留意短信验证码", "验证码已发送", {
              confirmButtonText: "知道了",
              dangerouslyUseHTMLString: true,
              iconClass: "el-icon-success",
              showClose: false,
              center: true,
            });
            this.doLoop(60);
          })
          .catch(() => {
            this.smsCodeHas = true;
          });
      }
    },
    /**
     * 验证短信验证码
     */
    forgetSendCode() {
      // 未开始发送倒计时
      return new Promise((resolve, reject) => {
        const { phone } = this.dealform;
        const submitData = this.getSubmitData();
        sendDealTelVerifyCode({
          phone: phone,
          huifuId:
            submitData.custType === "1"
              ? submitData.entBaseInfo.relatedHuifuId
              : submitData.indvBaseInfo.relatedHuifuId,
          verifyType: "elecAcctSign",
          elecAcctSignSeqId:
            submitData.otherPayConf.elecAcctConfig.elecAcctSignSeqId,
          operationType: "identitySmsCode",
          verifyCode: this.dealform.code,
          sysId: getSysId(),
        })
          .then(() => {
            this.isverify = "Y";
            resolve();
          })
          .catch((err) => {
            // this.smsCodeHas = true;
            this.isverify = "N";
            reject(err);
          });
      });
    },
    /**
     * 倒计时开始
     */
    doLoop: function (seconds) {
      this.smsCodeHas = true;
      let secondsTime = seconds ? seconds : 60;
      this.disabled = true;
      this.btnText = secondsTime + "s后重新发送";
      const countdown = setInterval(() => {
        // 倒计时未结束
        if (secondsTime > 0) {
          this.btnText = secondsTime + "s后重新发送";
          --secondsTime;
        } else {
          this.btnText = "获取验证码";
          this.disabled = false;
          clearInterval(countdown);
        }
      }, 1000);
    },
    // 获取渠道商详情服务加载状态
    getChannelDetailStatus(productId) {
      this.productId = productId;
      this.netWorkStateList.queryChannelDetail = true;
    },
    /**
     * 同步自动结算开关状态
     */
    upSettleConfigStatus() {
      const settleCloseStatus = getSettleStatus(this.channelDetail);
      //
      if (!this.businessInfo.settleConfig) {
        this.businessInfo.settleConfig = {};
      }
      // 判断结算是否全部关闭
      if (settleCloseStatus) {
        this.businessInfo.settleConfig.closed = true;
        this.settleConfFlag = "N";
      } else {
        this.settleConfFlag = "Y";
        this.businessInfo.settleConfig.closed = false;
      }
    },
    /**
     * @description:
     * @param {*} param
     * @return {*}
     */
    async getUpperMerchant(param, useBusinessFlag, handleDialogConfirm) {
      const { data } = await queryMerchantAuthAndPrice(param);
      const resData = data?.permissionPayConf;
      // 关联上级商户权限
      if (
        resData?.merOpenConf?.allowCreateLowerMer !== "Y" ||
        resData?.merOpenConf?.allowMerRegFlag !== "Y"
      ) {
        this.$message.warning("关联的上级商户未配置创建商户权限。");
        this.netWorkRead = false;
        this.nextLock = true;
        return;
      }

      // 复用上级的营业执照信息 法人信息
      if (
        resData?.merOpenConf?.allowUseUpperMerAuth === "Y" &&
        useBusinessFlag === "Y" &&
        handleDialogConfirm
      ) {
        const { data: upperDetail } = await queryMerchantDetail(param);
        const { entBaseInfo, indvBaseInfo } = upperDetail;
        //
        if (entBaseInfo?.legalCertInfo) {
          this.$set(
            this.baseInfo.entBaseInfo,
            "legalCertInfo",
            entBaseInfo?.legalCertInfo
          );
        }
        //
        if (entBaseInfo?.licenseInfo) {
          this.$set(
            this.baseInfo.entBaseInfo,
            "licenseInfo",
            entBaseInfo?.licenseInfo
          );
        }
        //
        if (indvBaseInfo) {
          indvBaseInfo.businessInfo = {};
          this.$set(this.baseInfo, "indvBaseInfo", indvBaseInfo);
        }
      }
      // 清洗代发数据结算
      if (
        resData?.otherPayConf?.agentPayConfigFlag === "Y" &&
        resData?.otherPayConf?.agentPayConfig
      ) {
        syncAgentPayConfigFeeRateList(resData.otherPayConf.agentPayConfig);
      }
      // 清洗清结算配置费率校验数据
      if (
        resData.settleConfig?.settleFloorFeeInfos &&
        resData.settleConfig?.settleFloorFeeInfos.length
      ) {
        syncCashPayConfigFeeRateList(
          resData.settleConfig.settleFloorFeeInfos,
          this.channelDetail
        );
      }
      // 清洗全域资金数据结算
      if (
        resData?.otherPayConf?.outOrderFundsFlag === "Y" &&
        resData?.otherPayConf?.outOrderAcctOpenFees
      ) {
        syncOutOrderConfigFeeRateList(
          resData.otherPayConf.outOrderAcctOpenFees,
          this.channelDetail
        );
      }
      // 清洗全域资金(新网)数据结算
      if (
        resData?.otherPayConf?.outOrderFundsNewNetFlag === "Y" &&
        resData?.otherPayConf?.outOrderAcctOpenNewNetFees
      ) {
        syncOutOrderNewNetConfigFeeRateList(
          resData.otherPayConf.outOrderAcctOpenNewNetFees,
          this.channelDetail
        );
      }
      // 清洗全域资金(新网)数据结算
      if (
        resData?.otherPayConf?.outOrderFundsSuShangFlag === "Y" &&
        resData?.otherPayConf?.outOrderAcctOpenSuShangFees
      ) {
        syncOutOrderSuShangConfigFeeRateList(
          resData.otherPayConf.outOrderAcctOpenSuShangFees,
          this.channelDetail
        );
      }
      syncPermissionDetailToChannelDetail(resData, this.channelDetail, true);
      // 保存上级关联的huifuId
      this.channelDetail.__relatedHuifuId__ = param.huifuId;
      this.netWorkRead = true;
    },
    // 初始化页面数据
    init() {
      const { type, apply_id } = this.$route.query;

      this.mode = type;
      this.applyId = apply_id;

      // 存在申请编号，从草稿箱获取准入详情
      if (this.applyId) {
        this.queryApplyDetail(this.applyId);
      }
    },

    /**
     * 获取入驻草稿信息
     * @param {Number} applyId 申请编号
     */
    async queryApplyDetail(applyId) {
      const { data } = await applyDraftDetail({ applyId });
      this.netWorkStateList.queryApplyDetail = true;

      const {
        custType,
        accountInfo,
        entBaseInfo = {},
        enterFeeConfig = {},
        indvBaseInfo = {},
        offlineSceneFlag,
        onlineSceneFlag,
        additionalBusiInfo,
        basePayConf = {},
        cardInfo,
        otherPayConf,
        outFeeConfigList,
        settleConfFlag,
        settleConfig,
        productId,
        // step,
        signUserInfo,
        permissionPayConf,
        otherRegBusiFileInfo,
      } = data;
      // 基本信息
      this.baseInfo = {
        custType,
        accountInfo,
        entBaseInfo,
        indvBaseInfo,
        offlineSceneFlag,
        onlineSceneFlag,
      };

      // 业务信息
      this.businessInfo = {
        additionalBusiInfo,
        basePayConf,
        cardInfo,
        otherPayConf,
        outFeeConfigList,
        settleConfFlag,
        settleConfig,
        productId,
        permissionPayConf,
        enterFeeConfig,
        otherRegBusiFileInfo,
      };
      // 全域资金
      if (permissionPayConf?.otherPayConf?.outOrderAcctOpenFees) {
        const { feeFixAmt, feeRate } =
          permissionPayConf?.otherPayConf?.outOrderAcctOpenFees;
        this.businessInfo.permissionPayConf.otherPayConf.outOrderFundsConfig = {
          feeFixAmt,
          feeRate,
        };
      }
      // 总部方案
      this.optionId = permissionPayConf?.optionId || "";
      // 签约人信息
      this.signUserInfo = signUserInfo;
      // this.stepActive = this.mode === 'modify' ? 1 : Number(step) || 1;
      this.stepActive = 1;
      // 已选择地址的 判断是否是退出地区及更新退出地区业务
      this.updateExitAreaBusiness();
      this.queryIsExitArea();
      // 公司类型的时候用来判断营业执照注册资本是否必填
      // 企业商户
      if (custType === "1") {
        this.controlFlags.entType = entBaseInfo?.businessInfo?.entType;
      }
      const mccControlFlag = {
        wechatPayPreAuthFlag:
          basePayConf?.wechatPayConfig?.wechatPayPreAuthFlag || "",
        alipayPreAuthFlag: basePayConf?.alipayConfig?.alipayPreAuthFlag || "",
        preAuthorization:
          basePayConf?.bankcardPaymentConf?.preAuthorization || "",
        balancePayConfigFlag: otherPayConf?.balancePayConfigFlag || "",
        splitConfigFlag: otherPayConf?.splitConfigFlag || "",
      };
      //获取开户许可证文件
      const { openLicenceF08 = "", authorizationF15 = "" } = basePayConf;
      this.controlFlags.openLicenceF08 = openLicenceF08;
      this.controlFlags.authorizationF15 = authorizationF15;
      this.controlFlags = { ...this.controlFlags, ...mccControlFlag };
    },

    // 跳转到上一步,基础信息
    previous() {
      //
      if (this.mode === "detail") {
        // 保存业务信息
        // this.businessInfo = this.$refs.businessInfoRef?.getFormData() || {};
        this.stepActive = 1;
      } else {
        // 保存业务信息
        this.businessInfo = this.$refs.businessInfoRef?.getFormData() || {};
        this.stepActive = 1;
      }
      // 还原滚动条到最顶部
      this.$nextTick(() => {
        this.$refs.merchantMainBox.scrollTop = 0;
      });
      this.merTypeChangeFlag = false;
    },
    // 获取基础信息,把企业默认字段加上防止切换报错
    getBaseInfo() {
      const baseInfo = this.$refs.baseInfoRef?.getFormData() || {};
      return { entBaseInfo: {}, ...baseInfo };
    },
    // 调用保存
    save() {
      this.merTypeChangeFlag = false;
      // 保存基础信息
      this.baseInfo = this.getBaseInfo();
      // 保存业务信息
      this.businessInfo = this.$refs.businessInfoRef?.getFormData() || {};
      // 提交保存数据
      this.merDraftSave();
    },
    // 保存跳转到下一步之前校验弹窗提示
    handleBeforeNextStep() {
      // 保存并跳转下一步
      if (this.stepActive === 1) {
      } else {
        this.merTypeChangeFlag = false;
      }

      // 网络数据没有加载成功，不触发事件
      if (!this.netWorkRead) {
        return;
      }
      // 表单信息校验
      const baseValidate = this.$refs.baseInfoRef.validateForm();
      // 第一步且校验没通过
      if (this.stepActive === 1 && !baseValidate) {
        this.$confirm("基础信息未填写完善，是否跳到下一步？", "", {
          type: "warning",
        }).then(() => {
          this.saveAndNextStep();
        });
      } else {
        this.saveAndNextStep();
      }
    },
    // 点击 保存并进入下一步 或者 保存提交 按钮
    async saveAndNextStep() {
      // 获取基础信息
      this.baseInfo = this.getBaseInfo();
      this.businessInfo = this.$refs.businessInfoRef?.getFormData() || {};
      const { loginName } = this.baseInfo.accountInfo || {};
      // // 管理员账号不为空 并且类型为新开入驻则校验是否重复
      if (loginName && this.mode === "create" && !this.huifuId) {
        // 校验管理员账号重复
        await loginNmExistInsp({ loginName });
      }
      // 保存进入下一步
      if (this.stepActive === 1) {
        this.stepActive++;
        this.updateExitAreaBusiness();
        this.queryIsExitArea();
        // 提交保存数据
        await this.merDraftSave();
        // 还原滚动条到最顶部
        this.$nextTick(() => {
          this.$nextTick(() => {
            this.$refs.merchantMainBox.scrollTop = 0;
          });
        });
      }
      // 保存提交
      else {
        const submitData = this.getSubmitData();
        // 如果是企业商户且未勾选协议（signSuccessFlag为N），并且签署模式为01或02，则显示电子商户提示弹框
        if (
          (submitData.otherPayConf?.elecAcctConfig?.signingMode === "01" ||
            submitData.otherPayConf?.elecAcctConfig?.signingMode === "02") &&
          submitData.otherPayConf?.elecAcctConfig?.signSuccessFlag === "N" &&
          submitData.custType === "1"
        ) {
          this.elecacctflag = true;
        }
        // 如果是企业商户且已勾选协议但没有签约成功过（sendSmsFlag为N），则展示发送短信验证码弹框
        else if (
          submitData.otherPayConf?.elecAcctConfig?.signingMode === "01" &&
          submitData.otherPayConf?.elecAcctConfig?.signSuccessFlag === "Y" &&
          submitData.otherPayConf?.elecAcctConfig?.sendSmsFlag !== "Y" &&
          submitData.custType === "1"
        ) {
          // this.handleSubmit();
          if (submitData.custType === "1") {
            this.dealform.phone =
              this.baseInfo.entBaseInfo.contactInfo.contactMobileNo;
          }
          // 设置联系人手机号
          else if (submitData.custType === "2") {
            this.dealform.phone = this.baseInfo.indvBaseInfo.mobileNo;
          }
          this.isshowDeal = true;
        } else {
          this.isverify = "Y";
          this.handleSubmit();
        }
      }
    },

    // 入驻完成
    activeSuccess() {
      const pathName = this.orderId ? "MerchApplyInfoListNew" : "MerchListNew";

      this.$router.push({
        name: pathName,
      });
    },

    // 保存信息
    async merDraftSave() {
      const applyData = this.getSubmitData();
      const { data } = await draftSave(applyData);

      this.applyId = data.applyId || "";
      this.$message({
        type: "success",
        message: "操作成功",
      });
    },

    // 整合提交数据
    getSubmitData() {
      const {
        accountInfo,
        entBaseInfo,
        indvBaseInfo,
        custType,
        offlineSceneFlag,
        onlineSceneFlag,
      } = this.baseInfo;
      const applyData = {
        ...this.businessInfo,
        accountInfo,
        custType,
        offlineSceneFlag,
        onlineSceneFlag,
        step: this.stepActive,
        // 入驻类型 A01-自主注册 A02-商户入驻 A03-多通道入驻 A04-大额入驻 A05-银行入驻（招商银行）
        sketchType: "A11",
        applyId: this.applyId,
        upperChannelInfo: {
          upperHuifuId: this.channel_huifu_id,
        },
        signUserInfo: this.signUserInfo,
      };
      // 企业商户
      if (custType === "1") {
        applyData.entBaseInfo = entBaseInfo;
      } else {
        // 小微商户
        applyData.indvBaseInfo = indvBaseInfo;
      }

      // 存在总部权限配置
      if (this.isPermissionSys) {
        // 无权限配置数据
        if (!applyData.permissionPayConf) {
          applyData.permissionPayConf = {};
        }
        applyData.permissionPayConf.optionId = this.optionId;
      }

      return applyData;
    },

    // 提交入驻
    // eslint-disable-next-line max-lines-per-function, complexity
    async handleSubmit() {
      this.elecacctflag = false;
      this.handleSubmiting = true;
      // 表单信息校验
      const baseValidate = this.$refs.baseInfoRef.validateForm();
      const businessValidate = this.$refs.businessInfoRef.validateForm();
      // 所有校验通过，开始向后端请求
      if (!baseValidate || !businessValidate) {
        this.$message.error(
          "您在第一步或第二步填入的内容存在错误，无法通过检查，烦请您退回第一步页面或在当前页面检查您的各输入项！"
        );
        return;
      }
      const submitData = this.getSubmitData();
      if (
        this.$SYS_ID === "4" &&
        ((submitData.entBaseInfo && !submitData.entBaseInfo.relatedHuifuId) ||
          (submitData.indvBaseInfo && !submitData.indvBaseInfo.relatedHuifuId))
      ) {
        this.$message.error("所属上级商户未选择，请在商户身份配置页进行选择!");
        return;
      }

      this.submitDataInfo = submitData;
      // 获取电子账户配置对象
      const { elecAcctConfig } = submitData?.otherPayConf || {};
      // 如果是企业商户且协议未勾选签约协议，则清空电子账户配置
      if (
        elecAcctConfig?.signSuccessFlag === "N" &&
        this.submitDataInfo.custType === "1" &&
        elecAcctConfig?.signingMode !== ""
      ) {
        this.submitDataInfo.otherPayConf.elecAcctConfig = null;
        this.submitDataInfo.otherPayConf.elecAcctConfigFlag = "N";
        const businessPayConfig = JSON.parse(
          this.submitDataInfo.businessPayConfig
        );
        businessPayConfig.elecAcctConfig = null;
        businessPayConfig.elecAcctConfigFlag = "N";
        this.submitDataInfo.businessPayConfig =
          JSON.stringify(businessPayConfig);
      }
      // 判断是否需要用户输入验证码（企业用户 签约模式为01且勾选协议，尚未发送验证码）
      if (
        elecAcctConfig?.signingMode === "01" &&
        elecAcctConfig?.signSuccessFlag === "Y" &&
        !this.dealform.code &&
        elecAcctConfig?.sendSmsFlag !== "Y" &&
        this.submitDataInfo.custType === "1"
      ) {
        this.$message.error("请您输入验证码");
        return;
      }
      // 如果企业用户已勾选协议并且已发送短信验证，则调用验证码接口验证
      else if (
        elecAcctConfig?.signingMode === "01" &&
        elecAcctConfig?.signSuccessFlag === "Y" &&
        elecAcctConfig?.sendSmsFlag !== "Y" &&
        this.submitDataInfo.custType === "1"
      ) {
        this.submitDataInfo.otherPayConf.elecAcctConfig.elecAcctSignSeqId =
          this.dealform.elecAcctSignSeqId;
        await this.forgetSendCode();
      }
      // 如果已经完成签约或使用其他签约方式（如02/03），则标记为已验证
      else if (
        elecAcctConfig?.sendSmsFlag === "Y" ||
        elecAcctConfig?.signingMode === "02" ||
        elecAcctConfig?.signingMode === "03"
      ) {
        this.isverify = "Y";
      }
      // 对于非企业用户 或 协议未勾选 或未勾选电子商户的情况，直接标记为已验证
      if (
        this.submitDataInfo.custType !== "1" ||
        elecAcctConfig?.signSuccessFlag === "N" ||
        this.submitDataInfo?.otherPayConf?.elecAcctConfigFlag !== "Y" ||
        !elecAcctConfig
      ) {
        this.isverify = "Y";
      }
      // 未通过短信验证不能提交
      if (this.isverify === "N") {
        this.$message.warning("请尝试关闭电子账户配置");
        return;
      }
      // 使用 delete 删除指定字段
      if (submitData?.otherPayConf?.elecAcctConfig) {
        delete submitData.otherPayConf.elecAcctConfig.signingMode;
        // delete submitData.otherPayConf.elecAcctConfig.signAgreementId;
      }
      this.onlyLegalFlag =
        submitData?.settleConfig?.settleType === "2" ? "Y" : "N";
      // eslint-disable-next-line no-warning-comments
      this.isshowDeal = false;
      // 判断是否是非同名卡
      if (submitData?.cardInfo?.__notSameNameCard__) {
        this.notSameNameCard = true;
      } else {
        this.notSameNameCard = false;
      }
      // 删除临时数据
      delete submitData?.cardInfo?.__notSameNameCard__;

      const checkResult = await this.checkRule(submitData);
      // 命中协议, 且未命中了协议后补
      if (
        checkResult === "Y" &&
        this.filsAgreementFlag !== "Y" &&
        this.isverify === "Y"
      ) {
        // 获取全域资金状态
        this.getOutOrderFundsStat(submitData);
        // 获取大额支付银行模式
        this.getOfflineGatewayBankPayStat(submitData);
        this.handleSubmiting = false;
        this.netWorkRead = true;
        this.buttonLoading = false;
        this.agreementVisible = true;
      } else {
        this.submitMerInfo(submitData);
      }
    },

    /**
     * 调用realme接口校验结算人四要素
     * * @param {object} data 四要素信息
     */
    async checkFourFactorRule(data) {
      let returnCheckFlag = true;
      // 银行卡绑定信息
      const cardInfoData = data.cardInfo || {};
      const { cardType, cardName, cardNo, certType, certNo, mp } = cardInfoData;
      const checkData = {
        settleType: cardType,
        name: cardName,
        cardNo,
        certType,
        certNo,
        phone: mp,
      };
      // 对公不校验
      if (cardType === "0") {
        return returnCheckFlag;
        // 对私法人
      } else if (cardType === "1") {
        const { custType } = data;
        // 企业入驻
        if (custType === "1") {
          // 业务信息
          const entBaseInfo = data.entBaseInfo || {};
          // 法人信息
          const { legalCertInfo } = entBaseInfo;
          checkData.certType = legalCertInfo.legalCertType;
          checkData.certNo = legalCertInfo.legalCertNo;
          // 个人
        } else {
          // 个人信息
          const indvBaseInfo = data.indvBaseInfo || {};
          const { certType, certNo } = indvBaseInfo;
          checkData.certType = certType;
          checkData.certNo = certNo;
        }
      }
      const checkFourFactorRes = await checkFourFactor(checkData);
      const resData = checkFourFactorRes.data || {};
      const { checkFlag, checkErrorMsg } = resData;
      // 判断是否验证通过
      if (checkFlag !== "Y") {
        returnCheckFlag = false;
        this.$message.error(checkErrorMsg);
      }

      return returnCheckFlag;
    },

    /**
     * 校验是否需要触发电子协议
     * @param {object} data 入驻信息
     */
    async checkRule(bizContent) {
      bizContent.upperHuifuId = this.channel_huifu_id;
      //
      if (bizContent?.merApply) {
        bizContent.merApply["huifuId"] = "ety";
      }
      bizContent.reqSysId = "bff";
      bizContent.reqSeqId = String(new Date().getTime());
      bizContent.reqDate = this.$moment().format("YYYYMMDD");

      const resp = await checkTriggerRule(bizContent);
      // Y:命中规则，N:未命中
      const {
        checkResult,
        templateList = [],
        onlyEleFlag,
        signVerifyWayList,
        filsAgreementFlag,
        noticeFlag,
      } = resp.data;
      this.templateList = templateList;
      // 同步电子协议签约能力
      this.signVerifyWayList = signVerifyWayList;
      this.onlyEleFlag = onlyEleFlag;
      // 是否命中了材料后补
      this.filsAgreementFlag = filsAgreementFlag;
      // 协议通知标识
      this.noticeFlag = noticeFlag;
      return checkResult;
    },

    /**
     * 入驻信息提交
     * @param {object} submitData
     */
    async submitMerInfo(submitData) {
      this.buttonLoading = true;
      try {
        // 判断是否协议命中了后补规则
        if (this.filsAgreementFlag === "Y") {
          submitData.filsAgreementFlag = "Y";
        }

        // 判断是否命中协议通知标识
        if (this.noticeFlag === "Y") {
          submitData.noticeFlag = "Y";
        }

        const { data, resp_code, resp_desc } = await draftSubmit(submitData);
        const { orderId, huifuId } = data || {};
        // 入驻分为两部，第一步入驻成功第二步失败的情况不校验
        if (resp_code === "800000") {
          this.huifuId = huifuId;
        }
        this.buttonLoading = false;
        this.handleSubmiting = false;
        // 入驻成功
        if (["000000", "900000"].includes(resp_code)) {
          // 存在审核单号
          if (orderId) {
            this.applyDesc =
              "商户入驻申请完成，状态为审核中，申请单号：" +
              orderId +
              "，一个工作日内为您审核完成";
            this.orderId = orderId;
          } else {
            this.applyDesc = "商户入驻申请完成";
          }
          this.windowWidth = this.$refs.merchantApplyRef.offsetWidth;
          this.stepActive = 3;
          window.scrollTo(0, 0);
        }
        //取现卡校验
        else if (resp_code === "BF0999") {
          this.$message.error("银行卡校验失败");
        }
        // 证件号码,结算卡号 触发准入策略 提示添加白名单
        else if (["500058", "500059"].includes(resp_code)) {
          openMessageBox(resp_code).then(() => {
            this.save();
            this.$router.push({
              path: "/merch/white-list/detail",
              query: {
                query: encodeURIComponent(
                  JSON.stringify({ apply_id: this.applyId })
                ),
              },
            });
          });
        } else {
          this.$message.error(resp_desc);
        }
      } catch (err) {
        this.netWorkRead = true;
        this.buttonLoading = false;
        this.handleSubmiting = false;
      }
    },

    /**
     * 协议弹框确认
     * @param {Object} obj
     */
    agreementConfirm(obj) {
      const submitData = this.getSubmitData();
      this.agreementVisible = false;
      Object.assign(submitData, obj);
      this.submitMerInfo(submitData);
    },

    // 判断是否是退出地区
    async queryIsExitArea() {
      const { custType, entBaseInfo, indvBaseInfo } = this.baseInfo;
      const areaList = [];
      // 企业商户
      if (custType === "1") {
        // 经营信息经营省ID市ID
        const { provId, areaId } = entBaseInfo?.businessInfo || {};
        // 营业执照注册省ID市ID
        const { regProvId, regAreaId } = entBaseInfo?.licenseInfo || {};
        // 注册地址存在
        if (provId && areaId) {
          areaList.push({ provId, areaId });
        }
        // 经营地址
        if (regProvId && regAreaId) {
          areaList.push({ provId: regProvId, areaId: regAreaId });
        }
      }
      // 小微商户
      else if (custType === "2") {
        const { provId, areaId } = indvBaseInfo?.businessInfo || {};
        // 经营地址存在
        if (provId && areaId) {
          areaList.push({ provId, areaId });
        }
      }
      // 注册地址，经营地址存在任意一个调用接口
      if (areaList.length) {
        const { data } = await queryExitArea({ cityAndProvs: areaList });
        this.exitFlag = data || "Y";
      }
    },

    // 更新退出地区业务
    updateExitAreaBusiness() {
      const { custType, entBaseInfo, indvBaseInfo } = this.baseInfo;

      // 企业商户
      if (custType === "1") {
        // 经营信息经营省ID市ID
        const { provId = "", areaId = "" } = entBaseInfo?.businessInfo || {};
        // 营业执照注册省ID市ID
        const { regProvId, regAreaId } = entBaseInfo?.licenseInfo || {};
        // 注册地址和经营地址都不存在，不校验
        if (!(provId && areaId) && !(regProvId && regAreaId)) {
          return;
        }
        const params = {};
        // 优先设置provId，areaId
        if (provId && areaId) {
          params.provId = provId;
          params.areaId = areaId;
          // regProvIdd，regAreaId非必填
          if (regProvId && regAreaId) {
            params.regProvId = regProvId;
            params.regAreaId = regAreaId;
          }
        } else {
          params.provId = regProvId;
          params.areaId = regAreaId;
        }
        this.exitAreaStep(params);
      }
      // 个人商户基本信息
      if (custType === "2") {
        const { provId = "", areaId = "" } = indvBaseInfo.businessInfo || {};
        this.exitAreaStep({ provId, areaId });
      }
    },

    /**
     * 银联二维码(U)，银行卡(B)，微信(W)，支付宝(A)根据退出地区显示
     * @param {Object} params
     */
    async exitAreaStep(params) {
      const { provId, areaId } = params;
      // 存在省市
      if (provId && areaId) {
        const { data = {} } = await queryExpandableBusiInfos({
          ...params,
          upperHuifuId: this.channel_huifu_id,
        });
        const businessList = data.supportBusiInfoList || [];
        this.exitAreaBusiness = businessList.map((item) => item.busiType) || [];
      } else {
        this.exitAreaBusiness = [];
      }
    },
    // 材料免除及材料后补规则查询
    async queryExemptAndSupplement() {
      const { licenseCode, certNo } = this.controlFlags;
      // 平台商户channelId传平台商户商户号
      const params = { channelId: this.upperHuifuId, licenseCode, certNo };
      // 下级商户
      if (this.relatedHuifuId) {
        params.headHuifuId = this.relatedHuifuId;
      }
      // // 商户控台
      // if (this.$SYS_ID === '4') {
      //   params.merchantId = this.upperHuifuId;
      // }
      const { data } = await queryExemptAndSupplement(params);
      this.netWorkStateList.queryExemptInfo = true;
      // 处理材料免除及材料后补规则配置
      this.syncExemptAndSupplement(data);
    },
    /**
     * 同步设置材料免除和材料后补规则
     * @param {Object} exemptAndSupplementData
     */
    syncExemptAndSupplement(exemptAndSupplementData) {
      const {
        categoryList, // 材料免除大类
        filsConfigInfos, // 后补规则配置
        filsCategoryList, // 后补材料大类
        balanceFileList, // 余额支付单项材料免除项列表
        payrollFileList, // 代发支付单项材料免除项列表
        splitFileList, // 分账支付单项材料免除项列表
      } = exemptAndSupplementData;
      const tmpData = {};
      const { materialExemptFlags } = this.controlFlags;
      // 合并去重材料免除大类与后补材料大类
      tmpData.materialExemptFlags = union(
        materialExemptFlags,
        categoryList,
        filsCategoryList
      );
      // 保存材料免除白名单大类
      tmpData.orgMaterialExemptFlags = cloneDeep(categoryList) || [];
      // 材料后补是否可后补扩展字段（业务模式说明，资金流向说明，功能开通用途说明）开关
      tmpData.supplementExemptExplain = true;
      // 命中了分账后补规则
      if (filsCategoryList && filsCategoryList.includes("8")) {
        // 关闭分账材料单个校验
        tmpData.isUseSplitPaySupplementExempt = false;
      }
      // 命中了余额支付后补规则
      if (filsCategoryList && filsCategoryList.includes("9")) {
        // 关闭余额支付材料单个校验
        tmpData.isUseBalancePaySupplementExempt = false;
      }
      // 单项材料免除项列表
      tmpData.supplementList = union(
        balanceFileList,
        payrollFileList,
        splitFileList
      );
      // 材料后补规则配置 (configStyle 后补材料支付项类型，例分账支付 configStyle:splitConfig, laterAddedSplitOneRate 分账比例1（20）)
      tmpData.filsConfigInfos = filsConfigInfos || [];
      // 同步到全局权限配置对象
      this.controlFlags = Object.assign(this.controlFlags, tmpData);
    },
    /**
     * 获取全域资金状态
     */
    getOutOrderFundsStat(submitData) {
      const { otherPayConf } = submitData;
      const { outOrderFundsConfig, outOrderFundsFlag } = otherPayConf || {};

      // 判断是否展示全域资金协议提示文案
      if (
        outOrderFundsConfig &&
        !outOrderFundsConfig.cloudAcctInfo &&
        outOrderFundsFlag === "Y"
      ) {
        this.outOrderFundsStat = true;
      } else {
        this.outOrderFundsStat = false;
      }
    },
    /**
     * 获取大额支付银行模式状态
     * @param {*} submitData
     */
    getOfflineGatewayBankPayStat(submitData) {
      const { otherPayConf } = submitData;
      const { largeTransConfigInfo, largeTransPayFlag } = otherPayConf || {};
      const { largeTransConfigList } = largeTransConfigInfo || {};
      // 判断是否展示全域资金协议提示文案
      if (
        largeTransPayFlag === "Y" &&
        largeTransConfigList &&
        largeTransConfigList.length
      ) {
        const bankPayItem = largeTransConfigList.find(
          (v) => v.businessModel === "bank"
        );
        // 存在在额支付银行模式
        if (bankPayItem && bankPayItem.switchState === "Y") {
          this.offlineGatewayBankPayStat = true;
        } else {
          this.offlineGatewayBankPayStat = false;
        }
      } else {
        this.offlineGatewayBankPayStat = false;
      }
    },
    updateChangeFlag(newValue) {
      this.merTypeChangeFlag = newValue;
    },
    /**
     * 一键复制功能 数据回显
     * @param {*} info
     * @return {*}
     */
    copyInfoInit(info) {
      this.netWorkStateList.queryApplyDetail = true;
      const {
        custType,
        accountInfo,
        entBaseInfo = {},
        enterFeeConfig = {},
        indvBaseInfo = {},
        offlineSceneFlag,
        onlineSceneFlag,
        additionalBusiInfo,
        basePayConf = {},
        cardInfo,
        otherPayConf,
        outFeeConfigList,
        settleConfFlag,
        settleConfig,
        productId,
        // step,
        signUserInfo,
        permissionPayConf,
        otherRegBusiFileInfo,
      } = info;
      // 基本信息
      this.baseInfo = {
        custType,
        accountInfo,
        entBaseInfo,
        indvBaseInfo,
        offlineSceneFlag,
        onlineSceneFlag,
      };

      // 业务信息
      this.businessInfo = {
        additionalBusiInfo,
        basePayConf,
        cardInfo,
        otherPayConf,
        outFeeConfigList,
        settleConfFlag,
        settleConfig,
        productId,
        permissionPayConf,
        enterFeeConfig,
        otherRegBusiFileInfo,
      };
      // 全域资金
      if (permissionPayConf?.otherPayConf?.outOrderAcctOpenFees) {
        const { feeFixAmt, feeRate } =
          permissionPayConf?.otherPayConf?.outOrderAcctOpenFees;
        this.businessInfo.permissionPayConf.otherPayConf.outOrderFundsConfig = {
          feeFixAmt,
          feeRate,
        };
      }
      // 总部方案
      this.optionId = permissionPayConf?.optionId || "";
      // 签约人信息
      this.signUserInfo = signUserInfo;
      // this.stepActive = this.mode === 'modify' ? 1 : Number(step) || 1;
      this.stepActive = 1;
      // 已选择地址的 判断是否是退出地区及更新退出地区业务
      this.updateExitAreaBusiness();
      this.queryIsExitArea();
      // 公司类型的时候用来判断营业执照注册资本是否必填
      // 企业商户
      if (custType === "1") {
        this.controlFlags.entType = entBaseInfo?.businessInfo?.entType;
      }
      const mccControlFlag = {
        wechatPayPreAuthFlag:
          basePayConf?.wechatPayConfig?.wechatPayPreAuthFlag || "",
        alipayPreAuthFlag: basePayConf?.alipayConfig?.alipayPreAuthFlag || "",
        preAuthorization:
          basePayConf?.bankcardPaymentConf?.preAuthorization || "",
        balancePayConfigFlag: otherPayConf?.balancePayConfigFlag || "",
        splitConfigFlag: otherPayConf?.splitConfigFlag || "",
      };
      //获取开户许可证文件
      const { openLicenceF08 = "", authorizationF15 = "" } = basePayConf;
      this.controlFlags.openLicenceF08 = openLicenceF08;
      this.controlFlags.authorizationF15 = authorizationF15;
      this.controlFlags = { ...this.controlFlags, ...mccControlFlag };
    },
    /**
     * 同步费率模板回调操作
     * @param {Object} data
     */
    syncFeeRateTemplateCallBack(data) {
      return data;
      // const { scene } = data;
      // // 同步线上，线下场景
      // if (scene === 'online') {
      //   this.$set(this.baseInfo, 'onlineSceneFlag', 'Y');
      //   this.$set(this.baseInfo, 'offlineSceneFlag', 'N');
      //   // 线下
      // } else if (scene === 'offline') {
      //   this.$set(this.baseInfo, 'onlineSceneFlag', 'N');
      //   this.$set(this.baseInfo, 'offlineSceneFlag', 'Y');
      //   // 线上，线下
      // } else if (scene === 'all') {
      //   this.$set(this.baseInfo, 'onlineSceneFlag', 'Y');
      //   this.$set(this.baseInfo, 'offlineSceneFlag', 'Y');
      // }
    },
    /**
     * 同步各业务组件数据变动广播通知回调操作
     * @param {Object} syncData
     */
    syncSphereModuleChange(syncData) {
      // sphereModuleId - 领域组件ID名称，会员域规定，不可修改， sphereModuleData - 领域组件最新输出数据
      const { sphereModuleId, sphereModuleData } = syncData;

      // 各领域模块开关数据同步操作
      if (sphereModuleId === "_spherePayModuleFlag_") {
        this.spherePayFlagHandle(sphereModuleData);
      }
      // 多方分账数据配置
      if (sphereModuleId === "splitPayModule") {
        this.syncSplitPayFilsStat(sphereModuleData);
      }
    },
    /**
     * 多方分账材料后补处理
     * @param {Object} splitPayConfig
     */
    syncSplitPayFilsStat(splitPayConfig) {
      // 后补规则
      const { filsConfigInfos, materialExemptFlags, orgMaterialExemptFlags } =
        this.controlFlags;
      // 已经存在了材料免除，则return
      if (
        orgMaterialExemptFlags.includes("8") &&
        materialExemptFlags.includes("7")
      ) {
        return;
      }
      // 申请分账最大比例
      const { applyRatio } = splitPayConfig;
      // 判断材料后补规则配置信息
      if (filsConfigInfos && filsConfigInfos.length && applyRatio) {
        const splitPayFils = filsConfigInfos.find(
          (v) => v.configStyle === "split"
        );
        // 存在多方分账材料后补规则配置
        if (splitPayFils) {
          const {
            laterAddedSplitTwoStart,
            laterAddedSplitTwoEnd,
            laterAddedSplitTwoInfo,
          } = splitPayFils;
          // 转义成数值
          const applyRatioNum = Number(applyRatio);
          // 分账比例小于等20%则无需材料，默认为命中了材料后补
          if (applyRatioNum <= 20) {
            // 关闭分账单材料免除优先规则
            this.controlFlags.isUseSplitPaySupplementExempt = false;
            // 记录多方分账规则命中状态
            this.sphereModuleRuleFlagData.splitConfigFlag = "Y";
            return;
          }
          const laterAddedSplitTwoStartNum = Number(laterAddedSplitTwoStart);
          const laterAddedSplitTwoEndNum = Number(laterAddedSplitTwoEnd);
          // 后补项，多个以|连接
          const laterAddedSplitTwoInfoArr = laterAddedSplitTwoInfo
            ? laterAddedSplitTwoInfo.split("|")
            : [];
          const checkRelatePayState = this.checkOnlineAddFileUnionPayState();
          // 处理分账比例规则
          if (
            applyRatioNum > laterAddedSplitTwoStartNum && // 大于自定义一值
            applyRatioNum <= laterAddedSplitTwoEndNum && // 小于自定义二值
            laterAddedSplitTwoInfoArr.includes("mate") // 可后补材料
          ) {
            // 关闭分账单材料免除优先规则
            this.controlFlags.isUseSplitPaySupplementExempt = false;
            // 记录多方分账规则命中状态
            this.sphereModuleRuleFlagData.splitConfigFlag = "Y";
            // 判断是否已经存材料免除名单
            if (!materialExemptFlags.includes("8")) {
              this.controlFlags.materialExemptFlags = [
                ...this.controlFlags.materialExemptFlags,
                "8",
              ];
            }
            // 材料免除中没有线上平台补充材料配置，无线上材料关联支付开通
            if (
              !materialExemptFlags.includes("7") &&
              !checkRelatePayState &&
              this.getSupplementPayModulesState()
            ) {
              this.controlFlags.materialExemptFlags = [
                ...this.controlFlags.materialExemptFlags,
                "7",
              ];
              // 关联了其它支付开关且无材料免除白名单
            } else if (
              checkRelatePayState &&
              !orgMaterialExemptFlags.includes("7")
            ) {
              this.delMaterialExemptByVal("7");
            }
          } else {
            // 还原分账单材料免除优先规则
            this.controlFlags.isUseSplitPaySupplementExempt = true;
            // 记录多方分账规则命中状态
            this.sphereModuleRuleFlagData.splitConfigFlag = "N";
            // 判断是否命中了材料白名单
            if (!orgMaterialExemptFlags.includes("8")) {
              this.delMaterialExemptByVal("8");
            }
            // 材料免除中没有线上平台补充材料配置
            if (!orgMaterialExemptFlags.includes("7")) {
              this.delMaterialExemptByVal("7");
            }
          }
        }
      }
    },
    /**
     * 获取线上补充材料关联支付总开关，如果与后补相关支付同时存在，则必须上传对应的材料
     * @return Boolean
     */
    checkOnlineAddFileUnionPayState() {
      // 处理线上补充材料后补操作 (当商户场景命中线上时，开通【快捷，网银，银行大额转账，余额支付，全域资金, 多方分账】时需要上传对应的材料)
      const onlineAddFileListUnionFlag = [
        "quickPayConfigFlag",
        "onlinePayConfigFlag",
        "largeTransPayFlag",
      ];
      for (let i = 0; i < onlineAddFileListUnionFlag.length; i++) {
        const currentUnionPayFlag = onlineAddFileListUnionFlag[i];
        // 有一个开了就算命中
        if (this.sphereModuleFlagData[currentUnionPayFlag] === "Y") {
          return true;
        }
      }
      return false;
    },
    /**
     * 各领域业务总开关数据操作
     * @param {Object} sphereModuleFlagData
     */
    spherePayFlagHandle(sphereModuleFlagData) {
      // 同步业务总开关数据
      this.sphereModuleFlagData = Object.assign(
        this.sphereModuleFlagData,
        sphereModuleFlagData
      );
      // 开启了后补业务且同时命了规则
      if (this.getSupplementPayModulesState()) {
        this.addOnlineFileExemptVal();
      } else {
        const { orgMaterialExemptFlags } = this.controlFlags;
        // 材料免除中没有线上平台补充材料配置
        if (!orgMaterialExemptFlags.includes("7")) {
          this.delMaterialExemptByVal("7");
        }
      }
    },
    /**
     * 删除材料白名单数组数据,Vue 解决数组常规删除赋值，视图有可能不会更新问题
     * @param {String} delVal
     */
    delMaterialExemptByVal(delVal) {
      const { materialExemptFlags } = this.controlFlags;
      const delIndex = indexOf(materialExemptFlags, delVal);
      // 找到要删除的内容
      if (delIndex > -1) {
        this.controlFlags.materialExemptFlags.splice(delIndex, 1);
      }
      return this.controlFlags.materialExemptFlags;
    },
    /**
     * 获取需要材料后补的支付模块开关状态, 只要有一个开启且没有命中后补规则，就需要上传线上补充材料
     */
    getSupplementPayModulesState() {
      // 支持后补材料支付业务
      const supplementPayModulesFlag = [
        "splitConfigFlag",
        "balancePayConfigFlag",
      ];
      // 需要命中配置规则才触发后补材料支付业务
      const supplementPayModulesRuleFlag = ["splitConfigFlag"];
      // 后补业务无需命中规则的免审对应数值
      const supplementExemptNums = {
        balancePayConfigFlag: "9",
      };

      const filsCategoryListNum = this.controlFlags.materialExemptFlags || [];
      const checkAllStates = [];
      const supplementPayFlagLen = supplementPayModulesFlag.length;
      for (let i = 0; i < supplementPayFlagLen; i++) {
        const flagName = supplementPayModulesFlag[i];
        // 开启可后补模块且服务配置了后补规则及配置
        if (this.sphereModuleFlagData[flagName] === "Y") {
          const exemptNum = supplementExemptNums[flagName];
          // 判断是否需要命中规则才能后补
          if (supplementPayModulesRuleFlag.includes(flagName)) {
            // 判断规则配置是否命中了服务下发的配置规则
            if (this.sphereModuleRuleFlagData[flagName] === "Y") {
              checkAllStates.push("1");
            } else {
              checkAllStates.push("0");
            }
            // 无需规则校验,但配置了后补
          } else if (filsCategoryListNum.includes(exemptNum)) {
            checkAllStates.push("1");
          } else {
            checkAllStates.push("0");
          }
        }
      }
      return Boolean(checkAllStates.length && !checkAllStates.includes("0"));
    },
    /**
     * 添加线上补充材料白名单数组数据
     */
    addOnlineFileExemptVal() {
      const checkRelatePayState = this.checkOnlineAddFileUnionPayState();
      const { materialExemptFlags, orgMaterialExemptFlags } = this.controlFlags;
      // 材料免除中没有线上平台补充材料配置，没有关联支付开通
      if (!materialExemptFlags.includes("7") && !checkRelatePayState) {
        this.controlFlags.materialExemptFlags = [
          ...this.controlFlags.materialExemptFlags,
          "7",
        ];
        // 存在关联的支付业务开启
      } else if (checkRelatePayState) {
        // 材料免除中没有线上平台补充材料配置
        if (!orgMaterialExemptFlags.includes("7")) {
          this.delMaterialExemptByVal("7");
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.merchant-apply-normal {
  display: flex;
  width: 100%;
  justify-content: center;

  .merchant-apply-content {
    max-width: 1224px;
    height: 100%;
    padding-top: 30px;
    margin: 0 24px;
  }
}

.apply-success {
  margin-top: 20px;

  p {
    padding-bottom: 24px;
    font-weight: 400;
    text-align: center;
  }
}

.footer_wrap {
  position: relative;
  z-index: 110;
  display: block;
  height: 88px;
}

.footer_wrap_abs {
  position: absolute;
  width: 100%;
  height: 88px;
}

.footer {
  position: sticky;
  z-index: 199;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  height: 68px;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
  text-align: center;
}

::v-deep {
  .merchant-apply-normal .el-collapse {
    border: none !important;
  }
}

.drawerbox {
  ::v-deep .el-drawer__body {
    margin: auto;
    text-align: center;
  }
}

.dialog-content {
  margin: 20px;
  text-align: center;
}

.tel__login-item {
  position: relative;
}

.tel__login-codebtn {
  position: absolute;
  top: 0;
  right: 2px;
  min-width: 70px;
  padding: 5px;
  border: none;
  background-color: transparent;
  color: #0d6eff;
  cursor: pointer;
  font-size: 12px;
}

.tel__login-codebtned {
  color: #c9cdd4;
}
// .drawer-footer {
//   position: absolute;
//   bottom: 0;
//   left: 0;
//   right: 0;
//   display: flex;
//   border-top: 1px solid #ebeef5;
//   background-color: #fff;
//   z-index: 99;
//   box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
// }
// .half-btn {
//   width: 100%;
//   text-align: center;
//   flex: 1;
//   margin: 0;
// }
</style>
