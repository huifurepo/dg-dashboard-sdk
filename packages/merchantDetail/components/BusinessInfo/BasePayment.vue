<!-- 商户详情基础支付信息 -->
<template>
  <CommonCollapseItem head-title="基础支付" head-bg-color="grey" name="basePayment">
    <el-descriptions title="" direction="vertical" :colon="false">
      <el-descriptions-item v-if="showModuleConfig.wechatpayFlag" label="">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/wxpay.svg')" alt="" srcset=""></el-image>
          <span>微信支付</span>
        </div>
        <div class="content-box">
          <template v-if="wechatStatus.status === 'S'">
            <span class="active">已开通</span>
            <el-button class="content-box-button" type="text" @click="showDrawer('1')">详情</el-button>
          </template>
          <template v-else-if="wechatStatus.status === 'F'">
            <el-tooltip class="item" effect="dark" :content="wechatStatus.desc" placement="top-start">
              <span class="active"><i class="el-icon-question"></i>开通失败</span>
            </el-tooltip>
          </template>
          <template v-else>
            <span>{{ wechatStatus.status | configFlagFormat }}</span>
          </template>
        </div>
      </el-descriptions-item>
      <el-descriptions-item v-if="showModuleConfig.alipayFlag" label="">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/alipay.svg')" alt="" srcset=""></el-image>
          <span>支付宝支付</span>
        </div>
        <div class="content-box">
          <template v-if="aliStatus.status === 'S'">
            <span class="active">已开通</span>
            <el-button class="content-box-button" type="text" @click="showDrawer('2')">详情</el-button>
          </template>
          <template v-else-if="aliStatus.status === 'F'">
            <el-tooltip class="item" effect="dark" :content="aliStatus.desc" placement="top-start">
              <span class="active"><i class="el-icon-question"></i>开通失败</span>
            </el-tooltip>
            <el-link v-if="aliWhiteApply" type="primary" class="desc" @click="gotoAliWhitePage">
              前往支付宝加白申请
              <el-tooltip
                :offset="8"
                effect="light"
                content="失败原因: 证件信息校验不通过或证件重复使用次数过多"
                popper-class="normal-tooltips"
                placement="top"
              >
                <span><svg-icon icon-class="question" /></span>
              </el-tooltip>
            </el-link>
          </template>
          <template v-else>
            <span>{{ aliStatus.status | configFlagFormat }}</span>
          </template>
          <el-link v-show="aliApplyStatus.showViewDetail" type="primary" class="desc" @click="gotoAliWhiteDetailPage">
            点击查看加白进展
          </el-link>
        </div>
      </el-descriptions-item>
      <el-descriptions-item v-if="showModuleConfig.unionpayQrcodeFlag" label="">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/unionpay.svg')" alt="" srcset=""></el-image>
          <span>银联二维码支付</span>
        </div>
        <div class="content-box">
          <template v-if="unionStatus.status === 'S'">
            <span class="active">已开通</span>
            <el-button class="content-box-button" type="text" @click="showDrawer('3')">详情</el-button>
          </template>
          <template v-else-if="unionStatus.status === 'F'">
            <el-tooltip class="item" effect="dark" :content="unionStatus.desc" placement="top-start">
              <span class="active"><i class="el-icon-question"></i>开通失败</span>
            </el-tooltip>
          </template>
          <template v-else>
            <span>{{ unionStatus.status | configFlagFormat }}</span>
          </template>
        </div>
      </el-descriptions-item>
      <el-descriptions-item v-if="showModuleConfig.unionpayBankcardFlag" label="">
        <div slot="label" class="label-box">
          <el-image class="image-box" :src="require('@/assets/ico/bankcard.svg')" alt="" srcset=""></el-image>
          <span>POS刷卡支付</span>
        </div>
        <div class="content-box">
          <template v-if="bankCardStatus.status === 'S'">
            <span class="active">已开通</span>
            <el-button class="content-box-button" type="text" @click="showDrawer('4')">详情</el-button>
          </template>
          <template v-else-if="bankCardStatus.status === 'F'">
            <el-tooltip class="item" effect="dark" :content="bankCardStatus.desc" placement="top-start">
              <span class="active"><i class="el-icon-question"></i>开通失败</span>
            </el-tooltip>
          </template>
          <!-- 处理中 -->
          <template v-else-if="bankCardStatus.status === 'P'">
            <el-tooltip class="item" effect="dark" :content="bankCardStatus.desc" placement="top-start">
              <span><i class="el-icon-warning"></i>{{ bankCardStatus.status | configFlagFormat }}</span>
            </el-tooltip>
          </template>
          <template v-else>
            <span>{{ bankCardStatus.status | configFlagFormat }}</span>
          </template>
        </div>
      </el-descriptions-item>
    </el-descriptions>
    <el-drawer :title="drawerTitle" :visible.sync="drawerVisible" direction="rtl" size="80%">
      <WechatPayDetail
        v-if="drawerTitle === '微信支付'"
        :props-out-fee-config="outFeeConfig"
        :props-wechat-pay-config="propsBasePayConf.wechatPayConfig"
        :mer-type="merType"
      ></WechatPayDetail>
      <AlipayPayDetail
        v-if="drawerTitle === '支付宝支付'"
        :props-out-fee-config="outFeeConfig"
        :props-ali-pay-config="propsBasePayConf.alipayConfig"
        :mer-type="merType"
        :props-mer-name="propsMerName"
      ></AlipayPayDetail>
      <UnionPayDetail
        v-if="drawerTitle === '银联二维码支付'"
        :props-out-fee-config="outFeeConfig"
        :props-union-pay-config="propsBasePayConf.unionPayQrPaymentConf"
      ></UnionPayDetail>
      <PosCardPayDetail
        v-if="drawerTitle === 'POS刷卡支付'"
        :props-out-fee-config="outFeeConfig"
        :props-bank-card-pay-config="propsBasePayConf.bankcardPaymentConf"
      ></PosCardPayDetail>
    </el-drawer>
  </CommonCollapseItem>
</template>
<script>
// vuex
// import { mapGetters } from 'vuex'; // 组件

import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';
import WechatPayDetail from './BasePaymentDetail/WechatPayDetail.vue';
import AlipayPayDetail from './BasePaymentDetail/AliPayDetail.vue';
import UnionPayDetail from './BasePaymentDetail/UnionPayDetail.vue';

import PosCardPayDetail from './BasePaymentDetail/PosCardPayDetail.vue';
import { queryCustLastOrder } from '../../../../src/api/bff/merchant';
import { queryAliWhiteApplyInfo } from '../../../../src/api/bffcustmng/merchant';

export default {
  name: 'MerchantDetailBasePayment',
  components: {
    CommonCollapseItem,
    WechatPayDetail,
    AlipayPayDetail,
    UnionPayDetail,
    PosCardPayDetail,
  },
  filters: {
    configFlagFormat(value) {
      const map = {
        I: '初始',
        P: '处理中',
        HP: '审核中',
      };
      return map[value] || '未开通';
    },
  },
  props: {
    propsBasePayConf: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfigList: {
      type: Array,
      default: () => [],
    },
    merchStateData: {
      type: Array,
      default: () => [],
    },
    permissionConfig: {
      type: Object,
      default: null,
    },
    propsMerName: {
      type: String,
      default: '',
    },
    propsMerchantDetailInfo: {
      type: Object,
      default: () => ({}),
    },
    propsRouteParams: {
      type: Object,
      default: () => ({}),
    },
    merType: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      drawerVisible: false,
      drawerTitle: '',
      outFeeConfig: {},
      aliWhiteApply: false,
      aliApplyStatus: {
        showViewDetail: false,
        orderId: '',
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id', 'user_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    user_id() {
      return this.$hfStore.getters.user_id;
    },
    // 判断基础支付配置组件显示状态
    showModuleConfig: function () {
      let aliFlag, bankcardFlag, unionFlag, wechatFlag;
      // 上级权限
      if (this.permissionConfig) {
        const { alipayConfigFlag, wechatPayConfigFlag, unionPayQrPaymentConfigFlag, bankcardPaymentConfigFlag } =
          this.permissionConfig?.basePayConf || {};
        wechatFlag = wechatPayConfigFlag === 'Y';
        aliFlag = alipayConfigFlag === 'Y';
        unionFlag = unionPayQrPaymentConfigFlag === 'Y';
        bankcardFlag = bankcardPaymentConfigFlag === 'Y';
      } else {
        const { wechatpayFlag, alipayFlag, unionpayQrcodeFlag, allowUnionpayOnlineFlag, unionpayBankcardFlag } =
          this.channelDetail || {};
        wechatFlag = wechatpayFlag === 'Y';
        aliFlag = alipayFlag === 'Y';
        unionFlag = unionpayQrcodeFlag === 'Y' || allowUnionpayOnlineFlag === 'Y';
        bankcardFlag = unionpayBankcardFlag === 'Y';
      }

      const { wechatPayConfigFlag, alipayConfigFlag, unionPayQrPaymentConfigFlag, bankcardPaymentConfigFlag } =
        this.propsBasePayConf || {};
      // 所属渠道商支付配置开通或者商户支付配置开通 则显示相应组件
      return {
        wechatpayFlag: wechatFlag || wechatPayConfigFlag === 'Y',
        alipayFlag: aliFlag || alipayConfigFlag === 'Y',
        unionpayQrcodeFlag: unionFlag || unionPayQrPaymentConfigFlag === 'Y',
        unionpayBankcardFlag: bankcardFlag || bankcardPaymentConfigFlag === 'Y',
      };
    },
    // 微信开通状态
    wechatStatus: function () {
      const wechatRegInfo = this.propsBasePayConf?.wechatPayConfig?.wechatRegInfo;
      const wechatPayConfigFlag = this.propsBasePayConf?.wechatPayConfigFlag;
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 汇付审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('wxPay')) {
        return {
          status: 'HP',
          desc: '',
        };
      }
      return this.getPayStatus(wechatRegInfo, wechatPayConfigFlag);
    },
    // 支付宝开通状态
    aliStatus: function () {
      const alipayRegInfo = this.propsBasePayConf?.alipayConfig?.alipayRegInfo;
      const alipayConfigFlag = this.propsBasePayConf?.alipayConfigFlag;
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 汇付审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('aliPay')) {
        return {
          status: 'HP',
          desc: '',
        };
      }
      const alipayStatus = this.getPayStatus(alipayRegInfo, alipayConfigFlag);
      this.checkAliWhiteRule(alipayRegInfo);
      return alipayStatus;
    },
    // 银联二维码开通状态
    unionStatus: function () {
      const merBusiRegInfo = this.propsBasePayConf?.unionPayQrPaymentConf?.merBusiRegInfo;
      const unionPayQrPaymentConfigFlag = this.propsBasePayConf?.unionPayQrPaymentConfigFlag;
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 汇付审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('unionPay')) {
        return {
          status: 'HP',
          desc: '',
        };
      }
      // 合利宝状态查询不到 显示旧的兜底结果
      if (this.merchStateData && this.merchStateData.length) {
        const statusInfo = this.merchStateData.filter((item) => item.busi_type === 'U' && item.chnl_id === '000');
        //
        if (statusInfo.length) {
          return {
            status: statusInfo[0].business_stat,
            desc: statusInfo[0].business_desc,
          };
        }
        return this.getPayStatus(merBusiRegInfo, unionPayQrPaymentConfigFlag);
      }
      return this.getPayStatus(merBusiRegInfo, unionPayQrPaymentConfigFlag);
    },
    // POS刷卡开通状态
    // eslint-disable-next-line vue/return-in-computed-property
    bankCardStatus: function () {
      const { auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 汇付审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('posPay')) {
        return {
          status: 'HP',
          desc: '',
        };
      }
      // 合利宝状态查询不到 显示旧的兜底结果
      if (this.merchStateData && this.merchStateData.length) {
        const statusInfo = this.merchStateData.filter((item) => item.busi_type === 'B' && item.chnl_id === '000');
        //
        if (statusInfo.length) {
          return {
            status: statusInfo[0].business_stat,
            desc: statusInfo[0].business_desc,
          };
        }
        return this.getBankCardStatus();
      }
      return this.getBankCardStatus();
    },
  },
  watch: {},
  methods: {
    /**
     * @description:
     * @return {*}
     */
    getBankCardStatus() {
      const merBusiRegInfo = this.propsBasePayConf?.bankcardPaymentConf?.merBusiRegInfo;
      const bankcardPaymentConfigFlag = this.propsBasePayConf?.bankcardPaymentConfigFlag;
      return this.getPayStatus(merBusiRegInfo, bankcardPaymentConfigFlag);
    },
    /**
     * 获取支付方式状态
     * @description:
     * @param {*} regInfo
     * @param {*} flag
     * @return {*}
     */
    getPayStatus(regInfo, flag) {
      /// 开关打开
      if (flag === 'Y' || regInfo?.businessStat === 'F') {
        return {
          status: regInfo?.businessStat,
          desc: regInfo?.businessDesc,
        };
      }
      return {
        status: flag,
        desc: '',
      };
    },
    /**
     * 显示抽屉
     * @param {*} type
     * @return {*}
     */
    showDrawer(type) {
      const typeMap = {
        1: '微信支付',
        2: '支付宝支付',
        3: '银联二维码支付',
        4: 'POS刷卡支付',
      };
      this.drawerVisible = true;
      this.drawerTitle = typeMap[type];
      this.outFeeConfig = this.getOutFeeConfig(type);
    },
    /**
     * 根据支付配置类型查找交易手续费（内外扣）配置
     * @param {*} type
     * @return {*}
     */
    getOutFeeConfig(type) {
      return this.propsOutFeeConfigList.find(({ payConfType }) => payConfType === type) || {};
    },
    /**
     * 判断是否显示加白申请
     * 1.当前申请商户，有“支付宝加白申请”类型的申请单，且最新一条申请单状态为已通过，隐藏按钮。
     * 2.当前申请商户，有“支付宝加白申请”类型的申请单，且最新一条申请单状态为待处理或审核中，按钮名称显示查看申请单，点击后跳转商户白名单管理中的申请单详情查看。
     * 3.当前申请商户，有“支付宝加白申请”类型的申请单，且最新一条申请单状态为“已拒绝”，可以申请支付宝加白，显示”前往支付宝加白申请”。
     * 4.当前申请商户，若无申请单，可以申请支付宝加白，显示”前往支付宝加白申请”。
     * @param {Object} alipayRegInfo
     */
    async checkAliWhiteRule(alipayRegInfo) {
      // 不存开支付宝开通信息时，终止处理
      if (!alipayRegInfo) {
        return;
      }
      const { mer_huifu_id: huifu_id } = this.propsRouteParams;
      const result = await queryCustLastOrder({
        huifu_id,
        nature: 2, //客户性质 1:渠道 2:商户 3:用户 4:机构
        order_type: 'M18', //申请单类型
        sub_order_type: 'M1801', // 申请单子类型说明 M1801:支付宝准入加白申请
      });
      const { has_procing_order: hasProcingOrder, order_id: orderId, status, show_status } = result.data;
      //当支付宝进件失败，且失败原因是”证件信息校验不通过或证件重复使用次数过多”时，允许加白
      //支付宝没有对应的错误码，只能根据中文描述来匹配
      const validDescArr = [
        '证件信息校验不通过或证件重复使用次数过多',
        '该证件信息重复使用次数过多（该商户在支付宝内已存在多个账户，如需继续新增进件',
      ];
      const { businessDesc = '', businessStat = '' } = alipayRegInfo;
      const patternDesc = validDescArr.some((item) => businessDesc.indexOf(item) !== -1);
      // f非成功状态，且存在orderId时，展示查看申请单详情按钮
      if (businessStat !== 'S' && show_status) {
        this.aliApplyStatus.showViewDetail = true;
        this.aliApplyStatus.orderId = orderId;
      } else {
        this.aliApplyStatus.showViewDetail = false;
      }

      // 非失败状态
      if (businessStat !== 'F' || !patternDesc) {
        return;
      }
      const { custType, entBaseInfo } = this.propsMerchantDetailInfo;
      const { legalCertInfo } = entBaseInfo || {};
      //商户类型判断：小微商户、法人以港澳台证件进件的暂不支持准入加白，隐藏按钮
      if (custType !== '1' || legalCertInfo?.legalCertType === '11') {
        return;
      }
      this.aliWhiteApply = true;
      //申请单状态为待处理或审核中，按钮名称显示查看申请单，点击后跳转商户白名单管理中的申请单详情查看
      if (hasProcingOrder === 'Y' && orderId) {
        this.aliWhiteApply = false;
      }
      //申请单状态为已通过，隐藏按钮。
      if (status === '1') {
        this.aliWhiteApply = false;
        //
      } else if (status === '2') {
        this.aliWhiteApply = true;
      }
    },
    /**
     * 跳转到支付宝加白申请页面
     */
    gotoAliWhitePage() {
      const { mer_huifu_id: huifu_id, product_id } = this.propsRouteParams;
      const { merName } = this.propsMerchantDetailInfo;
      const { data } = queryAliWhiteApplyInfo({
        huifuId: huifu_id,
      });
      if (data?.existSameLegalCertNoApplyFlag === 'Y') {
        this.$message('当前商户法人证件号已提交支付宝加白申请');
        if (data?.applicationId === this.user_id) {
          const param = {
            order_id: data?.orderId,
          };
          const sysPath = '/partners-service/merch/applyDetailInfo';
          this.$router.push({
            path: sysPath,
            query: { query: encodeURIComponent(JSON.stringify(param)) },
          });
        }
      } else {
        const param = {
          huifu_id,
          product_id,
          // is_large_amt_trans: this.is_large_amt_trans,
          // expand_id: this.channel_huifu_id, //渠道商id
          mer_name: merName,
        };
        let sysPath = '/partners-service/merch/white-list/ali-whitelist-apply';
        // 商户控台
        if (this.$SYS_ID === '4') {
          sysPath = '/mercon-merch/white-list/ali-whitelist-apply';
        }
        this.$router.push({
          path: sysPath,
          query: { query: encodeURIComponent(JSON.stringify(param)) },
        });
      }
    },
    /**
     * 跳转到支付宝加白申请详情页面
     */
    gotoAliWhiteDetailPage() {
      // const param = {
      //   huifu_id: this.huifu_id,
      //   product_id: this.product_id,
      //   is_large_amt_trans: this.is_large_amt_trans,
      //   expand_id: this.expand_id, //渠道商id
      //   mer_name: this.mer_name,
      //   order_id: this.aliApplyStatus.orderId,
      // };
      const { mer_huifu_id: huifu_id, product_id } = this.propsRouteParams;
      const { merName } = this.propsMerchantDetailInfo;
      const param = {
        huifu_id,
        product_id,
        mer_name: merName,
        order_id: this.aliApplyStatus.orderId,
      };
      this.$router.push({
        path: '/partners-service/merch/white-list/ali-whitelist-apply-detail',
        query: { query: encodeURIComponent(JSON.stringify(param)) },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.label-box {
  display: flex;
  align-items: center;

  .image-box {
    width: 21px;
    height: 21px;
    margin-right: 10px;
  }
}

.content-box {
  padding-left: 31px;

  &-button {
    padding: 0 0 0 10px;
  }

  .active {
    color: #00da9a;
  }
}

.drawer-box {
  padding: 24px;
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

.desc {
  padding-left: 10px;
  font-size: 14px;
  line-height: 18px;
}
</style>
