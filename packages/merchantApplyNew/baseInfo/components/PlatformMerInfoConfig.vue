<template>
  <div>
    <el-dialog
      :visible.sync="dialogVisible"
      width="520px"
      class="form-dialog"
      append-to-body
      :before-close="handleDialogVisible"
    >
      <!-- title slot -->
      <div slot="title"
        >平台商户配置<el-button class="desc-btn" type="text" @click="showPlatFormDescHandle">查看说明</el-button>
      </div>
      <el-form
        ref="platformMerFormRef"
        label-width="100px"
        :model="form"
        :rules="merCommBaseInfoMngFormRules"
        size="small"
        label-position="top"
        :disabled="propsCreateMode === 'detail' || modifyStatus === '03' || modifyStatus === '06'"
      >
        <el-form-item label="商户身份" prop="merType">
          <el-select
            v-model="form.merType"
            placeholder="请选择商户类型"
            style="font-size: 14px"
            @change="changeHeadOffice"
          >
            <el-option v-for="item in headOfficeFlagList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <normal-form-item
          v-if="$SYS_ID === '2' && form.merType === '1' && relatedPlatformMerch && relatedPlatformMerch.length"
          label="关联平台商户"
          prop="relatedHuifuId"
        >
          <el-select v-model="form.relatedHuifuId" placeholder="请选择关联平台商户" style="font-size: 14px">
            <el-option v-for="item in relatedPlatformMerch" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </normal-form-item>
        <el-form-item v-if="form.merType === '0'" label="关联商户" prop="relatedHuifuId">
          <el-select
            v-model="form.relatedHuifuId"
            filterable
            remote
            clearable
            placeholder="请输入关联商户名称搜索"
            :remote-method="$SYS_ID === '2' ? getMerchList : getPlatformMerList"
            style="font-size: 14px"
            @change="changeRelatedMer"
          >
            <i slot="prefix" class="el-icon-search"></i>
            <el-option v-for="item in relatedMerch" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="form.merType === '0'" prop="useBusinessFlag">
          <span slot="label"
            >是否使用商户经营资质
            <el-tooltip
              :offset="8"
              effect="light"
              content="经营资质，含商户营业执照信息和法人信息，使用后会自动带出材料。"
              popper-class="normal-tooltips"
              placement="top-start"
            >
              <span class="switch-tooltip"><svg-icon icon-class="question" /></span> </el-tooltip
          ></span>
          <el-radio-group
            v-model="form.useBusinessFlag"
            class="custom-radio"
            size="mini"
            @change="changeUseBusinessFlag"
          >
            <el-radio label="Y">使用</el-radio>
            <el-radio label="N">不使用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.merType === '0' && form.useBusinessFlag === 'Y'" prop="useTransFlag">
          <span slot="label"
            >是否使用商户交易资质
            <el-tooltip
              :offset="8"
              effect="light"
              content="使用交易资质会自动同步商户微信、支付宝子商户号用于交易，手续费率单独填写。当前功能仅限于同主体商户。"
              popper-class="normal-tooltips"
              placement="top-start"
            >
              <span class="switch-tooltip"><svg-icon icon-class="question" /></span> </el-tooltip
          ></span>
          <el-radio-group v-model="form.useTransFlag" class="custom-radio" size="mini">
            <el-radio label="Y">使用</el-radio>
            <el-radio label="N">不使用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" style="border: 1px solid #0d6eff; color: #0d6eff" @click="handleDialogVisible"
          >取 消</el-button
        >
        <el-button type="primary" size="small" @click="handleDialogConfirm">确定</el-button>
      </span>
    </el-dialog>
    <!-- 平台说明弹框 -->
    <PlatformDescDialog
      v-if="platformDescDialogVisible"
      :dialog-visible="platformDescDialogVisible"
      :show-flag="false"
      @close="closePlatformDescDialog"
    />
  </div>
</template>
<script>
import global from '@/global.conf';
import { queryMerchantDetail, queryDirectMerchant, queryDirectMerForPlatform } from '@/api/bffcustmng/merchant';
// import { mapGetters } from 'vuex';
import merDefaultForm from '@/config/default-form/merchant';
import PlatformDescDialog from './PlatformDescDialog.vue';

export default {
  components: {
    PlatformDescDialog,
  },
  props: {
    custType: {
      type: String,
      default: '1',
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
  },
  data() {
    return {
      modifyStatus: '', // 状态
      form: {
        merType: merDefaultForm.entBaseInfo.merType, //商户身份
        relatedHuifuId: merDefaultForm.entBaseInfo.relatedHuifuId, //关联商户
        useBusinessFlag: merDefaultForm.entBaseInfo.useBusinessFlag, //商户经营资质
        useTransFlag: merDefaultForm.entBaseInfo.useTransFlag, //商户交易资质
      },
      defaultForm: JSON.parse(
        JSON.stringify({
          merType: merDefaultForm.entBaseInfo.merType, //商户身份
          relatedHuifuId: merDefaultForm.entBaseInfo.relatedHuifuId, //关联商户
          useBusinessFlag: merDefaultForm.entBaseInfo.useBusinessFlag, //商户经营资质
          useTransFlag: merDefaultForm.entBaseInfo.useTransFlag, //商户交易资质
        }),
      ),
      custTypeTips: '有营业执照的公司或个体商户',
      dialogVisible: this.propsDialogVisible,
      // 商户类型枚举
      headOfficeFlagList: this.$SYS_ID === '2' ? global.MERCH_TYPE : global.PLATFORM_MERCH_TYPE,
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
      },
      validateFormState: false, //表单验证状态
      platformDescDialogVisible: false,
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
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.form = { ...this.form, ...newValue };
        // 暂时编辑状态下有商户类型校验通过
        if (newValue.merType) {
          this.validateFormState = true;
        }
        // 如果商户类型没有值给商户类型一个默认值商户1
        if (!this.form.merType) {
          this.form.merType = '1';
        }
      },
      immediate: true,
    },
    'form.merType': {
      immediate: true,
      /**
       * 监听商户类型选择
       * @param {String} newValue 选择的商户类型值
       */
      handler: function (newValue) {
        // 选择商户
        if (newValue === '1') {
          // 服务控台
          if (this.$SYS_ID === '2') {
            // 获取关联平台商户列表
            this.getMerchList();
          } else {
            // 商户控台，选择入驻商户类型，默认关联登陆的平台商户账号
            this.form.relatedHuifuId = this.mer_huifu_id;
          }
          this.$set(this.merCommBaseInfoMngFormRules, 'relatedHuifuId', {});
        }
        // 选择门店
        else if (newValue === '0') {
          // 获取无搜索条件的关联商户下拉列表
          // 服务商控台获取关联商户下拉列表
          if (this.$SYS_ID === '2') {
            this.getMerchList();
          } else {
            // 商户控台获取关联商户下拉列表
            this.getPlatformMerList();
          }
          this.$set(this.merCommBaseInfoMngFormRules, 'relatedHuifuId', {
            required: true,
            trigger: 'change',
            message: '请选择关联商户',
          });
        }
      },
    },
  },
  mounted() {
    const { status } = this.$route.query;
    this.modifyStatus = status;
  },
  methods: {
    //
    closePlatformDescDialog() {
      this.platformDescDialogVisible = false;
    },
    // 显示平台说明图片
    showPlatFormDescHandle() {
      this.platformDescDialogVisible = true;
    },
    //  切换商户类型
    changeCustType() {
      const { custType } = this.form;
      this.$emit('checkMerchant', custType);
    },
    // 弹窗显示
    handleDialogVisible() {
      // 关闭弹窗时，form表单取上次保存时的数据
      this.form = { ...this.defaultForm };
      this.dialogVisible = !this.dialogVisible;
    },
    // 弹窗确认
    handleDialogConfirm() {
      this.$refs.platformMerFormRef.validate((valid) => {
        // 表单验证通过
        if (valid) {
          this.dialogVisible = false;
          // 回填数据逻辑
          this.useBusinessFlag();
          // 验证通过时，将当前数据存下来
          this.defaultForm = { ...this.form };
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
        queryType: merType === '0' ? '2' : '1', // 查询的商户类型 1-直属平台商户 2-直属商户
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
      if (merType === '0') {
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
        merRegName: query || '',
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
      this.form.useTransFlag = 'N';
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
        useTransFlag: 'N',
        relatedMerInfo: {
          licenseInfo: {},
          legalCertInfo: {},
        },
      });
    },
    /**
     * 商户经营资质切换
     * @param {String} value
     */
    changeUseBusinessFlag() {
      this.form.useTransFlag = 'N';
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
      this.$refs.platformMerFormRef?.validate((valid) => {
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
      const formData = { ...this.form };
      // 商户控台，且选择的商户类型是商户，默认关联当前登陆的平台商户账号
      if (this.$SYS_ID === '4' && formData.merType === '1') {
        formData.relatedHuifuId = this.mer_huifu_id;
      }
      return formData;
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
