<template>
  <el-form ref="multipleLedgerRef" :model="form" :rules="rules" label-position="top" :disabled="disabled">
    <el-row>
      <el-col v-for="item in formList" :key="item.prop">
        <normal-form-item v-if="item.visible" :label="item.label" :prop="item.prop">
          <div v-if="item.tooltips" slot="tooltip">
            <div v-for="tipItem in item.tooltips" :key="tipItem" class="tooltip-item">
              {{ tipItem }}
            </div>
          </div>
          <el-select
            v-if="item.type === 'select'"
            :disabled="sourcePage === 'filsSubmitForm'"
            v-model="form[item.prop]"
            :placeholder="item.placeholder"
            clearable
          >
            <el-option
              v-for="optionItem in item.options"
              :key="optionItem.value"
              :label="optionItem.label"
              :value="optionItem.value"
            />
          </el-select>
          <el-input
            v-else-if="item.prop === 'feeFixAmt'"
            :disabled="sourcePage === 'filsSubmitForm'"
            v-model="form[item.prop]"
            :placeholder="item.placeholder"
            oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
            maxlength="9"
          >
            <span v-if="item.unit" slot="suffix">{{ item.unit }}</span>
          </el-input>
          <el-input
            v-else
            :disabled="sourcePage === 'filsSubmitForm'"
            v-model="form[item.prop]"
            :placeholder="item.placeholder"
            oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
            maxlength="9"
          >
            <span v-if="item.unit" slot="suffix">{{ item.unit }}</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <template v-if="!sourceName">
      <!-- 分账规则来源 选 控台固定规则，展示列表 -->
      <template v-if="form.ruleOrigin === '02' && sourcePage !== 'filsSubmitForm'">
        <div class="dashed-divider"></div>
        <div class="form-table-box">
          <div ref="formTableWrap" class="form-table-wrap">
            <el-table fit :data="form.acctSplitBunchList" class="form-table-main">
              <el-table-column label="序号" width="60">
                <template slot-scope="scope">
                  <div style="margin-bottom: 22px">{{ scope.$index + 1 }}</div>
                </template>
              </el-table-column>
              <el-table-column label="分账接收方类型" min-width="150" prop="type">
                <template slot-scope="scope">
                  <div v-if="scope.$index === 0" class="mer-basic-title">当前商户自留</div>
                  <div v-else>
                    <el-form-item :prop="`acctSplitBunchList.${scope.$index}.type`">
                      <el-select
                        v-model="form.acctSplitBunchList[scope.$index].nature"
                        placeholder="请选择分账接收方类型"
                        @change="handleSelectChange(scope.$index)"
                      >
                        <el-option label="商户" value="2"></el-option>
                        <el-option label="用户" value="3"></el-option>
                      </el-select>
                    </el-form-item>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="分账接收方ID" min-width="150" prop="huifuId">
                <template slot-scope="scope">
                  <div v-if="scope.$index === 0">
                    <el-form-item v-if="isEdit" :prop="`acctSplitBunchList.${scope.$index}.huifuId`">
                      <div>{{ form.acctSplitBunchList[scope.$index].huifuId }}</div>
                    </el-form-item>
                    <div v-else>--</div>
                  </div>
                  <div v-else>
                    <el-form-item :prop="`acctSplitBunchList.${scope.$index}.huifuId`" :rules="rules.huifuId">
                      <el-input
                        v-model="form.acctSplitBunchList[scope.$index].huifuId"
                        placeholder="请选择分账接收方ID搜索"
                      >
                        <i slot="suffix" class="el-icon-search" @click="searchMerDetail(scope.$index)" />
                      </el-input>
                    </el-form-item>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="分账接收方名称" prop="name" min-width="200" :show-overflow-tooltip="true">
                <template slot-scope="scope">
                  <div v-if="scope.$index === 0">
                    <div>--</div>
                  </div>
                  <div v-else class="acct-name" style="margin-bottom: 22px"
                    >{{ form.acctSplitBunchList[scope.$index].name }}
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="分账接收方账户号" min-width="150" prop="acctId">
                <template slot-scope="scope">
                  <div v-if="scope.$index === 0">
                    <el-form-item
                      v-if="isEdit"
                      :prop="`acctSplitBunchList.${scope.$index}.acctId`"
                      :rules="rules.acctId"
                    >
                      <div>{{ form.acctSplitBunchList[scope.$index].acctId }}</div>
                    </el-form-item>
                    <div v-else>--</div>
                  </div>
                  <div v-else>
                    <el-form-item :prop="`acctSplitBunchList.${scope.$index}.acctId`" :rules="rules.acctId">
                      <el-select
                        v-model="form.acctSplitBunchList[scope.$index].acctId"
                        placeholder="请选择分账接收方账户号"
                      >
                        <el-option
                          v-for="item in form.acctSplitBunchList[scope.$index].acctIdList"
                          :key="item.acctId"
                          :label="item.acctName"
                          :value="item.acctId"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="分账比例" min-width="160" prop="feeRate">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="`acctSplitBunchList.${scope.$index}.feeRate`"
                    :rules="[
                      {
                        required: true,
                        validator: (rule, value, callback) => validateFeeRatio(rule, value, callback, scope.$index),
                        trigger: ['blur', 'change'],
                      },
                    ]"
                  >
                    <el-input
                      v-model="form.acctSplitBunchList[scope.$index].feeRate"
                      placeholder="请输入分账比例"
                      @blur="ratioBlur(scope.$index)"
                      @input="ratioBlur(scope.$index)"
                    >
                      <span slot="suffix">%</span>
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="60" fixed="right">
                <template slot-scope="scope">
                  <el-button v-if="scope.$index > 0" type="text" class="danger" @click="handleDeleteRow(scope.$index)">
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <div v-if="sumRatio !== 100" class="table-summary red">分账比例之和需满足100%，当前比例：{{ sumRatio }}%</div>
          <div v-else class="table-summary">分账比例合计：{{ sumRatio }}%</div>
          <div v-if="!disabled" class="add-box" @click="handleAddRow">
            <i class="el-icon-plus add-btn"></i>
            <span>增加分账接收方</span>
          </div>
        </div>
      </template>
      <div v-if="propsIsNeedMaterials && isNeedBusinessDesc" class="dashed-divider"></div>
      <BusinessMaterial
        v-if="propsIsNeedMaterials"
        ref="businessMaterialRef"
        material-type="splitPay"
        :disabled="disabled"
        :config-data="form"
        :split-tip-msg="splitTipMsg"
        :show-tips="true"
        :props-file-list="fileList"
        :props-use-supplement-exempt="propsIsUseSupplementExempt"
        :props-is-need-business-desc="isNeedBusinessDesc"
        :props-control-flags.sync="propsControlFlags"
      />
      <div class="dashed-divider"></div>
      <ServiceChargeBtn v-if="sourcePage !== 'filsSubmitForm'" :active-names="['多方分账支付']" />
    </template>
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import { queryAllowSplit, queryMerAcctInfo, queryMerchantDetail } from '@/api/bffcustmng/merchant';
import BusinessMaterial from './BusinessMaterial.vue';
import ServiceChargeBtn from './ServiceChargeBtn';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate';
import merDefaultForm from '@/config/default-form/merchant';
import { ENT_SPLIT_SCENE_LIST, INV_SPLIT_SCENE_LIST, SPLIT_MATERIALS_MAP } from '@/config/enum-map/business-info-enum';
import { EventBus, getDefineAttrsData } from '@/utils/comm';
import { defaultsDeep } from 'lodash-es';

export default {
  name: 'SplitPayConfig',
  components: {
    BusinessMaterial,
    ServiceChargeBtn,
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    configData: { type: Object, default: () => ({}) },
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
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    // huifuID
    huifuId: {
      type: String,
      default: '',
    },
    // 其他支付配置数据
    otherPayConfig: {
      type: Object,
      default: () => {
        return {};
      },
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        supplementList: [],
      }),
    },
    // 自助入驻不需要材料
    propsIsNeedMaterials: {
      type: Boolean,
      default: true,
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
    merTypeChangeFlag: {
      type: Boolean,
      default: false,
    },
    propsIsUseSupplementExempt: {
      type: Boolean,
      default: true,
    },
    // 调用来源页面
    sourcePage: {
      type: String,
      default: '',
    },
  },

  // eslint-disable-next-line max-lines-per-function
  data() {
    /** 校验微信线下反扫手续费率
     * @param {String} newValue
     */
    var validateFloorFeeRate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.feeRate);
    };
    /** 校验微信线下公众号手续费率
     * @param {String} newValue
     */
    var validateFloorFeeFixAmt = (rule, value, callback) => {
      this.validFixAmt(value, callback, this.feeRate);
    };
    return {
      syncState: false, // 数据同步状态
      netWorkRead: false, // 服务数据返回完成
      form: { ...merDefaultForm.otherPayConf.splitConfig },
      splitTipMsg: '请按下方要求说明业务情况，便于快速审核。',
      formList: [
        {
          label: '分账规则来源',
          prop: 'ruleOrigin',
          type: 'select',
          tooltips: [
            '接口动态规则：分账规则由接口动态传入。',
            '控台固定规则：分账规则需要在控台进行提前配置。',
            '优先级：接口动态规则高于控台固定规则。',
          ],
          options: [
            { label: '接口动态规则', value: '01' },
            { label: '控台固定规则', value: '02' },
          ],
          placeholder: '请选择分账规则来源',
          visible: true,
        },
        {
          label: '分账模式',
          prop: 'scene',
          type: 'select',
          placeholder: '请选择分账模式',
          options: [],
          visible: true,
        },
        // {
        //   label: '分账是否支持撤销交易',
        //   prop: 'repealFlag',
        //   type: 'select',
        //   options: [
        //     { label: '支持', value: 'Y' },
        //     { label: '不支持', value: 'N' },
        //   ],
        // },
        // {
        //   label: '分账是否支持退货交易',
        //   prop: 'refundFlag',
        //   type: 'select',
        //   options: [
        //     { label: '支持', value: 'Y' },
        //     { label: '不支持', value: 'N' },
        //   ],
        // },
        {
          label: '申请分账最大比例',
          prop: 'applyRatio',
          type: 'input',
          unit: '%',
          placeholder: '请输入申请分账最大比例',
          visible: true,
        },
        {
          label: '分账手续费率',
          prop: 'feeRate',
          type: 'input',
          unit: '%',
          placeholder: '请输入分账手续费率',
          visible: true,
        },
        {
          label: '分账手续费固定金额',
          prop: 'feeFixAmt',
          type: 'input',
          unit: '元',
          placeholder: '请输入分账手续费固定金额',
          visible: true,
        },
      ],
      rules: {
        ruleOrigin: { required: true, message: '请选择分账规则来源', triggers: 'change' },
        scene: { required: true, message: '请选择分账模式', triggers: 'change' },
        repealFlag: { required: true, message: '请选择分账是否支持撤销交易', triggers: 'change' },
        refundFlag: { required: true, message: '请选择分账是否支持退货交易', triggers: 'change' },
        applyRatio: [{ required: true, message: '请输入申请分账最大比例', triggers: ['blur', 'change'] }],
        huifuId: [{ required: true, message: '分账接收方ID不能为空', trigger: ['blur', 'change'] }],
        acctId: [{ required: true, message: '分账接收方账户号不能为空', trigger: 'change' }],
        feeRate: [
          { required: true, message: '分账手续费率不能为空', trigger: ['blur', 'change'] },
          {
            validator: validateFeeRate,
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFloorFeeRate,
            trigger: ['blur', 'change'],
          },
        ],
        feeFixAmt: [
          { required: true, message: '分账手续费固定金额不能为空', trigger: ['blur', 'change'] },
          {
            validator: validateFeeAmount,
            trigger: ['blur', 'change'],
          },
          {
            validator: validateFloorFeeFixAmt,
            trigger: ['blur', 'change'],
          },
        ],
        ratio: [
          {
            required: true,
            validator: this.validateFeeRatio,
            trigger: ['blur', 'change'],
          },
        ],
      },
      sumRatio: 0,
      sceneType: '', // 命中的场景类型
      upperHuifuId: '',
    };
  },
  computed: {
    // ...mapGetters(['products', 'mer_huifu_id', 'channelDetail', 'channel_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    // 计算分账选项上传的材料列表
    fileList: function () {
      const sceneFileList = this.selectType();
      return sceneFileList;
    },
    // 是否需要说明业务情况
    isNeedBusinessDesc: function () {
      // 后补单申请时，隐藏业务说明
      // if (this.sourcePage === 'filsSubmitForm') {
      //   return false;
      // }
      const {
        form: { scene, applyRatio },
        baseInfo: { custType },
      } = this;
      // 企业商户其他模式分账比例大于20%
      if (custType === '1') {
        return applyRatio > 20 && scene === '00';
        // 个人商户其他模式分账比例大于20%
      } else if (custType === '2') {
        return applyRatio > 20 && scene === '00';
      }
      return false;
    },
    //分账支付底价
    feeRate() {
      return this.getFeeRate('FZ01');
    },
  },
  watch: {
    'configData': {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信   息
       * @param {Object} newValue
       */
      handler: async function (newValue) {
        // 监听值存在
        if (newValue) {
          this.syncState = newValue.__syncState__;
          // 有同步状态时，只同步设定的属性值
          if (this.syncState) {
            const syncData = getDefineAttrsData(newValue, ['feeRate', 'feeFixAmt']);
            this.form = defaultsDeep(syncData, this.form);
          } else {
            const cloneValue = JSON.parse(JSON.stringify(newValue));
            const newFormData = defaultsDeep(cloneValue, this.form);
            this.form = Object.assign({}, newFormData);
            this.form.applyRatio = this.form.applyRatio.toString();
            //
            if (this.isEdit && this.huifuId && !this.netWorkRead) {
              await this.getSplitData();
            }
            if (this.merTypeChangeFlag) {
              this.form.acctSplitBunchList?.splice(1);
              this.initTableHeight();
            }
            // 多条时，查询
            if (this.form.acctSplitBunchList?.length > 1 && !this.netWorkRead) {
              //await this.getMerAcctInfo();
              this.initTableHeight();
            }
          }
        }
        //
        if (!this.isEdit) {
          // 取分账接收方账户号
          if (this.form.acctSplitBunchList) {
            this.form.acctSplitBunchList[0].acctId = 'BASEACCTID';
            this.form.acctSplitBunchList[0].type = '0';
          }
        }
      },
    },
    'propsControlFlags': {
      immediate: true,
      /**
       * // 同步线上线下用于判断多方分账显示
       * @param {Object} newValue
       */
      handler: function () {
        this.getSceneOptions();
      },
    },
    // 基础信息
    'baseInfo': {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function () {
        this.getSceneOptions();
      },
    },
    'form': {
      immediate: true,
      deep: true,
      /**
       * // 同步多方分账信息给补充材料的判断使用
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //
        if (newValue) {
          // 非同步时
          if (!this.syncState) {
            // 分账是否支持撤销交易 和 分账是否支持退货交易有值取值 没有值默认送‘Y’
            this.$set(this.form, 'repealFlag', this.form.repealFlag || 'Y');
            this.$set(this.form, 'refundFlag', this.form.refundFlag || 'Y');
            const syncDataResult = {
              name: 'splitConfig',
              value: newValue,
            };
            // 业务配置修改时，则同步到权限数据模块
            if (!this.sourceName) {
              EventBus.$emit('businessOtherPayHandle', syncDataResult);
            }
          }
          this.syncState = false;
        }
      },
    },
    // 基础信息
    'form.applyRatio': {
      immediate: true,
      /**
       * // 同步多方分账信息给补充材料的判断使用
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.otherPayConfig.applyRatio = newValue;
        //分账规则来源为控台固定规则，且申请分账最大比例变化时，需要校验商户自留比例
        if (this.form.ruleOrigin === '02') {
          this.$refs.multipleLedgerRef?.validateField('acctSplitBunchList.0.feeRate');
        }
      },
    },
    // 分账规则来源变更
    'form.ruleOrigin': {
      immediate: true,
      /**
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 控台固定规则
        if (newValue === '02') {
          this.initTableHeight();
          //分账规则来源切换到控台固定规则时，计算分账比例合计
          this.ratioBlur();
        }
      },
    },
    // 分支模式变更
    'form.scene': {
      immediate: true,
      /**
       * // 同步多方分账信息给补充材料的判断使用
       * @param {Object} newValue
       */
      handler: function (newValue) {
        //
        if (this.configData?.scene === newValue) {
          this.splitTipMsg = '请按下方要求说明业务情况，便于快速审核。';
        } else {
          this.splitTipMsg = '若您修改了分账配置，请确认相应材料也已更新，否则可能会被审核拒绝';
        }
      },
    },
    'sourceName': {
      immediate: true,
      /**
       * 来源信息判断处理
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 权限配置调用时，隐藏特定字段
        if (newValue === 'permission' && this.formList) {
          const hidePropKeys = ['ruleOrigin', 'scene', 'applyRatio'];
          const tempFormList = [];
          this.formList.forEach((item) => {
            // 查找是否需要隐藏的字段
            if (hidePropKeys.includes(item.prop)) {
              item.visible = false;
            }
            tempFormList.push(item);
          });
          this.formList = tempFormList;
        }
      },
    },
  },
  methods: {
    // 动态初始化table高度
    initTableHeight() {
      this.$nextTick(() => {
        const { formTableWrap } = this.$refs;
        // 确保页面已经渲染出该元素
        if (formTableWrap) {
          const bunchListLen = this.form.acctSplitBunchList?.length || 0;
          formTableWrap.style.height = 83 * bunchListLen + 51 + 'px';
        }
      });
    },
    /**
     * 查询分账接收方信息
     * @param {Number} index 列表序号
     */
    async searchMerDetail(index) {
      const { acctSplitBunchList } = this.form;
      if (this.form.acctSplitBunchList[index].nature === '3') {
        // const resp = await queryUserDetail({
        //   huifu_id: acctSplitBunchList[index].huifuId,
        //   product_id: this.productId,
        // });
        // const { ent_base_info = {}, indv_base_info = {}, product_info = {}, acct_list = {} } = resp;
        // let channelHuifuId = this.channel_huifu_id;
        // channelHuifuId = channelHuifuId || this.upperHuifuId;
        // if (product_info.upper_huifu_id !== channelHuifuId) {
        //   this.$message.error('请核实该用户权限');
        //   // 重置商户名
        //   acctSplitBunchList[index].name = '';
        //   // 重置账号列表
        //   acctSplitBunchList[index].acctIdList = [];
        //   // 重置账号
        //   acctSplitBunchList[index].acctId = '';
        //   return;
        // }
        // // 取分账接收方名称
        // acctSplitBunchList[index].name = ent_base_info?.reg_name || indv_base_info?.name || '';
        // const convertedList = acct_list?.map((obj) => {
        //   return {
        //     ...obj,
        //     acctId: obj.acct_id,
        //     acctName: obj.acct_name,
        //   };
        // });
        // // 取分账接收方账户号列表
        // acctSplitBunchList[index].acctIdList = convertedList || [];
        // // 取分账接收方账户号
        // acctSplitBunchList[index].acctId = acctSplitBunchList[index].acctIdList[0]?.acctId || '';
        let channelHuifuId = this.upperHuifuId;
        channelHuifuId = channelHuifuId || this.channel_huifu_id;
        const resp = await queryAllowSplit({
          huifuId: this.huifuId,
          upperHuifuId: channelHuifuId,
          headOfficeHuifuId:
            this.baseInfo?.relatedHuifuId ||
            this.baseInfo?.entBaseInfo?.relatedHuifuId ||
            this.baseInfo?.indvBaseInfo?.relatedHuifuId ||
            this.baseInfo?.productInfo?.headOfficeHuifuId,
          headOfficeFlag:
            this.baseInfo.merType ||
            this.baseInfo?.entBaseInfo?.merType ||
            this.baseInfo?.indvBaseInfo?.merType ||
            'LX',
          splitNature: acctSplitBunchList[index].nature,
          splitHuifuId: acctSplitBunchList[index].huifuId,
        });
        // 取分账接收方名称
        acctSplitBunchList[index].name = resp?.data?.name || '';
        // 取分账接收方账户号列表
        acctSplitBunchList[index].acctIdList = resp?.data?.accountInfoList || [];
        // 取分账接收方账户号
        acctSplitBunchList[index].acctId = acctSplitBunchList[index].acctIdList[0]?.acct_id || '';
      } else if (this.form.acctSplitBunchList[index].nature === '2') {
        const resp = await queryMerchantDetail({
          huifuId: acctSplitBunchList[index].huifuId,
          productId: this.productId,
        });
        const { entBaseInfo = {}, indvBaseInfo = {}, productInfo = {} } = resp.data;
        // 取分账接收方名称
        acctSplitBunchList[index].name = entBaseInfo?.licenseInfo?.regName || indvBaseInfo?.name || '';
        // 取分账接收方账户号列表
        acctSplitBunchList[index].acctIdList = productInfo?.accountInfoList || [];
        // 取分账接收方账户号
        acctSplitBunchList[index].acctId = acctSplitBunchList[index].acctIdList[0]?.acct_id || '';
      }
      this.netWorkRead = true;
    },
    handleSelectChange(index) {
      const { acctSplitBunchList } = this.form;
      // 重置商户名
      acctSplitBunchList[index].name = '';
      // 重置账号列表
      acctSplitBunchList[index].acctIdList = [];
      // 重置账号
      acctSplitBunchList[index].acctId = '';
    },
    /**
     * 删除一条分账接收方数据
     * @param {Number} index 列表序号
     */
    handleDeleteRow(index) {
      this.form.acctSplitBunchList.splice(index, 1);
      this.initTableHeight();
      //删除数据时，更新分账比例合计
      this.ratioBlur(index);
    },

    // 增加一条分账接收方
    handleAddRow() {
      this.form.acctSplitBunchList.push({
        type: '0',
        huifuId: '',
        name: '',
        acctId: '',
        acctIdList: [],
        feeRate: '',
        nature: '2',
      });
      this.initTableHeight();
    },

    /**
     * @Description: ratioBlur
     * @param {*} idx
     * @return {*}
     */
    ratioBlur(index) {
      const { acctSplitBunchList = [] } = this.form;
      this.sumRatio = acctSplitBunchList.reduce((sum, item) => {
        return sum + Number(item.feeRate) || 0;
      }, 0);
      acctSplitBunchList.forEach((_, idx) => {
        //表单可编辑时，当前表单不通过循环校验
        if (index && index !== idx) {
          const validateProp = `acctSplitBunchList.${idx}.feeRate`;
          this.$refs['multipleLedgerRef']?.validateField(validateProp);
        }
      });
    },

    /**
     * @description: 校验 费率
     * @param {Object} rule 规则
     * @param {String} value 值
     * @param {Function} callback 返回值
     */
    validateFeeRatio(rule, value, callback, index) {
      const { applyRatio } = this.form;
      // const maxRatio = this.form.applyRatio || 100;
      const regNumber = /^\d\.([1-9]{1,2}|[0-9][1-9])$|^[1-9]\d{0,1}(\.\d{1,2}){0,1}$|^(0|100)(\.0{1,2}){0,1}$/;
      const reg = new RegExp(regNumber);
      // const maxRatioNum = Number(maxRatio);
      if (value === '') {
        callback(new Error('分账比例不能为空'));
      }
      //格式不正确
      else if (!reg.test(value) && value !== '') {
        callback(new Error('分账比例格式不正确'));
      }
      //商户自留比例不能低于1-申请分账最大比例
      else if (Number(value) < 100 - Number(applyRatio) && index === 0) {
        callback(new Error(`商户自留比例不能低于${100 - Number(applyRatio)}，请检查并修改！`));
      }
      //格式错误
      else if (isNaN(value)) {
        callback(new Error('格式错误，请检查'));
      }
      // 超过100
      else if (value > 100) {
        callback(new Error('分账比例不能超过100'));
      }
      // 分账合计比例不能超出100%
      else if (this.sumRatio > 100) {
        callback(new Error('分账合计比例不能超出100%'));
      } else {
        callback();
      }
    },

    // 根据商户身份，经营场景，Mcc限定，获取分账模式选项
    // 需求文档：https://thoughts.teambition.com/workspaces/60aef59d7ccb9e0046c6c5de/docs/6384712fce5676000151f96a#63848524824c840013432b7f
    getSceneOptions() {
      const { custType } = this.baseInfo;
      // 分账模式枚举
      // const sceneMap = {
      //   '00': '其他',
      //   '01': '医美医院分账',
      //   'A1': '线下教培机构分账',
      //   'A2': '公办/民办学校分账',
      //   'A3': '医美渠道独立收款分账',
      //   'A4': '供应商货款',
      //   'A5': '推广方（渠道/代理/个人）的服务佣金/抽成',
      //   // 'A6': '企业商户-纯线下-其他',
      //   'A7': '入驻商户货款',
      // };
      let options = ENT_SPLIT_SCENE_LIST;
      // 小微商户
      if (custType === '2') {
        const { scene } = this.form;
        const oldScene = INV_SPLIT_SCENE_LIST.find((item) => item.value === scene);
        // 企业商户变成个人商户清空分账模式
        if (!oldScene) {
          this.form.scene = '';
        }
        options = INV_SPLIT_SCENE_LIST;
      }
      const sceneForm = this.formList.find((item) => item.prop === 'scene');
      sceneForm.options = options;
    },
    // 根据商户身份，经营场景，Mcc限定，获取分账模式选项
    // eslint-disable-next-line max-lines-per-function
    selectType() {
      const {
        form: { scene, applyRatio },
      } = this;
      const { custType } = this.baseInfo;
      let sceneList = [];
      this.ratioBlur();
      // 企业
      if (custType === '1') {
        const sceneListObject = SPLIT_MATERIALS_MAP.enterpriseOffline;
        // 分账比例大于20
        if (applyRatio > 20) {
          // 01
          if (scene === '01') {
            // 20-50
            sceneList = sceneListObject['012'];
            // 50
            if (applyRatio > 50) {
              sceneList = sceneListObject['011'];
            }
          } else {
            sceneList = sceneListObject[scene];
          }
        }
        // 个人
      } else if (custType === '2') {
        // 分账比例大于10
        if (applyRatio > 20) {
          const sceneListObject = SPLIT_MATERIALS_MAP.indOnOffline;
          sceneList = sceneListObject[scene];
        }
      }
      const fileList = sceneList?.fileList || [];
      return fileList;
    },
    // 校验表单
    validateForm() {
      this.ratioBlur();
      let flag = false;
      // 此处为了兼容自主入驻不需要传材料的情况
      if (this.propsIsNeedMaterials && !this.sourceName) {
        flag = this.$refs.businessMaterialRef?.validateForm();
      } else {
        flag = true;
      }
      let formFlag = false;
      this.$refs.multipleLedgerRef.validate((valid) => {
        formFlag = valid;
      });
      return flag && formFlag;
    },

    // 获取多方分账数据
    getFormData() {
      const businessMaterialData = this.$refs.businessMaterialRef?.getFormData() || {};
      const formData = { ...this.form };
      // 监听分账规则来源接口动态规则01分账规则来源不传acctSplitBunchList
      if (formData.ruleOrigin === '01') {
        delete formData.acctSplitBunchList;
      }
      return {
        splitConfig: Object.assign(formData, businessMaterialData),
      };
    },
    /**
     * 分账方信息查询
     * @param {*} huifuId
     */
    async getSplitData() {
      const { acctSplitBunchList } = this.form;
      const resp = await queryMerchantDetail({
        huifuId: this.huifuId,
        productId: this.productId,
      });
      const { entBaseInfo = {}, indvBaseInfo = {}, productInfo = {}, huifuId } = resp.data;
      // 取分账接收方名称
      acctSplitBunchList[0].name = entBaseInfo?.licenseInfo?.regName || indvBaseInfo?.name || '';
      // 取分账接收方账户号列表
      acctSplitBunchList[0].acctIdList = productInfo?.accountInfoList || [];
      // 取分账接收方账户号
      acctSplitBunchList[0].acctId = acctSplitBunchList[0].acctIdList[0]?.acctId || '';
      acctSplitBunchList[0].type = '0';
      acctSplitBunchList[0].huifuId = huifuId;
      this.netWorkRead = true;
      this.upperHuifuId = productInfo.upperHuifuId;
    },

    /**
     * 获取商户信息
     */
    async getMerAcctInfo() {
      const { data = {} } = await queryMerAcctInfo({
        merAcctIdParam: this.form.acctSplitBunchList,
        productId: this.productId,
      });
      const resultArr = data?.results;
      for (const key in this.form.acctSplitBunchList) {
        const itemInfo = this.form.acctSplitBunchList[key];
        const resultInfo = resultArr.find((item) => item.huifuId === itemInfo.huifuId);
        // 取分账接收方名称
        this.form.acctSplitBunchList[key].name = resultInfo?.merName || '';
        this.form.acctSplitBunchList[key].type = '0';
      }
      this.netWorkRead = true;
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate) {
      const { rate } = feeRate;
      let validMsg = '分账手续费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '分账手续费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = '分账手续费率不能低于商户业务价格' + rate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('分账手续费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验固定金额
     * @param {string} value
     * @param {string} fixAmt
     */
    validFixAmt(value, callback, feeRate) {
      const { fixAmt } = feeRate;
      let validMsg = '分账手续费固定金额不能低于渠道商底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '分账手续费固定金额不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = '分账手续费固定金额不能低于商户业务价格' + fixAmt + '元';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType) {
      //从底价费率列表获取
      const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === feeType);
      const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
      return { rate, fixAmt };
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../../src/styles/element-variables.scss';

.tooltip-item {
  padding-top: 4px;
  color: $--color-text-primary;
}

.form-table-box {
  margin-bottom: 20px;

  .el-icon-search {
    cursor: pointer;
  }

  .add-box {
    width: 150px;
  }

  .table-summary {
    display: flex;
    height: 48px;
    align-items: center;
    justify-content: center;
    border: 1px solid $--border-color-lighter;
    border-top: none;
  }

  .red {
    color: #f53f3f;
  }

  .el-table--fit {
    border-right: 1px solid $--border-color-lighter;
  }

  .mer-basic-title {
    font-size: 15px;
    font-weight: 500;
  }

  ::v-deep {
    .el-table__fixed-right::before {
      top: 50px;
    }
  }
}

.form-table-wrap {
  position: relative;
  min-height: 134px;
}

.form-table-main {
  position: absolute;
}

.form-table-main ::v-deep .cell {
  overflow: visible !important;

  .acct-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
