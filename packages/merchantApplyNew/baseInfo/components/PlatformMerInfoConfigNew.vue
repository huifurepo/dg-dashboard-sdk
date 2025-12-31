<template>
  <div>
    <el-dialog
      v-loading="dialogLoading"
      :visible.sync="dialogVisible"
      width="520px"
      class="form-dialog"
      append-to-body
      :before-close="handleDialogVisible"
    >
      <!-- title slot -->
      <div slot="title"
        >商户身份配置
        <el-button class="desc-btn" type="text" @click="showPlatFormDescHandle">查看示例</el-button>
      </div>
      <el-form
        ref="platformMerFormNewRef"
        label-width="100px"
        :model="form"
        :rules="merCommBaseInfoMngFormRules"
        size="small"
        label-position="top"
        :disabled="propsCreateMode === 'detail' || modifyStatus === '03' || modifyStatus === '06'"
      >
        <el-form-item label="商户身份" prop="merType">
          <span slot="label"
            >商户身份
            <el-tooltip
              :offset="8"
              effect="light"
              content="身份选择后，无法进行变更，请根据实际业务选择。"
              popper-class="normal-tooltips"
              placement="top-start"
            >
              <span class="switch-tooltip"><svg-icon icon-class="question" /></span> </el-tooltip
          ></span>
          <el-select
            v-model="form.merType"
            placeholder="请选择商户类型"
            style="font-size: 14px"
            @change="changeHeadOffice"
          >
            <el-option-group v-for="group in headOfficeFlagList" :key="group.label" :label="group.label">
              <el-option v-for="item in group.options" :key="item.value" :label="item.label" :value="item.value">
                <span style="float: left">{{ item.label }}</span>
                <span style="color: #8492a6; float: right; font-size: 12px">{{ item.desc }}</span>
              </el-option>
            </el-option-group>
          </el-select>
        </el-form-item>
        <!--  总部商户 -->
        <el-form-item v-if="form.merType === 'L0'" label="总部类型" prop="optionId">
          <span slot="label"
            >总部类型
            <el-tooltip
              :offset="8"
              effect="light"
              content="不同总部类型开通功能及所需材料不同，请根据实际业务选择。"
              popper-class="normal-tooltips"
              placement="top-start"
            >
              <span class="switch-tooltip"><svg-icon icon-class="question" /></span>
            </el-tooltip>
          </span>
          <el-select
            v-model="form.optionId"
            v-el-select-loadmore="getHmauthList"
            placeholder="请选择总部类型"
            filterable
            remote
            clearable
            :remote-method="remoteHmauthList"
            @clear="remoteHmauthList"
          >
            <el-option
              v-for="item in hmauthList"
              :key="item.optionId"
              :label="item.optionName"
              :value="item.optionId"
            />
          </el-select>
        </el-form-item>
        <!--  下级商户 -->
        <template v-if="form.merType === 'LXX'">
          <normal-form-item label="所属上级商户" prop="relatedHuifuId">
            <el-select
              v-model="form.relatedHuifuId"
              v-el-select-loadmore="selectLoadMore"
              placeholder="请选择上所属上级商户"
              filterable
              remote
              clearable
              :remote-method="getMerchantList"
              :loading="selectLoading"
              @change="handleHeadHuifuId"
              @clear="getMerchantList"
            >
              <el-option
                v-for="item in merchantList"
                :key="item.huifuId"
                :label="`${item.huifuId}-${item.merName}(${
                  MERCHANT_LEVEL[item.merLevel] ? MERCHANT_LEVEL[item.merLevel].text : item.merLevel
                })`"
                :value="item.huifuId"
              />
            </el-select>
          </normal-form-item>
          <el-form-item v-if="configData.custType === '1'" prop="useBusinessFlag">
            <span slot="label"
              >使用上级商户经营信息
              <el-tooltip
                :offset="-28"
                effect="light"
                content="经营信息，含商户营业执照信息和法人信息，使用后会自动带出材料。"
                popper-class="normal-tooltips"
                placement="top"
              >
                <span class="switch-tooltip"><svg-icon icon-class="question" /></span> </el-tooltip
            ></span>
            <el-radio-group
              v-model="form.useBusinessFlag"
              class="custom-radio"
              size="mini"
              :disabled="atAuthStatus.allowUseUpperMerAuth"
            >
              <el-radio label="Y">使用</el-radio>
              <el-radio label="N">不使用</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item prop="useTransFlag">
            <span slot="label"
              >使用上级商户号发起AT交易
              <el-tooltip
                :offset="-70"
                effect="light"
                content="使用交易资质会自动同步商户微信、支付宝子商户号用于交易，手续费率单独填写。"
                popper-class="normal-tooltips"
                placement="top"
              >
                <span class="switch-tooltip"><svg-icon icon-class="question" /></span> </el-tooltip
            ></span>
            <el-checkbox-group v-model="form.useTransFlag">
              <el-checkbox label="3" :disabled="atAuthStatus.wxRealNameAuthStat !== '1'">微信</el-checkbox>
              <el-checkbox label="4" :disabled="atAuthStatus.aliRealNameAuthStat !== '1'">支付宝</el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </template>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" style="border: 1px solid #0d6eff; color: #0d6eff" @click="handleDialogVisible">
          取 消
        </el-button>
        <el-button type="primary" size="small" @click="handleDialogConfirm">确定</el-button>
      </span>
    </el-dialog>
    <!-- 平台说明弹框 -->
    <PlatformDescDialog
      v-if="platformDescDialogVisible"
      :dialog-visible="platformDescDialogVisible"
      :show-flag="false"
      :show-new="true"
      @close="closePlatformDescDialog"
    />
  </div>
</template>
<script>
import global from '@/global.conf';
import {
  queryDirectMerchant,
  queryDirectMerForPlatform,
  queryMerchantAuthAndPrice,
  queryMerchantDetail,
  queryMerchantList,
  queryReusedMerAuthStat,
} from '@/api/bffcustmng/merchant';
import { queryHmauthDetailFilter, queryHmauthList } from '@/spin-api/bffcustmng/merchant';
// import { mapGetters } from 'vuex';
import merDefaultForm from '@/config/default-form/merchant';
import PlatformDescDialog from './PlatformDescDialog.vue';
import { EventBus } from '@/utils/comm';
import { MERCHANT_LEVEL } from '@/config/enum-map/base-info-enum';

export default {
  components: {
    PlatformDescDialog,
  },
  directives: {
    'el-select-loadmore': {
      bind(el, binding) {
        const SELECTWRAP = el.querySelector('.el-select-dropdown .el-select-dropdown__wrap');
        SELECTWRAP?.addEventListener('scroll', function () {
          // scrollTop 这里可能因为浏览器缩放存在小数点的情况，导致了滚动到底部时
          // scrollHeight 减去滚动到底部时的scrollTop ，依然大于clientHeight 导致无法请求更多数据
          // 这里将scrollTop向上取整 保证滚到底部时，触发调用
          const CONDITION = this.scrollHeight - Math.ceil(this.scrollTop) <= this.clientHeight;
          // el.scrollTop !== 0 当输入时，如果搜索结果很少，以至于没看到滚动条，那么此时的CONDITION计算结果是true，会执行bind.value()，此时不应该执行，否则搜索结果不匹配
          if (CONDITION && this.scrollTop !== 0) {
            binding.value();
          }
        });
      },
    },
  },
  props: {
    custType: {
      type: String,
      default: '',
    },
    propsCreateMode: {
      type: String,
      default: 'create',
    },
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsDialogVisible: {
      type: Boolean,
      default: false,
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    propsRelatedMerInfo: {
      type: Object,
      default: () => ({}),
    },
    propsProductId: {
      type: String,
      default: 'create',
    },
  },
  data() {
    return {
      MERCHANT_LEVEL,
      useTransList: ['A', 'T'], // AT交易
      modifyStatus: '', // 状态
      form: {
        merType: 'LXX', //商户身份,默认普通商户
        relatedHuifuId: merDefaultForm.entBaseInfo.relatedHuifuId, //关联商户
        useBusinessFlag: merDefaultForm.entBaseInfo.useBusinessFlag, //商户经营资质
        useTransFlag: [], //商户交易资质
        authDetail: null,
        optionId: '',
      },
      defaultForm: JSON.parse(
        JSON.stringify({
          merType: 'LXX', //商户身份
          relatedHuifuId: merDefaultForm.entBaseInfo.relatedHuifuId, //关联商户
          useBusinessFlag: merDefaultForm.entBaseInfo.useBusinessFlag, //商户经营资质
          useTransFlag: [], //商户交易资质
          authDetail: null,
          optionId: '',
        }),
      ),
      custTypeTips: '有营业执照的公司或个体商户',
      dialogVisible: this.propsDialogVisible,
      // 商户类型枚举
      headOfficeFlagList: [],
      rules: {},
      // 关联平台商户列表
      relatedPlatformMerch: [],
      // 关联商户列表
      relatedMerch: [],
      // 连锁性质枚举
      chainType: global.mer_type_list_enums,
      // 选择的关联商户的商户信息
      relatedMerInfo: {
        licenseInfo: {}, // 营业执照
        legalCertInfo: {}, // 法人信息
      },
      merCommBaseInfoMngFormRules: {
        merType: [
          {
            required: true,
            message: '请选择商户类型',
            trigger: 'change',
          },
        ],
        relatedHuifuId: [
          {
            required: true,
            message: '请关联商户',
            trigger: 'blur',
          },
        ],
        optionId: [
          {
            required: true,
            message: '请选择总部类型',
            trigger: 'blur',
          },
        ],
      },
      validateFormState: false, //表单验证状态
      platformDescDialogVisible: false,
      hmauthList: [],
      current: 1,
      onceStatus: false, // watch只同步一次判断
      remoteValue: '',
      merCurrent: 1,
      merchantList: [],
      selectLoading: false,
      atAuthStatus: {
        wxRealNameAuthStat: '0',
        aliRealNameAuthStat: '0',
        allowUseUpperMerAuth: false,
      },
      upperMerType: '',
      remoteHmauthValue: '',
      // upperProductId: '',
      onceUpperStatus: false,
      dialogLoading: false,
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'mer_huifu_id', 'products']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    // 上级商户产品id
    upperProductId() {
      return this.products?.length ? this.products[0]?.product_id : '';
    },
  },
  watch: {
    /**
     * 监听抽屉props状态
     * @param {Boolean} newValue 新的状态
     */
    'propsDialogVisible': function (newValue) {
      this.dialogVisible = newValue;
    },
    /**
     * 监听抽屉状态更细吗props
     * @param {Boolean} newValue 新的状态
     */
    'dialogVisible': function (newValue) {
      this.$emit('update:propsDialogVisible', newValue);
    },
    'configData': {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      // eslint-disable-next-line @fone/func-annotation, complexity
      async handler(newValue) {
        // 服务未加载完成不处理
        if (!newValue.resStatus || newValue.isChangeEmit) {
          return;
        }
        try {
          this.dialogLoading = true;
          this.form = Object.assign(this.form, newValue);
          this.defaultForm = Object.assign(this.defaultForm, newValue);

          // 暂时编辑状态下有商户类型校验通过
          if (newValue.merType) {
            this.validateFormState = true;
          }
          // 如果商户类型没有值给商户类型一个默认值为普通商户LX
          if (!this.form.merType || this.form.custType !== '1') {
            this.form.merType = 'LX';
          }

          // 使用上级商户经营信息默认不使用
          if (!this.form.useBusinessFlag) {
            this.form.useBusinessFlag = 'N';
          }

          // 小微企业只支持普通商户和下级商户
          if (this.$SYS_ID === '2') {
            this.headOfficeFlagList = newValue.custType === '1' ? global.MERCH_TYPE_NEW : global.SMALL_MERCH_TYPE_NEW;
          } else {
            this.headOfficeFlagList = global.PLATFORM_MERCH_TYPE_NEW;
          }
          // 存在总部方案，需要查询方案详情
          if (newValue.optionId && !this.onceStatus) {
            this.onceStatus = true;
            await this.getHmauthDetail();
          }
          // 上级信息
          if (newValue?.relatedHuifuId && !this.onceUpperStatus) {
            this.onceUpperStatus = true;
            await this.getUpperDetail(newValue?.relatedHuifuId);
            await this.handleHeadHuifuId(this.form.relatedHuifuId);
          }
          // at复用标识
          if (newValue?.useTransFlag) {
            // 全部复用
            if (newValue?.useTransFlag === '1') {
              this.form.useTransFlag = ['3', '4'];
            }
            // 全部不复用
            else if (newValue?.useTransFlag === '2') {
              this.form.useTransFlag = [];
            } else {
              this.form.useTransFlag = [newValue?.useTransFlag];
            }
          }
          // 老的商户层级
          if (['0', '1', '2'].includes(newValue.merType)) {
            this.form.merType = 'LX';
            this.defaultForm.merType = 'LX';
          }
          // 商户控台 下级商户准入
          if (this.$SYS_ID === '4' || ['L1', 'L2', 'L3', 'L4'].includes(newValue.merType)) {
            this.form.merType = 'LXX';
            this.defaultForm.merType = 'LXX';
          }
          if (this.$SYS_ID === '4' && !newValue.merType) {
            this.form.relatedHuifuId = this.mer_huifu_id;
            this.defaultForm.relatedHuifuId = this.mer_huifu_id;
            await this.getUpperDetail(this.mer_huifu_id);
            await this.handleHeadHuifuId(this.mer_huifu_id);
          }
          // 通知主线程最新商户身份信息
          EventBus.$emit('platformMerInfoConfigHandle', { ...this.form, upperProductId: this.upperProductId });
        } finally {
          this.dialogLoading = false;
        }
      },
    },
    'form.custType': {
      /**
       * 监听商户类型选择
       * @param {String} newValue 选择的商户类型值
       */
      handler: function (newValue) {
        // 通知主线程最新商户身份信息
        if (newValue !== '1') {
          EventBus.$emit('platformMerInfoConfigHandle', this.form);
        }
      },
    },
    'form.merType': {
      immediate: true,
      /**
       * 监听商户类型选择
       * @param {String} newValue 选择的商户类型值
       */
      handler: function (newValue) {
        // 选择商户
        if (newValue === 'LX') {
          // 服务控台
          if (this.$SYS_ID === '2') {
            // 获取关联平台商户列表
            // this.getMerchList();
          } else {
            // 商户控台，选择入驻商户类型，默认关联登陆的平台商户账号
            this.form.relatedHuifuId = this.mer_huifu_id;
          }
          this.$set(this.merCommBaseInfoMngFormRules, 'relatedHuifuId', {});
        }
        // 选择下级商户
        // eslint-disable-next-line no-dupe-else-if
        else if (newValue === 'LXX') {
          // 获取无搜索条件的关联商户下拉列表
          // 服务商控台获取关联商户下拉列表
          // if (this.$SYS_ID === '2') {
          //   this.getMerchList();
          // } else {
          //   // 商户控台获取关联商户下拉列表
          //   this.getPlatformMerList();
          // }
          this.$set(this.merCommBaseInfoMngFormRules, 'relatedHuifuId', {
            required: true,
            trigger: 'change',
            message: '请选择所属上级商户',
          });
        }
      },
    },
  },

  async mounted() {
    const { status } = this.$route.query;
    this.modifyStatus = status;
    this.current = 1;
    this.hmauthList = [];
    await this.getHmauthList();
    await this.selectLoadMore();
  },
  methods: {
    /**
     * @description:
     * @param {*} huifuId
     * @return {*}
     */
    async getUpperDetail(huifuId) {
      const { data } = await queryMerchantDetail({
        huifuId,
        productId: this.upperProductId,
      });
      const obj = this.merchantList.find(({ huifuId }) => huifuId === data?.huifuId);
      //
      if (!obj) {
        const { huifuId, merLevel, productInfo = {}, merName } = data;
        const item = {
          huifuId,
          productId: productInfo?.productId,
          merLevel,
          merName,
        };
        this.merchantList.push(item);
      }
    },
    /**
     * 上级商户号选择
     * @description:
     * @param {*} val
     * @return {*}
     */
    async handleHeadHuifuId(val) {
      try {
        const obj = this.merchantList.find(({ huifuId }) => huifuId === val);
        this.upperMerType = obj?.merLevel;
        // 存在productId
        if (obj?.productId) {
          const { data: uppder } = await queryMerchantAuthAndPrice({ productId: obj?.productId, huifuId: val });
          const permission = uppder?.permissionPayConf;
          // 没有复用经营信息权限
          if (permission?.merOpenConf?.allowUseUpperMerAuth !== 'Y') {
            this.atAuthStatus.allowUseUpperMerAuth = true;
            this.form.useBusinessFlag = 'N';
          } else {
            this.atAuthStatus.allowUseUpperMerAuth = false;
          }
          // 上级允许at复用
          if (permission?.merOpenConf?.allowUseUpperMerAtTrans === 'Y') {
            const { data } = await queryReusedMerAuthStat({ productId: obj?.productId, huifuId: val });
            this.atAuthStatus.wxRealNameAuthStat = data?.wxRealNameAuthStat || '0';
            this.atAuthStatus.aliRealNameAuthStat = data?.aliRealNameAuthStat || '0';
          } else {
            this.atAuthStatus.wxRealNameAuthStat = '0';
            this.atAuthStatus.aliRealNameAuthStat = '0';
          }
          this.form.useTransFlag = [];
        }
      } catch (error) {
        console.log(error);
      }
    },
    //分页查询商户列表
    async selectLoadMore() {
      try {
        const merName = this.isHuifuId(this.remoteValue) ? '' : this.remoteValue;
        const huifuId = this.isHuifuId(this.remoteValue) ? this.remoteValue : '';
        const subMerchantFlag = huifuId ? 'N' : 'Y';
        this.selectLoading = true;
        const { data } = await queryMerchantList({
          channelId: this.channel_huifu_id,
          merName: merName,
          huifuId: huifuId,
          isCurrLevel: 'Y',
          subChannelFlag: 'N',
          merIdentify: '',
          noContainLevelList: ['L4', 'LX', '1', '0', '2'],
          pageNum: this.merCurrent,
          pageSize: 20,
          status: '4',
          subMerchantFlag,
        });
        this.selectLoading = false;
        // 结果存在
        if (data?.result?.length) {
          this.merchantList = [...this.merchantList, ...data?.result];
          this.merCurrent++;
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
      this.merCurrent = 1;
      this.merchantList = [];
      // 没有上级渠道商 没有查询值
      if (!this.channel_huifu_id) return;
      await this.selectLoadMore();
    },
    /**
     * 查询列表
     * @description:
     * @param {*} val
     * @return {*}
     */
    async remoteHmauthList(val) {
      this.remoteHmauthValue = val;
      this.current = 1;
      this.hmauthList = [];
      // 没有上级渠道商 没有查询值
      await this.getHmauthList();
    },
    // 查询列表-select 分页
    async getHmauthList() {
      const { data } = await queryHmauthList({
        optionName: this.remoteHmauthValue,
        pageNum: this.current,
        pageSize: 20,
      });
      // optionConfigList有值
      if (data?.optionConfigList?.length) {
        this.hmauthList = [...this.hmauthList, ...data?.optionConfigList];
        this.current++;
      }
    },
    // 获取总部商户权限方案详情
    async getHmauthDetail() {
      // 方案id存在
      if (this.form.optionId) {
        const { data } = await queryHmauthDetailFilter({
          optionId: this.form.optionId,
          huifuId: this.channel_huifu_id,
          productId: this.propsProductId,
        });
        this.form.authDetail = data;
        const hmauthItem = this.hmauthList.find((v) => v.optionId === this.form.optionId);
        // 不在当前页，则同步到当前页
        if (!hmauthItem) {
          const tmpItem = {
            optionId: this.form.optionId,
            optionName: data.optionName,
          };
          this.hmauthList.push(tmpItem);
        }
      }
    },
    //
    closePlatformDescDialog() {
      this.platformDescDialogVisible = false;
    },
    // 显示平台说明图片
    showPlatFormDescHandle() {
      this.platformDescDialogVisible = true;
    },
    // 弹窗显示
    handleDialogVisible() {
      // 关闭弹窗时，form表单取上次保存时的数据
      this.form = { ...this.defaultForm };
      this.dialogVisible = !this.dialogVisible;
    },
    // 弹窗确认
    handleDialogConfirm() {
      this.$refs.platformMerFormNewRef.validate(async (valid) => {
        // 表单验证通过
        if (valid) {
          await this.getHmauthDetail();
          this.dialogVisible = false;
          // 清洗商户身份切换数据
          if (this.form.merType !== 'L0') {
            this.form.optionId = '';
          }
          // 回填数据逻辑
          this.useBusinessFlag();
          // 验证通过时，将当前数据存下来
          this.defaultForm = { ...this.form };
          this.form.isChangeEmit = false;
          this.form.isConfirmAction = true; // 手动切换
          // 同知主线程最新商户身份信息
          EventBus.$emit('platformMerInfoConfigHandle', {
            ...this.form,
            upperProductId: this.upperProductId,
            handleDialogConfirm: true,
          });
          this.$emit('changeCallBack', this.form);
        }
      });
    },
    /**
     * 得到显示需要的（平台）商户列表格式
     * @param {Array} list 接口获取的商户（平台商户）列表
     * @returns {Array} 返回的商户列表
     */
    formatMerList(list) {
      const merList = list.map((item) => {
        return {
          label: `${item.merRegName}-${item.huifuId}`,
          value: item.huifuId,
        };
      });
      return merList;
    },

    /**
     * 服务商控台获取关联平台商户/关联商户列表
     * @param {*} query
     */
    async getMerchList(query = '') {
      const { merType } = this.form;
      // merType-1 选择商户，查询关联平台商户，merType-0 选择门店，查询关联商户
      const reqParams = {
        channelId: this.channel_huifu_id,
        queryType: merType === 'LXX' ? '2' : '1', // 查询的商户类型 1-直属平台商户 2-直属商户
        // 过滤小微商户
        custType: '1',
        pageNum: 1,
        pageSize: 100,
      };
      // 有模糊搜索参数，商户注册名称
      if (query) {
        reqParams.merRegName = query;
      }
      // 有输入搜索值
      const { data = {} } = await queryDirectMerchant(reqParams);
      const list = this.formatMerList(data.result || []);

      // 获取关联平台商户列表
      if (merType === 'LXX') {
        this.relatedMerch = list;
      } else {
        // 获取关联商户列表
        this.relatedPlatformMerch = list;
      }
    },
    /**
     * 商户控台获取关联商户列表
     * @param {String} query
     */
    async getPlatformMerList(query) {
      const reqParams = {
        merName: query || '',
        platformMerId: this.mer_huifu_id,
        pageNum: 1,
        pageSize: 100,
        custType: 1,
      };
      const { data = {} } = await queryDirectMerForPlatform(reqParams);
      const list = this.formatMerList(data.result || []);
      // 获取关联商户列表
      this.relatedMerch = list;
    },

    /**
     * 切换选择关联商户
     * @param {String} id 商户id
     */
    async changeRelatedMer(id) {
      // 切换关联商户，确保使用商户营业资质先关闭
      this.form.useBusinessFlag = 'N';
      this.form.useTransFlag = [];
      // 切换的关联商户id，如果是清空，就不需要请求
      if (id) {
        const { data = {} } = await queryMerchantDetail({
          huifuId: id,
        });
        const { entBaseInfo = {} } = data;
        const licenseInfo = entBaseInfo?.licenseInfo || {};
        const legalCertInfo = entBaseInfo?.legalCertInfo || {};
        this.relatedMerInfo = { licenseInfo, legalCertInfo };
      } else {
        // 清空关联商户，再次请求全量关联商户
        if (this.$SYS_ID === '2') {
          this.getMerchList();
        } else {
          this.getPlatformMerList();
        }
      }
    },

    // 修改商户类型，清空之前的数据
    changeHeadOffice() {
      let defaultHeadHuifuId = '';
      // 商户控台，且选择的商户类型是商户，默认关联当前登陆的平台商户账号
      if (this.$SYS_ID === '4' && this.form.merType === '1') {
        defaultHeadHuifuId = this.mer_huifu_id;
      }
      Object.assign(this.form, {
        relatedHuifuId: defaultHeadHuifuId,
        useBusinessFlag: 'N',
        useTransFlag: [],
        relatedMerInfo: {
          licenseInfo: {},
          legalCertInfo: {},
        },
      });
    },
    /**
     * 商户经营资质使用
     * @param {String} value
     */
    useBusinessFlag() {
      const { licenseInfo = {}, legalCertInfo = {} } = this.relatedMerInfo;
      const { useBusinessFlag, merType } = this.form;
      // 门店类型
      if (merType === '0') {
        // 使用商户经营资质
        if (useBusinessFlag === 'Y') {
          this.propsRelatedMerInfo.licenseInfo = licenseInfo;
          this.propsRelatedMerInfo.legalCertInfo = legalCertInfo;
          // 不使用
        } else if (useBusinessFlag === 'N') {
          this.propsRelatedMerInfo.licenseInfo = {};
          this.propsRelatedMerInfo.legalCertInfo = {};
        }
      }
    },
    // 表单校验
    validateForm() {
      this.$refs.platformMerFormNewRef?.validate((valid) => {
        this.validateFormState = valid;
      });
      // 如果未校验通过
      if (!this.validateFormState) {
        this.form = this.defaultForm;
      }

      return this.validateFormState;
    },
    // 获取表单数据
    getFormData() {
      const { entType, merType, useBusinessFlag, useTransFlag, relatedMerInfo, relatedHuifuId } = this.form;
      const returnData = {
        entType,
        merType,
        useBusinessFlag,
        relatedMerInfo,
      };

      // 判断是否存在useTransFlag
      if (useTransFlag?.length) {
        returnData.useTransFlag = useTransFlag?.length === 2 ? '1' : useTransFlag[0];
      } else {
        returnData.useTransFlag = '2';
      }
      const formData = { ...returnData };
      // 商户控台，且选择的商户类型是商户，默认关联当前登陆的平台商户账号
      if (formData.merType === 'LXX') {
        formData.relatedHuifuId = relatedHuifuId;
        const map = {
          L0: 'L1',
          L1: 'L2',
          L2: 'L3',
          L3: 'L4',
        };
        formData.merType = map[this.upperMerType];
      }
      return formData;
    },
    /**
     * 判断字符串是否符合商户号规则
     * @param str
     * @returns {boolean}
     */
    isHuifuId(str) {
      const pattern = /^\d{16}$/; // 使用正则表达式匹配 16 位数字
      return pattern.test(str);
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep .custom-radio .el-radio__input.is-checked .el-radio__inner::after {
  transform: translate(-50%, -50%) scale(1.6);
}

::v-deep .el-form .el-form-item .el-form-item__content .el-input__inner {
  font-size: 14px;
}

.form-dialog {
  color: #1d2129ff;
  font-size: 16px;
  font-weight: 500;

  .desc-btn {
    margin-left: 4px;
  }
}
</style>
