<template>
  <common-card header="银行卡绑定">
    <el-form
      ref="cardInfoConfigRef"
      :rules="cardInfoConfigRules"
      :model="form"
      label-position="top"
      :disabled="disabled"
      class="cardInfoConfigForm"
    >
      <el-row>
        <el-col v-if="showFileUpload" :xs="24" :sm="24" :md="8" :lg="24" :xl="24">
          <normal-form-item
            v-if="form.cardType === '0'"
            label="对公账户证明材料"
            class="file-wrapper"
            :rules="{
              required: isMaterialExempAcctType,
              message: '请上传对公账户证明材料',
              trigger: ['change', 'blur'],
            }"
            prop="openLicenceF08"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.openLicenceF08"
              :disabled="isStaticId || uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.openLicenceF08" />
          </normal-form-item>
          <normal-form-item
            v-if="notSameName()"
            label="非同名结算证明材料"
            class="file-wrapper"
            :rules="{
              required: isMaterialExempAcctType,
              message: '请上传非同名结算证明材料',
              trigger: ['change', 'blur'],
            }"
            prop="noneSameNameSettlementF516"
            tooltip="支持文件上传，最大支持10M。"
          >
            <div slot="tooltip">
              <div class="tooltip-item">
                请提供非同名结算证明材料。示例：<br />
                ①总公司与子公司或分支机构关系，提供股权证明如工商截图；<br />
                ②连锁品牌与直营门店关系，提供关系证明；<br />
                ③监管要求，提供监管文件。<br />
                其他情形请提供相应的证明材料
              </div>
            </div>
            <normal-upload
              v-model="form.noneSameNameSettlementF516"
              :disabled="isStaticId || uploadDisabled"
              type="doc"
            />
            <el-input v-show="false" v-model="form.noneSameNameSettlementF516" />
          </normal-form-item>
          <normal-form-item
            v-if="form.cardType === '0'"
            label="对公账户其它材料"
            class="file-wrapper"
            :rules="{ required: false, message: '请上传对公账户其它材料', trigger: 'change' }"
            prop="corporateAcctPicIdF12"
            tooltip="支持文件上传，最大支持10M。"
          >
            <normal-upload v-model="form.corporateAcctPicIdF12" type="doc" :disabled="uploadDisabled" />
            <el-input v-show="false" v-model="form.corporateAcctPicIdF12" />
          </normal-form-item>
          <normal-form-item
            v-if="form.cardType === '1' || form.cardType === '2'"
            label="银行卡卡号面"
            class="file-wrapper"
            :rules="{ required: isMaterialExempAcctType, message: '请上传银行卡卡号面', trigger: 'change' }"
            prop="bankcardFrontPicIdF13"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.bankcardFrontPicIdF13"
              :bg-img="require('@/assets/ico/default-bank-front.svg')"
              :on-success="(r, f) => handelBankCardOCR(r, f)"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.bankcardFrontPicIdF13" />
          </normal-form-item>
          <!--          v-if="false || form.cardType === '1' || form.cardType === '2'"-->
          <normal-form-item
            v-if="false"
            label="银行卡反面"
            class="file-wrapper"
            :rules="{ required: isMaterialExempAcctType, message: '请上传银行卡反面', trigger: 'change' }"
            prop="bankcardBackPicIdF14"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.bankcardBackPicIdF14"
              :bg-img="require('@/assets/ico/default-bank-back.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.bankcardBackPicIdF14" />
          </normal-form-item>
          <!-- <normal-form-item
          v-if="(form.cardType === '1' || form.cardType === '2') && needFileF15"
          label="委托授权书"
          class="file-wrapper"
          :rules="{ required: isMaterialExemp, message: '请上传委托授权书', trigger: 'change' }"
          prop="proxyFileIdF15"
        >
          <normal-upload
            v-model="form.proxyFileIdF15"
            :background-url="$URL_OSS_CONFIG.OTHER_DOC"
            type="doc"
          ></normal-upload>
        </normal-form-item> -->
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '00'"
            label="持卡人身份证人像面"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人身份证人像面', trigger: 'change' }"
            prop="certAvatarPicIdF55"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certAvatarPicIdF55"
              :bg-img="require('@/assets/ico/default-idcard-front.svg')"
              :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'front')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certAvatarPicIdF55" />
          </normal-form-item>
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '00'"
            label="持卡人身份证国徽面"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人身份证国徽面', trigger: 'change' }"
            prop="certNationalEmblemPicIdF56"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certNationalEmblemPicIdF56"
              :bg-img="require('@/assets/ico/default-idcard-back.svg')"
              :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'back')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certNationalEmblemPicIdF56" />
          </normal-form-item>
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '01'"
            label="持卡人护照人像面"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人护照人像面', trigger: 'change' }"
            prop="certPassportPicIdF100"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certPassportPicIdF100"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certPassportPicIdF100" />
          </normal-form-item>
          <!-- F513 -->
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '13'"
            label="持卡人外国人居留证"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人外国人居留证', trigger: 'change' }"
            prop="certPicIdF513"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certPicIdF513"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certPicIdF513" />
          </normal-form-item>
          <!-- F101 -->
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '14'"
            label="持卡人台胞证"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人台胞证', trigger: 'change' }"
            prop="certHmtPassportPicIdF101"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certHmtPassportPicIdF101"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certHmtPassportPicIdF101" />
          </normal-form-item>
          <!-- F514 -->
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '04'"
            label="持卡人回乡证"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人回乡证', trigger: 'change' }"
            prop="certHmtPassportPicIdF101"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certHmtPassportPicIdF101"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certHmtPassportPicIdF101" />
          </normal-form-item>
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '15'"
            label="持卡人港澳台居住证"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡港澳台居住证', trigger: 'change' }"
            prop="certPicIdF514"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certPicIdF514"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certPicIdF514" />
          </normal-form-item>
          <normal-form-item
            v-if="form.cardType === '2' && form.certType === '07'"
            label="持卡人其它证件"
            class="file-wrapper"
            :rules="{ required: isMaterialExemp, message: '请上传持卡人其它证件', trigger: 'change' }"
            prop="certOtherPicIdF102"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
          >
            <normal-upload
              v-model="form.certOtherPicIdF102"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            ></normal-upload>
            <el-input v-show="false" v-model="form.certOtherPicIdF102" />
          </normal-form-item>
        </el-col>
      </el-row>
      <!--      <div v-if="notSameName()" class="not-same-txt">-->
      <!--        当前银行账户名称与企业注册名称不一致，视为对公非同名卡，新增对公非同名卡，原已有银行卡都将失效，请谨慎操作！-->
      <!--      </div>-->
      <el-row :gutter="24">
        <el-col v-if="!cardTypeDisabled" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="银行账户类型" prop="cardType">
            <el-select
              v-model="form.cardType"
              placeholder="请选择银行账户类型"
              :disabled="isStaticId || cardTypeDisabled"
              @change="clearCardNameValidate"
            >
              <el-option v-if="allowCardType.includes('0')" label="对公" value="0"></el-option>
              <el-option v-if="allowCardType.includes('1')" label="对私法人" value="1"></el-option>
              <el-option v-if="allowCardType.includes('2')" label="对私非法人" value="2"></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
        <!-- 暂时放开给测试用  :disabled="cardNameDisabled"-->
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="银行账户名称" prop="cardName">
            <el-input
              v-model="form.cardName"
              placeholder="请输入银行账户名称"
              :maxlength="64"
              show-word-limit
              :disabled="isStaticId || cardNameDisabled"
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="银行账户号" prop="cardNo">
            <el-input
              v-model.trim="form.cardNo"
              placeholder="请输入银行账户号"
              :maxlength="32"
              :disabled="isStaticId"
              show-word-limit
              oninput="value=value.replace(/[\s]/g, '')"
              @blur="getBankName($event, form.cardNo)"
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="银行开户地区" prop="areaData">
            <!--            <el-cascader-->
            <!--              :key="areaKey"-->
            <!--              v-model="form.areaData"-->
            <!--              :props="areaProps"-->
            <!--              :disabled="isStaticId"-->
            <!--              filterable-->
            <!--              placeholder="请选择开户行省市"-->
            <!--              @change="cascaderChange"-->
            <!--            />-->
            <normal-area
              ref="bankAreaRef"
              :disabled-slef="isStaticId"
              :prov-id.sync="form.provId"
              :city-id.sync="form.areaId"
              placeholder="请选择开户行省市"
              area-data-level="2"
              @customCascaderChange="cascaderChange"
            />
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="银行名称" prop="bankCode" :required="true">
            <el-select
              v-model="form.bankCode"
              placeholder="请选择/搜索开户行"
              filterable
              :disabled="isStaticId"
              @change="selectBank"
            >
              <el-option v-for="item in bankList" :key="item.value" :label="item.bankName" :value="item.bankCode" />
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col v-if="showBranchCode" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="支行" prop="branchCode">
            <el-select
              v-model="form.branchCode"
              :loading="branchListLoading"
              :disabled="isStaticId"
              placeholder="请选择开户支行"
              filterable
              @change="selectBranch"
            >
              <el-option
                v-for="(branchInf, index) in branchList"
                :key="index"
                :label="branchInf.branchName"
                :value="branchInf.branchCode"
              />
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.cardType !== '0'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="结算人手机号" prop="mp">
            <!-- <span slot="tooltip" class="licence-tooltip">
              当注册地址或经营地址为如下地区时此字段为必填；涉及地区：浙江,<br />海南,重庆,河南,江苏,宁波市,黑龙江,吉林,湖南,贵州,陕西,湖北。
            </span> -->
            <el-input
              v-model.trim="form.mp"
              placeholder="请输入结算人手机号"
              :maxlength="11"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.cardType === '0'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="开户许可证核准号">
            <div slot="tooltip" class="licence-tooltip">
              <!--              <span>-->
              <!--                当注册地址或经营地址为如下地区时此字段为必填；涉及地区：浙江,海南,重庆,河南,江苏,宁波市,黑龙江,吉林,湖南,贵州,陕西,湖北。-->
              <!--              </span>-->
              <img src="https://cloudpnrcdn.oss-cn-shanghai.aliyuncs.com/opps/dashboard_sdk/license-demo.jpg" alt="" />
            </div>
            <el-input
              v-model="form.openLicenceNo"
              type="text"
              placeholder="请输入开户许可证核准号"
              :maxlength="30"
              :disabled="isStaticId"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.cardType === '2'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="持卡人证件类型" prop="certType">
            <el-select v-model="form.certType" placeholder="请选择持卡人证件类型">
              <el-option label="身份证" value="00"></el-option>
              <el-option label="外国人居留证" value="13"></el-option>
              <el-option label="台胞证" value="14"></el-option>
              <el-option label="回乡证" value="04"></el-option>
              <el-option label="港澳台居住证" value="15"></el-option>
              <el-option label="其他" value="07"></el-option>
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.cardType === '2' && form.certType === '13'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="持卡人国籍" prop="certNation">
            <el-select v-model="form.certNation" filterable placeholder="请选择持卡人国籍">
              <el-option
                v-for="item in countryInfoList"
                :key="item.countryCode"
                :label="item.shortName"
                :value="item.countryCode"
              />
            </el-select>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.cardType === '2'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="持卡人证件号码" prop="certNo">
            <el-input
              v-model="form.certNo"
              placeholder="请输入持卡人证件号码"
              :maxlength="20"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.cardType === '2'" :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
          <normal-form-item label="持卡人证件有效期" prop="certBeginDate" :required="dateCheckFlag" label-width="100%">
            <el-checkbox slot="labelEnd" v-model="form.certValidityType" true-label="Y" false-label="N"
              >长期
            </el-checkbox>
            <date-picker
              ref="bindcardDateRangeRef"
              :required-flag="dateCheckFlag"
              :begin-date.sync="form.certBeginDate"
              :end-date.sync="form.certEndDate"
              :expired-flag="form.certValidityType === 'Y'"
              :disabled="disabled"
              :validate-expired="true"
              :expired-tip="'持卡人证件有效期已过期'"
            ></date-picker>
          </normal-form-item>
        </el-col>
      </el-row>
    </el-form>
  </common-card>
</template>

<script>
// import { mapGetters } from 'vuex';
import {
  bankCardIdentify,
  idCardIdentify,
  queryAreaList,
  queryBankCardIdentify,
  queryBankList,
  queryBranchList,
  queryCardBinInfo,
  queryIdCardIdentify,
} from '@/api/bffcustmng/common';
import { validateBankAddrSelect, validateBankcardNo, validateMpNew } from '@/utils/validate.js';
import DatePicker from '@/components/Common/DatePicker';
import moment from 'moment';
import CommonCard from '@/components/CommonCard.vue';
import merDefaultForm from '@/config/default-form/merchant';
import { notEmpty, replaceHalfToParentheses } from '@/utils/comm';
import { cloneDeep, defaultsDeep } from 'lodash-es';

export default {
  name: 'CardInfoConfig',
  components: {
    DatePicker,
    CommonCard,
  },
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    custType: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    exitFlag: {
      type: String,
      default: 'N',
    },
    propsControlFlags: {
      type: Object,
      default: () => ({
        materialExemptFlags: [],
        cardType: '',
        regName: '',
        legalName: '',
        legalPhone: '',
        name: '',
        certNo: '',
        mobileNo: '',
      }),
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      areaKey: 'normal',
      openLicenceNoRequired: true,
      loading: null,
      form: {
        ...merDefaultForm.cardInfo,
        areaData: [],
      },
      bankList: [],
      branchList: [],
      initBankList: [],
      cardTypeDisabled: false,
      needFileF15: true,
      cardNameDisabled: false,
      branchListLoading: false,
      dateCheckFlag: false,
      areaProps: {
        lazy: true,
        lazyLoad(node, callBack) {
          const { level } = node;
          const params = { areaType: String(level) };
          // eslint-disable-next-line @fone/if-annotation
          if (level === 1) {
            params.parentCode = node.value;
          }
          setTimeout(async () => {
            const response = await queryAreaList(params);
            const resultList = response.data || [];
            const result = resultList.map(({ areaName: label, areaCode: value }) => {
              return { label, value, leaf: level >= 1 ? true : false };
            });
            callBack(result);
          }, 100);
        },
      },
      cardInfoConfigRules: {
        cardType: [{ required: true, message: '请选择账户类型', trigger: 'change' }],
        cardName: [
          { required: true, message: '请输入账户名称', trigger: ['change', 'blur'] },
          { validator: this.notSameName, trigger: ['change', 'blur'] },
        ],
        cardNo: [
          { required: true, message: '请输入银行账户号', trigger: ['change', 'blur'] },
          { validator: validateBankcardNo, trigger: ['change', 'blur'] },
        ],
        certNo: [
          { required: true, message: '请输入持卡人证件号码', trigger: 'blur' },
          { validator: this.validateSpecialCertNo, trigger: ['change', 'blur'] },
        ],
        certBeginDate: [{ required: true, message: '开始日期不能为空', trigger: 'change' }],
        areaData: [
          { required: true, message: '请输入持卡人证件号码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              // 非空数据
              if (notEmpty(value)) {
                validateBankAddrSelect(rule, value, callback);
              } else {
                callback();
              }
            },
            trigger: 'blur',
          },
        ],
        bankCode: [{ required: true, message: '请选择银行', trigger: 'change' }],
        branchCode: [{ required: true, message: '请输入支行联行号', trigger: ['change', 'blur'] }],
        // 银行卡绑定手机号
        mp: [
          {
            validator: (rule, value, callback) => {
              // 非空数据
              if (notEmpty(value)) {
                validateMpNew(rule, value, callback, '结算人手机号码不符合要求');
              } else {
                callback();
              }
            },
            trigger: 'blur',
          },
        ],
        // 开户许可证核准号
        openLicenceNo: [],
      },
      allowCardType: ['0', '1', '2'],
      isStaticId: false,
      notSameNameCard: false,
    };
  },

  computed: {
    // ...mapGetters(['countryInfoList']),
    countryInfoList() {
      return this.$hfStore.getters.countryInfoList;
    },
    // 判断特约商户是否需要展示非对公的结算方式，公司类型为5-个体工商户不做判断
    showExitAreaCardType() {
      // 企业商户/退出/
      if (this.custType === '1' && this.exitFlag === 'Y' && this.baseInfo.entBaseInfo?.businessInfo?.entType !== '5') {
        return false;
      }
      return true;
    },
    // 是否展示文件
    showFileUpload() {
      return (
        this.form.cardType === '0' || this.form.cardType === '1' || (this.form.cardType === '2' && this.form.certType)
      );
    },
    // 是否展示支行
    showBranchCode() {
      return this.form?.cardType === '0';
    },
    // 开户许可证核准号规则
    openLicenceNoRule() {
      // 是否必须
      return [{ required: this.openLicenceNoRequired, message: '请输入开户许可证核准号', trigger: ['change', 'blur'] }];
    },
    // 材料免除判断4-结算人身份证件类
    isMaterialExemp: function () {
      return !this.propsControlFlags.materialExemptFlags.includes('4');
    },
    // 材料免除判断4-结算人身份证件类
    isMaterialExempAcctType: function () {
      return !this.propsControlFlags.materialExemptFlags.includes('3');
    },
    // 审核中和 待签约状态下上传组件不可使用
    uploadDisabled: function () {
      return this.$route.query.status && ['02', '04'].includes(this.$route.query.status);
    },
  },
  watch: {
    'configData': {
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 监听值存在
        if (newValue) {
          const { provId = '', areaId = '' } = newValue;
          const areaData = [provId, areaId];
          //如果有省市信息，刷新areaKey重新渲染,触发级联选择器的lazyLoad
          if (provId) {
            this.areaKey = 'areaKey' + provId;
          }
          this.form = { ...this.form, ...newValue, areaData };
          //企业商户
          if (this.custType === '1' && !newValue?.cardType) {
            this.form.cardType = '0';
            // 个人
          } else if (this.custType === '2') {
            // 无值或对公
            if (!newValue?.cardType || newValue?.cardType === '0') {
              this.form.cardType = '1';
            }
          }

          // 预设商户且为头道汤渠道商写死一个银行卡信息
          if (this.isStaticId) {
            const staticData = {
              openLicenceF08: 'c68fec90-883d-3b78-b04b-a439944a9bd9', // 开户许可证
              noneSameNameSettlementF516: 'fcd9d148-a154-34ee-9971-e6f878d260be', // 非同名结算证明材料
              cardType: '0',
              cardName: '电商管家平台交易资金',
              // eslint-disable-next-line @fone/no-hc-serial-number
              cardNo: '7391110126501001301',
              areaData: ['410000', '410100'],
              provId: '410000',
              areaId: '410100',
              bankCode: '03020000',
              branchCode: '302491039110',
              openLicenceNo: '91440101MA59LHKF5C',
            };
            this.form = defaultsDeep(staticData, this.form);
            this.areaKey = 'areaKey410000';
          }
        }
      },
      immediate: true,
      deep: true,
    },
    'baseInfo': {
      /**
       * 基本信息-商户类型 公司类型判断银行账户类型显示
       * @param {*} value
       * @return {*}
       */
      handler(value) {
        // 存在数据
        if (value) {
          const { entBaseInfo = {}, indvBaseInfo = {}, custType } = value || {};
          // 企业商户
          if (custType === '1') {
            this.allowCardType = ['0', '1', '2'];
            const { entType } = entBaseInfo?.businessInfo;
            // 个体工商户 开户核准号非必填
            if (entType === '5') {
              this.openLicenceNoRequired = false;
            }
            // 业主委员会只能选对公账户 灵工商户只能选择对公
            if (entType === '9' || entBaseInfo?.roleType) {
              this.allowCardType = ['0'];
              this.form.cardType = '0';
            }

            // 对公
            if (this.form.cardType === '0' && !this.notSameNameCard && entBaseInfo?.licenseInfo?.regName) {
              this.form.cardName = entBaseInfo?.licenseInfo?.regName;
              // 对私法人
            } else if (this.form.cardType === '1' && entBaseInfo?.legalCertInfo?.legalName) {
              this.form.cardName = entBaseInfo?.legalCertInfo?.legalName;
            }
          } else {
            this.allowCardType = ['1'];
            this.form.cardType = '1';
            this.form.cardName = indvBaseInfo?.name || '';
            this.cardNameDisabled = true;
          }
          this.$emit('changeCardType', this.form.cardType);
          // 预设商户企业类型,对公，且为头道汤渠道商写死一个银行卡信息
          if (value.__onlyLegalFlag__ === 'Y') {
            this.isStaticId = true;
          }
        }
      },
      deep: true,
    },
    'form.areaData': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        this.getBranchList();
      },
      deep: true,
    },
    'exitFlag': {
      // eslint-disable-next-line @fone/func-annotation
      handler(newValue) {
        this.exitFlag = newValue;
      },
      immediate: true,
    },
    'form.bankCode': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        // 银行所在地区有值时再获取支行列表
        if (this.form.areaData.length === 2 && this.form.areaData[0] && this.form.areaData[1]) {
          this.getBranchList();
        }
      },
    },
    'form.cardType': {
      // eslint-disable-next-line @fone/func-annotation,complexity
      handler(newValue) {
        this.checkRequiredInfo(newValue);
        this.cardNameDisabled = false;
        this.propsControlFlags.cardType = newValue;
        const { regName, legalName, legalPhone, name, mobileNo } = this.propsControlFlags;
        const { cardName } = this.configData;
        // 结算类型对公，银行账户名称为实体公司名称，可修改
        if (newValue === '0') {
          // 预设商户且为头道汤渠道商写死一个银行卡信息
          if (!this.isStaticId) {
            // 判断是否保存了银行账户名称
            if (this.configData?.cardType && this.configData.cardType !== '0') {
              this.form.cardName = regName || this.baseInfo.entBaseInfo?.licenseInfo?.regName;
            } else {
              this.form.cardName = cardName || regName || this.baseInfo.entBaseInfo?.licenseInfo?.regName;
            }
          }
          this.form.mp = mobileNo || this.baseInfo.entBaseInfo?.legalCertInfo?.legalPhone; //d
          // 结算类型为对私法人，银行账户名称不可修改，为法人姓名或小微商户名称
        } else if (newValue === '1') {
          // && this.baseInfo.entBaseInfo?.legalCertInfo?.legalName
          // 商户为企业且存在法人姓名
          if (this.custType === '1') {
            // 预设商户且为头道汤渠道商写死一个银行卡信息
            if (!this.isStaticId) {
              this.form.cardName = legalName || this.baseInfo.entBaseInfo?.legalCertInfo?.legalName;
            }
            this.form.mp = legalPhone || this.baseInfo.entBaseInfo?.legalCertInfo?.legalPhone;
            this.cardNameDisabled = this.form.cardName ? true : false;
            // 商户为个人且存在姓名
          } else if (this.custType === '2') {
            // 预设商户且为头道汤渠道商写死一个银行卡信息
            if (!this.isStaticId) {
              this.form.cardName = name || this.baseInfo.indvBaseInfo?.name;
            }
            this.form.mp = mobileNo || this.baseInfo.indvBaseInfo?.mobileNo;
            this.cardNameDisabled = true;
          }
        }
        //对私非法人
        else if (newValue === '2') {
          // 如果源数据银行账户类型与当前选择不一致，清空数据
          if (newValue !== this.configData?.cardType) {
            // 预设商户且为头道汤渠道商写死一个银行卡信息
            if (!this.isStaticId) {
              this.form.cardName = '';
            }
            this.form.mp = '';
          } else {
            // 预设商户且为头道汤渠道商写死一个银行卡信息
            if (!this.isStaticId) {
              this.form.cardName = this.configData?.cardName;
            }
            this.form.mp = this.configData?.mp;
          }
        }
        this.$emit('changeCardType', newValue);
      },
    },
    'propsControlFlags.regName': {
      // eslint-disable-next-line @fone/func-annotation
      handler(newValue) {
        const { cardType } = this.form;
        // 结算类型对公，银行账户名称为实体公司名称，可修改
        if (cardType === '0' && newValue) {
          // 预设商户且为头道汤渠道商写死一个银行卡信息
          if (!this.isStaticId) {
            this.form.cardName = this.configData?.cardName || newValue;
          }
        }
      },
    },
    'propsControlFlags.legalName': {
      // eslint-disable-next-line @fone/func-annotation
      handler(newValue) {
        const { cardType } = this.form;
        // 商户为企业且存在法人姓名
        if (cardType === '1' && newValue && this.custType === '1') {
          // 预设商户且为头道汤渠道商写死一个银行卡信息
          if (!this.isStaticId) {
            this.form.cardName = this.configData?.cardName || newValue;
          }
        }
      },
    },
    'propsControlFlags.legalPhone': {
      // eslint-disable-next-line @fone/func-annotation
      handler(newValue) {
        const { cardType } = this.form;
        // 商户为企业且存在法人手机号
        if (cardType === '1' && newValue && this.custType === '1') {
          this.form.mp = newValue;
        }
      },
    },
    'propsControlFlags.name': {
      // eslint-disable-next-line @fone/func-annotation
      handler(newValue) {
        const { cardType } = this.form;
        //结算类型为对私法人，商户类型为小微商户，为小微商户名称
        if (cardType === '1' && newValue && this.custType === '2') {
          // 预设商户且为头道汤渠道商写死一个银行卡信息
          if (!this.isStaticId) {
            this.form.cardName = this.configData?.cardName || newValue;
          }
        }
      },
    },
    'propsControlFlags.certNo': {
      // eslint-disable-next-line @fone/func-annotation
      handler() {
        //法人证件号码修改时，校验持卡人证件号
        this.$refs.cardInfoConfigRef.validateField('certNo');
      },
    },
    'propsControlFlags.mobileNo': {
      // eslint-disable-next-line @fone/func-annotation
      handler(newValue) {
        const { cardType } = this.form;
        //结算类型为对私法人，商户类型为小微商户，为小微商户手机号
        if (cardType === '1' && newValue && this.custType === '2') {
          this.form.mp = newValue;
        }
      },
    },
  },
  mounted() {
    this.getBankList();
    // 检查银行卡绑定的必填项 解决草稿进来时候默认值为true的问题
    this.checkRequiredInfo();
    // 缓存数据是否存在
    if (!this.countryInfoList) {
      // this.$hfStore.dispatch('areaInfo/getCountryInfoList');
      this.$hfStore.dispatch('areaInfo/getCountryInfoList');

    }
  },
  methods: {
    /**
     * 对公结算银行账户名称和商户注册名称不一致，需要上传非同名结算证明材料
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @return {*}
     */
    notSameName(rule, value, callback) {
      let status = false;
      //  对公
      if (this.form.cardType === '0') {
        const { entBaseInfo } = this.baseInfo;
        const { licenseInfo } = entBaseInfo || {};
        // 验证银行账户名和商户注册名相同
        if (this.form?.cardName !== licenseInfo?.regName) {
          status = true;
        }
      }
      //
      if (callback) {
        callback();
      }

      this.notSameNameCard = status;
      return status;
    },
    /**
     * @description: 校验结算人身份证号
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @return {*}
     */
    validateSpecialCertNo(rule, value, callback) {
      const trimmedValue = String(value).trim();
      const reg = /^[0-9A-Za-z/-_*]{6,20}$/;
      const { entBaseInfo, custType } = this.baseInfo;
      // 如果传入的值为空，则直接调用回调函数，用于跳过该项检验
      if (!trimmedValue) {
        callback();
        return;
      }
      // 检验是否符合格式要求
      if (!reg.test(trimmedValue)) {
        callback(new Error('证件号码格式不正确'));
        return;
      }
      let legalCertNo = entBaseInfo.legalCertInfo.legalCertNo || '';
      // 如果propsControlFlags中certNo有值，表示商户更改了法人证件号
      if (this.propsControlFlags.certNo) {
        legalCertNo = this.propsControlFlags.certNo;
      }
      // 准入时企业商户，选择非法人对私结算时，结算人证件与法人证件不能相同
      if (custType === '1' && this.form.cardType === '2' && legalCertNo === trimmedValue) {
        callback(new Error('结算人证件与法人证件不能相同'));
      }
      callback();
    },

    /**
     * @description: 根据卡bin获取银行卡信息
     * @param {*} event
     * @param {*} val
     * @return {*}
     */
    async getBankName(event, val) {
      //对公不校验
      if (val && this.form.cardType !== '0') {
        const resp = await queryCardBinInfo({ cardNo: val });
        const { data, resp_code } = resp;
        // 银行卡号格式不正确
        if (resp_code === 'F01005' || resp_code === 'F03005') {
          this.$set(this.form, 'bankCode', '');
          this.$set(this.form, 'bankName', '');
          this.$message({
            type: 'error',
            message: '银行卡号格式不正确',
          });
        } else {
          this.$set(this.form, 'bankCode', data.bankCode);
          this.$set(this.form, 'bankName', data.bankName.split('\n')[0]);
        }
      }
    },
    /**
     * 检查必填信息
     * @param {String} newValue
     */
    checkRequiredInfo() {
      // 退出地区
      if (this.exitFlag === 'Y') {
        // 退出地区，结算方式对公 公司类型非5-个体工商户 开户许可证核准号必填
        this.openLicenceNoRequired =
          this.form.cardType === '0' && this.baseInfo.entBaseInfo?.businessInfo?.entType !== '5';
      }
      this.$refs.cardInfoConfigRef.clearValidate(['mp', 'openLicenceNo', 'areaData']);

      // 企业对公，银行开户地区必填
      // if (newValue) {
      //   // 企业
      //   if (this.custType === '1') {
      //     // 非对公
      //     this.cardInfoConfigRules.areaData[0].required = newValue === '0';
      //   } else {
      //     this.cardInfoConfigRules.areaData[0].required = false;
      //   }
      // }
    },

    // 获取银行列表
    async getBankList() {
      const response = await queryBankList({});
      // this.bankList = response.data || [];
      this.initBankList = response.data || [];
      // 判断是否有银行数据
      if (this.initBankList?.length) {
        // 先取前10条
        this.bankList = this.initBankList.slice(0, 10);
        this.$nextTick(() => {
          this.getSplitBankList();
        });
      }
    },
    // 加载银行数据
    getSplitBankList() {
      const owner = this;
      const initBankListLen = owner.initBankList.length;
      let starIndex = 10;
      this.bankList = owner.initBankList.slice(0, 10);

      // 定时分批处理
      function batchList() {
        const endIndex = starIndex + 800;
        const tmpList = owner.initBankList.slice(starIndex, endIndex);
        owner.bankList = owner.bankList.concat(tmpList);
        // 取值完成
        if (endIndex < initBankListLen) {
          starIndex = endIndex;
          setTimeout(() => {
            batchList();
          }, 800);
        }
      }

      batchList();
    },
    // 银行卡OCR信息替换提示
    openMessage() {
      this.$message({
        message: '图片识别成功，若信息不正确可进行调整',
        type: 'success',
      });
    },
    /**
     * 银行开户地区
     * @params {Array} val 省市
     */
    cascaderChange(val) {
      this.form.areaData = val;
      this.branchList = [];
      this.form.provId = val[0];
      this.form.areaId = val[1];
      this.form.branchName = '';
      this.form.branchCode = '';
    },
    /**
     * 银行名称
     * @params {String} val 选择的银行code
     */
    selectBank(val) {
      this.branchList = [];
      this.form.branchName = '';
      this.form.branchCode = '';
      this.form.bankCode = val;
      this.bankList.forEach((item) => {
        // 判断银行value
        if (item.bankCode === val) {
          this.form.bankName = item.bankName;
        }
      });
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
     * @params {String} 支行code
     */
    selectBranch(val) {
      this.form.branchCode = val;
      this.branchList.forEach((item) => {
        // 判断支行value
        if (item.branchCode === val) {
          this.form.branchName = item.branchName;
        }
      });
    },
    // 表单校验
    validateForm() {
      let flag = false;
      const indvCertDateRangeRefRes = this.$refs?.bindcardDateRangeRef?.validateForm
        ? this.$refs.bindcardDateRangeRef.validateForm()
        : true;
      this.$refs.cardInfoConfigRef.validate((valid) => {
        // 表单校验
        flag = valid;
      });
      // 持卡人证件有效期是否必填
      if (this.dateCheckFlag) {
        return flag && indvCertDateRangeRefRes;
      }
      return flag;
    },
    // 获取表单数据
    getFormData() {
      // 是否是非同名卡
      if (this.notSameNameCard) {
        this.form.__notSameNameCard__ = true;
      } else {
        this.form.__notSameNameCard__ = false;
      }
      const tmpData = cloneDeep(this.form);
      tmpData.cardName = replaceHalfToParentheses(this.form.cardName);
      return { cardInfo: tmpData };
    },
    // 展示loading
    loadingShow() {
      // 不存在loading实例，不做处理
      if (this.loading) {
        return;
      }
      this.loading = this.$loading({
        lock: true,
        text: '图片识别中',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      });
    },
    // 隐藏loading
    loadingHide() {
      // 存在loading对象
      if (this.loading) {
        this.loading.close();
      }
      this.loading = null;
    },
    /**
     * 身份证OCR识别
     */
    async handelImgUploadSuccessCallback(resp, file, picFlag) {
      this.loadingShow();
      const formData = new FormData();
      formData.append('file', file.raw);
      //接口区分。(头像侧为正面,国徽为背面) 01：不带背景正面； 02：不带背景背面； 03:带背景正面;04:带背景背面(建议后两种)
      formData.append('interfaceId', picFlag === 'front' ? '03' : '04');
      //0-PC
      formData.append('sourceChannel', '0');

      try {
        const { data } = await idCardIdentify(formData);
        // 判断是否返回OCR结果
        if (data) {
          /**
           * OCR信息查询回调函数
           */
          const ocrCallBack = (idInfo) => {
            this.loadingHide();
            // 身份证正面
            if (picFlag === 'front') {
              // 判断OCR信息与当前信息不一致，提示替换
              if (idInfo.idNumber && this.form.certNo !== idInfo.idNumber) {
                this.openMessage();
              }
              // 正面
              if (idInfo.idNumber) {
                this.form.certNo = idInfo.idNumber;
              }

              // 姓名填充银行账户名称
              if (idInfo.fullName) {
                this.form.cardName = idInfo.fullName;
              }
              //背面
            } else if (picFlag === 'back') {
              // 有效期
              if (idInfo.expireDate) {
                const tmpDate = idInfo.expireDate.split('-');
                // 有效期分割之后有开始、结束时间
                if (tmpDate?.length && tmpDate?.length === 2) {
                  const begin = moment(tmpDate[0]).format('YYYYMMDD');
                  // 判断OCR信息与当前信息不一致，提示替换
                  if (begin && this.form.certBeginDate !== begin) {
                    this.openMessage();
                  }
                  // 判断结束日期是否为长期
                  if (tmpDate[1] === '长期') {
                    this.form.certValidityType = 'Y';
                    this.form.certBeginDate = begin;
                    this.form.certEndDate = '';
                  } else {
                    const dateRange = tmpDate.map((date) => moment(date).format('YYYYMMDD'));
                    this.form.certValidityType = 'N';
                    // eslint-disable-next-line max-depth
                    if (dateRange[0]) {
                      this.form.certBeginDate = dateRange[0];
                    }
                    // eslint-disable-next-line max-depth
                    if (dateRange[1]) {
                      this.form.certEndDate = dateRange[1];
                    }
                  }
                }
              }
            }
          };
          const params = {
            ocrSeqId: data,
            queryFunc: queryIdCardIdentify,
            callBack: ocrCallBack,
          };
          this.queryOCRresult(params);
        }
      } catch (error) {
        this.loadingHide();
      }
    },
    /**
     * 银行卡OCR识别
     */
    async handelBankCardOCR(resp, file) {
      this.loadingShow();
      const formData = new FormData();
      formData.append('file', file.raw);
      //0-PC
      formData.append('sourceChannel', '0');

      try {
        const { data } = await bankCardIdentify(formData);
        // 判断是否返回OCR结果
        if (data) {
          /**
           * OCR信息查询回调函数
           */
          const ocrCallBack = (cardInfo) => {
            this.loadingHide();
            // 是否存在银行卡号
            if (cardInfo?.bankCard) {
              // 判断OCR识别结果与填写结果是否不同，不同需要提示替换
              if (cardInfo.bankCard && this.form.cardNo !== cardInfo.bankCard) {
                this.form.cardNo = cardInfo.bankCard;
                this.openMessage();
                this.getBankName({}, cardInfo.bankCard);
              }
            }
          };
          const params = {
            ocrSeqId: data,
            queryFunc: queryBankCardIdentify,
            callBack: ocrCallBack,
          };
          this.queryOCRresult(params);
        }
      } catch (error) {
        this.loadingHide();
      }
    },
    /**
     * 获取OCR识别结果
     * @param ocrSeqId 查询OCR识别的token
     * @param queryFunc 调用查询的方法
     * @param callBack 获取到查询结果的回调发
     * @param count 递归执行次数
     */
    async queryOCRresult(opt) {
      let { count = 0 } = opt;
      const { ocrSeqId, queryFunc, callBack } = opt;
      // 调用OCR识别方法
      const { data } = await queryFunc({ ocrSeqId });
      // 若查询有返回，直接调用回调函数，结束递归
      if (data) {
        callBack(data);
        return;
      }
      // 无结果，且次数未到达5次，等待一秒递归发起下次查询
      if (++count !== 5) {
        setTimeout(async () => {
          const res = await this.queryOCRresult({ ocrSeqId, queryFunc, callBack, count });
          return res;
        }, 1000);
      } else {
        callBack();
      }
    },
    /**
     * 清除校验
     */
    clearCardNameValidate(val) {
      // 非对私非法人清空
      if (val !== '2') {
        this.form.certNo = '';
        this.form.certValidityType = '';
        this.form.certBeginDate = '';
        this.form.certEndDate = '';
      }
      this.$nextTick(() => {
        this.$refs.cardInfoConfigRef.clearValidate();
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.licence-tooltip {
  display: flex;
  width: 300px;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    width: 300px;
    height: 250px;
    margin-top: 10px;
  }
}

.file-wrapper {
  display: inline-block;
  margin-right: 30px;
}

::v-deep {
  .el-form-item__label {
    width: 100% !important;
  }
}

::v-deep .cardInfoConfigForm .el-row {
  display: flex;
  flex-wrap: wrap;
}

.not-same-txt {
  padding: 10px 0;
  color: red;
  font-size: 14px;
}
</style>
