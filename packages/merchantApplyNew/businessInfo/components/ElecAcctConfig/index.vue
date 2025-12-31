<template>
  <div>
    <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
      <el-row>
        <el-col>
          <normal-form-item label="账户所属银行" prop="acctType">
            <el-select v-model="form.acctType" placeholder="请选择账户类型" clearable :disabled="formDisabled">
              <el-option label="中信E管家" value="01" />
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col>
          <normal-form-item label="场景" prop="scene" tooltip="商户场景可联系运营确认">
            <el-select
              v-model="form.scene"
              placeholder="请选择场景"
              clearable
              :disabled="formDisabled"
              @change="handleScene"
            >
              <el-option
                v-for="{ sceneCode, sceneValue } in electRolesInfoTree"
                :key="sceneCode"
                :label="sceneValue"
                :value="sceneCode"
              />
            </el-select>
          </normal-form-item>
        </el-col>
        <template v-if="merType !== 'L0'">
          <el-col>
            <normal-form-item label="角色类型" prop="roleType" tooltip="角色类型确认后不可修改，有疑问请联系运营">
              <el-select v-model="form.roleType" placeholder="请选择角色类型" clearable :disabled="formDisabled">
                <el-option
                  v-for="{ roleCode, roleValue } in roleTypeList"
                  :key="roleCode"
                  :label="roleValue"
                  :value="roleCode"
                />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col>
            <normal-form-item label="电子账户提现手续费默认承担方" prop="cashFeeParty">
              <el-radio-group v-model="form.cashFeeParty" :disabled="formDisabled">
                <el-radio label="1">总部</el-radio>
                <el-radio label="2">其他</el-radio>
              </el-radio-group>
            </normal-form-item>
          </el-col>
          <el-col v-if="(signingMode === '01' || signingMode === '02') && showdeal && baseInfo.custType === '1'">
            <normal-form-item label="">
              <el-checkbox
                v-model="checked"
                true-label="Y"
                false-label="N"
                :disabled="isEdit && form.sendSmsFlag === 'Y'"
                >我同意<span class="deal" @click.stop.prevent="showDeal"
                  >中信银行e管家业务平台子商户服务协议</span
                ></el-checkbox
              >
            </normal-form-item>
          </el-col>
          <el-col v-if="!formDisabled && bankMsg && type !== 'create'">
            <normal-form-item label="失败原因">
              <span>{{ bankMsg }}</span>
            </normal-form-item>
          </el-col>
        </template>
      </el-row>
      <template v-if="merType !== 'L0'">
        <div class="dashed-divider"></div>
        <el-descriptions title="银行实体账户" direction="vertical" :column="1" :colon="false">
          <template slot="title">
            <span>银行实体账户</span>
            <el-tooltip
              class="normal-tooltips"
              effect="light"
              content="开通电子账户功能需要绑定一个银行实体账户"
              placement="top-start"
            >
              <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
            </el-tooltip>
            <el-checkbox v-if="!isEdit && showAddCardFlag" v-model="settleCardFlag" @change="handleSettleCard">
              默认使用结算账户
            </el-checkbox>
          </template>
        </el-descriptions>
        <el-table :data="form.elecCardList" style="width: 100%">
          <el-table-column prop="bankName" label="开户行名称"></el-table-column>
          <el-table-column prop="cardName" label="账户名称"></el-table-column>
          <el-table-column prop="cardNo" label="账户号"></el-table-column>
          <el-table-column label="账户类型" prop="cardType">
            <template slot-scope="{ row }">
              {{ SETTLE_ACCT_MAP[row.cardType] }}
            </template>
          </el-table-column>
          <template v-if="custType === '2'">
            <el-table-column prop="authVersion" label="个人商户用户授权协议版本号"></el-table-column>
            <el-table-column prop="authNo" label="个人商户用户授权协议流水号"></el-table-column>
            <el-table-column prop="mp" label="银行预留手机号"></el-table-column>
          </template>
          <el-table-column prop="defaultCashFlag" label="是否默认结算户" width="200">
            <template slot-scope="{ row }">
              {{ YES_STATUS_MAP[row.defaultCashFlag] }}
            </template>
          </el-table-column>
          <el-table-column prop="defaultCashFlag" label="绑卡状态">
            <template slot-scope="{ row }">
              {{
                ELEC_CARD_STATUS_MAP[row.bindCardStatus]
                  ? ELEC_CARD_STATUS_MAP[row.bindCardStatus].text
                  : row.bindCardStatus
              }}
              <el-tooltip
                v-if="row.bindCardMsg"
                popper-class="normal-tooltips"
                effect="light"
                :content="row.bindCardMsg"
                placement="top-start"
              >
                <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="{ row, $index }">
              <el-button type="text" @click="cardDetail(row)">详情</el-button>
              <el-button v-if="row.defaultCashFlag !== '1'" type="text" @click="handleDefaultCash($index)">
                设为默认卡
              </el-button>
              <el-button type="text" @click="deleteCard(row, $index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div v-if="!defaultFlag" style="color: #f53f3f; font-size: 12px">
          电子账户配置的银行实体账户必须要有一张默认卡 ，请设置
        </div>
        <div v-if="showAddCardFlag" class="add-box">
          <el-button icon="el-icon-plus" type="primary" plain @click="addCard">增加一行</el-button>
        </div>
      </template>
      <el-row v-else>
        <normal-form-item
          style="padding-right: 24px"
          label="与银行的合作协议"
          :rules="{ required: true, message: `请上传与银行的合作协议`, trigger: ['change', 'blur'] }"
          class="file-wrapper"
          prop="additionalF518"
          :disabled="formDisabled"
        >
          <normal-upload v-model="form.additionalF518" type="doc" />
          <el-input v-show="false" v-model="form.additionalF518" />
        </normal-form-item>
        <normal-form-item
          label="加盟合作协议"
          :rules="{ required: false, message: `请上传加盟合作协议`, trigger: ['change', 'blur'] }"
          class="file-wrapper"
          prop="additionalF519"
          tooltip="品牌总部至少提供一份加盟合作协议"
          :disabled="formDisabled"
        >
          <normal-upload v-model="form.additionalF519" type="doc" />
          <el-input v-show="false" v-model="form.additionalF519" />
        </normal-form-item>
      </el-row>
    </el-form>
    <DrawOfCard
      :props-drawer-visible="drawerVisible"
      :card-info="cardInfo"
      :cust-type="custType"
      :disabled="disabledCard"
      :has-default-cash="hasDefaultCash"
      @closeDraw="closeDraw"
    />

    <el-drawer
      v-if="!infoMessage || infoMessage.user_type !== 2"
      title="中信银行e管家业务平台子商户服务协议"
      size="50%"
      :visible.sync="isshowDeal"
      class="drawerbox"
    >
      <div>甲方：<span class="underline">中信银行股份有限公司上海分行</span></div>
      <div>负责人：【<span class="underline">赵元新</span>】</div>
      <div>住所：【<span class="underline">上海市浦东新区世博馆路138号中信银行大厦</span>】</div>
      <div>
        乙方：<span class="underline">{{
          infoMessage.reg_name
            ? infoMessage.reg_name
            : baseInfo.custType === '1'
            ? baseInfo.entBaseInfo.licenseInfo
              ? baseInfo.entBaseInfo.licenseInfo.regName
              : ''
            : ''
        }}</span>
      </div>
      <div>
        法定代表人：【<span class="underline">{{
          infoMessage.legal_name
            ? infoMessage.legal_name
            : baseInfo.custType === '1'
            ? baseInfo.entBaseInfo.legalCertInfo
              ? baseInfo.entBaseInfo.legalCertInfo.legalName
              : ''
            : ''
        }}</span
        >】
      </div>
      <div>
        住所地：【<span class="underline">{{
          infoMessage.reg_detail
            ? infoMessage.reg_detail
            : baseInfo.custType === '1'
            ? baseInfo.entBaseInfo.legalCertInfo
              ? baseInfo.entBaseInfo.legalCertInfo.legalCertAddress
              : ''
            : ''
        }}</span
        >】
      </div>
      <div>
        甲方与<span class="underline">{{
          infoMessage.reg_name
            ? infoMessage.reg_name
            : baseInfo.custType === '1'
            ? baseInfo.entBaseInfo.licenseInfo
              ? baseInfo.entBaseInfo.licenseInfo.regName
              : ''
            : ''
        }}</span
        >已签署编号为【<span class="underline">{{ form.signAgreementId ? form.signAgreementId : signAgreementId }}</span
        >】的《中信银行 e管家业务合作协议》
      </div>
    </el-drawer>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import merDefaultForm from '@/config/default-form/merchant';
import { ELEC_CARD_STATUS_MAP } from '@/config/enum-map/elec-acct-enum';
import { SETTLE_ACCT_MAP, YES_STATUS_MAP } from '@/config/enum-map/business-info-enum';
import { cloneDeep } from 'lodash-es';
import DrawOfCard from './DrawOfCard.vue';
import { elecCardUnBind, getsignatory } from '@/api/bffcustmng/merchant.js';

export default {
  name: 'ElecAcctConfig',
  components: { DrawOfCard },
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    configData: { type: Object, default: null },
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 业务信息
    businessInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    huifuId: {
      type: String,
      // 6666000107897589
      default: '',
    },
    productId: {
      type: String,
      default: '',
    },
    // 用户标识
    userFlag: {
      type: Boolean,
      default: false,
    },
    // 用户类型
    userType: {
      type: Number,
      default: null,
    },
    // 用户创建表单
    infoMessage: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      SETTLE_ACCT_MAP,
      YES_STATUS_MAP,
      ELEC_CARD_STATUS_MAP,
      drawerVisible: false,
      settleCardFlag: false,
      disabledCard: false,
      form: JSON.parse(JSON.stringify(merDefaultForm.otherPayConf.elecAcctConfig)),
      rules: {
        acctType: { required: true, message: '请选择账户类型', triggers: 'change' },
        scene: { required: true, message: '请选择场景', triggers: 'change' },
        roleType: { required: true, message: '请选择角色类型', triggers: 'change' },
        cashFeeParty: { required: true, message: '请选择电子账户提现手续费默认承担方', triggers: 'change' },
        additionalF518: [{ required: true, message: '请上传与银行的合作协议', triggers: 'change' }],
      },
      cardInfo: null,
      checked: 'N',
      isshowDeal: false,
      signingMode: '',
      showdeal: true,
      type: '',
      signAgreementId: '',
      defaultFlag: true,
    };
  },
  computed: {
    // ...mapGetters(['electRolesInfoTree', 'products']),
    electRolesInfoTree() {
      return this.$hfStore.getters.electRolesInfoTree;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    // 企业类型
    custType() {
      return this.baseInfo?.custType;
    },
    // 商户身份
    merType() {
      //
      if (this.baseInfo?.merType) {
        return this.baseInfo?.merType;
      }
      return this.custType === '1' ? this.baseInfo?.entBaseInfo?.merType : this.baseInfo?.indvBaseInfo?.merType;
    },
    //
    showAddCardFlag() {
      // 电子账户绑卡成功状态
      if (this.configData?.bankStatus === 'S') {
        return true;
      }
      return this.form.elecCardList?.length <= 0;
    },
    //
    bankMsg() {
      return this.configData?.bankMsg || '';
    },
    // 角色列表
    roleTypeList() {
      const obj = this.electRolesInfoTree?.find((item) => {
        return item.sceneCode === this.form.scene;
      });
      return obj?.roleList || [];
    },
    // 表单可编辑状态
    formDisabled() {
      return this.configData?.bankStatus === 'S';
    },
    // 默认卡存在
    hasDefaultCash() {
      return this.form.elecCardList?.length > 0;
    },
  },
  watch: {
    // productId: {
    //   immediate: true,
    //   deep: true,
    //   handler(val) {
    //     this.getsignatoryList(val);
    //   },
    // },
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // newValue
        if (newValue) {
          this.form = { ...newValue };
          this.form.elecCardList = cloneDeep(newValue?.elecCardList || []);
        }
      },
    },
    infoMessage: {
      deep: true,
      handler(val) {
        if (val) {
          if (val.user_type === 1) {
            this.showdeal = true;
          } else if (val.user_type === 2) {
            this.showdeal = false;
          }
        }
      },
    },
    // baseInfo: {
    // },
  },
  mounted() {
    this.getsignatoryList(this.productId);
    if (this.form.sendSmsFlag && this.form.sendSmsFlag === 'Y') {
      this.checked = 'Y';
    }
    const { type } = this.$route.query;
    this.type = type;
    if (this.type === 'create') {
      this.form.sendSmsFlag = 'N'; // sendSmsFlag 是否成功签约
    }

    if (!this.form.acctType || this.form.acctType === '') {
      this.form = {
        acctType: '01',
        additionalF518: '',
        additionalF519: '',
        additionalF15: '',
        cashFeeParty: '',
        roleType: '',
        scene: '',
        elecCardList: [],
      };
    }
  },

  methods: {
    generateRandomNumber(length) {
      let result = '';
      const characters = '0123456789';

      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters[randomIndex];
      }

      return result.toString();
    },
    async getsignatoryList(val) {
      let huifuId = '';
      if (this.baseInfo.custType === '1') {
        huifuId = this.baseInfo.entBaseInfo.relatedHuifuId;
      } else {
        huifuId = this.baseInfo.indvBaseInfo.relatedHuifuId;
      }
      const { data } = await getsignatory({
        productId: val ? val : this.products[0]?.product_id,
        huifuId: this.huifuId ? this.huifuId : huifuId,
      });
      this.signingMode = data.signingMode;
      if (this.signingMode === '03') {
        this.checked = 'Y';
      }
      if (this.isEdit && this.form.roleType !== '' && this.signingMode === '02') {
        this.form.sendSmsFlag = 'Y';
        this.checked = 'Y';
      }
      this.signAgreementId = this.generateRandomNumber(10);
    },
    //
    handleScene() {
      this.form.roleType = '';
    },
    /**
     * 展示中信银行协议弹窗前校验基础信息是否完整
     */
    showDeal() {
      if (!this.infoMessage?.user_type) {
        if (this.baseInfo.custType === '1') {
          // 校验企业基本信息中的注册名称、法人姓名、法人地址是否填写
          if (
            !this.baseInfo?.entBaseInfo?.licenseInfo?.regName ||
            !this.baseInfo?.entBaseInfo?.legalCertInfo?.legalCertAddress ||
            !this.baseInfo?.entBaseInfo?.legalCertInfo?.legalName
          ) {
            this.$message.error('请完善上一步基础信息');
            // 提示用户需补全信息后中断流程
          } else {
            this.isshowDeal = true;
          }
        } else {
          // 校验企业基本信息中的注册名称、法人姓名、法人地址是否填写
          if (!this.baseInfo?.indvBaseInfo?.name || !this.baseInfo?.indvBaseInfo?.merAddr) {
            this.$message.error('请完善上一步基础信息');
            // 提示用户需补全信息后中断流程
          } else {
            this.isshowDeal = true;
          }
        }
      } else {
        if (!this.infoMessage?.reg_name || !this.infoMessage?.reg_detail || !this.infoMessage?.legal_name) {
          this.$message.error('请完善上一步基础信息');
          // 提示用户需补全信息后中断流程
        } else {
          this.isshowDeal = true;
        }
      }
    },
    /**
     * 选择结算卡 为电子账户卡
     * @description:
     * @param {*} val
     * @return {*}
     */
    handleSettleCard(val) {
      this.$emit('getCardInfo');
      const { cardInfo } = this.businessInfo;
      const useFlag =
        (this.custType === '1' && cardInfo?.cardType === '0') || (this.custType === '2' && cardInfo?.cardType === '1');
      //
      if (useFlag && val) {
        const info = cloneDeep(cardInfo);
        info.defaultCashFlag = '1';
        this.cardInfo = info;
        this.drawerVisible = true;
      }
    },
    /**
     * 关闭
     * @param {*} data
     * @return {*}
     */
    closeDraw(data) {
      // 卡信息
      if (data) {
        this.form.elecCardList.push(data);
      }
      this.cardInfo = null;
      this.drawerVisible = false;
    },
    // 新增卡
    addCard() {
      this.cardInfo = null;
      this.disabledCard = false;
      this.drawerVisible = true;
    },
    /**
     * 删除卡
     * @param {*} index
     * @return {*}
     */
    async deleteCard(row, index) {
      const { status = '', cardNo } = row;
      // 不是新增的卡
      if (status === 'N') {
        await elecCardUnBind({ cardNo, huifuId: this.huifuId });
      }
      this.form.elecCardList.splice(index, 1);
    },
    /**
     * 设置默认卡
     * @param {*} key
     * @return {*}
     */
    handleDefaultCash(key) {
      this.form.elecCardList.forEach((item, index) => {
        // 设置指定卡为默认卡
        if (key === index) {
          item.defaultCashFlag = '1';
        } else {
          item.defaultCashFlag = '0';
        }
      });
      this.defaultFlag = true;
    },
    /**
     * 卡详情
     * @param {*} row
     * @return {*}
     */
    cardDetail(row) {
      this.cardInfo = row;
      this.disabledCard = true;
      this.drawerVisible = true;
    },
    // 表单校验
    validateForm() {
      let flag = null;
      this.$refs.formRef.validate((valid) => {
        flag = valid;
      });
      // 下级商户必须有默认卡
      if (this.merType !== 'L0') {
        this.defaultFlag =
          this.form.elecCardList &&
          this.form.elecCardList.some((item) => {
            return item.defaultCashFlag === '1';
          });
        // 没有默认卡
        if (!this.defaultFlag) {
          // this.$message.error('电子账户配置的银行实体账户必须要有一张默认卡 ，请设置');
          return false;
        }
      }
      return flag;
    },
    // 获取表单数据
    getFormData() {
      let reqData = {};
      // 总部商户
      if (this.merType === 'L0') {
        const { acctType, additionalF518, additionalF519, scene } = this.form;
        // let reqData = {};
        if (this.custType === '1' || this.infoMessage?.user_type === 1) {
          reqData = {
            acctType,
            additionalF518,
            additionalF519,
            scene,
            signSuccessFlag: this.checked,
            signingMode: this.signingMode,
            signAgreementId: this.form.signAgreementId ? this.form.signAgreementId : this.signAgreementId,
          };
        }
        // 个人商户
        else if (this.custType === '2' || this.infoMessage?.user_type === 2) {
          reqData = {
            acctType,
            additionalF518,
            additionalF519,
            scene,
          };
          // 去除无用字段
          if (reqData?.sendSmsFlag) {
            delete reqData.sendSmsFlag;
          }
          // 去除无用字段
          if (reqData?.signSuccessFlag) {
            delete reqData.signSuccessFlag;
          }
          // 去除无用字段
          if (reqData?.signingMode) {
            delete reqData.signingMode;
          }
        }
      } else {
        reqData = cloneDeep(this.form);
        // 商户入驻或用户创建时勾选企业商户
        if (this.custType === '1' || this.infoMessage?.user_type === 1) {
          reqData.signSuccessFlag = this.checked; // 是否勾选签约
          reqData.signingMode = this.signingMode; // 签约方式
          reqData.signAgreementId = this.form.signAgreementId ? this.form.signAgreementId : this.signAgreementId;
        }
        // 个人商户
        else {
          // 去除无用字段
          if (reqData?.sendSmsFlag) {
            delete reqData.sendSmsFlag;
          }
          // 去除无用字段
          if (reqData?.signSuccessFlag) {
            delete reqData.signSuccessFlag;
          }
          // 去除无用字段
          if (reqData?.signingMode) {
            delete reqData.signingMode;
          }
        }
      }
      return { elecAcctConfig: reqData };
    },
  },
};
</script>
<style lang="scss" scoped>
.normal-tooltips {
  padding-right: 24px;
}

.add-box {
  width: 100%;
  padding: 24px 0;
  text-align: center;
}

.deal {
  color: #0d6eff;
}

.drawerbox {
  font-size: 20px;

  ::v-deep .el-drawer__body {
    text-align: left;
  }

  div {
    padding-left: 30px;
    margin-bottom: 15px;
  }

  .underline {
    color: red;
    text-decoration: underline;
    text-decoration-color: red;
  }
}
</style>
