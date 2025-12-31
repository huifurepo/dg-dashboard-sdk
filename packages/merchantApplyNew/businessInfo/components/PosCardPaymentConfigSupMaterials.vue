<template>
  <el-form
    ref="addCorporateBankInfoConfigRef"
    :rules="addCorporateBankInfoConfigRules"
    :model="form"
    label-position="top"
    :disabled="disabled"
  >
    <div>
      <normal-form-item
        label="对公账户证明材料"
        class="file-wrapper"
        :rules="{ required: isMaterialExemp, message: '请上传对公账户证明材料', trigger: 'change' }"
        prop="openLicenceF08"
      >
        <normal-upload v-model="form.openLicenceF08" :background-url="$URL_OSS_CONFIG.OTHER_DOC"></normal-upload>
        <el-input v-show="false" v-model="form.openLicenceF08" />
      </normal-form-item>
    </div>
    <!-- <div v-else>
      <el-row v-if="propsControlFlags.cardType === '2'" :gutter="24">
        <normal-form-item
          label="开户许可证"
          class="file-wrapper"
          :rules="{ required: isMaterialExemp, message: '请上传开户许可证', trigger: 'change' }"
          prop="openLicenceF08"
        >
          <normal-upload
            v-model="form.openLicenceF08"
            type="doc"
            :background-url="$URL_OSS_CONFIG.OTHER_DOC"
          ></normal-upload>
          <el-input v-show="false" v-model="form.openLicenceF08" />
        </normal-form-item>
        <normal-form-item
          label="对公账户其他材料"
          class="file-wrapper"
          :rules="{ required: false, message: '请上传对公账户其他材料', trigger: 'change' }"
          prop="corporateAcctPicIdF12"
        >
          <normal-upload
            v-model="form.corporateAcctPicIdF12"
            type="doc"
            :background-url="$URL_OSS_CONFIG.OTHER_DOC"
          ></normal-upload>
          <el-input v-show="false" v-model="form.corporateAcctPicIdF12" />
        </normal-form-item>
      </el-row>
      <el-row v-if="propsControlFlags.cardType === '1'" :gutter="24" style="margin-left: 3px">
        <normal-form-item
          label="开户许可证"
          class="file-wrapper"
          :rules="{ required: isMaterialExemp, message: '请上传开户许可证', trigger: 'change' }"
          prop="openLicenceF08"
        >
          <normal-upload
            v-model="form.openLicenceF08"
            :background-url="$URL_OSS_CONFIG.OTHER_DOC"
            type="doc"
          ></normal-upload>
          <el-input v-show="false" v-model="form.openLicenceF08" />
        </normal-form-item>
      </el-row>
    </div> -->
  </el-form>
</template>
<script>
import { validateBankcardNo, validateBankAddrSelect } from '@/utils/validate.js';
import { queryBankList, queryBranchList } from '@/api/bffcustmng/common';
import { queryAreaList } from '@/api/bffcustmng/common';
// import SingleUpload from '@/components/SingleUpload';
import { validateMp } from '@/utils/validate.js';

export default {
  name: 'PosCardPaymentConfigSupMaterials',
  components: {},
  props: {
    configData: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], cardType: '', openLicenceF08: '' }),
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: { openLicenceF08: '' },
      addCorporateBankInfoConfigRules: {
        cardName: [{ required: true, message: '请输入银行账户名称', trigger: 'blur' }],
        cardNo: [
          { required: true, message: '请输入银行账户号', trigger: 'blur' },
          {
            validator: validateBankcardNo,
            trigger: 'blur',
          },
        ],
        areaData: [
          { required: true, message: '请选择银行开户地区', trigger: 'change' },
          {
            validator: validateBankAddrSelect,
            trigger: 'blur',
          },
        ],
        bankCode: [{ required: true, message: '请选择银行名称', trigger: 'change' }],
        branchCode: [{ required: true, message: '请选择开户支行', trigger: 'blur' }],
        mp: [
          { required: true, message: '请输入结算人手机号', trigger: 'blur' },
          { validator: validateMp, trigger: ['change', 'blur'] },
        ],
        openLicenceNo: [{ required: true, message: '请输入开户许可证核准号', trigger: 'blur' }],
      },
      bankList: [], //银行列表
      branchList: [], //银行支行列表
      branchListLoading: false, //区域搜索的loading
      areaProps: {
        lazy: true,
        async lazyLoad(node, callBack) {
          const { level } = node;
          const params = { areaType: String(level) };
          // eslint-disable-next-line @fone/if-annotation
          if (level === 1) {
            params.parentCode = node.value;
          }
          const response = await queryAreaList(params);
          const resultList = response.data || [];
          const result = resultList.map(({ areaName: label, areaCode: value }) => {
            return { label, value, leaf: level >= 1 ? true : false };
          });

          callBack(result);
        },
      },
    };
  },
  computed: {
    // 3-账户材料类：
    isMaterialExemp: function () {
      return !this.propsControlFlags.materialExemptFlags.includes('3');
    },
  },
  watch: {
    'configData': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        //openLicenceF08 更新
        if (newValue) {
          this.form.openLicenceF08 = newValue;
        }
      },
      immediate: true,
    },
    'form.openLicenceF08': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        //openLicenceF08 更新
        if (newValue) {
          this.propsControlFlags.openLicenceF08 = newValue;
        }
      },
      immediate: true,
    },
    /**
     * 监听areaData
     * @param {Object} newValue 更新的值
     */
    'form.areaData'() {
      this.getBranchList();
    },
    /**
     * 监听bankCode
     * @param {Object} newValue 更新的值
     */
    'form.bankCode'() {
      this.getBranchList();
    },
  },
  mounted() {
    //this.getBankList();
  },
  methods: {
    // 获取银行列表
    async getBankList() {
      const response = await queryBankList({});
      this.bankList = response.data || [];
    },
    /**
     * 银行开户地区
     * @params {Array} val 省市
     */
    cascaderChange(val) {
      this.branchList = [];
      this.form.provId = val[0];
      this.form.areaId = val[1];
      this.form.branchName = '';
      this.$set(this.form, 'branchCode', '');
    },
    /**
     * 银行名称
     * @params {String}  bankCode 选择的银行code
     */
    selectBank(bankCode) {
      this.branchList = [];
      this.form.branchName = '';
      this.$set(this.form, 'branchCode', '');
      this.form.bankCode = bankCode;
      const currentBank = this.bankList.filter((item) => {
        return item.bankCode === bankCode;
      });
      this.form.bankName = currentBank[0]?.bankName;
    },
    /**
     * 获取支行
     */
    getBranchList() {
      const { areaData, bankCode } = this.form;
      // 判断银行开户地区长度
      if (!areaData || areaData.length !== 2 || !bankCode) {
        return;
      }
      this.branchListLoading = true;
      this.branchList = [];
      queryBranchList({
        provCode: areaData[0],
        cityCode: areaData[1],
        bankCode: bankCode,
      }).then((response) => {
        this.branchListLoading = false;
        this.branchList = response.data || [];
      });
    },
    /**
     * 选择支行
     * @params {String} branchCode 支行code
     */
    selectBranch(branchCode) {
      this.form.branchCode = branchCode;
      const currentBank = this.branchList.filter((item) => {
        return item.branchCode === branchCode;
      });
      this.form.branchName = currentBank[0]?.branchName;
    },
    // 表单验证
    validateForm() {
      let addCorporateBankInfoConfigRefFlag = false;
      this.$refs.addCorporateBankInfoConfigRef.validate((valid) => {
        addCorporateBankInfoConfigRefFlag = valid;
      });
      return addCorporateBankInfoConfigRefFlag;
    },
    // 获取表单数据
    getFormData() {
      const { openLicenceF08 } = this.form;
      return openLicenceF08;
    },
  },
};
</script>
<style scoped lang="scss">
.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}
</style>
