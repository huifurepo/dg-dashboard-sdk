<template>
  <div>
    <div v-if="showTitle" class="title">{{ titleMap[materialType] }}业务材料</div>
    <el-form ref="businessMaterialRef" :model="form[materialType]" :disabled="disabled">
      <template
        v-if="materialType !== 'combinePay' && materialType !== 'outOrderFunds' && materialType !== 'accountPay'"
      >
        <el-alert
          v-if="showTips && propsIsNeedBusinessDesc"
          class="primary-warn-alert"
          :title="splitTipMsg ? splitTipMsg : tipMsg"
          type="warning"
          show-icon
          :closable="false"
        />
        <el-row v-if="propsIsNeedBusinessDesc" :gutter="24">
          <el-col v-for="item in textareaList" :key="item.prop" :xs="24" :sm="24" :md="24" :lg="8" :xl="8">
            <normal-form-item
              :label="item.label"
              :prop="item.prop"
              :rules="{ required: checkExemptExplain, message: `请输入${item.label}`, trigger: 'blur' }"
            >
              <el-input
                v-model="form[materialType][item.prop]"
                type="textarea"
                :rows="item.rows"
                maxlength="500"
                show-word-limit
                :placeholder="item.placeholder"
              />
            </normal-form-item>
          </el-col>
        </el-row>
      </template>
      <el-row v-if="fileList[materialType] && fileList[materialType].length" style="margin-left: 3px" align="bottom">
        <normal-form-item
          v-for="item in fileList[materialType]"
          :key="item.prop"
          :label="item.label"
          :tooltip="item.tooltip || ''"
          :rules="{
            required: isSupplementExempt(item.exempt),
            message: `请上传${item.label}`,
            trigger: 'change',
          }"
          class="file-wrapper"
          :prop="item.prop"
          :label-ellipsis="true"
          :label-ellipsis-title="item.label"
        >
          <normal-upload
            v-model="form[materialType][item.prop]"
            style="height: 180px"
            :type="item.type || 'doc'"
            :disabled="$route.query.status && $route.query.status === '02'"
          />
          <el-input v-show="false" v-model="form[materialType][item.prop]" />
        </normal-form-item>
        <!-- &新增记账簿功能& -->
        <el-button v-if="showTemplateBtn" class="template-download" type="text" @click="downloadTemplate">
          模板下载
        </el-button>
      </el-row>

      <template v-if="materialType === 'outOrderFunds'">
        <div class="prompt-message">
          开通全域资金管理功能需要先开通专属账户，为商户存管交易结算资金，您需要提供一张实体卡开通专属账户。
        </div>
        <el-row>
          <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              prop="cardType"
              :rules="[{ required: true, message: '请选择账户类型', trigger: 'change' }]"
            >
              <div slot="label" class="form-item-label">
                <div
                  ><span class="normal-label-txt">账户类型</span>
                  <el-tooltip
                    placement="top"
                    :offset="8"
                    popper-class="normal-tooltips"
                    effect="light"
                    :content="cardTypeToolTip"
                  >
                    <span class="tooltips-icon"><svg-icon icon-class="question" /></span
                  ></el-tooltip>
                </div>
                <el-checkbox v-if="showReuseFlag" v-model="reuseFlag" @change="assignCardForm()"
                  >复用卡信息
                </el-checkbox>
              </div>
              <el-select
                v-model="form[materialType].cardType"
                placeholder="请选择银行账户类型"
                :disabled="cardTypeDisabled"
                @change="changeCardType"
              >
                <el-option label="对公" value="0"></el-option>
                <el-option label="对私法人" value="1"></el-option>
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="账户名称"
              prop="cardName"
              :rules="[{ required: true, message: '请设置账户名称', trigger: 'blur' }]"
            >
              <el-input
                v-model="form[materialType].cardName"
                placeholder="请输入账户名称"
                :maxlength="64"
                show-word-limit
                :disabled="cardNameDisabled"
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="账户号"
              prop="cardNo"
              :rules="[{ required: true, message: '请设置账户号', trigger: 'blur' }]"
            >
              <el-input
                v-model="form[materialType].cardNo"
                placeholder="请输入银行账户号"
                :maxlength="32"
                show-word-limit
              >
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="开户行名称"
              prop="bankCode"
              :rules="[{ required: true, message: '请设置开户行', trigger: 'blur' }]"
            >
              <el-select
                v-model="form[materialType].bankCode"
                placeholder="请选择/搜索开户行"
                filterable
                @change="selectBank"
              >
                <el-option v-for="item in bankList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="开户行省市"
              prop="areaData"
              :rules="[{ required: true, message: '请选择银行', trigger: 'change' }]"
            >
              <el-cascader
                v-if="isShowAddressInfo"
                v-model="form[materialType].areaData"
                :props="areaProps"
                placeholder="请选择开户行省市"
                @change="cascaderChange"
              />
            </normal-form-item>
          </el-col>
          <el-col v-if="form[materialType].cardType === '0'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="支行"
              prop="branchName"
              :rules="[{ required: true, message: '请选择支行', trigger: 'change' }]"
            >
              <el-select
                v-model="form[materialType].branchName"
                :loading="branchListLoading"
                placeholder="请选择开户支行"
                filterable
                @change="selectBranch"
              >
                <el-option
                  v-for="(branchInf, index) in branchList"
                  :key="index"
                  :label="branchInf.label"
                  :value="branchInf.value"
                />
              </el-select>
            </normal-form-item>
          </el-col>
          <el-col v-if="form[materialType].cardType === '0'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="开户许可证核准号"
              prop="openLicenceNo"
              :rules="[{ required: true, message: '请设置开户许可证核准号', trigger: 'blur' }]"
            >
              <el-input v-model="form[materialType].openLicenceNo" placeholder="请输入开户许可证核准号" maxlength="14">
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col v-if="form[materialType].cardType === '1'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
            <normal-form-item
              label="银行卡绑定手机号"
              prop="mp"
              :rules="[{ required: true, message: '请设置银行卡绑定手机号', trigger: 'blur' }]"
            >
              <el-input v-model="form[materialType].mp" placeholder="请输入绑定手机号" :maxlength="11" show-word-limit>
              </el-input>
            </normal-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
            <normal-form-item
              label="商户与其他机构签署的收单协议或证明材料"
              prop="fileF504"
              :rules="[{ required: true, message: '请上传商户与其他机构签署的收单协议或证明材料', trigger: 'blur' }]"
              tooltip="支持文件上传，最大支持10M。"
            >
              <div class="upload-block">
                <normal-upload v-model="form[materialType].fileF504" type="doc"></normal-upload>
              </div>
            </normal-form-item>
          </el-col>
        </el-row>
      </template>
    </el-form>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';

import { queryBankList, queryBranchList } from '../../../../src/api/bankInfo.js';
import { queryBindBankList } from '../../../../src/api/bffcustmng/settle';
import { queryAreaList } from '../../../../src/api/address.js';
import { corpInfo } from '../../../../src/api/bffcustmng/common';
import { queryMerUpChlInfo } from '../../../../src/api/bffcustmng/user.js';
import { queryChannelDetail } from '../../../../src/api/bffcustmng/channel.js';

export default {
  name: 'BusinessMaterial',
  props: {
    upperHuifuId: { type: String, default: '' },
    // 材料类型,支付补贴-combinePay,余额支付-balancePay,代发-agentPay,多方分账-splitPay, 全域资金-outOrderFunds
    materialType: {
      type: String,
      default: 'combinePay',
    },
    splitTipMsg: {
      type: String,
      default: '',
    },
    // 传入的材料值，用于回显
    configData: {
      type: Object,
      default: () => ({}),
    },
    outOrderFundsConfig: {
      type: Object,
      default: () => ({}),
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    // 是否显示标题
    showTitle: {
      type: Boolean,
      default: false,
    },
    // 是否显示现在模板按钮
    showTemplateBtn: {
      type: Boolean,
      default: false,
    },
    // 是否显示提示
    showTips: {
      type: Boolean,
      default: true,
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 是否需要业务说明
    propsIsNeedBusinessDesc: {
      type: Boolean,
      default: true,
    },
    // 需要上传的材料列表
    propsFileList: {
      type: Array,
      default: () => [],
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        supplementList: [],
      }),
    },
    // 是否使用补材料单个免除规则
    propsUseSupplementExempt: {
      type: Boolean,
      default: false,
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      form: {
        // 支付补贴
        combinePay: {
          // marketingAgreementF476: '',
          // advertisingMaterialF477: '',
        },
        // 余额支付
        balancePay: {
          busiInstruction: '',
          functionInstruction: '',
          capitalInstruction: '',
          cooperationFlowF447: '',
          regCooperationAgreementF449: '',
          marketingAgreementF450: '',
          serveAgreementF451: '',
          awardAgreementF452: '',
          otherCooperationAgreementF453: '',
          transCooperationAgreementF448: '',
        },
        // 钱包配置
        walletPay: {
          busiInstruction: '',
          functionInstruction: '',
          capitalInstruction: '',
          additionalF515: '',
        },
        // &新增记账簿功能&
        accountPay: {
          additionalF527: '',
        },
        // 代发
        agentPay: {
          // busiInstruction: '',
          // functionInstruction: '',
          // capitalInstruction: '',
          descLetterF471: '',
          cooperationFlowF475: '', //交易双方历史合作项目流水证明 F475
          supportF474: '',
          // evidenceF473: '',
          openAuditFormF472: '',
          splitAgreement: '',
        },
        // 多方分账
        splitPay: {
          busiInstruction: '',
          functionInstruction: '',
          capitalInstruction: '',
          attachmentF454: '',
          attachmentF455: '',
          attachmentF456: '',
          attachmentF457: '',
          attachmentF458: '',
          attachmentF459: '',
          attachmentF460: '',
          attachmentF461: '',
          attachmentF462: '',
          attachmentF463: '',
          attachmentF464: '',
          attachmentF465: '',
          attachmentF466: '',
          attachmentF467: '',
          attachmentF468: '',
          attachmentF469: '',
          attachmentF470: '',
        },
        outOrderFunds: {
          // selectCard: 'new',
          areaData: [],
          provId: '', //银行所在省
          areaId: '', // 银行所在市
          bankCode: '', //银行编号
          bankName: '', // 银行名称
          branchCode: '', //支行编号 -对公
          branchName: '', // 支行名称,对公卡必填
          cardName: '', // 卡户名
          cardNo: '', //卡号
          cardType: '0', // 卡类型 0:对公 1:对私法人 2:对私非法人
          mp: '', // 绑定手机号
          openLicenceNo: '', //开户许可证核准号
          fileF504: '',
        },
        // 资金归集
        fundCollectionConfig: {
          additionalF525: '', //资金归集申报材料
        },
      },
      reuseFlag: false,
      branchList: [],
      cardList: [],
      bankList: [],
      branchListLoading: false,
      areaProps: {
        lazy: true,
        async lazyLoad(node, callBack) {
          const { level } = node;
          const params = { area_type: String(level) };
          // eslint-disable-next-line @fone/if-annotation
          if (level === 1) {
            params.parent_code = node.value;
          }
          const response = await queryAreaList({
            data: JSON.stringify(params),
          });
          const { result_list } = JSON.parse(response.data);
          const result = result_list.map(({ area_name: label, area_code: value }) => {
            return { label, value, leaf: level >= 1 ? true : false };
          });

          callBack(result);
        },
      },
      fileList: {
        // 支付补贴
        combinePay: [
          // {
          //   prop: 'marketingAgreementF476',
          //   label: '营销补贴协议',
          // },
          // {
          //   prop: 'advertisingMaterialF477',
          //   label: '营销项目相关宣传材料',
          // },
        ],
        // 余额支付
        balancePay: [],
        // 代发
        agentPay: [
          {
            label: '代发说明函',
            prop: 'descLetterF471',
            exempt: 'F471',
          },
          // {
          //   label: '历史流水证明',
          //   prop: 'cooperationFlowF475',
          // },
          {
            label: '场景支撑协议或材料',
            prop: 'supportF474',
            exempt: 'F474',
          },
          // {
          //   label: '代发业务用途证明材料',
          //   prop: 'evidenceF473',
          // },
          {
            label: '代发业务开通资质审核表',
            prop: 'openAuditFormF472',
            exempt: 'F472',
          },
          {
            label: '交易双方历史合作项目流水证明',
            prop: 'cooperationFlowF475',
            exempt: 'F475',
          },
        ],
        // 多方分账
        splitPay: [],
        walletPay: [
          {
            label: '纸质协议',
            prop: 'additionalF515',
          },
        ],
        // &新增记账簿功能&
        accountPay: [
          {
            label: '纸质协议',
            prop: 'additionalF527',
          },
        ],
        fundCollectionConfig: [
          {
            label: '资金归集申报材料',
            prop: 'additionalF525',
            tooltip: '支持文件上传，最大支持10M。',
          },
        ],
      },
      // 说明字段列表-业务模式说明/资金流向说明/功能开通用途说明
      textareaList: [
        {
          label: '业务模式说明',
          prop: 'busiInstruction',
          placeholder:
            '请详细说明商户的业务模式，包括不限于（业务参与方、各方的权利及义务关系等）例如：1、商户向企业采购产品，并将其展示在其电商平台上，用户注册后购买其产品，产品主要有家电、服饰、鞋帽等，用户购买产品的资金作为商户所得，商户根据订单情况进行物流配送。',
          rows: '9',
          required: true,
        },
        {
          label: '资金流向说明',
          prop: 'capitalInstruction',
          placeholder:
            '请详细说明商户的资金流向，包括但不限于（交易所涉及的各方账户、资金流入流出过程等）例如：1、用户选购产品后根据订单支付给商户，商户根据结算周期，结算到对公账户。',
          rows: '9',
          required: true,
        },
        {
          label: '功能开通用途说明',
          prop: 'functionInstruction',
          placeholder: '请详述所申请功能的原因、场景、涉及对象类型',
          rows: '9',
          required: true,
        },
      ],
      // 名称显示map
      titleMap: {
        combinePay: '补贴支付',
        balancePay: '余额支付',
        agentPay: '代发',
        splitPay: '多方分账',
        walletPay: '钱包配置',
      },
      tipMsg: '请按下方要求说明业务情况，便于快速审核。',
      indvBusiFlag: '', //公司类型 是否个体工商户 Y-是N-否
      cardNameDisabled: false, // 账户名称是否可以修改
      cardTypeDisabled: false, //  账户类型是否可以修改
      showReuseFlag: false, //  是否展示复用卡信息
      topChannelInfo: null,
      isShowAddressInfo: true,
      materialTypeMap: {
        // combinePay: '11',// 去掉补贴支付材料
        balancePay: '9',
        agentPay: '10',
        splitPay: '8',
        walletPay: '7',
      },
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'mer_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    // 材料免除判断8-分账补充材料类9-余额支付补充材料类10-代发补充材料类11-补贴支付补充材料类
    isMaterialExemp: function () {
      const exempType = this.materialTypeMap[this.materialType];
      return !this.propsControlFlags?.materialExemptFlags?.includes(exempType);
    },
    // 账户类型提示信息
    cardTypeToolTip() {
      return this.topChannelInfo?.channelOutFundGateId === 'zb1'
        ? '开通专属账户提供的实体卡的账户类型，企业商户需提供对公卡，如无对公卡的个体工商户可提供法人卡，小微商户需提供店主本人卡'
        : '企业商户需提供一张对公卡开通专属账户';
    },
    // 判断说明信息是否必填
    checkExemptExplain: function () {
      const { supplementExemptExplain, orgMaterialExemptFlags } = this.propsControlFlags;
      // 判断材料后补是否也可以后补各说明字段信息
      if (supplementExemptExplain) {
        return this.isMaterialExemp;
      }
      // 走材料免除规则配置
      const exempType = this.materialTypeMap[this.materialType];
      return !orgMaterialExemptFlags?.includes(exempType);
    },
  },
  watch: {
    'configData': {
      immediate: true,
      deep: true,
      /**
       * 监听configData
       * @param {Object} value 更新的值
       */
      handler(value) {
        // 存在
        if (value !== undefined) {
          // 多方分账
          // if (this.materialType === 'splitPay') {
          //   // 分账比例大于10时必填
          //   if (parseInt(value.applyRatio, 10) > 10) {
          //     this.textareaList.forEach((key) => {
          //       key.required = true;
          //     });
          //   } else {
          //     this.textareaList.forEach((key) => {
          //       key.required = false;
          //     });
          //   }
          // }
          const materialForm = this.form[this.materialType];
          Object.keys(materialForm).forEach((key) => {
            //判断是否存在
            if (value[key]) {
              this.form[this.materialType][key] = JSON.parse(JSON.stringify(value[key])) || materialForm[key];
            }
          });
          //全域资金特殊处理
          if (this.materialType === 'outOrderFunds') {
            this.form[this.materialType].areaData = [
              JSON.parse(JSON.stringify(value.provId)),
              JSON.parse(JSON.stringify(value.areaId)),
            ];
            // this.getBranchList();
          }
        }
      },
    },
    /**
     * @description:
     * @return {*}
     */
    'outOrderFundsConfig': {
      immediate: true,
      deep: true,
      /**
       * @description:
       * @param {*} value
       * @return {*}
       */
      handler(value) {
        // 存在文件值
        if (value) {
          this.form.outOrderFunds.fileF504 = value.fileF504;
        }
      },
    },
    'propsFileList': {
      immediate: true,
      deep: true,
      /**
       * 监听configData
       * @param {Object} value 更新的值
       */
      handler(value) {
        // 多方分账资料列表变更\余额支付资料列表变更
        if (['splitPay', 'balancePay'].includes(this.materialType)) {
          this.fileList[this.materialType] = value;
        }
      },
    },
    'form.outOrderFunds': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        // 企业类型 在没有填写营业执照信息时 直接修改全域资金信息 提示
        // if (this.baseInfo.custType === '1' && !this.baseInfo?.entBaseInfo?.licenseInfo?.licenseCode) {
        //   this.$message.warning('请您先完善营业执照中的营业执照编号！');
        // }
      },
      deep: true,
    },
    'form.outOrderFunds.areaData': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        //
        if (this.form.outOrderFunds.bankCode) {
          this.getBranchList();
        }
      },
      deep: true,
    },
    'form.outOrderFunds.bankCode': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        //
        if (this.form.outOrderFunds.areaData[0] && this.form.outOrderFunds.areaData[1]) {
          this.getBranchList();
        }
      },
      deep: true,
    },
    'baseInfo': {
      // eslint-disable-next-line @fone/func-annotation
      handler(val, oldVal) {
        //匹配卡信息展示规则
        if ((val && !oldVal) || (val && val !== oldVal)) {
          this.handleCardCheck();
        }
      },
      deep: true,
      immediate: true,
    },
  },
  mounted() {
    //
    if (this.materialType === 'outOrderFunds') {
      this.getBankList();
      // this.getCardList(); // 变更的时候才能调这个接口？？？
      this.handleCheckReg();
    }
  },
  methods: {
    // 获取顶级渠道商详情
    async getTopChannelInfo() {
      const huifu_id = this.upperHuifuId || this.channel_huifu_id || this.mer_huifu_id || this.baseInfo?.huifuId;
      const { data } = await queryMerUpChlInfo({ huifu_id });
      const top_huifu_id = data?.top_channel_huifu_id || huifu_id;
      // 顶级渠道商号存在
      if (top_huifu_id) {
        const { data: topChannelInfo } = await queryChannelDetail({
          huifuId: top_huifu_id,
          productId: this.baseInfo?.productId,
        });
        this.topChannelInfo = topChannelInfo || {};
      }
    },
    /**
     * @description:
     * @return {*}
     */
    handleCardCheck() {
      //小微商户时，账户类型和账户名称不可修改，账户类型默认对私法人，账户名称默认店主姓名，返显银行卡绑卡信息。
      if (this.baseInfo.custType === '2') {
        // 账户类型默认对私法人
        this.form.outOrderFunds.cardType = '1';
        // 店主同名卡
        this.form.outOrderFunds.cardName = this.baseInfo?.indvBaseInfo?.name || '';
        // 账户名称不可修改
        this.cardNameDisabled = true;
        //  账户类型不可修改
        this.cardTypeDisabled = true;
        // 展示复用卡信息
        this.showReuseFlag = true;
      } else {
        //  根据营业执照号查询当前公司类型
        if (this.baseInfo?.entBaseInfo?.licenseInfo?.licenseCode) {
          const orgCode = this.baseInfo.entBaseInfo.licenseInfo.licenseCode;
          //获取当前公司类型  indvBusiFlag 是否个体工商户 Y-是N-否
          corpInfo({ orgCode }).then((response) => {
            const { data } = response;
            this.indvBusiFlag = data.indvBusiFlag || '';
            const { type } = this.$route.query;
            //  商户变更判断卡包
            if (type === 'edit') {
              this.getCardList();
            }
            //准入判断规则
            else if (type === 'create') {
              this.handleCheckReg();
            }
          });
        }
        //提示
        // else if (!this.baseInfo?.entBaseInfo?.licenseInfo?.licenseCode) {
        //   this.$message.warning('请您先完善营业执照中的营业执照编号！');
        // }
        //
        else {
          const { type } = this.$route.query;
          //  商户变更判断卡包
          if (type === 'edit') {
            this.getCardList();
          }
          //准入判断规则
          else if (type === 'create') {
            this.handleCheckReg();
          }
        }
      }
    },
    /**
     * @description:
     * @return {*}
     */
    assignCardForm() {
      //取消复用
      if (!this.reuseFlag) {
        this.cardNameDisabled = false;
        this.resetCardData();
        this.handleCardCheck();
        return;
      }
      this.$emit('getCardData');
      const { cardInfo } = this.baseInfo;
      // 个体户时，如银行卡绑卡有填对公卡，则账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称。
      if (this.baseInfo.custType === '1' && this.indvBusiFlag === 'Y' && cardInfo && cardInfo?.cardType === '0') {
        // 直接赋值商户注册名称
        this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
        this.form.outOrderFunds.cardType = '0';
        // 账户名称不可修改
        this.cardNameDisabled = true;
        //账户类型不可修改
        this.cardTypeDisabled = true;
      }
      // 绑定银行卡信息存在  并且当前全域资金未配置卡信息时 默认回填绑定银行卡信息
      if (cardInfo && cardInfo?.cardType !== '2' && !this.form['outOrderFunds'].cardNo) {
        const {
          openLicenceNo,
          areaId,
          provId,
          bankCode,
          bankName,
          branchCode,
          branchName,
          cardName,
          cardNo,
          cardType,
          mp,
        } = cardInfo;
        this.form['outOrderFunds'].areaData = [provId, areaId];
        this.form['outOrderFunds'].areaId = areaId;
        this.form['outOrderFunds'].provId = provId;
        this.form['outOrderFunds'].bankCode = bankCode;
        this.form['outOrderFunds'].bankName = bankName;
        this.form['outOrderFunds'].branchCode = branchCode;
        this.form['outOrderFunds'].branchName = branchName;
        this.form['outOrderFunds'].cardNo = cardNo;
        // this.form['outOrderFunds'].cardType = cardType || '0';
        this.form['outOrderFunds'].mp = mp;
        this.form['outOrderFunds'].openLicenceNo = openLicenceNo;
        this.isShowAddressInfo = false;
        // 这里搞个定时器重新载入一下组件就可以触发组件拉取数据
        setTimeout(() => {
          this.form['outOrderFunds'].cardName = cardName;
          this.$set(this.form.outOrderFunds, 'cardType', cardType);
          this.isShowAddressInfo = true;
          this.checkLoading = false;
        }, 0);
      }
    },
    /**
     * @description:
     * @param {*} val
     * @return {*}
     */
    settleCardChange(val) {
      // cardType 结算卡类型 0对公 1对私法人 2对私非法人
      // legalCertType 00 身份证  01护照  11港澳台通行证  07其他
      if (val && val !== 'new') {
        const bankObj = this.cardList.find((item) => item.bankCode === val);
        const { areaId, bankCode, bankName, branchCode, branchName, cardName, cardNo, cardType, mp, provId } = bankObj;
        const { entBaseInfo } = this.configData;

        // 对私法人账户的证件类型只支持身份证；对私法人证件类型为非身份证情况，选择卡需在选择对私法人卡时提示，新增一张卡需在选择账户类型为对私法人时提示，5s提示文案：对私法人账户不允许使用非身份证的法人证件，您需将法人证件类型修改为身份证或使用对公账户。
        if (cardType === 1 && entBaseInfo.legalCertInfo.legalCertType !== '00') {
          this.$message.error(
            '对私法人账户不允许使用非身份证的法人证件，您需将法人证件类型修改为身份证或使用对公账户!',
          );
          this.resetCardData();
        } else {
          this.form.outOrderFunds.areaData = [provId, areaId];
          this.form.outOrderFunds.areaId = areaId;
          this.form.outOrderFunds.provId = provId;
          this.form.outOrderFunds.bankCode = bankCode;
          this.form.outOrderFunds.bankName = bankName;
          this.form.outOrderFunds.branchCode = branchCode;
          this.form.outOrderFunds.branchName = branchName;
          this.form.outOrderFunds.cardName = cardName;
          this.form.outOrderFunds.cardNo = cardNo;
          this.form.outOrderFunds.cardType = cardType;
          this.form.outOrderFunds.mp = mp;
        }
      }
      // 新增一张卡 字段重置
      else if (val === 'new') {
        this.resetCardData();
      }
    },
    /**
     * @description: 重置银行卡信息
     * @return {*}
     */
    resetCardData() {
      this.form.outOrderFunds.areaData = [];
      this.form.outOrderFunds.areaId = '';
      this.form.outOrderFunds.provId = '';
      this.form.outOrderFunds.bankCode = '';
      this.form.outOrderFunds.bankName = '';
      this.form.outOrderFunds.branchCode = '';
      this.form.outOrderFunds.branchName = '';
      this.form.outOrderFunds.cardName = '';
      this.form.outOrderFunds.cardNo = '';
      this.form.outOrderFunds.mp = '';
      this.$nextTick(() => {
        this.$refs.businessMaterialRef.clearValidate();
      });
    },
    /**
     * 银行开户地区
     * @params {Array} val 省市
     */
    cascaderChange(val) {
      this.branchList = [];
      this.form.outOrderFunds.provId = val[0];
      this.form.outOrderFunds.areaId = val[1];
      this.form.outOrderFunds.branchName = '';
      this.form.outOrderFunds.branchCode = '';
    },
    // 获取表单数据
    getFormData() {
      //  全域资金清空数据
      // if (this.materialType === 'outOrderFunds' && !this.form[this.materialType].cardNo) {
      //   this.form[this.materialType].cardType = '';
      // }
      return this.form[this.materialType];
    },

    /**
     * @description:
     * @param {*} val
     * @return {*}
     */
    changeCardType(val) {
      this.resetCardData();
      // this.handleCardCheck();
      const { entBaseInfo } = this.configData;
      //对私法人账户不允许使用非身份证的法人证件
      // this.form.outOrderFunds.selectCard === 'new' &&
      if (
        val === '1' &&
        entBaseInfo?.legalCertInfo?.legalCertType &&
        entBaseInfo?.legalCertInfo?.legalCertType !== '00'
      ) {
        this.$message.error('对私法人账户不允许使用非身份证的法人证件，您需将法人证件类型修改为身份证或使用对公账户!');
        this.form.outOrderFunds.cardType = '0';
      } //开对私法人电子户时，校验卡信息必填【账户名称、账户号、开户行名称、开户行省市、银行卡绑定手机号】，账户名称不可修改，取法人姓名，M做同人校验。
      else if (
        val === '1' &&
        entBaseInfo?.legalCertInfo?.legalCertType &&
        entBaseInfo?.legalCertInfo?.legalCertType === '00'
      ) {
        this.form.outOrderFunds.cardType = val;
        // 取法人姓名
        this.form.outOrderFunds.cardName = entBaseInfo.legalCertInfo.legalName;
        // 账户名称不可修改
        // this.cardNameDisabled = true;
        // 获取当前银行卡绑定信息
        // this.$emit('getCardData');
        // 个体户 绑卡当前非对公时 则展示复用卡信息
        // if (this.baseInfo.custType === '1' && this.indvBusiFlag === 'Y') {
        //   this.showReuseFlag = this.businessInfo?.cardInfo?.cardType !== '0' ? true : false;
        // }
      }
      // 开对公电子户时，校验卡信息必填【账户名称、账户号、开户行名称、开户行省市、支行、开户许可证核准号】，且账户名称不可修改，必须与商户注册名称相同。
      else if (val === '0') {
        this.form.outOrderFunds.cardType = val;
        // 取商户注册名称
        this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
        // 账户名称不可修改
        this.cardNameDisabled = true;
      }
    },
    /**
     * 银行名称
     * @params {String} val 选择的银行code
     */
    selectBank(val) {
      this.branchList = [];
      this.form.outOrderFunds.branchName = '';
      this.form.outOrderFunds.branchCode = '';
      this.form.outOrderFunds.bankCode = val;
      this.bankList.forEach((item) => {
        // 判断银行value
        if (item.value === val) {
          this.form.outOrderFunds.bankName = item.label;
        }
      });
    },
    /**
     * 选择支行
     * @params {String} 支行code
     */
    selectBranch(val) {
      this.form.outOrderFunds.branchName = val;
      this.branchList.forEach((item) => {
        // 判断支行value
        if (item.value === val) {
          this.form.outOrderFunds.branchCode = item.value;
          this.form.outOrderFunds.branchName = item.label;
        }
      });
    },

    /**
     * 模板下载
     */
    downloadTemplate() {
      var downLoadUrl =
        this.materialType === 'accountPay'
          ? this.$URL_OSS_CONFIG_PARTNERS.ACCOUNT_TEMP_URL
          : this.$URL_OSS_CONFIG_PARTNERS.WALLET_TEMP_URL;
      window.location.href = downLoadUrl;
    },
    // 表单校验
    validateForm() {
      let flag = false;
      this.$refs.businessMaterialRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },
    // 获取卡列表
    async getCardList() {
      const { huifuId, productId } = this.baseInfo;
      // 新入驻没有huifuid 不调接口
      if (huifuId && productId) {
        const { data = {} } = await queryBindBankList({
          huifuId: huifuId,
          productId: productId,
        });
        // resultList有值
        if (data?.resultList?.length) {
          this.cardList = data?.resultList?.filter((item) => {
            return item.cardType === '0' || item.cardType === '1';
          });
        }
      }
    },
    // 获取银行列表
    async getBankList() {
      const response = await queryBankList({
        data: JSON.stringify({}),
      });
      const { result_list } = JSON.parse(response.data);
      // 返回的是数组且长度大于0
      if (result_list?.length) {
        this.bankList = result_list.map(({ bank_name: label, bank_code: value }) => ({ label, value }));
      }
    },
    /**
     * 获取支行
     */
    getBranchList() {
      const { areaData, bankCode } = this.form.outOrderFunds;
      // 判断银行开户地区长度
      if (!areaData || areaData.length !== 2 || !bankCode) {
        return;
      }
      this.branchListLoading = true;
      this.branchList = [];
      queryBranchList({
        data: JSON.stringify({
          prov_code: areaData[0],
          city_code: areaData[1],
          bank_code: bankCode,
        }),
      }).then((response) => {
        this.branchListLoading = false;
        const { result_list } = JSON.parse(response.data);
        // 返回的是数组且长度大于0
        if (result_list && Array.isArray(result_list) && result_list.length) {
          this.branchList = result_list.map(({ branch_name: label, branch_code: value }) => ({ label, value }));
        }
      });
    },
    /**
     * @description: 根据企业类型判断显示隐藏以及数据赋值
     * @return {*}
     */
    async handleCheckReg() {
      // 顶级渠道商 信息不存在
      if (!this.topChannelInfo) {
        await this.getTopChannelInfo();
      }
      // 华通银行通道按非个体户处理
      if (this.topChannelInfo?.channelOutFundGateId === 'ht1') {
        this.indvBusiFlag = '';
      }
      //公司类型为企业类的客户（个体工商户除外，以调用的realme校验公司类型为准），只能使用企业同名对公卡开电子户。
      // 公司类型为非个体户的企业商户，账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称；
      // this.indvBusiFlag 没有值按非个体户处理
      if (this.baseInfo.custType === '1' && this.indvBusiFlag !== 'Y') {
        // 直接赋值商户注册名称
        this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
        // 账户类型默认对公
        this.form.outOrderFunds.cardType = '0';
        // 账户名称不可修改
        this.cardNameDisabled = true;
        // 账户类型不可修改
        this.cardTypeDisabled = true;
        // 获取当前银行卡绑定信息
        this.$emit('getCardData');
        //银行卡绑卡有填对公卡，则展示“复用卡信息”
        if (this.baseInfo?.cardInfo?.cardType === '0') {
          this.showReuseFlag = true;
        }
      }
      // 个体户时，如银行卡绑卡有填对公卡，则账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称。
      else if (this.baseInfo.custType === '1' && this.indvBusiFlag === 'Y') {
        // 获取当前银行卡绑定信息
        this.$emit('getCardData');
        //当前银行卡绑定为对公
        if (this.baseInfo?.cardInfo?.cardType === '0') {
          // 展示复用卡信息
          this.showReuseFlag = true;
          // 账户名称不可修改
          this.cardNameDisabled = true;
          //  账户类型不可修改
          this.cardTypeDisabled = true;
          //账户类型默认对公
          this.form.outOrderFunds.cardType = '0';
          // 直接赋值商户注册名称
          this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
        } // 个体户时，如银行卡绑卡未填或填的是非对公卡，则账户类型可选对公、对私法人，如填写的是对私法人卡，则返显卡信息，
        else if (this.baseInfo?.cardInfo?.cardType !== '0') {
          // 账户名称不可修改
          this.cardNameDisabled = true;
          // 账户类型不可修改
          this.cardTypeDisabled = false;
          // 直接赋值法人姓名
          this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.legalCertInfo.legalName || '';
          //账户类型默认对私法人
          this.form.outOrderFunds.cardType = '1';
          // 选择对私法人卡时 可展示 复用卡信息
          this.showReuseFlag = this.baseInfo?.cardInfo?.cardType === '1' ? true : false;
        }
      }
    },
    // 更新绑定银行卡信息
    /**
     * @description:
     * @param {*} e
     * @return {*}
     */
    updateCardType(e) {
      //公司类型为个体户的企业商户，账户类型和账户名称不可修改，账户类型默认对公，账户名称默认商户注册名称；
      if (this.baseInfo.custType === '1') {
        // 绑定银行卡信息为对公时 或者通道为华通
        if (e === '0') {
          // 直接赋值商户注册名称
          this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
          // 账户类型默认对公
          this.form.outOrderFunds.cardType = '0';
          // 账户名称不可修改
          this.cardNameDisabled = true;
          //账户类型不可修改
          this.cardTypeDisabled = true;
          // 是否展示复用卡信息
          this.showReuseFlag = true;
        }
        // 个体户 只能对私法人开卡  不展示复用卡信息
        else if (e !== '0') {
          // 个体户
          if (this.indvBusiFlag === 'Y') {
            //账户类型默认对私法人
            this.form.outOrderFunds.cardType = '0';
            // 对私法人卡
            if (e === '1') {
              // 直接赋值商户注册名称
              this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.legalCertInfo.legalName || '';
              // 账户名称不可修改
              this.cardNameDisabled = true;
              //账户类型不可修改
              this.cardTypeDisabled = false;
              // 不展示复用卡信息
              this.showReuseFlag = true;
            }
            // 对私非法人
            if (e === '2') {
              // 账户名称不可修改
              this.cardNameDisabled = false;
              //账户类型不可修改
              this.cardTypeDisabled = false;
              // 不展示复用卡信息
              this.showReuseFlag = false;
            }
          } else {
            // 账户类型默认对公
            this.form.outOrderFunds.cardType = '0';
            // 直接赋值商户注册名称
            this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
            // 账户名称不可修改
            this.cardNameDisabled = true;
            //账户类型不可修改
            this.cardTypeDisabled = true;
            // 不展示复用卡信息
            this.showReuseFlag = false;
          }
        }
        // 华通 非对公卡 不显示复用卡信息
        if (this.topChannelInfo?.channelOutFundGateId === 'ht1') {
          this.form.outOrderFunds.cardName = this.baseInfo.entBaseInfo.licenseInfo.regName || '';
          // 账户类型默认对公
          this.form.outOrderFunds.cardType = '0';
          // 账户名称不可修改
          this.cardNameDisabled = true;
          //账户类型不可修改
          this.cardTypeDisabled = true;
          // 不展示复用卡信息
          this.showReuseFlag = e === '0' ? true : false;
        }
      }
    },
    /**
     * 补充材料单个免除判断
     * @param {String} exempt 免除的材料id
     */
    isSupplementExempt(exempt) {
      let returnStatus = this.isMaterialExemp;
      // 判断是否需要使用材料单个免除功能
      if (this.propsUseSupplementExempt && exempt) {
        returnStatus = !this.propsControlFlags?.supplementList?.includes(exempt);
      }
      return returnStatus;
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

.title {
  margin-bottom: 8px;
  font-weight: bold;
}

.primary-warn-alert {
  border: 1px solid $--color-primary;
  margin: 6px 0 24px;
  background: rgba(232, 243, 255, 1) !important;

  ::v-deep {
    .el-icon-warning,
    .el-alert__content {
      color: $--color-primary;
    }
  }
}

.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}

.prompt-message {
  height: 40px;
  padding-left: 20px;
  margin-bottom: 15px;
  background: #e8f3ffff;
  border-radius: 4px;
  color: #1d2129ff;
  font-size: 14px;
  font-weight: 400;
  line-height: 40px;
  opacity: 1;
  text-align: left;
}

.form-item-label {
  display: flex;
  width: 100%;
  justify-content: space-between;
}

.form-item-label .normal-label-txt::before {
  margin-right: 4px;
  color: #f53f3f;
  content: '*';
}

.upload-block {
  width: 130px;
  margin-top: 10px;
  margin-left: 10px;
}

.tooltips-icon {
  position: relative;
  z-index: 100;
  margin-left: 5px;
  font-size: 14px;
}

.template-download {
  position: absolute;
  bottom: 21px;
  left: 150px;
}

::v-deep.el-row {
  display: flex;
  flex-wrap: wrap;
}
</style>
