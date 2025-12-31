<template>
  <div>
    <el-form
      ref="merCommBaseInfoMngFormRef"
      label-position="top"
      size="small"
      label-width="100px"
      :rules="merCommBaseInfoMngFormRules"
      :model="form"
    >
      <common-card
        header="基础信息"
        data-section="基础信息"
        data-ismain
        style="padding-bottom: 5px"
      >
        <template v-if="this.$checkPermissionsAuthWithoutConfig">
          <el-button
            v-if="$SYS_ID === '2'"
            slot="right"
            type="text"
            @click="copyDialogVisible = true"
          >
            一键复制
          </el-button>
          <el-button
            v-if="form.custType === '1' || !usePreviousVer"
            slot="right"
            type="text"
            :disabled="!form.resStatus"
            @click="handleDialogVisible"
            >商户身份配置
          </el-button>
        </template>
        <el-row :gutter="72">
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <normal-form-item tooltip label="主体类型" :show-tips="true">
              <template #tooltip>
                <div>{{ merTip }}</div>
                <br />
                <div>{{ perTip }}</div>
              </template>

              <el-radio-group
                v-model="form.custType"
                class="custom-radio"
                :disabled="propsCreateMode !== 'create'"
                @change="changeCustType"
              >
                <el-radio label="1" style="margin-right: 16px"
                  >企业商户</el-radio
                >
                <el-radio label="2">{{
                  $checkPermissionsAuthWithoutConfig ? "小微商户" : "个人商户"
                }}</el-radio>
              </el-radio-group>
            </normal-form-item>
          </el-col>
          <el-col
            v-if="form.custType === '1' && propsSketchType === 'A12'"
            :xs="24"
            :sm="12"
            :md="8"
            :lg="8"
            :xl="8"
          >
            <normal-form-item label="公司类型" prop="entType">
              <el-select
                v-model="form.entType"
                placeholder="请选择公司类型"
                :disabled="checkEntType"
              >
                <el-option
                  v-for="(val, key) in entTypeOptions"
                  :key="key"
                  :label="val"
                  :value="key"
                />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col
            v-if="propsSketchType === 'A12'"
            :xs="24"
            :sm="12"
            :md="8"
            :lg="8"
            :xl="8"
          >
            <normal-form-item
              label="所属行业"
              prop="mcc"
              show-tips
              :tooltip="form.custType === '1' ? '请先选择公司类型' : ''"
            >
              <el-select
                :value="form.mcc"
                placeholder="请选择所属行业"
                :disabled="checkMcc"
                filterable
                @change="mccChange"
              >
                <el-option
                  v-for="(item, index) in mccList"
                  :key="index"
                  :label="`${item.mccName}-${item.mccCode}`"
                  :value="item.mccCode"
                />
              </el-select>
            </normal-form-item>
          </el-col>
        </el-row>
      </common-card>
    </el-form>
    <template v-if="usePreviousVer">
      <platform-mer-info-config
        v-if="form.custType === '1'"
        ref="platformMerFormRef"
        :config-data="form"
        :mer-type="form.merType"
        :props-dialog-visible.sync="dialogVisible"
        :props-create-mode="propsCreateMode"
        :props-related-mer-info.sync="propsRelatedMerInfo"
      />
      <!-- 平台说明弹框 -->
      <PlatformDescDialog
        v-if="platformDescDialogVisible"
        :dialog-visible="platformDescDialogVisible"
        @close="closePlatformDescDialog"
        @goConfig="goConfigHandle"
      />
    </template>
    <template v-else>
      <PlatformMerInfoConfigNew
        ref="platformMerFormNewRef"
        :config-data="form"
        :mer-type="form.merType"
        :props-dialog-visible.sync="dialogVisible"
        :props-create-mode="propsCreateMode"
        :props-related-mer-info.sync="propsRelatedMerInfo"
        :props-product-id="propsProductId"
        @changeCallBack="changeCallBack"
      />
    </template>
    <MerchantCopyDialog
      :props-dialog-visible.sync="copyDialogVisible"
      @copyInfoInit="copyInfoInit"
    />
  </div>
</template>
<script>
import { ENT_TYPE_ENTER_MAP } from "@/config/enum-map/base-info-enum";
import global from "@/global.conf";
// import { mapGetters } from 'vuex';
import PlatformMerInfoConfig from "./PlatformMerInfoConfig";
import PlatformMerInfoConfigNew from "./PlatformMerInfoConfigNew.vue";
import MerchantCopyDialog from "./MerchantCopyDialog.vue";
import CommonCard from "@/components/CommonCard.vue";
import { queryMccInfoList } from "@/api/bffcustmng/common";
import PlatformDescDialog from "./PlatformDescDialog.vue";
import { queryMerchantList } from "@/api/bffcustmng/merchant";
import { queryWhiteAllowList } from "@/spin-api/bff/channelBff";

export default {
  name: "BaseMerchantInfo",
  directives: {
    "el-select-loadmore": {
      bind(el, binding) {
        const SELECTWRAP = el.querySelector(
          ".el-select-dropdown .el-select-dropdown__wrap"
        );
        SELECTWRAP.addEventListener("scroll", function () {
          // scrollTop 这里可能因为浏览器缩放存在小数点的情况，导致了滚动到底部时
          // scrollHeight 减去滚动到底部时的scrollTop ，依然大于clientHeight 导致无法请求更多数据
          // 这里将scrollTop向上取整 保证滚到底部时，触发调用
          const CONDITION =
            this.scrollHeight - Math.ceil(this.scrollTop) <= this.clientHeight;
          // el.scrollTop !== 0 当输入时，如果搜索结果很少，以至于没看到滚动条，那么此时的CONDITION计算结果是true，会执行bind.value()，此时不应该执行，否则搜索结果不匹配
          if (CONDITION && this.scrollTop !== 0) {
            binding.value();
          }
        });
      },
    },
  },
  components: {
    PlatformMerInfoConfig,
    PlatformMerInfoConfigNew,
    CommonCard,
    PlatformDescDialog,
    MerchantCopyDialog,
  },
  model: {
    prop: "custType",
    event: "checkMerchant",
  },
  props: {
    custType: {
      type: String,
      default: "1",
    },
    propsCreateMode: {
      type: String,
      default: "create",
    },
    configData: {
      type: Object,
      default: () => ({}),
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    propsRelatedMerInfo: {
      type: Object,
      default: () => ({}),
    },
    propsSketchType: {
      type: String,
      default: "",
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], mcc: "" }),
    },
    resStatus: {
      type: Boolean,
      default: false,
    },
    propsFormSource: {
      type: String,
      default: "",
    },
    propsProductId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      usePreviousVer: false, // 是否使用旧的商户体系
      statusFlag: "",
      form: {
        entType: "",
        mcc: "",
        custType: "1",
        merType: "1",
        onlineSceneFlag: "N",
        offlineSceneFlag: "Y",
        mccTips: "",
        optionId: "",
        allowUseUpperMerAuth: "N",
        useUpperAtMerId: [],
        headHuifuId: "",
        resStatus: false,
      },
      merTip:
        "企业商户：营业执照上的主体类型一般为有限公司、有限责任公司、个体工商户或党政、机关及事业单位等。或组织机构证上的社会团体、民办非企业和基金会等。",
      perTip:
        "小微商户：依据法律法规和相关监管规定免于办理工商注册登记、无营业执照的实体特约商户。",
      dialogVisible: false,
      // 商户类型枚举
      headOfficeFlagList:
        this.$SYS_ID === "2" ? global.MERCH_TYPE : global.PLATFORM_MERCH_TYPE,
      merCommBaseInfoMngFormRules: {
        merType: [
          { required: true, message: "请选择商户类型", trigger: "change" },
        ],
        relatedHuifuId: [
          { required: true, message: "请关联商户", trigger: "blur" },
        ],
        entType: [
          { required: true, message: "请选择公司类型", trigger: "change" },
        ],
        mcc: [
          { required: true, message: "请选择平台所属行业", trigger: "change" },
        ],
      },
      // 公司类型列表
      entTypeOptions: ENT_TYPE_ENTER_MAP,
      mccList: [],
      // 商户关系层级弹框显示
      platformDescDialogVisible: false,
      // 商户关系层级弹框本地标记变量
      isPartnersEnv: location.pathname.includes("partners"),
      selectLoading: false,
      merchantList: [],
      current: 1,
      copyDialogVisible: false,
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'mer_huifu_id']),
    //变更MCC时是否提示
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    showMccChangeTips() {
      const {
        wechatPayPreAuthFlag,
        alipayPreAuthFlag,
        preAuthorization,
        balancePayConfigFlag,
        splitConfigFlag,
      } = this.propsControlFlags;
      const flagList = [
        wechatPayPreAuthFlag,
        alipayPreAuthFlag,
        preAuthorization,
        balancePayConfigFlag,
        splitConfigFlag,
      ];
      const tipTitle = {
        splitConfigFlag: "多方分账",
        wechatPayPreAuthFlag: "微信预授权",
        alipayPreAuthFlag: "支付宝预授权",
        preAuthorization: "POS刷卡预授权",
        balancePayConfigFlag: "余额支付",
      };
      const tipList = [];
      //当MCC从有值切换到其它值时，判断一下当前商户是否开通了多方分账，微信预授权，支付宝预授权，POS刷卡预授权，余额支付。
      if (flagList.includes("Y")) {
        for (const key in tipTitle) {
          //获取开通的功能名称
          if (this.propsControlFlags[key] === "Y") {
            tipList.push(tipTitle[key]);
          }
        }
        this.mccTips =
          "变更行业会影响已经开通的" +
          tipList.join("、") +
          "功能，确定更改会清空以上配置，请知悉！";
        return true;
      }
      return false;
    },
    // 退回、拒签申请单支持修改公司类型
    checkEntType: function () {
      return (
        (this.propsCreateMode !== "create" || this.isEdit) && !this.statusFlag
      );
    },
    // 退回、拒签申请单支持修改所属行业
    checkMcc: function () {
      return this.propsCreateMode !== "create" && !this.statusFlag;
    },
    //上级渠道商号，可以为上级渠道商或者上级平台商户
    upperHuifuId: function () {
      return this.mer_huifu_id || this.channel_huifu_id;
    },
  },
  watch: {
    configData: {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.$nextTick(() => {
          this.form = { ...this.form, ...newValue };
          // const { custType, entType } = this.form;
          // //预设商户切换商户类型时，清空mcc，如果是企业商户需要校验公司类型
          // if (custType === '1' && !entType && this.propsSketchType === 'A12') {
          //   this.$refs.merCommBaseInfoMngFormRef.validateField('entType');
          // }
        });
      },
      immediate: true,
      deep: true,
    },
    "form.entType": {
      immediate: true,
      /**
       * 监听mcc参数变化重新获取mccList数据
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //预设商户入驻时才查询MCC
        if (this.propsSketchType === "A12" && newValue) {
          this.getMccList();
        }
      },
    },
    resStatus: {
      immediate: true,
      deep: true,
      /**
       * 监听mcc参数变化重新获取mccList数据
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.form.resStatus = newValue;
      },
    },
    "form.custType": {
      immediate: true,
      /**
       * 监听mcc参数变化重新获取mccList数据
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //预设商户入驻时才查询MCC
        if (this.propsSketchType === "A12" && newValue) {
          this.getMccList();
        }
      },
    },
    form: {
      immediate: true,
      deep: true,
      /**
       * 监听form,获取mcc，entType,offlineSceneFlag,custType
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //预设商户入驻时传递基础信息给基础支付组件
        if (this.propsSketchType === "A12" && newValue) {
          const { mcc, entType, offlineSceneFlag, custType } = newValue;
          this.propsControlFlags.mcc = mcc;
          this.propsControlFlags.entType = entType;
          this.propsControlFlags.offlineSceneFlag = offlineSceneFlag;
          this.propsControlFlags.custType = custType;
        }
      },
    },
  },
  created() {
    // status 03 08退回、拒签申请单状态
    const status = this.$route.query?.status || "";
    this.statusFlag = ["03", "08"].includes(status);
    // 商户控台需要弹出新的商户身份让其选择
    if (!this.usePreviousVer && this.$SYS_ID === "4") {
      setTimeout(() => {
        this.dialogVisible = true;
      }, 2000);
    }
    // 白名单查询
    // await this.queryWhiteAllowList();
  },
  methods: {
    // 白名单查询
    async queryWhiteAllowList() {
      // 平台商户channelId传平台商户商户号
      const params = {
        allow_type: "16",
        allow_value: this.channel_huifu_id || this.mer_huifu_id,
        allow_state: "Y",
      };
      const { data } = await queryWhiteAllowList(params);
      const resultData = data.result || [];
      const { allow_state, allow_type } = resultData[0] || {};
      // 判断
      if (allow_state === "Y" && allow_type === "16") {
        this.usePreviousVer = false;
      }
    },
    /**
     * 商户身份切换回调事件
     * @param {Object} newVal
     */
    changeCallBack(newVal) {
      this.form.merType = newVal.merType;
      // 总部商户
      if (newVal.merType === "L0") {
        this.form.optionId = newVal.optionId;
      }

      // 下级商户
      if (newVal.merType === "LXX") {
        this.form.relatedHuifuId = newVal.relatedHuifuId;
        this.form.useBusinessFlag = newVal.useBusinessFlag;
        this.form.useTransFlag = newVal.useTransFlag;
      }
      this.form.isChangeEmit = true;
      this.$emit("update-change-flag", true);
    },
    /**
     * 一键复制功能
     * @param {*} info
     * @return {*}
     */
    copyInfoInit(info) {
      this.$emit("copyInfoInit", info);
    },
    //分页查询商户列表
    async selectLoadMore() {
      try {
        this.selectLoading = true;
        const { result } = await queryMerchantList({
          channelId: this.channel_huifu_id,
          merRegName: this.remoteValue,
          subChannelFlag: "N",
          merIdentify: "",
          noContainLevelList: ["L4"],
          pageNum: this.current,
          pageSize: 20,
        });
        this.selectLoading = false;
        // 结果存在
        if (result?.length) {
          this.merchantList = [...this.merchantList, ...result];
          this.current++;
        }
      } catch (error) {
        this.selectLoading = false;
      }
    },
    /**
     * 查询列表
     * @description:
     * @param {*} val
     * @return {*}
     */
    async getMerchantList(val) {
      this.remoteValue = val;
      this.current = 1;
      this.merchantList = [];
      // 没有上级渠道商 没有查询值
      if (!val) return;
      await this.selectLoadMore();
    },
    // 打开商户配置弹框
    goConfigHandle() {
      this.dialogVisible = true;
      this.platformDescDialogVisible = false;
    },
    // 关闭商户层级关系图
    closePlatformDescDialog() {
      this.platformDescDialogVisible = false;
    },
    //  切换商户类型
    changeCustType() {
      const { custType } = this.form;
      this.$emit("checkMerchant", custType);
    },
    // 处理弹窗显示隐藏
    handleDialogVisible() {
      // 如果商户商户关系层级弹框标记为true，则直接打开商户配置弹框
      const tipFlag = localStorage.getItem(
        this.isPartnersEnv ? "partnersPlatformFlag" : "customersPlatformFlag"
      );
      //1:存在，其他为未勾选
      if (tipFlag === "1" || !this.usePreviousVer) {
        // 显示商户配置弹框
        this.dialogVisible = true;
      } else {
        // 显示商户关系层级图弹框
        this.platformDescDialogVisible = true;
      }
    },
    // 表单校验
    validateForm() {
      let merCommBaseInfoMngFormRefFlag = false;
      this.$refs.merCommBaseInfoMngFormRef.validate((valid) => {
        merCommBaseInfoMngFormRefFlag = valid;
      });

      let platformMerFormDom = this.$refs.platformMerFormRef;
      // 特判
      if (!this.usePreviousVer) {
        platformMerFormDom = this.$refs.platformMerFormNewRef;
      }

      const platformMerFormRefFlag = platformMerFormDom?.validateForm();
      // console.log(this.$refs.platformMerFormRef.validateForm, platformMerFormRefFlag, '88888');
      // 如果是企业商户返回两个表单的校验
      if (this.form.merType === "2") {
        return merCommBaseInfoMngFormRefFlag && platformMerFormRefFlag;
      }
      return merCommBaseInfoMngFormRefFlag;
    },
    // 获取表单数据
    getFormData() {
      const { custType, mcc, entType } = this.form;
      let platformMerFormDom = this.$refs.platformMerFormRef;
      // 特判
      if (!this.usePreviousVer) {
        platformMerFormDom = this.$refs.platformMerFormNewRef;
      }
      let platformMerForm = platformMerFormDom?.getFormData() || {};
      //拼接预设商户经营信息参数
      if (this.propsSketchType === "A12") {
        const businessInfo = {
          mcc,
          entType,
        };
        platformMerForm = { ...platformMerForm, businessInfo };
      }
      return { ...platformMerForm, custType };
    },
    // 获取mcc List
    getMccList() {
      this.mccList = [];
      const { custType, entType } = this.form;
      const params = { custType };
      // 企业商户 添加公司类型参数
      params.entType = entType && custType === "1" ? entType : "";
      // 没有选择公司类型 不请求接口
      if (!entType && custType === "1") return;
      this.handleQueryMccList(params);
    },
    /**
     * 获取mcc List
     * @param {Object}  params 请求参数
     */
    async handleQueryMccList(params) {
      const { data } = await queryMccInfoList({ ...params }).catch(() => {
        return {};
      });
      this.mccList = data?.resultList || [];
      const flag = this.mccList.some((item) => {
        return item.mccCode === this.form.mcc;
      });
      //原有mcc不在列表中，置为空
      if (!flag) {
        this.form.mcc = "";
        this.propsControlFlags.mcc = "";
        this.$nextTick(() => {
          this.$refs.merCommBaseInfoMngFormRef.clearValidate();
        });
      }
    },
    /**
     * 获取mcc
     * @param {String}  e 请求参数
     */
    mccChange(e) {
      //如果没有开通相关功能，直接变更
      if (!this.showMccChangeTips || !this.form.mcc) {
        this.form.mcc = e;
        return;
      }
      //开通相关功能，需要先提示
      this.$confirm(this.mccTips, "提示", {
        confirmButtonText: "确定变更",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.form.mcc = e;
        this.propsControlFlags.splitConfigFlag = "";
        this.propsControlFlags.wechatPayPreAuthFlag = "";
        this.propsControlFlags.alipayPreAuthFlag = "";
        this.propsControlFlags.preAuthorization = "";
        this.propsControlFlags.balancePayConfigFlag = "";
      });
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep .custom-radio .el-radio__input.is-checked .el-radio__inner::after {
  transform: translate(-50%, -50%) scale(1.6);
}

::v-deep .common-card .el-card__body {
  padding-bottom: 5px;
}
</style>
