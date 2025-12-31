<template>
  <el-form ref="licenseRef" :model="form" :rules="formRule">
    <el-row>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" style="height: 95px">
        <normal-form-item label="营业执照附件" :rules="{
          required: isMaterialExemp,
          message: '请上传营业执照附件',
          trigger: 'change',
        }" prop="licensePicIdF07" tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          style="width: 200px">
          <normal-upload v-model="form.licensePicIdF07" :on-success="(r, f) => handelImgLicensePicCallback(r, f)"
            :bg-img="require('@/assets/ico/default-license.svg')" :disabled="propsCreateMode == 'detail'"
            :need-compress-flag="true" />
          <el-input v-show="false" v-model="form.licensePicIdF07" />
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="商户注册名称" prop="regName">
          <el-input v-model.trim="form.regName" placeholder="请输入关键字查询" :disabled="checkDisabledState"
            @blur="refreshData('regName')">
            <el-button slot="suffix" :disabled="checkDisabledState" type="text" style="font-size: 12px"
              @click="selectedRegNameChange">查询
            </el-button>
          </el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="营业执照编号" show-tips tooltip="请依据营业执照，填写15位注册号或18位的统一社会信用代码或法人身份证号" prop="licenseCode">
          <el-input v-model.trim="form.licenseCode" type="text" placeholder="请输入营业执照编号" :maxlength="18" show-word-limit
            :disabled="checkDisabledState" @blur="refreshData('licenseCode')" />
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="营业执照类型" prop="licenseType">
          <el-select v-model="form.licenseType" placeholder="请选择" :disabled="propsCreateMode === 'detail'">
            <el-option v-for="(item, index) in licenseTypeList" :key="index" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="date-picker-box">
        <normal-form-item label="证照有效期" prop="licenseBeginDate" label-width="100%">
          <el-checkbox slot="labelEnd" v-model="form.licenseValidityType" :disabled="propsCreateMode === 'detail'"
            true-label="Y" false-label="N" @change="licenseValidityTypeChange">
            长期
          </el-checkbox>
          <date-picker ref="licenseDateRangeRef" :required-flag="true" :disabled="propsCreateMode === 'detail'"
            :begin-date.sync="form.licenseBeginDate" :end-date.sync="form.licenseEndDate"
            :expired-flag="form.licenseValidityType === 'Y'" :validate-expired="true" :end-date-use-t1-val="false"
            :check-end-date="true" :expired-tip="'营业执照有效期已过期'" />
          <el-input v-show="false" v-model="form.licenseBeginDate" type="text"></el-input>
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="商户注册地址" :show-tips="true" tooltip="请依据营业执照/登记证书，填写注册地址，可输入关键字快速检索" prop="regAreaId">
          <normal-area ref="regAddrRef" :disabled-slef="propsCreateMode === 'detail'" :prov-id.sync="form.regProvId"
            :city-id.sync="form.regAreaId" :area-id.sync="form.regDistrictId" />
        </normal-form-item>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="16" :xl="16">
        <normal-form-item label="商户注册详细地址" prop="regDetail">
          <el-input v-model.trim="form.regDetail" type="text" placeholder="请输入商户注册详细地址" :maxlength="256" :minlength="4"
            show-word-limit :disabled="propsCreateMode === 'detail'" @blur="getQueryAreaInfoByAddress()" />
        </normal-form-item>
      </el-col>
      <el-col v-if="!$checkPermissionsAuthWithoutConfig" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="国家" prop="countryVal">
          <el-select v-model="countryVal">
            <el-option value="CN" label="中国">中国</el-option>
            <el-option value="OTHER" label="其它">其它</el-option>
          </el-select>
        </normal-form-item>
      </el-col>
      <!-- OCR没有结果必填 v-if="form.licensePicIdF07 && !form.operateScope"-->
      <el-col v-if="false" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="经营范围" prop="operateScope">
          <el-input v-model="form.operateScope" type="text" placeholder="请输入经营范围"
            :disabled="propsCreateMode === 'detail'" />
        </normal-form-item>
      </el-col>
      <!-- 资本放开 v-if="form.licensePicIdF07 && !form.regCap"-->
      <el-col v-show="false" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="注册资本(万元)" prop="regCap" :rules="regCapRules">
          <el-input v-model="form.regCap" type="text" placeholder="请输入注册资本" :disabled="propsCreateMode === 'detail'" />
        </normal-form-item>
      </el-col>
      <!-- v-if="form.licensePicIdF07 && !form.esDate" -->
      <el-col v-show="false" :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="date-picker-box">
        <normal-form-item label="成立时间" prop="esDate">
          <el-date-picker v-model="form.esDate" value-format="yyyyMMdd" type="date" placeholder="选择成立时间"
            :disabled="propsCreateMode === 'detail'" :picker-options="pickerOptions" />
        </normal-form-item>
      </el-col>
      <el-col v-if="isEdit" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
        <normal-form-item label="开户许可证核准号" prop="openLicenceNo">
          <el-input v-model="openLicenceNum" type="text" placeholder="请输入开户许可证核准号" />
        </normal-form-item>
      </el-col>
    </el-row>
    <!-- <div @click="validateForm">31331</div> -->
  </el-form>
</template>
<script>
// import SingleUpload from '@/components/SingleUpload';
import DatePicker from '@/components/Common/DatePicker';
import { queryCorpInfo } from '@/api/bffcustmng/realMe';
import { licenseTypeList, setDecimals } from '@/utils/licenseTypeComm';
import { queryAreaInfoByAddress, queryLicenseIdentify } from '@/api/bffcustmng/common'; //调用bff OCR识别
import { validateDetailAddrNew, validateLicenseCode, validateRegName } from '@/utils/validate.js';
import { endLoading, startLoading } from '@/utils/loading';
import merDefaultForm from '@/config/default-form/merchant';
// import { mapGetters } from 'vuex';
import { cloneDeep, throttle } from 'lodash-es';
import { replaceHalfToParentheses } from '@/utils/comm';

export default {
  name: 'LicenseConfig',
  components: {
    DatePicker,
  },
  props: {
    openLicenceNo: {
      type: String,
      default: '',
    },
    configData: {
      type: Object,
      default: () => ({}),
    },
    propsCreateMode: {
      type: String,
      default: 'create',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    propsAddressData: {
      type: Object,
      default: () => ({}),
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], regName: '', licenseCode: '', kycFlag: 'Y' }),
    },
    // 关联商户信息
    propsRelatedMerInfo: {
      type: Object,
      default: () => ({
        licenseInfo: {}, // 营业执照
        legalCertInfo: {}, // 法人信息
      }),
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data: function () {
    return {
      countryVal: 'CN',
      form: {
        ...merDefaultForm.entBaseInfo.licenseInfo,
        esDate: '',
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now() - 8.64e6; //如果没有后面的-8.64e6就是不可以选择今天的
        },
      },
      openLicenceNum: '',
      // 营业执照类型列表
      licenseTypeList,
      // 公司类型列表
      entTypeOptions: [
        { value: '1', label: '政府机构' },
        { value: '2', label: '国营企业' },
        { value: '3', label: '私营企业' },
        { value: '4', label: '外资企业' },
        { value: '5', label: '个体工商户' },
        { value: '7', label: '事业单位' },
        { value: '6', label: '其他' },
      ],
      formRule: {
        regName: [
          {
            required: true,
            message: '请输入商户注册名称',
            trigger: ['change', 'blur'],
          },
          {
            validator: validateRegName,
            trigger: ['change', 'blur'],
          },
        ],
        licenseCode: [
          {
            required: true,
            message: '请输入营业执照编号',
            trigger: ['change', 'blur'],
          },
          {
            validator: validateLicenseCode,
            trigger: ['change', 'blur'],
          },
        ],
        licenseType: [
          {
            required: true,
            message: '请选择营业执照类型',
            trigger: 'change',
          },
        ],
        legalCertBeginDate: [
          {
            type: 'string',
            required: true,
            message: '开始日期不能为空',
            trigger: 'change',
          },
        ],
        licenseBeginDate: [
          {
            type: 'string',
            required: true,
            message: '开始日期不能为空',
            trigger: 'change',
          },
        ],
        regDetail: [
          {
            required: true,
            message: '请输入商户注册详细地址',
            trigger: ['change', 'blur'],
          },
          {
            validator: (rule, value, callback) => {
              validateDetailAddrNew(rule, value, callback, '注册详细地址的长度不符合要求，必须为4-256个字符');
            },
            trigger: ['change', 'blur'],
          },
        ],
        regAreaId: [
          {
            required: true,
            message: '请选择地址',
            trigger: ['change', 'blur'],
          },
        ],
        operateScope: [
          {
            required: true,
            message: '请输入经营范围',
            trigger: ['change', 'blur'],
          },
        ],
        esDate: [
          {
            required: false,
            message: '请输入成立时间',
            trigger: ['change', 'blur'],
          },
        ],
      },
    };
  },
  computed: {
    // 退回、拒签申请单支持修改营业执照编号、商户注册名称
    checkDisabledState: function () {
      const { status } = this.$route.query;
      const statusBoolean = ['03', '08'].includes(status);
      return (this.propsCreateMode !== 'create' || this.isEdit) && !statusBoolean;
    },
    // 注册资本校验规则\非个体工商户必填
    regCapRules: function () {
      // const feeAmtReg = /^([0]|([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,4})))$/;
      return [
        {
          required: false,
          message: '请输入注册资本',
          trigger: 'blur',
        },
        // {
        //   pattern: feeAmtReg,
        //   message: '请输入数字，支持小数点后四位',
        //   trigger: 'blur',
        // },
      ];
    },
    // 材料免除判断1-企业证照类
    isMaterialExemp: function () {
      return !this.propsControlFlags?.materialExemptFlags?.includes('1');
    },
    // 非kyc老商户免除注册资本，成立时间,经营范围
    notKycFlagEditExemp: function () {
      const flag = !(this.propsControlFlags?.kycFlag !== 'Y' && this.isEdit);
      this.formRule.esDate[0].required = flag;
      this.formRule.operateScope[0].required = flag;
      return flag;
    },
    // ...mapGetters(['channel_huifu_id', 'mer_huifu_id']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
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
        // 处理之前带年月日的日期格式
        const { esDate, regCap } = this.form;
        //
        if (esDate) {
          this.form.esDate = this.formatDate(esDate, true);
        }

        // 处理注册资本老数据存在非两位小数
        if (regCap) {
          this.form.regCap = setDecimals(regCap);
        }
      },
      immediate: true,
    },
    'openLicenceNo': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        this.openLicenceNum = newValue;
      },
      immediate: true,
    },
    /**
     * 同步经营地址数据
     * @param {Object} newValue
     */
    'form.regAreaId': {
      // 监听传入数据
      handler: function () {
        const { regProvId, regAreaId } = this.form;
        this.propsAddressData.regProvId = regProvId;
        this.propsAddressData.regAreaId = regAreaId;
      },
      immediate: true,
    },
    'form.licenseCode': {
      /**
       * 监听营业执照编号调取材料免除接口
       * @param {Object} newValue
       */
      handler: function (newValue) {
        this.propsControlFlags.licenseCode = newValue;
        this.refreshData('licenseCode');
      },
      immediate: true,
    },
    'propsRelatedMerInfo.licenseInfo': {
      /**
       * 监听关联商户信息回填
       * @param {String} entType
       */
      handler(licenseInfo) {
        const { propsCreateMode, form } = this;
        // 详情查看，直接返回
        if (propsCreateMode === 'detail') return;

        // 存在值且不为空
        if (Object.keys(licenseInfo).length) {
          this.form = { ...form, ...licenseInfo };
          // 为空将所有字段置为空
        } else {
          for (const key in form) {
            this.form[key] = '';
          }
          this.$nextTick(() => {
            this.$refs.licenseRef.clearValidate();
          });
        }
      },
    },
    'form.regName': {
      /**
       * 同步商户注册名称,解决银行卡绑定时，银行账户类型为对公或对私非法人，银行账户名称未同步带出的问题
       * @param {Object} newValue
       */
      handler: function (newVal) {
        this.propsControlFlags.regName = newVal;
      },
      immediate: true,
    },
    'form.regDetail': {
      /**
       * 数据监听
       */
      handler: throttle(function () {
        this.getQueryAreaInfoByAddress();
      }, 800),
      immediate: true,
    },
  },
  methods: {
    //查询商户注册名称
    async selectedRegNameChange() {
      // 存在商户注册名称
      if (this.form.regName) {
        const res = await queryCorpInfo({
          corpName: this.form.regName,
        });
        // 没数据返回
        if (!res.data) {
          return;
        }
        const { creditCode, address, manageRange, registFund, manageBeginDate, manageEndDate } = res.data || {};
        this.openMessage();
        // 营业执照编号
        if (creditCode) {
          this.form.licenseCode = creditCode;
        }
        // 商户注册详细地址
        if (address) {
          this.form.regDetail = address;
          // 商户经营详细地址
          this.form.detailAddr = address;
        }
        // 证件有效期开始日期
        if (manageBeginDate) {
          this.form.licenseBeginDate = manageBeginDate;
        }
        // 证件有效期结束日期
        if (manageEndDate) {
          this.form.licenseEndDate = manageEndDate === '长期' ? '' : manageEndDate;
          // 证件有效期长期
          this.form.licenseValidityType = manageEndDate === '长期' ? 'Y' : 'N';
        }
        // 经营范围
        if (manageRange) {
          this.form.operateScope = manageRange;
        }
        // 注册资本
        if (registFund) {
          this.form.regCap = setDecimals(registFund);
        }
      }
    },

    /**
     * 营业执照上传成功回调
     * @param {resp} object 上传图片到jfile 后返回的结果
     * @param {file} file 二进制文件数据
     */
    // eslint-disable-next-line complexity, @fone/func-annotation
    async handelImgLicensePicCallback(resp, file) {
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
      try {
        const { data = {} } = await queryLicenseIdentify(formData);
        endLoading();
        const { entName, creditCode, address, openRange, esDate, operateScope, ocrSeqId, regCap } = data;
        const { regName, licenseCode } = this.form;
        const replaceEntName = replaceHalfToParentheses(entName);
        const replaceRegName = replaceHalfToParentheses(regName);
        // 识别到营业执照，且跟填写的不一致
        if (replaceEntName && creditCode && (replaceEntName !== replaceRegName || creditCode !== licenseCode)) {
          this.openMessage();
        }
        this.form.regName = replaceEntName || '';
        this.form.licenseCode = creditCode || '';
        this.form.regDetail = address || '';
        this.form.detailAddr = address || '';
        // 成立日期(开业日期)
        if (esDate) {
          const reg = /[\u4e00-\u9fa5]/;
          // 存在汉字
          if (esDate && reg.test(esDate)) {
            this.form.esDate = this.formatDate(esDate, true);
          }
        }
        // 经营范围
        this.form.operateScope = operateScope || '';
        // 注册资本
        this.form.regCap = setDecimals(regCap || '');
        // ocr 识别请求流水号
        this.form.licensePicOcrSeqId = ocrSeqId || '';

        // 存在open_range
        if (openRange) {
          const dateRangeArr = openRange.split('至');
          const begain = dateRangeArr[0];
          const end = dateRangeArr[1];
          // 存在开始结束日期
          if (dateRangeArr.length === 2) {
            this.form.licenseBeginDate = this.formatDate(begain) || '';
            // 识别到结束日期
            if (end) {
              const flags = ['长期', '不约定期限', '****'];
              // 以长期不约定期限结尾
              /* eslint-disable */
              if (flags.includes(end)) {
                this.form.licenseEndDate = '';
                this.form.licenseValidityType = 'Y';
              } else {
                this.form.licenseEndDate = this.formatDate(end);
                this.form.licenseValidityType = 'N';
              }
            }
          }
          // 证件有效期为空时默认长期
        } else {
          this.form.licenseBeginDate = esDate || '';
          this.form.licenseValidityType = 'Y';
        }
      } catch (e) {
        endLoading();
      }

      this.checkRegCapAndEsDate();
    },

    /**
     * 根据详细地址查询注册地省市区
     */
    getQueryAreaInfoByAddress() {
      const address = this.form.regDetail;
      //
      if (address) {
        queryAreaInfoByAddress({
          address,
        }).then(({ data }) => {
          const { resultList } = data || {};
          //
          if (resultList && resultList.length) {
            const regProvIdItem = resultList.find((v) => v.areaType === '0');
            const regAreaIdItem = resultList.find((v) => v.areaType === '1');
            const regDistrictIdItem = resultList.find((v) => v.areaType === '2');

            //
            if (regProvIdItem && regAreaIdItem && regDistrictIdItem) {
              this.form.regProvId = regProvIdItem.areaCode || '';
              this.form.regAreaId = regAreaIdItem.areaCode || '';
              this.form.regDistrictId = regDistrictIdItem.areaCode || '';
            }
          }
        });
      }
    },

    /**
     * 注册资本和成立时间，若OCR未识别或空，额外调用realme获取字段送服务端
     */
    async checkRegCapAndEsDate() {
      const { regCap = '', esDate = '', regName = '' } = this.form;
      // 判断ocr是否识别成功
      if (regCap === '' || esDate === '') {
        // 存在商户注册名称
        if (regName) {
          // 调用realme再次获取
          const res = await queryCorpInfo({
            corpName: regName,
          });
          // 没数据返回
          if (!res.data) {
            return;
          }
          const { registFund, manageBeginDate } = res.data || {};
          // 注册资本
          if (regCap === '' && registFund) {
            this.form.regCap = setDecimals(registFund || '');
          }

          // 成立时间
          if (esDate === '' && manageBeginDate) {
            const reg = /[\u4e00-\u9fa5]/;
            // 存在汉字
            if (reg.test(manageBeginDate)) {
              this.form.esDate = this.formatDate(manageBeginDate, true);
            } else {
              this.form.esDate = this.formatDate(manageBeginDate, true);
            }
          }
        }
      }
    },

    /**
     * 页面信息确认提示
     * 营业执照信息
     */
    openMessage() {
      const msg = '根据当前选择的商户注册名称营业执照信息识别成功';
      this.$message({
        message: `${msg}，若信息不正确可进行调整`,
        type: 'success',
      });
    },

    /**
     * 中文年月日日期转换
     * @param {dateStr} string 传入的日期字符串，例如：2015年08月28日
     * @param {Boolean} formatCheck 是否校验格式 YYYYMMDD
     * @param {Date|null} result 格式化过的字符串
     */
    formatDate(oldDateStr, formatCheck) {
      let returnStr = '';
      // 为空
      if (!oldDateStr) {
        return '';
      }
      const reg = /[\u4e00-\u9fa5]/;
      let dateStr = oldDateStr;
      // 如果有日期六位补零
      if (dateStr.includes('年')) {
        const yearIndex = dateStr.indexOf('年');
        const monthIndex = dateStr.indexOf('月');
        const dayIndex = dateStr.indexOf('日');
        const year = dateStr.substring(0, yearIndex);
        let month = dateStr.substring(yearIndex + 1, monthIndex);
        // 个位补零
        if (month.length < 2) {
          month = '0' + month;
        }

        let day = dateStr.substring(monthIndex + 1, dayIndex);
        // 个位补零
        if (day.length < 2) {
          day = '0' + day;
        }
        const date = year + month + day;
        const isHasChenese = reg.test(date);
        // 存在其他汉字
        if (isHasChenese) {
          return '';
        }
        returnStr = date;
        // /或者-
      } else if (dateStr.includes('/') || dateStr.includes('-')) {
        const splitStr = dateStr.includes('/') ? '/' : '-';
        dateStr = dateStr.replace(/[\u4e00-\u9fa5]/g, '');
        let dateArray = dateStr.split(splitStr);
        dateArray = dateArray.map((item, index) => {
          // 补零
          if (index > 0 && item < 10) {
            return '0' + item;
          }
          return item;
        });
        returnStr = dateArray.join('');
        // 存在其他汉字
      } else if (reg.test(dateStr)) {
        return '';
      }
      let returnDateStr = returnStr;
      // 校验成立日期格式， YYYYMMDD
      if (formatCheck) {
        //  8位长度
        if (returnStr.length !== 8) {
          returnDateStr = '';
        }
      }

      // 如果日期全是0则返回空
      if (returnDateStr && parseInt(returnDateStr) === 0) {
        returnDateStr = '';
      }

      return returnDateStr;
    },
    /**
     * 是否长期切换
     * @param {string} value Y/N
     */
    licenseValidityTypeChange(value) {
      // 长期的时候结束时间为空，否则接口报错
      if (value === 'Y') {
        this.form.licenseEndDate = '';
      }
    },
    // 表单校验
    validateForm() {
      let licenseRefRes = false;
      const licenseDateRangeRefRes = this.$refs.licenseDateRangeRef.validateForm();
      const regAddrRefRes = this.$refs.regAddrRef.validateForm();
      this.$refs.licenseRef.validate((valid) => {
        licenseRefRes = valid;
      });
      return licenseDateRangeRefRes && regAddrRefRes && licenseRefRes;
    },
    // 获取表单数据
    getFormData() {
      const tmpData = cloneDeep(this.form);
      tmpData.regName = replaceHalfToParentheses(this.form.regName);
      return { licenseInfo: { ...tmpData }, openLicenceNo: this.openLicenceNum };
    },
    refreshData(key) {
      if (key === 'licenseCode') {
        const reg = new RegExp('^[0-9A-Z]{10,18}$');
        // 判断营业执照格式是否正确
        if (reg.test(this.form.licenseCode) && this.form.licenseCode !== '') {
          // 更新营业执照信息
          if (this.$listeners['refreshLicenseInfo']) {
            this.$emit('refreshLicenseInfo', this.form);
          }
        }
      } else {
        // 更新营业执照信息
        // 判断父组件是否传入方法
        if (this.$listeners['refreshLicenseInfo']) {
          this.$emit('refreshLicenseInfo', this.form);
        }
      }
    },
  },
};
</script>
<style scoped lang="scss">
.normal-upload {
  margin-top: -10px;
}

::v-deep {
  .date-picker-box {
    .dateRageFormRef .el-form-item {
      margin-bottom: 0 !important;
    }

    .el-form .el-form-item .el-form-item__content .el-input__inner,
    .el-select,
    .el-date-editor.el-input {
      width: 100%;
    }
  }

  .el-form-item__label {
    width: 100% !important;
  }
}
</style>
