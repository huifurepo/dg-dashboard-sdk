<template>
  <el-form ref="personMerchantConfigFormRef" label-position="top" :rules="formRule" :model="form" label-width="100px">
    <el-row>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" style="height: 95px">
        <el-row class="form-item-container">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <normal-form-item v-if="form.certType === '00'" label="身份证人像面" show-tips
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              :rules="{ required: isMaterialExemp, message: '请上传法人身份证人像面', trigger: 'change' }"
              prop="certAvatarPicIdF40">
              <normal-upload v-model="form.certAvatarPicIdF40" :disabled="propsCreateMode === 'detail'"
                :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'front')"
                :bg-img="require('@/assets/ico/default-idcard-front.svg')" :need-compress-flag="true"></normal-upload>
              <el-input v-show="false" v-model="form.certAvatarPicIdF40" />
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <normal-form-item v-if="form.certType === '00'" label="身份证国徽面" show-tips
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              :rules="{ required: isMaterialExemp, message: '请上传身份证国徽面', trigger: 'change' }"
              prop="certNationalEmblemPicIdF41">
              <normal-upload v-model="form.certNationalEmblemPicIdF41" :disabled="propsCreateMode === 'detail'"
                :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'back')"
                :bg-img="require('@/assets/ico/default-idcard-back.svg')" :need-compress-flag="true"></normal-upload>
              <el-input v-show="false" v-model="form.certNationalEmblemPicIdF41" />
            </normal-form-item>
          </el-col>
        </el-row>
        <normal-form-item v-if="form.certType === '01'" label="护照人像面" show-tips
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          :rules="{ required: isMaterialExemp, message: '请上传护照人像面', trigger: 'change' }" prop="passportPicIdF42">
          <normal-upload v-model="form.passportPicIdF42" :disabled="propsCreateMode === 'detail'"
            :bg-img="require('@/assets/ico/default-other-card.svg')" :need-compress-flag="true"></normal-upload>
          <el-input v-show="false" v-model="form.passportPicIdF42" />
        </normal-form-item>
        <normal-form-item v-if="form.certType === '11'" label="港澳台通行证正面" show-tips
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          :rules="{ required: isMaterialExemp, message: '请上传港澳台通行证正面', trigger: 'change' }" prop="hmtPassportPicIdF43">
          <normal-upload v-model="form.hmtPassportPicIdF43" :disabled="propsCreateMode === 'detail'"
            :bg-img="require('@/assets/ico/default-other-card.svg')" :need-compress-flag="true"></normal-upload>
          <el-input v-show="false" v-model="form.hmtPassportPicIdF43" />
        </normal-form-item>
        <normal-form-item v-if="form.certType === '07'" label="其他证件照片" show-tips
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          :rules="{ required: isMaterialExemp, message: '请上传其他证件照片', trigger: 'change' }" prop="otherPicIdF44">
          <normal-upload v-model="form.otherPicIdF44" :disabled="propsCreateMode === 'detail'"
            :bg-img="require('@/assets/ico/default-other-card.svg')" :need-compress-flag="true"></normal-upload>
          <el-input v-show="false" v-model="form.otherPicIdF44" />
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="证件类型" prop="certType">
          <el-select v-model="form.certType" placeholder="请选择证件类型" :disabled="propsCreateMode !== 'create' || isEdit"
            @change="certTypeChange">
            <el-option v-for="item in certTypeOptions" :key="item.key" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="姓名" prop="name">
          <el-input v-model.trim="form.name" type="text" placeholder="请输入姓名" :maxlength="20" show-word-limit
            :disabled="propsCreateMode !== 'create' || isEdit" @blur="refreshData('name')"></el-input>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="证件号码" prop="certNo">
          <el-input v-model.trim="form.certNo" type="text" placeholder="请输入证件号码" :maxlength="20" show-word-limit
            :disabled="propsCreateMode !== 'create' || isEdit" @blur="judgePersonSex"></el-input>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="证照有效期" prop="certBeginDate" label-width="100%">
          <el-checkbox slot="labelEnd" v-model="form.certValidityType" :disabled="propsCreateMode === 'detail'"
            true-label="Y" false-label="N">长期
          </el-checkbox>
          <date-picker ref="indvCertDateRangeRef" :required-flag="true" :disabled="propsCreateMode === 'detail'"
            lable-name="证件有效期" :begin-date.sync="form.certBeginDate" :end-date.sync="form.certEndDate"
            :expired-flag="form.certValidityType === 'Y'" :validate-expired="true"
            :expired-tip="'证件有效期已过期'"></date-picker>
          <el-input v-show="false" v-model="form.certBeginDate" type="text"></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="手机号" prop="mobileNo">
          <el-input v-model.trim="form.mobileNo" type="text" placeholder="请输入手机号" :maxlength="11" show-word-limit
            :disabled="propsCreateMode === 'detail'"></el-input>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="电子邮箱" prop="email">
          <el-input v-model="form.email" type="text" placeholder="请输入电子邮箱" :maxlength="32" show-word-limit
            :disabled="propsCreateMode === 'detail'"></el-input>
        </el-form-item>
      </el-col>
      <!-- <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="国籍" prop="nation">
          <el-select v-model="form.nation" placeholder="请选择国籍" :disabled="propsCreateMode !== 'create'" filterable>
            <el-option
              v-for="(item, key) in countryInfoList"
              :key="key"
              :label="item.shortName"
              :value="item.countryCode"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col> -->
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <el-form-item label="职业" prop="occupation">
          <el-select v-model="form.occupation" placeholder="请选择职业" :disabled="propsCreateMode !== 'create'">
            <el-option v-for="(item, key) in occupationInfoList" :key="key" :label="item.occupationName"
              :value="item.occupationCode"></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="col-margin">
        <el-form-item label="地址" prop="merAddr">
          <el-input v-model.trim="form.merAddr" type="text" placeholder="请输入详细地址" :maxlength="64" show-word-limit
            :disabled="propsCreateMode !== 'create'"></el-input>
        </el-form-item>
      </el-col>
      <el-col v-if="!$checkPermissionsAuthWithoutConfig" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="国籍" prop="countryVal">
          <el-select v-model="countryVal">
            <el-option value="CN" label="中国">中国</el-option>
            <el-option value="OTHER" label="其它">其它</el-option>
          </el-select>
        </normal-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
import { mapGetters } from 'vuex';
// import SingleUpload from '@/components/SingleUpload';
import DatePicker from '@/components/Common/DatePicker';
import { validateCertNo, validateEmail, validateMpNew, validateName1 } from '@/utils/validate.js';
import {
  idCardIdentify,
  queryCountryInfoList,
  queryIdCardIdentify,
  queryOccupationInfoList,
} from '@/api/bffcustmng/common'; //调用bff OCR识别
import merDefaultForm from '@/config/default-form/merchant';
import { endLoading, startLoading } from '@/utils/loading';
import { SEX_MAP } from '@/config/enum-map/apply-info-enum.js';
import { cloneDeep } from 'lodash-es';

export default {
  name: 'PersonMerchantConfig',
  components: {
    DatePicker,
  },
  props: {
    propsCreateMode: { type: String, default: 'create' },
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsIsExitAreaFlag: {
      type: String,
      default: 'N',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], kycFlag: 'Y' }),
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      countryVal: 'CN',
      formRule: {
        certBeginDate: [
          {
            type: 'string',
            required: true,
            message: '开始日期不能为空',
            trigger: 'change',
          },
        ],
        name: [
          {
            required: true,
            message: '请输入姓名',
            trigger: ['change', 'blur'],
          },
          {
            validator: validateName1,
            trigger: ['change', 'blur'],
          },
        ],
        certType: [
          {
            required: true,
            message: '请选择证件类型',
            trigger: 'change',
          },
        ],
        certNo: [
          {
            required: true,
            message: '请输入证件号码',
            trigger: 'blur',
          },
          {
            validator: validateCertNo,
            trigger: 'blur',
          },
        ],
        mobileNo: [
          {
            required: true,
            message: '请输入手机号',
            trigger: 'blur',
          },
          {
            validator: (rule, value, callback) => {
              validateMpNew(rule, value, callback, '法人手机号码不符合要求');
            },
            trigger: 'blur',
          },
        ],
        email: [
          {
            required: true,
            message: '请输入电子邮箱',
            trigger: 'blur',
          },
          {
            validator: validateEmail,
            trigger: 'blur',
          },
        ],
        // nation: [
        //   {
        //     required: true,
        //     message: '请选择国籍',
        //     trigger: 'change',
        //   },
        // ],
        // occupation: [
        //   {
        //     required: false,
        //     message: '请选择职业',
        //     trigger: 'change',
        //   },
        // ],
        merAddr: [
          {
            required: true,
            message: '请输入个人地址',
            trigger: 'blur',
          },
        ],
      },
      form: {
        ...merDefaultForm.indvBaseInfo.personInfoConfig,
      },
      // 国籍列表
      countryInfoList: [],
      certTypeOptions: [
        { label: '身份证', value: '00' },
        // { label: '护照', value: '01' },
        // { label: '港澳台通行证', value: '11' },
        // { label: '其他', value: '07' },
      ],
      // 职业列表
      occupationInfoList: [],
    };
  },
  computed: {
    // ...mapGetters(['name', 'full_name', 'products', 'channel_huifu_id', 'user_id']),
    name() {
      return this.$hfStore.getters.name;
    },
     full_name() {
      return this.$hfStore.getters.full_name;
    },
     products() {
      return this.$hfStore.getters.products;
    },
     channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    user_id() {
      return this.$hfStore.getters.user_id;
    },
    // 材料免除判断2-法人身份证件类
    isMaterialExemp: function () {
      return !this.propsControlFlags?.materialExemptFlags?.includes('2');
    },
    // 非kyc老商户免除注册资本，成立时间
    notKycFlagEditExemp: function () {
      const flag = !(this.propsControlFlags?.kycFlag !== 'Y' && this.isEdit);
      this.formRule.esDate[0].required = flag;
      return flag;
    },
  },
  watch: {
    'configData': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.form = { ...this.form, ...newValue };
        // 变更状态下如果是非kyc老商户证件类型是非身份证类型强制转成身份证类型
        if (this.propsControlFlags?.kycFlag !== 'Y' && this.isEdit) {
          this.form.certType = '00';
        }
      },
      immediate: true,
    },
    'form.certNo': {
      /**
       * 监听证件号调取材料免除接口
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.propsControlFlags.certNo = newValue;
      },
      immediate: true,
    },
    'form.name': {
      /**
       * 同步姓名，解决银行卡绑定时，银行账户名称未同步带出的问题
       * @param {Object} newValue
       */
      handler(newValue) {
        this.propsControlFlags.name = newValue;
      },
    },
    'form.mobileNo': {
      /**
       * 同步手机号，解决银行卡绑定时，结算人手机号未同步带出的问题
       * @param {Object} newValue
       */
      handler(newValue) {
        this.propsControlFlags.mobileNo = newValue;
      },
    },
    'propsControlFlags.kycFlag': {
      /**
       * 非kyc老商户变更免除法人手机号
       * @param {Object} newValue
       */
      handler(newValue) {
        // 非kyc老商户变更
        if (newValue !== 'Y' && this.isEdit) {
          // this.formRule.occupation[0].required = false;
          this.formRule.merAddr[0].required = false;
        } else {
          // this.formRule.occupation[0].required = true;
          this.formRule.merAddr[0].required = true;
        }
      },
      immediate: true,
    },
  },
  mounted() {
    // this.queryCountryInfoList();
    this.queryOccupationInfoList();
  },
  methods: {
    /**
     * ocr图片识别上传成功回调
     * @param {*} resp
     * @param {*} file
     * @param {*} picFlag
     */
    async handelImgUploadSuccessCallback(resp, file, picFlag) {
      const { status } = this.$route.query;
      // 编辑状态, status=02, 03, 06时 不可以ocr
      if (this.propsCreateMode === 'edit' || this.isEdit || ['02', '03', '04', '06'].includes(status)) {
        return;
      }
      startLoading({
        text: '图片识别中',
      });

      const formData = new FormData();
      formData.append('file', file.raw);
      //接口区分。(头像侧为正面,国徽为背面) 01：不带背景正面； 02：不带背景背面； 03:带背景正面;04:带背景背面(建议后两种)
      formData.append('interfaceId', picFlag === 'front' ? '03' : '04');
      //0-PC
      formData.append('sourceChannel', '0');
      try {
        const resp = await idCardIdentify(formData);
        const tokenNo = resp.data;
        this.heartbeatQuery(tokenNo, picFlag);
      } catch (e) {
        endLoading();
      }
    },

    /**
     * 循环查询上传的身份证照片信息
     * @param {string} ocrSeqId 图片的koken_no
     * @param {string} picFlag front-正面，back-反面
     */
    heartbeatQuery(ocrSeqId, picFlag) {
      // 不存在token_no
      if (!ocrSeqId) {
        return;
      }
      let flag = 0;
      // eslint-disable-next-line complexity
      const intFlag = setInterval(async () => {
        flag++;
        const { data } = await queryIdCardIdentify({ ocrSeqId });
        const { fullName, idNumber, expireDate, sex, addr } = data || {};
        const { legalName, legalCertNo, certBeginDate } = this.form;
        // 带背景正面
        if (picFlag === 'front') {
          // 识别到法人姓名及证件号码，且跟填写的不一致
          if (fullName && idNumber && (legalName !== fullName || legalCertNo !== idNumber)) {
            this.openMessage(1);
          }
          //正面 法人姓名/证件号码
          if (fullName || idNumber) {
            clearInterval(intFlag);
            endLoading();
            this.form.name = fullName || legalName;
            this.form.certNo = idNumber || legalCertNo;
          }
          //如果识别出了性别，表单填充性别字段
          if (sex) {
            this.form.sex = SEX_MAP[sex];
          }
          //如果识别出了地址，表单填充详细地址字段
          if (addr) {
            this.form.merAddr = addr;
          }
        }
        //背面
        else if (picFlag === 'back') {
          // 识别到证件有效期
          if (expireDate) {
            clearInterval(intFlag);
            endLoading();
            const tmpDate = expireDate.split('-');
            // 证件有效期存在开始结束日期
            if (tmpDate.length === 2) {
              const begin = tmpDate[0].replace(/\./g, '');
              const end = tmpDate[1].replace(/\./g, '');
              // 存在开始日期且开始日期与填写的不一致
              if (begin && certBeginDate !== begin) {
                this.openMessage(1);
              }
              // 识别到开始日期
              if (begin) {
                this.form.certBeginDate = begin;
              }
              // 识别到结束日期
              if (end) {
                // eslint-disable-next-line max-depth
                if (end === '长期') {
                  this.form.certEndDate = '';
                  this.form.certValidityType = 'Y';
                } else {
                  this.form.certEndDate = end;
                  this.form.certValidityType = 'N';
                }
              }
            }
          }
        }
        // flag=5
        if (flag === 5) {
          // eslint-disable-next-line @fone/duplicate
          clearInterval(intFlag);
          // eslint-disable-next-line @fone/duplicate
          endLoading();
        }
      }, 1000);
    },
    // 表单校验
    validateForm() {
      let flag = false;
      this.$refs.personMerchantConfigFormRef.validate((valid) => {
        flag = valid;
      });
      // 调用其他子组件的相关校验（标准）
      const indvCertDateRangeRefRes = this.$refs.indvCertDateRangeRef.validateForm();
      return flag && indvCertDateRangeRefRes;
    },
    // 获取表单数据
    getFormData() {
      return { ...this.form };
    },
    /**
     * 页面信息确认提示 type
     * @param {Number} type 1-OCR识别信息 2-营业执照信息
     */
    openMessage(type) {
      let msg = '图片识别成功';
      // type=2
      if (type === 2) {
        msg = '根据当前选择的商户注册名称营业执照信息识别成功';
      }
      this.$message({
        message: `${msg}，若信息不正确可进行调整`,
        type: 'success',
      });
    },
    // 获取国籍
    async queryCountryInfoList() {
      const { data } = await queryCountryInfoList({ sys_id: this.$SYS_ID });
      this.countryInfoList = data?.countryInfoList || [];
    },
    // 获取国籍
    async queryOccupationInfoList() {
      const { data } = await queryOccupationInfoList({ sys_id: this.$SYS_ID });
      this.occupationInfoList = data?.occupationInfoList || [];

      // 反洗钱排序
      if (!this.$checkPermissionsAuthWithoutConfig) {
        const newOccupationInfoList = cloneDeep(this.occupationInfoList);
        const filterItem = newOccupationInfoList.find((item) => item.occupationCode === '1B');
        const orderOccupation = newOccupationInfoList.filter((item) => item.occupationCode !== '1B');
        //
        if (filterItem && orderOccupation.length > 0) {
          orderOccupation.push(filterItem);
          this.occupationInfoList = orderOccupation;
        }
      }
    },
    // 证件类型切换清空已上传身份的数据
    certTypeChange() {
      const fields = [
        'certAvatarPicIdF40',
        'certNationalEmblemPicIdF41',
        'passportPicIdF42',
        'hmtPassportPicIdF43',
        'otherPicIdF44',
      ];
      fields.forEach((field) => {
        this.form[field] = '';
      });
    },
    /**
     * 材料免除时根据身份证第17位判断性别
     * @param {Object} event
     */
    judgePersonSex(event) {
      const certNumber16 = event.target.value[16];
      // 存在17位判断
      if (certNumber16) {
        this.form.sex = certNumber16 % 2 === 1 ? '1' : '2';
      }
    },
    /**
     * @description: 更新姓名信息
     * @param {*} key
     * @return {*}
     */
    refreshData(key) {
      //判断父组件是否传入方法
      if (this.$listeners['refreshPersonName']) {
        this.$emit('refreshPersonName', key, this.form[key]);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.normal-upload {
  margin-top: -10px;
}

::v-deep {

  .el-autocomplete,
  .el-select {
    width: 100%;
  }

  .el-date-editor.el-input,
  .el-date-editor.el-input__inner {
    width: 100% !important;
  }

  .el-input {
    width: 100% !important;
  }

  .form-item-container {
    .el-form-item__label {
      height: 36px;
    }
  }

  .el-form-item__label {
    width: 100% !important;
  }
}
</style>
