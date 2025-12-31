<!-- 商户详情 -->
<template>
  <div ref="pageBlock" class="container">
    <div data-section="商户详情" data-istitle>
      <div v-if="warnTipMsg" class="warn-tip">{{ warnTipMsg }}</div>
      <HeadInfo
        :props-head-info="headInfo"
        data-section="商户信息"
        data-ismain
        :mer_status="mer_status"
        :base-info="merchantDetailInfo"
        :showResetPassword="showResetPassword"
        :showMerconRelation="showMerconRelation"
        :showAccountInfo="showAccountInfo"
        @gotoEditBusiPage="gotoEditBusiPage"
        @relaodDetail="queryMerchantDetail"
        @accountDetail="accountDetailHandle"
      ></HeadInfo>
      <CommonCard header="基本信息" data-section="基础信息" data-ismain>
        <el-collapse
          v-model="activeNames"
          class="info-collapse"
          @change="handleClick"
        >
          <!-- 企业商户 -->
          <template v-if="merchantDetailInfo.custType === '1'">
            <LicenseInfo
              ref="license"
              :props-license-info="merchantDetailInfo.entBaseInfo.licenseInfo"
              :open-licence-no="merchantDetailInfo.entBaseInfo.openLicenceNo"
              data-section="营业执照"
            ></LicenseInfo>
            <LegalCertInfo
              ref="legalCert"
              :props-legal-cert-info="
                merchantDetailInfo.entBaseInfo.legalCertInfo
              "
              :props-ent-type="
                merchantDetailInfo.entBaseInfo.businessInfo.entType
              "
              data-section="法人信息"
            ></LegalCertInfo>
            <BusinessInfo
              ref="business"
              :props-business-info="merchantDetailInfo.entBaseInfo.businessInfo"
              :huifu-id="merchantDetailInfo.huifuId"
              :props-from-my-flag="fromMyFlag"
              data-section="经营信息"
            ></BusinessInfo>
            <ContactInfo
              ref="contact"
              :props-contact-info="merchantDetailInfo.entBaseInfo.contactInfo"
              data-section="管理员信息"
            ></ContactInfo>
          </template>
          <!-- 小微商户 -->
          <template v-if="merchantDetailInfo.custType === '2'">
            <PersonalInfo
              ref="personal"
              :props-personal-info="merchantDetailInfo.indvBaseInfo"
              data-section="个人信息"
            ></PersonalInfo>
            <IndvBusinessInfo
              ref="indvBusiness"
              :props-business-info="
                merchantDetailInfo.indvBaseInfo.businessInfo
              "
              :huifu-id="merchantDetailInfo.huifuId"
              :props-from-my-flag="fromMyFlag"
              data-section="经营信息"
            ></IndvBusinessInfo>
          </template>
          <OtherInfo
            ref="account"
            :props-account-info="merchantDetailInfo.accountInfo"
            data-section="其他信息"
          ></OtherInfo>
          <AgreementInfo
            ref="agreement"
            :props-contract-list="merchantDetailInfo.contractList"
            :props-newest-contract-list="merchantDetailInfo.newestContractList"
            data-section="协议信息"
          ></AgreementInfo>
          <AuthorityCheckInfo
            v-if="$SYS_ID === '2' && merchantDetailInfo.custType === '1'"
            ref="authorityCheck"
            :props-authorization-verify-conf="
              merchantDetailInfo.entBaseInfo.authorizationVerifyConf
            "
            data-section="验证信息"
          ></AuthorityCheckInfo>
          <RemarkInfo
            ref="remark"
            :props-remark-info="remarkInfo"
            data-section="备注"
          ></RemarkInfo>
        </el-collapse>
      </CommonCard>
      <CommonCard header="业务信息" data-section="业务信息" data-ismain>
        <el-collapse
          v-model="activeNames"
          class="info-collapse"
          @change="handleClick"
        >
          <SettleInfo
            ref="settle"
            data-section="结算信息"
            :props-route-params="routeParams"
            :props-settle-config="
              merchantDetailInfo.productInfo.accountInfoList
            "
            :props-from-my-flag="fromMyFlag"
            :props-merchant-detail-info="merchantDetailInfo"
          ></SettleInfo>
          <BasePayment
            ref="basePayment"
            data-section="基础支付"
            :props-mer-name="headInfo.merName"
            :merch-state-data="merchStateData"
            :props-base-pay-conf="merchantDetailInfo.basePayConf"
            :props-out-fee-config-list="merchantDetailInfo.outFeeConfigList"
            :props-merchant-detail-info="merchantDetailInfo"
            :props-route-params="routeParams"
            :permission-config="permissionConfig"
            :mer-type="merType"
          ></BasePayment>
          <OtherPayment
            ref="otherPayment"
            data-section="其它支付"
            :props-merchant-detail-info="merchantDetailInfo"
            :props-out-fee-config-list="merchantDetailInfo.outFeeConfigList"
            :props-from-my-flag="fromMyFlag"
            :permission-config="permissionConfig"
            @gotoEditBusiPage="gotoEditBusiPage"
          ></OtherPayment>
          <OtherConfigInfo
            ref="otherConfig"
            data-section="其它配置"
            :props-other-business-config.sync="
              merchantDetailInfo.otherBusiConfig
            "
            :props-huifu-id.sync="headInfo.huifuId"
          ></OtherConfigInfo>
          <EnterFeeConfigCompInfo
            ref="enterFeeConfigRef"
            data-section="服务费用"
            :props-enter-fee-config="merchantDetailInfo.enterFeeConfig"
          />
        </el-collapse>
      </CommonCard>
    </div>
    <Anchor
      v-if="pageBlock"
      ref="anchor"
      :page-block="pageBlock"
      :scroll-ref="scrollRef"
      @setCollapseActive="setCollapseActive"
    />
  </div>
</template>

<script>
// api
// import { mapGetters } from 'vuex';

import {
  queryMerchantAuthAndPrice,
  queryMerchantDetail,
} from "../../src/api/bffcustmng/merchant";
import { queryMerchState } from "../../src/api/bff/merchant"; // 组件
import Anchor from "../../src/components/Anchor.vue";
import CommonCard from "../../src/components/CommonCard.vue"; // 基本信息组件
import HeadInfo from "./components/HeadInfo.vue";
import LicenseInfo from "./components/BaseInfo/LicenseInfo.vue";
import LegalCertInfo from "./components/BaseInfo/LegalCertInfo.vue";
import PersonalInfo from "./components/BaseInfo/PersonalInfo.vue";
import BusinessInfo from "./components/BaseInfo/BusinessInfo.vue";
import IndvBusinessInfo from "./components/BaseInfo/IndvBusinessInfo.vue";
import ContactInfo from "./components/BaseInfo/ContactInfo.vue";
import OtherInfo from "./components/BaseInfo/OtherInfo.vue";
import AgreementInfo from "./components/BaseInfo/AgreementInfo.vue"; // 业务信息组件
import SettleInfo from "./components/BusinessInfo/SettleInfo.vue";
import BasePayment from "./components/BusinessInfo/BasePayment.vue";
import OtherPayment from "./components/BusinessInfo/OtherPayment.vue";
import OtherConfigInfo from "./components/BusinessInfo/OtherConfigInfo.vue";
import RemarkInfo from "./components/BaseInfo/RemarkInfo.vue";
import AuthorityCheckInfo from "./components/BaseInfo/AuthorityCheckInfo.vue";
import EnterFeeConfigCompInfo from "./components/BusinessInfo/ActivationFeeConfigInfo.vue";
import merDefaultForm from "../../src/config/default-form/merchant";
import dayjs from "dayjs";
import { defaultsDeep, isObject } from "lodash-es";
import { queryOrderList } from "../../src/api/bff/order";

export default {
  name: "HMerchantDetail",
  components: {
    EnterFeeConfigCompInfo,
    HeadInfo,
    LicenseInfo,
    LegalCertInfo,
    PersonalInfo,
    BusinessInfo,
    IndvBusinessInfo,
    ContactInfo,
    OtherInfo,
    AgreementInfo,
    SettleInfo,
    BasePayment,
    OtherPayment,
    OtherConfigInfo,
    CommonCard,
    Anchor,
    RemarkInfo,
    AuthorityCheckInfo,
  },
  provide() {
    return {
      reloadMerchantDetail: this.queryMerchantDetail,
    };
  },
  props: {
    // isLargeAmtTrans:'',
    //   productId:'HPP',
    //   is_large_amt_trans:'N',
    //   product_id:'HPP',
    //   mer_huifu_id:'6666000106164896',
    //   belong_channel_huifu_id:'6666000104258831',
    //   mer_name:'上海以道数据服务中心',
    //   expand_id:'6666000104258831',
    //   close_mer_time:'',
    //   mer_status:'4'
    isLargeAmtTrans: {
      type: String,
      default: "",
    },
    productId: {
      type: String,
      default: "",
    },
    is_large_amt_trans: {
      type: String,
      default: "",
    },
    product_id: {
      type: String,
      default: "",
    },
    mer_huifu_id: {
      type: String,
      default: "",
    },
    belong_channel_huifu_id: {
      type: String,
      default: "",
    },
    mer_name: {
      type: String,
      default: "",
    },
    expand_id: {
      type: String,
      default: "",
    },
    close_mer_time: {
      type: String,
      default: "",
    },
    mer_status: {
      type: String,
      default: "",
    },
    showResetPassword: {
      type: Boolean,
      default: true,
    },
    showMerconRelation: {
      type: Boolean,
      default: true,
    },
    showAccountInfo: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      merchantDetailInfo: JSON.parse(JSON.stringify(merDefaultForm)),
      warnTipMsg: "",
      headInfo: {
        huifuId: "",
      },
      scrollRef: "",
      pageBlock: "",
      routeParams: {},
      activeNames: [],
      merchStateData: [],
      fromMyFlag: false, // 是不是从我的信息页跳转过来的
      permissionConfig: null,
      remarkInfo: {},
      merType: "", // 商户类型
    };
  },
  computed: {
    // ...mapGetters(['mer_huifu_id', 'channel_huifu_id', 'products', 'countryInfoList', 'electRolesInfoTree']),
    // mer_huifu_id() {
    //   return this.$hfStore.getters.mer_huifu_id;
    // },
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    countryInfoList() {
      return this.$hfStore.getters.countryInfoList;
    },
    electRolesInfoTree() {
      return this.$hfStore.getters.electRolesInfoTree;
    },
  },
  async created() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch("user/getUserInfo");
    }
    // 缓存数据是否存在
    if (!this.countryInfoList?.length) {
      await this.$hfStore.dispatch("areaInfo/getCountryInfoList");
    }
    const params = {
      isLargeAmtTrans: this.isLargeAmtTrans,
      productId: this.productId,
      is_large_amt_trans: this.is_large_amt_trans,
      product_id: this.productId,
      mer_huifu_id: this.mer_huifu_id,
      belong_channel_huifu_id: this.belong_channel_huifu_id,
      mer_name: this.mer_name,
      expand_id: this.expand_id,
      close_mer_time: this.close_mer_time,
      mer_status: this.mer_status,
    };
    console.log("-log-detail ~ params:", params);
    this.routeParams = params;
    const { close_mer_time } = params;
    // 存在close_mer_time
    if (close_mer_time) {
      this.warnTipMsg = `商户将于${close_mer_time}关闭，请在【商户信息】列表操作中，【资料补充】入口补充资料`;
    }
    await this.queryChannelDetail(params);
    await this.queryMerchantDetail(params);
    await this.queryMerchState(params);
    await this.getUpperMerchantPermission();
    const {
      huifuId,
      custType,
      accountInfo,
      entBaseInfo,
      indvBaseInfo,
      merName,
      openDate,
      isATflag,
      atMerInfoList,
      createSource,
      merLevel,
      productInfo,
    } = this.merchantDetailInfo;
    const contactMobileNo =
      custType === "1"
        ? entBaseInfo.contactInfo.contactMobileNo
        : indvBaseInfo.mobileNo;
    this.headInfo = Object.assign(
      {},
      {
        huifuId,
        custType,
        merName,
        productId: params.product_id,
        loginName: accountInfo?.loginName,
        contactMobileNo,
        channelId: params.belong_channel_huifu_id,
        editFlag: params.editFlag || "",
        openDate,
        isATflag,
        atMerInfoList,
        createSource,
        fromMyFlag: this.fromMyFlag,
        merLevel,
        upperHuifuId: productInfo?.upperHuifuId,
        status: productInfo?.status,
        roleType: entBaseInfo?.roleType,
      }
    );
    // 缓存数据是否存在
    if (!this.electRolesInfoTree?.length) {
      this.$hfStore.dispatch("areaInfo/getElectRolesInfoTree");
    }
  },
  methods: {
    /**
     * @Description:
     * @param {*} data
     * @return {*}
     */
    accountDetailHandle(data) {
      this.$emit("accountDetail", data);
    },
    //跳转到新的业务信息编辑页面
    async gotoEditBusiPage() {
      console.log("--this.$route--", this.$route);
      const { query, params: routerParams } = this.$route;
      const queryData = query || routerParams;
      console.log("-log- ~ queryData:", queryData);
      // 没有商户参数返回列表
      if (!queryData) {
        this.$router.go(-1);
        return;
      }
      let queryDataB = queryData;
      //
      if (!isObject(queryData)) {
        queryDataB = JSON.parse(decodeURIComponent(queryData));
      }
      const { mer_huifu_id } = queryDataB;
      const params = {
        // 申请单管理
        query_type: "0",
        huifu_id: mer_huifu_id,
        status: "0",
        page_num: "1",
        page_size: "1",
        // 待审核
        query_tab: "1",
        // 商户
        nature: "2",
        apply_begin_date: dayjs(
          dayjs().subtract(1, "month").add(1, "day")
        ).format("YYYYMMDD"),
        apply_end_date: dayjs(new Date()).format("YYYYMMDD"),
      };
      const res = await queryOrderList(params);
      let hasApplyOrderFlag = false;
      // 存在申请单列表
      if (res.data?.result_list?.length) {
        for (const order of res.data.result_list) {
          // 商户业务权限变更标记
          if (order?.order_type === "M03") {
            hasApplyOrderFlag = true;
            break;
          }
        }
        // 存在商户业务权限变更，进行提示
        if (hasApplyOrderFlag) {
          this.$message.error({
            message: "当前商户已存在申请单，请等待审核成功后，再次提交！",
            duration: 2500,
          });
          return;
        }
      }
      const { huifuId, productId, channelId, roleType } = this.headInfo;
      this.$emit("editMerchant", {
        roleType,
        huifuId,
        productId,
        channelId,
        type: "edit",
      });
      // 灵工商户
      // if (roleType) {
      //   this.$router.push({
      //     path: "/merch/merchant-flexible-edit",
      //     query: {
      //       huifuId,
      //       productId,
      //       channelId,
      //       type: "edit",
      //     },
      //   });
      // } else {
      //   this.$router.push({
      //     path: "/merch/merchant-edit",
      //     query: {
      //       huifuId,
      //       productId,
      //       channelId,
      //       type: "edit",
      //     },
      //   });
      // }
    },
    /**
     * 获取商户所属渠道商详情
     * @param {*} params
     * @return {*}
     */
    async queryChannelDetail(params) {
      await this.$hfStore.dispatch("channel/getChannelDetail", {
        huifuId: params.belong_channel_huifu_id,
        productId: params.product_id,
      });
    },
    /**
     * 查询商户详细信息
     * @description:
     * @param {*} params
     * @return {*}
     */
    async queryMerchantDetail() {
      const { mer_huifu_id: huifuId, product_id: productId } = this.routeParams;
      const { data } = await queryMerchantDetail({ huifuId, productId });
      this.merType = data.merType;
      const newData = defaultsDeep(data, this.merchantDetailInfo);
      // &新增记账簿功能& 其他支付配置信息
      this.merchantDetailInfo = newData;
      console.log("-log- ~ this.merchantDetailInfo:", this.merchantDetailInfo);
      // 备注信息
      const { entBaseInfo, indvBaseInfo, custType, productInfo } = newData;
      this.headInfo.status = productInfo?.status;
      const remarks =
        custType === "1" ? entBaseInfo?.remarks : indvBaseInfo?.remarks;
      this.remarkInfo = { remarks };
      this.$nextTick(() => {
        this.pageBlock = this.$refs["pageBlock"];
        this.scrollRef = this.pageBlock.parentNode;
      });
    },
    // 获取商户的权限
    async getUpperMerchantPermission() {
      const { productInfo, merIdentity } = this.merchantDetailInfo;
      // 下级商户，有关联的上级商户
      if (merIdentity === "M2" && productInfo?.headOfficeHuifuId) {
        const { headOfficeHuifuId, productId } = productInfo;
        const { data } = await queryMerchantAuthAndPrice({
          huifuId: headOfficeHuifuId,
          productId,
        });
        this.permissionConfig = data?.permissionPayConf;
      }
    },
    /**
     * 商户通道状态查询
     * @description:
     * @param {*} params
     * @return {*}
     */
    async queryMerchState(params) {
      const { mer_huifu_id: huifu_id, product_id } = params;
      try {
        // 商户状态关闭 不查询接口
        if (this.headInfo?.status !== "6") {
          const { data } = await queryMerchState({ huifu_id, product_id });
          this.merchStateData = data.open_product_list;
        }
      } catch (error) {
        console.log(error);
      }
    },
    /**
     * 展开折叠框初始化数据
     * @param {*} activeNames
     * @return {*}
     */
    handleClick(activeNames) {
      for (let index = 0; index < activeNames.length; index++) {
        // 有获取图片的方法
        if (this.$refs[activeNames[index]]?.initData) {
          this.$refs[activeNames[index]].initData();
        }
      }
    },
    /**
     * 设置折叠框打开
     * @param {*} val
     * @return {*}
     */
    setCollapseActive(val) {
      const collapseNameMap = {
        营业执照: "license",
        法人信息: "legalCert",
        经营信息: "business",
        管理员信息: "contact",
        个人信息: "personal",
        其他信息: "account",
        协议信息: "agreement",
        结算信息: "settle",
        基础支付: "basePayment",
        其它支付: "otherPayment",
        其它配置: "otherConfig",
      };
      // activeNames不存在key
      if (!this.activeNames.includes(collapseNameMap[val])) {
        this.activeNames.push(collapseNameMap[val]);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.container {
  // display: flex;
  padding: 24px;

  .warn-tip {
    padding: 6px;
    background: #fbcc99;
    font-size: 14px;
  }
}
</style>
