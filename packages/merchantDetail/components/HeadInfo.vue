<!-- 商户详情头部信息 -->
<template>
  <div v-if="propsHeadInfo.custType !== ''" class="head-box">
    <div class="row-1">
      <div>
        <span class="mer-name">{{ propsHeadInfo.merName }}</span>
        <el-button
          v-if="showMerconRelationBtn && $checkPermissionsAuthWithoutConfig"
          class="descriptions-button"
          type="text"
          icon="el-icon-coin"
          @click="viewMerconRelation"
        >
          查看商户所属关系
        </el-button>
        <template v-if="propsHeadInfo.editFlag === ''">
          <el-button v-if="showResetPassword" icon="el-icon-key" type="text" @click="handlePwdClick">
            重置商户管理员密码
          </el-button>
          <el-button
            v-if="propsHeadInfo.status !== '6' && showAccountInfo"
            icon="el-icon-s-finance"
            type="text"
            @click="jumpToAcctInfoListPage()"
          >
            账户信息
          </el-button>
          <template v-if="$SYS_ID === '2'">
            <!-- <el-button v-if="operateStatusDesc" type="text" @click="handelMerStatus()">
              {{ operateStatusDesc }}
            </el-button> -->
            <el-button v-if="propsHeadInfo.status === '7'" type="text" @click="replyClick()"> 复开商户 </el-button>
          </template>
        </template>
      </div>
      <div v-if="propsHeadInfo.editFlag === ''">
        <el-button
          v-if="
            $SYS_ID === '4' && canSubmitFils && (propsHeadInfo.merLevel === 'LX' || propsHeadInfo.merLevel === 'L4')
          "
          size="medium"
          type="primary"
          @click="gotoSubmitAgree"
          >材料/协议后补</el-button
        >
        <el-button v-if="showCreateLowerMerBtn" size="medium" type="primary" plain @click="openDrawer('创建商户权限')">
          创建商户权限配置
        </el-button>
      </div>
    </div>
    <div class="row-2">
      <BaseHeadeDetailSercon :props-base-data="propsHeadInfo" @relaodDetail="$emit('relaodDetail')" />
    </div>
    <!-- 重置密码弹框 -->
    <el-dialog title="重置商户密码" :visible.sync="dialogResetPwdVisible" width="520px">
      <div class="reset-pwd-visible">
        <div class="name"><span class="name-title">商户名称：</span> {{ propsHeadInfo.merName }}</div>
        <div class="note">
          <div class="name-title">注意事项：</div>
          <div class="tip">
            <div>1.本次操作只会重置该管理员账号的密码，商户的其它操作员不受影响;</div>
            <div class="tip-two">2.密码重置后，使用该管理员账号登录对应的商户控台、机具终端等，需使用新密码；</div>
            <div class="tip-two">3.提交后，系统会给管理员手机号发送最新密码，请提醒管理员注意查收。</div>
          </div>
        </div>
      </div>
      <div slot="footer" class="button">
        <el-button @click="dialogResetPwdVisible = false">取消</el-button>
        <el-button type="primary" @click="resetPassword">重置</el-button>
      </div>
    </el-dialog>
    <el-drawer title="创建商户权限" :visible.sync="drawerVisible" direction="rtl" size="65%" :wrapper-closable="false">
      <PermissionConfig
        v-if="drawerVisible"
        :props-head-info="propsHeadInfo"
        :base-info="baseInfo"
        @closeDrawer="drawerVisible = false"
      />
    </el-drawer>
    <el-dialog title="复开申请" :visible.sync="reOpenDialogVisible" width="50%">
      <div>
        <el-form ref="replyFormRef" :model="replyForm" :rules="replyFormRules">
          <normal-form-item
            v-if="propsHeadInfo.custType === '1'"
            label="手持营业执照"
            :rules="{
              required: true,
              message: '请上传手持营业执照',
              trigger: 'change',
            }"
            prop="businessLicense"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            style="width: 200px"
          >
            <normal-upload
              v-model="replyForm.businessLicense"
              :bg-img="require('@/assets/ico/default-license.svg')"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="replyForm.businessLicense" />
          </normal-form-item>
          <normal-form-item
            v-else
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="手持身份证人面像"
            :rules="{
              required: true,
              message: '请上传手持身份证人面像',
              trigger: 'change',
            }"
            prop="idCard"
            style="width: 200px"
          >
            <normal-upload
              v-model="replyForm.idCard"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="replyForm.idCard" />
          </normal-form-item>
          <normal-form-item
            label="商户门头照"
            :rules="{
              required: true,
              message: '请上传商户门头照',
              trigger: 'change',
            }"
            prop="sceneShot"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            style="width: 200px"
          >
            <normal-upload
              v-model="replyForm.sceneShot"
              :bg-img="require('@/assets/ico/default-license.svg')"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="replyForm.sceneShot" />
          </normal-form-item>
          <normal-form-item label="复开说明" prop="resumptionInstructions">
            <el-input
              v-model.trim="replyForm.resumptionInstructions"
              placeholder="示例：
              我司/我名下XX商户/店铺，前期因装修原因未发生交易，现我司恢复经营，从事食品售卖业务，现有收/付款需求，申请复开；XXXX年XX月XX日，XX公司/人；"
              :maxlength="500"
              :minlength="4"
              type="textarea"
              :autosize="{ minRows: 6, maxRows: 8 }"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-form>

        <div slot="footer" class="dialog-footer" style="margin-top: 20px; text-align: center">
          <el-button size="small" @click="reOpenDialogVisible = false"> 取消 </el-button>
          <el-button type="primary" size="small" :disabled="replyDisabled" @click="submitReply"> 确定 </el-button>
        </div>
      </div>
    </el-dialog>
    <el-dialog title="商户所属关系" :visible.sync="relationDialogVisible" :close-on-click-modal="false" append-to-body>
      <el-table :data="merconRelationList" style="width: 100%" highlight-current-row fit>
        <el-table-column fixed width="23">
          <template slot-scope="scope">
            <i v-if="scope.$index + 1 === merconRelationList.length" class="el-icon-location-outline" />
          </template>
        </el-table-column>
        <el-table-column
          prop="identity"
          :formatter="MERCHANT_IDENTITY.formatter"
          show-overflow-tooltip
          label="身份"
          width="130"
        />
        <el-table-column
          prop="levelType"
          :formatter="MERCHANT_LEVEL_DETAIL.formatter"
          show-overflow-tooltip
          label="层级"
          width="100"
        />
        <el-table-column prop="huifuId" show-overflow-tooltip label="ID" width="180" />
        <el-table-column prop="name" show-overflow-tooltip label="名称" />
      </el-table>
    </el-dialog>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import { CUST_MAP, MERCHANT_IDENTITY, MERCHANT_LEVEL_DETAIL } from '../../../src/config/enum-map/base-info-enum.js';
import { commonResetPwdAndSendSMS } from '../../../src/api/merchant';
import PermissionConfig from './PermissionConfig.vue';
import BaseHeadeDetailSercon from '../../../src/components/BaseHeadeDetailSercon.vue';
import {
  queryMerchantAuthAndPrice,
  queryMerFilsInfo,
  addMerReplyApplicationInfo,
  queryMerReplyApplicationSwitch,
  queryMerLevelList,
} from '../../../src/api/bffcustmng/merchant';

export default {
  name: 'MerchantDetailHead',
  components: { PermissionConfig, BaseHeadeDetailSercon },
  filters: {
    custTypeFormat(value) {
      return CUST_MAP[value] || value;
    },
  },
  props: {
    propsHeadInfo: {
      type: Object,
      default: () => ({}),
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    mer_status: {
      default: '',
      type: String,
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
      dialogResetPwdVisible: false,
      drawerVisible: false,
      drawerTitle: '',
      showCreateLowerMerBtn: false,
      canSubmitFils: false,
      reOpenDialogVisible: false,
      replyForm: {
        businessLicense: '',
        idCard: '',
        sceneShot: '',
        resumptionInstructions: '',
      },
      replyDisabled: false,
      replyFormRules: {
        resumptionInstructions: [{ required: true, message: '请输入复开说明', trigger: 'blur' }],
      },
      relationDialogVisible: false, // 商户关系弹窗
      merconRelationList: [], // 商户所属关系
      MERCHANT_LEVEL_DETAIL,
      MERCHANT_IDENTITY,
    };
  },
  computed: {
    // ...mapGetters(['mer_huifu_id', 'user_id', 'channel_huifu_id']),
    user_id() {
      return this.$hfStore.getters.user_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },

    showMerconRelationBtn() {
      let returnStatus = false;
      //
      if (this.propsHeadInfo?.merLevel && this.$SYS_ID !== '4') {
        //
        if (!['0', '1', '2', '3'].includes(this.propsHeadInfo.merLevel) && this.showMerconRelation) {
          returnStatus = true;
        }
      }
      return returnStatus;
    },
  },
  watch: {
    propsHeadInfo: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        console.log('-log-propsHeadInfo ~ newValue:', newValue);
        // 值存在
        if (newValue) {
          this.getPermissionConfig();
          if (this.baseInfo.huifuId) {
            this.queryMerFilsInfo();
          }
        }
      },
    },
  },
  methods: {
    // 查询当前商户的权限配置详情
    async getPermissionConfig() {
      const { productId, merLevel } = this.propsHeadInfo;
      //  productId
      if (productId && this.mer_huifu_id) {
        try {
          const { data } = await queryMerchantAuthAndPrice({
            huifuId: this.mer_huifu_id,
            productId,
          });
          const { allowCreateLowerMer } = data?.permissionPayConf?.merOpenConf;
          this.showCreateLowerMerBtn =
            allowCreateLowerMer === 'Y' && this.$SYS_ID === '4' && ['L1', 'L2', 'L3'].includes(merLevel);
        } catch (error) {
          console.log('商户详情头部，查询商户权限配置报错,是否显示按钮', error);
        }
      }
    },
    /**
     * 打开弹窗
     * @param {*} title
     * @return {*}
     */
    openDrawer(title) {
      this.drawerTitle = title;
      this.drawerVisible = true;
    },
    // 重置密码(服务商通过短信发送商户密码)
    async resetPassword() {
      const { loginName, contactMobileNo, huifuId, productId } = this.propsHeadInfo;
      const param = {
        login_name: loginName,
        phone: contactMobileNo,
        huifu_id: huifuId,
        product_id: productId,
      };
      await commonResetPwdAndSendSMS(param);
      this.dialogResetPwdVisible = false;
    },
    //跳转到新的业务信息编辑页面
    gotoEditBusiPage() {
      this.$emit('gotoEditBusiPage');
    },
    // 设置页面跳转所带变量
    setPageData() {
      const {
        huifu_id: huifuId,
        mer_huifu_id: merHuifuId,
        product_id: productId,
        mer_name: merName,
        expand_id: expandId,
        is_large_amt_trans: isLargeAmtTrans,
      } = this;
      const params = {
        huifu_id: huifuId,
        mer_huifu_id: merHuifuId,
        product_id: productId,
        is_bank: this.isBank,
        mer_name: merName,
        expand_id: expandId,
        is_large_amt_trans: isLargeAmtTrans,
      };
      return params;
    },
    async queryMerFilsInfo() {
      const params = {
        productId: this.baseInfo.productId,
        huifuId: this.baseInfo.huifuId,
      };
      const { data } = await queryMerFilsInfo(params);
      if (data) {
        if (
          data.materialsStatus === '01' ||
          data.agreementStatus === '01' ||
          data.materialsStatus === '02' ||
          data.agreementStatus === '02'
        ) {
          this.canSubmitFils = true;
        }
      }
    },
    // 材料/协议后补
    gotoSubmitAgree() {
      this.$router.push({
        path: '/merch/fils-submit-form',
        query: {
          huifuId: this.baseInfo.huifuId,
          productId: this.propsHeadInfo.productId,
          // custType: this.propsHeadInfo.custType,
          // baseInfo: this.baseInfo,
          // merName: this.baseInfo.merName,
          // huifuId: this.baseInfo.huifuId,
        },
      });
    },
    /**
     * 跳转账户信息页面
     */
    jumpToAcctInfoListPage() {
      console.log('--商户信息管理商户信息详情账户信息--');
      const data = {
        huifu_id: this.propsHeadInfo.huifuId,
        product_id: this.propsHeadInfo.productId,
        show_apply_cash_flag: false,
      };
      this.$emit('accountDetail', data);
      // this.$mainRouter.push({
      //   path: "/pa-acct-web/acct/inaccount",
      //   query: { param: encodeURIComponent(JSON.stringify(data)) },
      // });
    },
    /**
     * 复开按钮
     * @param {*} row
     * @return {*}
     */
    async replyClick() {
      const { data } = await queryMerReplyApplicationSwitch({
        huifuId: this.propsHeadInfo.huifuId,
      });
      // 长期无交易支付冻结的原因才能支持复开
      if (data?.status === '7' && data?.operateReason === '长期无交易支付冻结') {
        this.reOpenDialogVisible = true;
        this.$refs?.replyFormRef?.resetFields();
      } else {
        this.$message.warning('当前商户非支付冻结商户，无需申请复开');
      }
    },
    // 提交
    submitReply() {
      this.$refs.replyFormRef.validate(async (valid) => {
        // 表单交验
        if (valid) {
          try {
            this.replyDisabled = true;
            const { businessLicense, idCard, sceneShot, resumptionInstructions } = this.replyForm;
            const reqData = {};
            reqData.resumptionInstructions = resumptionInstructions;
            reqData.merName = this.propsHeadInfo.merName;
            reqData.huifuId = this.propsHeadInfo.huifuId;
            reqData.operatorId = this.user_id;
            reqData.fileList = [];
            // 手持营业执照
            if (businessLicense && this.propsHeadInfo.custType === '1') {
              reqData.fileList.push({
                fileType: 'F601',
                fileId: businessLicense,
              });
            }
            // 手持身份证人像面
            if (idCard && this.propsHeadInfo.custType === '2') {
              reqData.fileList.push({ fileType: 'F602', fileId: idCard });
            }
            // 店铺门头照
            if (sceneShot) {
              reqData.fileList.push({ fileType: 'F603', fileId: sceneShot });
            }
            await addMerReplyApplicationInfo(reqData);
            this.$refs?.replyFormRef?.resetFields();
            this.reOpenDialogVisible = false;
            this.$emit('relaodDetail');
          } finally {
            this.replyDisabled = false;
          }
        }
      });
    },
    //
    handlePwdClick() {
      this.dialogResetPwdVisible = true;
    },
    /**
     * 查看服务商层级
     */
    async viewMerconRelation() {
      const { huifuId, productId } = this.propsHeadInfo;
      // huifuId && productId 存在
      if (huifuId && productId) {
        const { data } = await queryMerLevelList({ huifuId, productId });
        // data?.resultList
        if (data?.resultList?.length) {
          // 运营控台
          if (this.$SYS_ID === '1') {
            this.merconRelationList = data?.resultList || [];
          } else {
            this.merconRelationList = data?.resultList.filter((item) => {
              // 直属渠道商
              if (item.huifuId === this.propsHeadInfo?.upperHuifuId) {
                item.levelType = '--';
              }
              return !['1', '2', '3'].includes(item.levelType);
            });
          }
        }
        this.relationDialogVisible = true;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../src/styles/element-variables.scss';

.head-box {
  padding: 24px;
  margin-bottom: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);

  .descriptions-button {
    padding: 0 0 0 12px;
  }

  .row-1 {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .mer-name {
      padding-right: 10px;
      font-size: 18px;
      font-weight: 500;
      line-height: 26px;
    }
  }

  .row-2 {
    margin-top: 29px;
  }

  .reset-pwd-visible {
    .name {
      color: $--color-text-primary;

      .name-title {
        color: $--color-text-regular;
      }
    }

    .note {
      display: flex;
      justify-content: flex-start;

      .name-title {
        width: 100px;
        margin-top: 24px;
        color: $--color-text-regular;
        line-height: 22px;
      }

      .tip {
        margin-top: 24px;
        color: $--color-text-primary;
        line-height: 22px;

        .tip-two {
          margin-top: 8px;
        }
      }
    }

    .button {
      height: 64px;
      float: right;
      line-height: 64px;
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
}

.desc-txt {
  padding-left: 5px;
  color: #868686;
}
</style>
