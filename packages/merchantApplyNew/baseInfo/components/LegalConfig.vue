<template>
  <div>
    <el-form
      ref="legalRef"
      :model="form"
      :rules="formRule"
      :disabled="propsCreateMode === 'detail'"
      label-position="top"
    >
      <el-row>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" style="height: 95px">
          <el-row>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
              <normal-form-item
                v-if="form.legalCertType === '00'"
                show-tips
                tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
                label="法人身份证人像面"
                :rules="{ required: isMaterialExemp, message: '请上传法人身份证人像面', trigger: 'change' }"
                prop="legalCertAvatarPicIdF02"
              >
                <normal-upload
                  v-model="form.legalCertAvatarPicIdF02"
                  :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'front')"
                  :bg-img="require('@/assets/ico/default-idcard-front.svg')"
                  :disabled="uploadDisabled"
                  :need-compress-flag="true"
                />
                <el-input v-show="false" v-model="form.legalCertAvatarPicIdF02" />
              </normal-form-item>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
              <normal-form-item
                v-if="form.legalCertType === '00'"
                show-tips
                tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
                label="法人身份证国徽面"
                :rules="{ required: isMaterialExemp, message: '请上传法人身份证国徽面', trigger: 'change' }"
                prop="legalCertNationalEmblemPicIdF03"
              >
                <normal-upload
                  v-model="form.legalCertNationalEmblemPicIdF03"
                  :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'back')"
                  :bg-img="require('@/assets/ico/default-idcard-back.svg')"
                  :disabled="uploadDisabled"
                  :need-compress-flag="true"
                />
                <el-input v-show="false" v-model="form.legalCertNationalEmblemPicIdF03" />
              </normal-form-item>
            </el-col>
          </el-row>
          <normal-form-item
            v-if="form.legalCertType === '01'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人护照人像面"
            :rules="{ required: isMaterialExemp, message: '请上传法人护照人像面', trigger: 'change' }"
            prop="legalPassportPicIdF30"
          >
            <normal-upload
              v-model="form.legalPassportPicIdF30"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalPassportPicIdF30" />
          </normal-form-item>
          <normal-form-item
            v-if="form.legalCertType === '11'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人港澳台通行证正面"
            :rules="{ required: isMaterialExemp, message: '请上传法人港澳台通行证正面', trigger: 'change' }"
            prop="legalHmtPassportPicIdF31"
          >
            <normal-upload
              v-model="form.legalHmtPassportPicIdF31"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalHmtPassportPicIdF31" />
          </normal-form-item>
          <normal-form-item
            v-if="form.legalCertType === '07'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人其他证件照片"
            :rules="{ required: isMaterialExemp, message: '请上传法人其他证件照片', trigger: 'change' }"
            prop="legalOtherPicIdF32"
          >
            <normal-upload
              v-model="form.legalOtherPicIdF32"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalOtherPicIdF32" />
          </normal-form-item>
          <normal-form-item
            v-if="form.legalCertType === '04'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人回乡证照片"
            :rules="{ required: isMaterialExemp, message: '请上传法人回乡证照片', trigger: 'change' }"
            prop="legalHmtPassportPicIdF31"
          >
            <normal-upload
              v-model="form.legalHmtPassportPicIdF31"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalHmtPassportPicIdF31" />
          </normal-form-item>
          <normal-form-item
            v-if="form.legalCertType === '13'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人居留证照片"
            :rules="{ required: isMaterialExemp, message: '请上传法人居留证照片', trigger: 'change' }"
            prop="legalPicIdF511"
          >
            <normal-upload
              v-model="form.legalPicIdF511"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalPicIdF511" />
          </normal-form-item>
          <normal-form-item
            v-if="form.legalCertType === '14'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人台胞证照片"
            :rules="{ required: isMaterialExemp, message: '请上传法人台胞证照片', trigger: 'change' }"
            prop="legalHmtPassportPicIdF31"
          >
            <normal-upload
              v-model="form.legalHmtPassportPicIdF31"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalHmtPassportPicIdF31" />
          </normal-form-item>
          <normal-form-item
            v-if="form.legalCertType === '15'"
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="法人港澳台居住证照片"
            :rules="{ required: isMaterialExemp, message: '请上传法人港澳台居住证照片', trigger: 'change' }"
            prop="legalPicIdF512"
          >
            <normal-upload
              v-model="form.legalPicIdF512"
              :bg-img="require('@/assets/ico/default-other-card.svg')"
              :disabled="uploadDisabled"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="form.legalPicIdF512" />
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="date-picker-box">
          <el-form-item label="法人证件类型" prop="legalCertType">
            <el-select v-model="form.legalCertType" placeholder="请选择法人证件类型" @change="certTypeChange">
              <el-option v-for="item in certTypeOptions" :key="item.key" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-if="form.legalCertType === '13' && propsSketchType !== 'A14'"
          key="entlegalNation"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
          class="date-picker-box"
        >
          <el-form-item label="法人国籍" prop="legalNation">
            <el-select v-model="form.legalNation" filterable placeholder="请选择法人国籍">
              <el-option
                v-for="item in countryInfoList"
                :key="item.countryCode"
                :label="item.shortName"
                :value="item.countryCode"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col key="entLegalName" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="法人姓名" prop="legalName">
            <el-input
              v-model.trim="form.legalName"
              type="text"
              placeholder="请输入法人姓名"
              :maxlength="32"
              show-word-limit
              @blur="syncContactAdminName"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col key="entLegalCertNo" :xs="24" :sm="12" :md="8" :lg="8" :xl="8">
          <el-form-item label="证件号码" prop="legalCertNo">
            <el-input
              v-model.trim="form.legalCertNo"
              type="text"
              placeholder="请输入法人证件号码"
              :maxlength="20"
              show-word-limit
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col key="entLegalCertValidity" :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="date-picker-box">
          <normal-form-item label="证件有效期" prop="legalCertBeginDate">
            <el-checkbox slot="labelEnd" v-model="form.legalCertValidityType" true-label="Y" false-label="N">
              长期
            </el-checkbox>
            <date-picker
              ref="legalCertDateRangeRef"
              :disabled="propsCreateMode === 'detail'"
              :required-flag="true"
              :begin-date.sync="form.legalCertBeginDate"
              :end-date.sync="form.legalCertEndDate"
              :expired-flag="form.legalCertValidityType === 'Y'"
              :validate-expired="true"
              :expired-tip="'法人证件有效期已过期'"
            />
            <el-input v-show="false" v-model="form.legalCertBeginDate" type="text"></el-input>
          </normal-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="col-margin">
          <el-form-item label="法人手机号" prop="legalPhone">
            <el-input
              v-model.trim="form.legalPhone"
              type="text"
              placeholder="请输入手机号"
              :maxlength="11"
              show-word-limit
              :disabled="propsCreateMode === 'detail'"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="8" :xl="8" class="col-margin">
          <el-form-item label="法人地址" prop="legalCertAddress">
            <el-input
              v-model.trim="form.legalCertAddress"
              type="text"
              placeholder="请输入详细地址"
              :maxlength="64"
              show-word-limit
              :disabled="propsCreateMode === 'detail'"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col
          v-if="propsCustType === '1' && propsControlFlags.entType !== '5' && propsSketchType !== 'A14'"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
          class="col-margin"
        >
          <el-form-item label="受益人是否包含法人" prop="isBenefitPerson">
            <el-radio-group v-model="form.isBenefitPerson" @input="isBenefitPersonChange">
              <el-radio label="Y">是</el-radio>
              <el-radio label="N">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div
      v-if="propsCustType === '1' && propsControlFlags.entType !== '5' && propsSketchType !== 'A14'"
      class="benefic-info-container"
    >
      <div class="title">{{ $checkPermissionsAuthWithoutConfig ? '企业受益人信息' : '受益人所有信息' }}</div>
      <div ref="beneficTableWrap" class="benefic_table_wrap">
        <el-form ref="uboForm" :model="form" :rules="uboRules" auto-complete="on">
          <el-table
            v-if="form.beneficiaryInfoList && form.beneficiaryInfoList.length"
            :data="form.beneficiaryInfoList"
            class="benefic_table_main"
          >
            <el-table-column label="序号" type="index" fixed></el-table-column>
            <el-table-column label="姓名" width="180" prop="uboIdDocName" aria-required="ture">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'beneficiaryInfoList.' + scope.$index + '.uboIdDocName'"
                  :rules="uboRules.uboIdDocName"
                  class="all"
                >
                  <el-input
                    v-model="scope.row.uboIdDocName"
                    placeholder="请输入姓名"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                    :maxlength="32"
                    show-word-limit
                  >
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="手机号" width="180" prop="boMobileNo" aria-required="ture">
              <template slot="header">
                <el-tooltip effect="light" placement="top">
                  <div slot="content" class="item-node-tip">申请开通全域资金管理功能时，必须填写</div>
                  <span>手机号<svg-icon icon-class="question" /></span>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <el-form-item :prop="'beneficiaryInfoList.' + scope.$index + '.boMobileNo'" class="all">
                  <el-input
                    v-model="scope.row.boMobileNo"
                    placeholder="请输入手机号"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson', false)"
                    :maxlength="11"
                    show-word-limit
                  >
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="最终受益人受益方式" width="200" prop="finalBeneficiaryMode">
              <template slot="header">
                <el-tooltip effect="light" placement="top">
                  <div slot="content" class="item-node-tip">申请开通全域资金管理功能时，必须填写</div>
                  <span>最终受益人受益方式<svg-icon icon-class="question" /></span>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <el-form-item :prop="'beneficiaryInfoList.' + scope.$index + '.finalBeneficiaryMode'" class="all">
                  <el-select
                    v-model="scope.row.finalBeneficiaryMode"
                    placeholder="请选择受益方式"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson', false)"
                    style="width: 180px"
                    @change="
                      (val) => {
                        setFinalBeneficiaryMode(val, scope.$index);
                      }
                    "
                  >
                    <el-option v-for="item in benefitOptions" :key="item.key" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="证件类型" width="200" prop="uboIdDocType">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'beneficiaryInfoList.' + scope.$index + '.uboIdDocType'"
                  :rules="uboRules.uboIdDocType"
                  class="all"
                >
                  <el-select
                    v-model="scope.row.uboIdDocType"
                    placeholder="请选择证件类型"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                    style="width: 180px"
                  >
                    <el-option
                      v-for="item in certTypeOptions"
                      :key="item.key"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="受益人国籍" width="200" prop="boNation">
              <template slot-scope="scope">
                <el-form-item
                  v-if="scope.row.uboIdDocType === '13'"
                  :prop="'beneficiaryInfoList.' + scope.$index + '.boNation'"
                  :rules="uboRules.boNation"
                  class="all"
                >
                  <el-select
                    v-model="scope.row.boNation"
                    placeholder="请选择受益人国籍"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                    style="width: 180px"
                    filterable
                  >
                    <el-option
                      v-for="item in countryInfoList"
                      :key="item.countryCode"
                      :label="item.shortName"
                      :value="item.countryCode"
                    />
                  </el-select>
                </el-form-item>
                <span v-else>中国</span>
              </template>
            </el-table-column>
            <el-table-column label="证件号码" width="180" prop="uboIdDocNumber">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'beneficiaryInfoList.' + scope.$index + '.uboIdDocNumber'"
                  :rules="uboRules.uboIdDocNumber"
                  class="all"
                >
                  <el-input
                    v-model="scope.row.uboIdDocNumber"
                    placeholder="请输入证件号码"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                  >
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="证件有效期" prop="uboPeriodBegin" width="430">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'beneficiaryInfoList.' + scope.$index + '.uboPeriodBegin'"
                  :rules="uboRules.uboPeriodBegin"
                  class="all"
                >
                  <div style="display: flex; flex-direction: row; align-content: center; justify-content: flex-start">
                    <date-picker
                      :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                      :begin-date.sync="scope.row.uboPeriodBegin"
                      :end-date.sync="scope.row.uboPeriodEnd"
                      :expired-flag="scope.row.uboValidityType === 'Y'"
                      :validate-expired="true"
                      :required-flag="true"
                      :expired-tip="'受益人证件有效期已过期'"
                    />
                    <el-checkbox
                      v-model="scope.row.uboValidityType"
                      :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                      true-label="Y"
                      false-label="N"
                      style="width: 55px; margin-left: 10px"
                      >长期
                    </el-checkbox>
                  </div>
                  <el-input v-show="false" v-model="scope.row.uboPeriodBegin"></el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="地址" width="180" prop="uboIdDocAddress">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'beneficiaryInfoList.' + scope.$index + '.uboIdDocAddress'"
                  :rules="uboRules.uboIdDocAddress"
                  class="all"
                >
                  <el-input
                    v-model="scope.row.uboIdDocAddress"
                    placeholder="请输入地址"
                    :disabled="checkBenefitDisabled(scope.$index, 'isBenefitPerson')"
                  >
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column v-if="!$checkPermissionsAuthWithoutConfig" width="180" label="受益所有人证件正反面">
              <template slot-scope="scope">
                <el-button size="small" @click="handleUploadChange(scope.$index)">点击上传/查看</el-button>
              </template>
            </el-table-column>
            <el-table-column v-if="propsCreateMode !== 'detail'" label="操作" fixed="right">
              <template slot-scope="scope">
                <el-button
                  v-if="showBenefitItemDel(scope.$index, 'beneficiaryInfoList', 'isBenefitPerson')"
                  size="mini"
                  type="text"
                  style="color: #f53f3f; text-align: left"
                  @click="handleDeleteRow(scope.$index, 'beneficiaryInfoList')"
                  >删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-form>
        <div
          v-if="propsCreateMode !== 'detail' && form.beneficiaryInfoList && form.beneficiaryInfoList.length < 4"
          class="add-box"
        >
          <span class="add-btn" @click="handleAddRow"><i class="el-icon-plus"></i>增加企业受益人</span>
        </div>
      </div>
      <div v-if="$checkPermissionsAuthWithoutConfig" ref="shareholderTableWrap" class="benefic_table_wrap">
        <el-form ref="shareholderForm" :model="form" :rules="shareHolderRules" auto-complete="on">
          <el-form-item label="股东是否包含法人" prop="isShareHolderPerson" class="shareholder-form">
            <el-radio-group v-model="form.isShareHolderPerson" @input="isShareHolderChange">
              <el-radio label="Y">是</el-radio>
              <el-radio label="N">否</el-radio>
            </el-radio-group>
          </el-form-item>
          <template v-if="$checkPermissionsAuthWithoutConfig">
            <div class="title">企业控股股东信息</div>
            <el-table
              v-if="form.shareHolderInfos && form.shareHolderInfos.length"
              :data="form.shareHolderInfos"
              class="benefic_table_main"
            >
              <el-table-column label="序号" type="index" fixed></el-table-column>
              <el-table-column label="姓名" width="180" prop="name" aria-required="ture">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'shareHolderInfos.' + scope.$index + '.name'"
                    :rules="shareHolderRules.uboIdDocName"
                    class="all"
                  >
                    <el-input
                      v-model="scope.row.name"
                      placeholder="请输入姓名"
                      :disabled="checkBenefitDisabled(scope.$index, 'isShareHolderPerson')"
                      :maxlength="32"
                      show-word-limit
                    >
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="证件类型" width="200" prop="certType">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'shareHolderInfos.' + scope.$index + '.certType'"
                    :rules="shareHolderRules.uboIdDocType"
                    class="all"
                  >
                    <el-select
                      v-model="scope.row.certType"
                      placeholder="请选择证件类型"
                      :disabled="checkBenefitDisabled(scope.$index, 'isShareHolderPerson')"
                      style="width: 180px"
                    >
                      <el-option
                        v-for="item in shareHolderCertTypeOptions"
                        :key="item.key"
                        :label="item.label"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="证件号码" width="180" prop="certNo">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'shareHolderInfos.' + scope.$index + '.certNo'"
                    :rules="shareHolderRules.uboIdDocNumber"
                    class="all"
                  >
                    <el-input
                      v-model="scope.row.certNo"
                      placeholder="请输入证件号码"
                      :disabled="checkBenefitDisabled(scope.$index, 'isShareHolderPerson')"
                    >
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column label="证件有效期" prop="certBeginDate" width="430">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'shareHolderInfos.' + scope.$index + '.certBeginDate'"
                    :rules="shareHolderRules.uboPeriodBegin"
                    class="all"
                  >
                    <div style="display: flex; flex-direction: row; align-content: center; justify-content: flex-start">
                      <date-picker
                        :disabled="checkBenefitDisabled(scope.$index, 'isShareHolderPerson')"
                        :begin-date.sync="scope.row.certBeginDate"
                        :end-date.sync="scope.row.certEndDate"
                        :expired-flag="scope.row.certValidityType === 'Y'"
                        :validate-expired="true"
                        :required-flag="true"
                        :expired-tip="'股东证件有效期已过期'"
                      />
                      <el-checkbox
                        v-model="scope.row.certValidityType"
                        :disabled="checkBenefitDisabled(scope.$index, 'isShareHolderPerson')"
                        true-label="Y"
                        false-label="N"
                        style="width: 55px; margin-left: 10px"
                        >长期
                      </el-checkbox>
                    </div>
                    <el-input v-show="false" v-model="scope.row.certBeginDate"></el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column v-if="propsCreateMode !== 'detail'" label="操作" fixed="right">
                <template slot-scope="scope">
                  <el-button
                    v-if="showBenefitItemDel(scope.$index, 'shareHolderInfos', 'isShareHolderPerson')"
                    size="mini"
                    type="text"
                    style="color: #f53f3f; text-align: left"
                    @click="handleDeleteRow(scope.$index, 'shareHolderInfos')"
                    >删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </template>
        </el-form>
        <template v-if="$checkPermissionsAuthWithoutConfig">
          <div
            v-if="propsCreateMode !== 'detail' && form.shareHolderInfos && form.shareHolderInfos.length < 4"
            class="add-box"
          >
            <span class="add-btn" @click="handleShareholderAddRow"><i class="el-icon-plus"></i>增加企业控股股东</span>
          </div>
        </template>
      </div>
    </div>
    <el-dialog title="受益所有人证件正反面：" :visible.sync="beneficiaryDialogVisible" width="330px" center>
      <el-form ref="editBeneficiaryFilesPart" :model="form">
        <el-row>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <normal-form-item
              show-tips
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="证件人像面"
              prop="legalCertAvatarPicIdF02"
            >
              <normal-upload
                v-model="form.beneficiaryInfoList[currentBeneficiaryIndex].boCertPicFrontJfileId"
                :bg-img="require('@/assets/ico/default-idcard-front.svg')"
                :need-compress-flag="true"
              />
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <normal-form-item
              show-tips
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="证件国徽面"
              prop="legalCertNationalEmblemPicIdF03"
            >
              <normal-upload
                v-model="form.beneficiaryInfoList[currentBeneficiaryIndex].boCertPicBackJfileId"
                :bg-img="require('@/assets/ico/default-idcard-back.svg')"
                :need-compress-flag="true"
              />
            </normal-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="beneficiaryDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="beneficiaryDialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';

import { idCardIdentify, queryIdCardIdentify } from '@/api/bffcustmng/common'; //调用bff OCR识别
import DatePicker from '@/components/Common/DatePicker';
import { endLoading, startLoading } from '@/utils/loading';
import { validateCertNo, validateIDNo, validateMpNew, validateName1 } from '@/utils/validate.js';
import merDefaultForm from '@/config/default-form/merchant';
import { SEX_MAP } from '@/config/enum-map/apply-info-enum.js';
import { BENEFIT_MODE } from '@/config/enum-map/base-info-enum';
import { cloneDeep, isEmpty } from 'lodash-es';
import { notEmpty } from '@/utils/comm';

export default {
  name: 'LegalConfig',
  components: {
    DatePicker,
  },
  props: {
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
    propsCustType: {
      type: String,
      default: '1',
    },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], legalName: '', legalPhone: '', certNo: '', kycFlag: 'Y' }),
    },
    // 关联商户信息
    propsRelatedMerInfo: {
      type: Object,
      default: () => ({
        licenseInfo: {}, // 营业执照
        legalCertInfo: {}, // 法人信息
      }),
    },
    propsSketchType: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data: function () {
    return {
      form: {
        ...merDefaultForm.entBaseInfo.legalCertInfo,
        sex: '',
      },
      certTypeOptions: [
        { label: '身份证', value: '00' },
        // { label: '护照', value: '01' },
        // { label: '港澳台通行证', value: '11' },
        { label: '外国人居留证', value: '13' },
        { label: '台胞证', value: '14' },
        { label: '回乡证', value: '04' },
        { label: '港澳台居住证', value: '15' },
        { label: '其他', value: '07' },
      ],
      shareHolderCertTypeOptions: [
        { label: '身份证', value: '00' },
        { label: '营业执照', value: '12' },
        { label: '外国人居留证', value: '13' },
        { label: '台胞证', value: '14' },
        { label: '回乡证', value: '04' },
        { label: '港澳台居住证', value: '15' },
        { label: '其他', value: '07' },
      ],
      benefitOptions: BENEFIT_MODE,
      formRule: {
        legalCertType: [
          {
            required: true,
            message: '请选择法人证件类型',
            trigger: 'change',
          },
        ],
        legalNation: [
          {
            required: true,
            message: '请选择法人国籍',
            trigger: 'change',
          },
        ],
        legalName: [
          {
            required: true,
            message: '请输入法人姓名',
            trigger: ['change', 'blur'],
          },
          {
            validator: validateName1,
            trigger: ['change', 'blur'],
          },
        ],
        legalCertNo: [
          {
            required: true,
            message: '请输入法人证件号码',
            trigger: ['change', 'blur'],
          },
          {
            validator: (rule, value, callback) => {
              //证件类型是身份证，再判断身份证格式
              if (this.form.legalCertType === '00') {
                validateIDNo(null, value, callback);
              } else {
                callback();
              }
            },
            trigger: 'blur',
          },
          {
            validator: validateCertNo,
            trigger: 'blur',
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
        legalPhone: [
          {
            validator: (rule, value, callback) => {
              // 非空数据
              if (notEmpty(value)) {
                validateMpNew(rule, value, callback, '法人手机号码不符合要求');
              } else {
                callback();
              }
            },
            trigger: 'blur',
          },
        ],
        legalCertAddress: [
          {
            type: 'string',
            required: true,
            message: '法人地址不能为空',
            trigger: 'change',
          },
        ],
        isBenefitPerson: [
          {
            type: 'string',
            required: true,
            message: '法人是否为受益人不能为空',
            trigger: 'change',
          },
        ],
      },
      beneficiaryInfoRowTemplate: {
        uboIdDocName: '', //受益人姓名
        boMobileNo: '', //受益人手机
        finalBeneficiaryMode: '', //受益人方式
        uboIdDocAddress: '', //受益人地址
        uboIdDocType: '00', //受益人证件类型
        uboIdDocNumber: '', //受益人证件号码
        uboValidityType: 'N', //受益人证件有效期是否长期有效：Y/N
        uboPeriodBegin: '',
        uboPeriodEnd: '',
        boNation: '',
        boCertPicFrontJfileId: '', // 证件人像面
        boCertPicBackJfileId: '', // 证件国徽面
      },
      shareholderInfoRowTemplate: {
        name: '', //股东姓名
        certType: '00', //股东证件类型
        certNo: '', //股东证件号码
        certValidityType: 'N', //证件有效期是否长期有效：Y/N
        certBeginDate: '',
        certEndDate: '',
        shareHolderId: '',
      },
      uboRules: {
        uboIdDocName: [{ required: true, message: '请输入受益人姓名', trigger: 'blur' }],
        boMobileNo: [{ required: true, message: '请输入受益人手机号', trigger: 'blur' }],
        finalBeneficiaryMode: [{ required: true, message: '请选择最终受益人受益方式', trigger: 'change' }],
        uboIdDocNumber: [
          { required: true, message: '请输入受益人证件号码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              // 存在特定展示判断
              if (this.form.isBenefitPerson === 'N' && value === this.form.legalCertNo) {
                return callback(new Error('当前模式不能存在法人信息'));
              }
              return callback();
            },
            trigger: 'blur',
          },
        ],
        uboIdDocType: [{ required: true, message: '请选择受益人证件类型', trigger: 'change' }],
        boNation: [{ required: true, message: '请选择受益人国籍', trigger: 'change' }],
        uboPeriodBegin: [{ required: true, message: '开始日期不能为空', trigger: 'change' }],
        uboIdDocAddress: [{ required: true, message: '请输入受益人地址', trigger: 'blur' }],
      },
      shareHolderRules: {
        uboIdDocName: [{ required: true, message: '请输入股东姓名', trigger: 'blur' }],
        boMobileNo: [{ required: true, message: '请输入股东手机号', trigger: 'blur' }],
        uboIdDocNumber: [{ required: true, message: '请输入股东证件号码', trigger: 'blur' }],
        uboIdDocType: [{ required: true, message: '请选择股东证件类型', trigger: 'change' }],
        uboPeriodBegin: [{ required: true, message: '开始日期不能为空', trigger: 'change' }],
      },
      benefitLegalData: {}, // 受益人法人信息缓存
      orgShareHolderLegal: {}, // 股东法人信息缓存
      currentBeneficiaryIndex: '0',
      beneficiaryDialogVisible: false,
    };
  },
  computed: {
    // ...mapGetters(['countryInfoList']),
    countryInfoList() {
      return this.$hfStore.getters.countryInfoList;
    },
    // 材料免除判断2-法人身份证件类
    isMaterialExemp: function () {
      return !this.propsControlFlags.materialExemptFlags.includes('2');
    },
    //计算受益人列表高度
    tableHeight: function () {
      const bunchListLen = this.form.beneficiaryInfoList.length;
      return 106 * bunchListLen + 131 + 'px';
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
        //
        if (!isEmpty(newValue)) {
          const tempValue = cloneDeep(newValue);
          // 查找受益人信息
          const { beneficiaryInfoList, legalCertNo } = tempValue;
          // 存在法人信息
          if (beneficiaryInfoList && beneficiaryInfoList.length) {
            const legalConfigDataIndex = beneficiaryInfoList.findIndex((v) => v.uboIdDocNumber === legalCertNo);
            // 法人不在第一个位置
            if (legalConfigDataIndex > 0) {
              const legalConfigData = beneficiaryInfoList[legalConfigDataIndex];
              tempValue.beneficiaryInfoList.splice(legalConfigDataIndex, 1);
              tempValue.beneficiaryInfoList.unshift(legalConfigData);
            }

            // 同步完整的字段
            const { beneficiaryInfoList: beneficiaryInfoListTmp } = tempValue;
            tempValue.beneficiaryInfoList = beneficiaryInfoListTmp.map((v) => {
              return Object.assign({}, this.beneficiaryInfoRowTemplate, v);
            });
          }

          this.form = { ...this.form, ...tempValue };
        }
      },
      immediate: true,
    },
    'form.legalCertNo': {
      /**
       * 监听法人证件号调取材料免除接口
       * @param {Object} newValue
       */
      handler(newValue) {
        this.propsControlFlags.certNo = newValue;
        // 同步法人证件号码
        this.syncBeneficiaryInfo('uboIdDocNumber', newValue);
      },
      immediate: true,
    },
    'propsRelatedMerInfo.legalCertInfo': {
      /**
       * 监听关联商户信息回填
       * @param {String} entType
       */
      handler(legalCertInfo) {
        const { propsCreateMode, form } = this;
        // 详情查看，直接返回
        if (propsCreateMode === 'detail') return;

        // 存在值
        if (Object.keys(legalCertInfo).length) {
          this.form = { ...form, ...legalCertInfo };
          // 为空将所有字段置为默认值
        } else {
          this.form = { ...merDefaultForm.entBaseInfo.legalCertInfo, sex: '' };
          this.$nextTick(() => {
            this.$refs.legalRef.clearValidate();
          });
        }
      },
    },
    'form.legalName': {
      /**
       * 同步法人姓名，解决银行卡绑定时，银行账户类型为对私非法人，银行账户名称未同步带出的问题
       * @param {Object} newValue
       */
      handler(newValue) {
        this.propsControlFlags.legalName = newValue;
        // 同步法人姓名
        this.syncBeneficiaryInfo('uboIdDocName', newValue);
      },
      immediate: true,
    },
    'form.legalPhone': {
      /**
       * 同步法人手机号，解决银行卡绑定时，银行账户类型为对私非法人，结算人手机号未同步带出的问题
       * @param {Object} newValue
       */
      handler(newValue) {
        this.propsControlFlags.legalPhone = newValue;
        // 同步法人手机号
        this.syncBeneficiaryInfo('boMobileNo', newValue);
      },
      immediate: true,
    },
    'form.legalCertType': {
      /**
       * 同步法人证件类型
       * @param {Object} newValue
       */
      handler(newValue) {
        // 同步法人证件类型
        this.syncBeneficiaryInfo('uboIdDocType', newValue);
      },
      immediate: true,
    },
    'form.legalNation': {
      /**
       * 同步法人国籍
       * @param {Object} newValue
       */
      handler(newValue) {
        // 同步法人国籍
        this.syncBeneficiaryInfo('boNation', newValue);
      },
      immediate: true,
    },
    'form.legalCertValidityType': {
      /**
       * 同步法人证件有效期类型
       * @param {Object} newValue
       */
      handler(newValue) {
        // 同步法人证件有效期类型
        this.syncBeneficiaryInfo('uboValidityType', newValue);
      },
      immediate: true,
    },
    'form.legalCertBeginDate': {
      /**
       * 同步法人证件有效期开始
       * @param {Object} newValue
       */
      handler(newValue) {
        // 同步法人证件有效期开始
        this.syncBeneficiaryInfo('uboPeriodBegin', newValue);
      },
      immediate: true,
    },
    'form.legalCertEndDate': {
      /**
       * 同步法人证件有效期结束
       * @param {Object} newValue
       */
      handler(newValue) {
        // 同步法人证件有效期结束
        this.syncBeneficiaryInfo('uboPeriodEnd', newValue);
      },
      immediate: true,
    },
    'form.legalCertAddress': {
      /**
       * 同步法人地址
       * @param {Object} newValue
       */
      handler(newValue) {
        // 同步法人地址
        this.syncBeneficiaryInfo('uboIdDocAddress', newValue);
      },
      immediate: true,
    },
    'propsControlFlags.kycFlag': {
      /**
       * 非kyc老商户变更免除法人手机号、法人地址
       * @param {Object} newValue
       */
      handler(newValue) {
        // 非kyc老商户变更
        if (newValue !== 'Y' && this.isEdit) {
          this.formRule.legalCertAddress[0].required = false;
        } else {
          this.formRule.legalCertAddress[0].required = true;
        }
      },
      immediate: true,
    },
  },
  mounted() {
    // 缓存数据是否存在
    if (!this.countryInfoList) {
      // this.$hfStore.dispatch('areaInfo/getCountryInfoList');
      this.$hfStore.dispatch('areaInfo/getCountryInfoList');

    }
    this.form.removedBeneficiaryInfoList = [];
    this.form.removedShareHolderIdList = [];
  },
  beforeDestroy() {
    this.benefitLegalData = {};
  },
  methods: {
    /**
     * 受益人证件上传
     * @param index
     */
    handleUploadChange(index) {
      this.currentBeneficiaryIndex = String(index);
      this.beneficiaryDialogVisible = true;
    },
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
        // 身份证正面(OCR流水号暂时不传了)
        // if (picFlag === 'front') {
        //   this.form.legalCertAvatarPicOcrSeqId = tokenNo;
        //   // 身份证反面
        // } else if (picFlag === 'back') {
        //   this.form.legalCertNationalEmblemPicOcrSeqId = tokenNo;
        // }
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
        const { legalName, legalCertNo, certBeginDate, legalCertAddress } = this.form;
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
            this.form.legalName = fullName || legalName;
            this.form.legalCertNo = idNumber || legalCertNo;
            // 同步管理员姓名
            this.syncContactAdminName();
          }
          // 地址
          this.form.legalCertAddress = addr || legalCertAddress;
          this.form.sex = SEX_MAP[sex];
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
                this.form.legalCertBeginDate = begin;
              }
              // 识别到结束日期
              if (end) {
                this.form.legalCertEndDate = end === '长期' ? '' : end;
                this.form.legalCertValidityType = end === '长期' ? 'Y' : 'N';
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

    /**
     * 页面信息确认提示 type 1-OCR识别信息 2-营业执照信息
     */
    openMessage() {
      const msg = '图片识别成功';
      this.$message({
        message: `${msg}，若信息不正确可进行调整`,
        type: 'success',
      });
    },

    // 表单校验
    validateForm() {
      let legalRefFlag = false;
      let isBenefitPersonFlag = true;
      let isShareHolderFlag = true;
      const legalCertDateRangeRef = this.$refs.legalCertDateRangeRef.validateForm();
      this.$refs.legalRef.validate((valid) => {
        legalRefFlag = valid;
      });
      // 反洗钱设置股东默认为法人信息
      if (!this.$checkPermissionsAuthWithoutConfig) {
        this.setDefaultShareholderLegal();
      }
      const { beneficiaryInfoList = [], shareHolderInfos = [] } = this.form;
      // 法人是否为受益人当选择否的时候受益人列表不能为空,且必填项不为空
      if (this.propsCustType === '1' && this.propsControlFlags?.entType !== '5') {
        // 受益人包
        let uboValidate = false;
        //法人是否受益人选择项显示
        if (this.$refs.uboForm) {
          this.$refs.uboForm.validate((valid) => {
            uboValidate = valid;
          });
        } else {
          uboValidate = true;
        }
        //受益人列表为空，或者受益人列表校验不通过
        if (!beneficiaryInfoList.length || !uboValidate) {
          isBenefitPersonFlag = false;
        }

        // 股东信息
        if (shareHolderInfos.length && this.$refs.shareholderForm) {
          this.$refs.shareholderForm.validate((valid) => {
            isShareHolderFlag = valid;
          });
        }
      }

      return legalRefFlag && isBenefitPersonFlag && legalCertDateRangeRef && isShareHolderFlag;
    },
    // 获取表单数据
    getFormData() {
      // 反洗钱设置股东默认为法人信息
      if (!this.$checkPermissionsAuthWithoutConfig) {
        this.setDefaultShareholderLegal();
      }

      // 如果是个体工商户，则强制设置为法人
      if (this.propsControlFlags.entType === '5' || this.propsSketchType === 'A14') {
        this.form.isBenefitPerson = 'Y';
        this.form.isShareHolderPerson = 'Y';
        // 同步法人信息
        this.form.beneficiaryInfoList = [{ ...this.benefitLegalData }];
        // 清空股东信息
        this.form.shareHolderInfos = [];
      } else {
        // 法人非受益人
        if (this.form.isBenefitPerson === 'N' && this.benefitLegalData?.boId) {
          const legalItem = this.form?.removedBeneficiaryInfoList?.find((v) => v.boId === this.benefitLegalData?.boId);
          // 不存在已经删除的法人信息
          if (!legalItem) {
            this.form.removedBeneficiaryInfoList.push(this.benefitLegalData);
          }
        }

        // 法人非股东
        if (this.form.isShareHolderPerson === 'N' && this.orgShareHolderLegal?.shareHolderId) {
          const legalItem = this.form?.removedShareHolderIdList?.find(
            (v) => v.shareHolderId === this.orgShareHolderLegal?.shareHolderId,
          );
          // 不存在已经删除的法人信息
          if (!legalItem) {
            this.form.removedShareHolderIdList.push(this.orgShareHolderLegal);
          }
        }
      }

      const reqData = { legalCertInfo: { ...this.form } };
      // 非外国人居留证 不传国籍字段
      if (reqData.legalCertInfo?.legalCertType !== '13') {
        delete reqData.legalCertInfo?.legalNation;
      }

      return reqData;
    },
    // 企业受益人信息增加一行
    handleAddRow() {
      let validate = false;
      this.$refs.uboForm.validate((valid) => {
        validate = valid;
      });
      //校验受益人列表必填字段
      if (!validate) {
        return;
      }
      this.form.beneficiaryInfoList.push({
        ...this.beneficiaryInfoRowTemplate,
      });
    },
    /**
     * 企业受益人信息删除当前行
     * @params {String} index 当前行索引
     * @params {String} listName
     */
    handleDeleteRow(index, listName) {
      const currentList = this.form[listName];
      // 如果数据量大于1
      if (currentList && currentList.length) {
        // 如果当前删除项存在boId存入删除的受益人ID列表removedBeneficiaryInfoList
        const boItem = currentList[index];
        // 存在boId
        if (boItem?.boId) {
          this.form.removedBeneficiaryInfoList.push(boItem);
        }

        // 存在shareHolderId
        if (boItem?.shareHolderId) {
          this.form.removedShareHolderIdList.push(boItem);
        }
        this.form[listName].splice(index, 1);
      }
    },
    /**
     * @Description: 证件类型切换清空已上传身份的数据
     * @param {*} val
     * @return {*}
     */
    certTypeChange(val) {
      const fields = [
        'legalCertAvatarPicIdF02',
        'legalCertNationalEmblemPicIdF03',
        'legalPassportPicIdF30',
        'legalHmtPassportPicIdF31',
        'legalOtherPicIdF32',
        'legalPicIdF512',
        'legalPicIdF511',
      ];
      fields.forEach((field) => {
        this.form[field] = '';
      });

      // 添加身份证特判
      if (val === '00') {
        this.formRule.legalCertNo[2] = {
          validator: validateIDNo,
          trigger: 'blur',
        };
      } else {
        this.formRule.legalCertNo[2] = {};
      }
      this.$refs.legalRef?.clearValidate(['legalCertNo']);
      // 判断父组件是否传refreshCertType方法
      if (this.$listeners['refreshCertType']) {
        this.$emit('refreshCertType', val);
      }
      this.$refs.legalRef.clearValidate(fields);
    },
    /**
     * 法人是否是受益人切换
     * @param {String} value
     */
    isBenefitPersonChange(value) {
      // const { oldBeneficiaryInfoList = [] } = this;
      // 当法人是受益人从否切换为是时需要将可能存在的受益人存到删除的受益人ID列表
      if (value === 'Y') {
        // 同步法人信息
        this.setBenefitLegalData();
        // const removedBeneficiaryIdList = [];
        // oldBeneficiaryInfoList.forEach((item) => {
        //   const { boId } = item;
        //   // 存在boId
        //   if (boId) {
        //     removedBeneficiaryIdList.push(item);
        //   }
        //   this.form.removedBeneficiaryIdList = removedBeneficiaryIdList;
        // });
      } else {
        this.form.removedBeneficiaryInfoList = [];
        // 删除法人信息
        this.setBenefitLegalData(true);
      }
    },
    /**
     * 股东是否包含法人信息切换
     * @param {String} value
     */
    isShareHolderChange(value) {
      this.$refs?.shareholderForm?.clearValidate();
      // 当法人是股东从否切换为是时需要将可能存在的受益人存到删除的受益人ID列表
      if (value === 'Y') {
        // 同步法人信息
        if (this.form?.shareHolderInfos?.length) {
          this.addShareholderLegalItem();
        }
      } else {
        // 删除法人信息
        if (this.form?.shareHolderInfos?.length) {
          this.form.shareHolderInfos.splice(0, 1);
        }
      }
    },
    /**
     * 受益人包括法人时，第一条默认为法人信息，不可修改
     * @param {Number} index
     * @param {String} type
     * @param {*} custDefine
     */
    checkBenefitDisabled(index, type, custDefine = true) {
      let checkStatus = false;
      // 查看状态
      if (this.propsCreateMode === 'detail') {
        checkStatus = true;
        // 受益人包括法人时，且第一条
      } else if (this.form[type] === 'Y' && index === 0) {
        checkStatus = custDefine;
      }
      return checkStatus;
    },
    /**
     * 同步受益人中的法人信息
     * @param {String} key
     * @param {*} val
     */
    syncBeneficiaryInfo(key, val) {
      let legalConfigData = {};
      // 受益人中存在法人信息
      if (this.form.isBenefitPerson === 'Y') {
        const { beneficiaryInfoList, legalCertNo } = this.configData || {};
        // 存在法人信息
        if (beneficiaryInfoList && beneficiaryInfoList.length) {
          const legalConfigDataTmp = cloneDeep(this.configData.beneficiaryInfoList);
          legalConfigData = legalConfigDataTmp.find((v) => v.uboIdDocNumber === legalCertNo) || {};
        }
        //
        if (!this.form.beneficiaryInfoList.length) {
          this.form.beneficiaryInfoList = [{ ...this.beneficiaryInfoRowTemplate }];
        }
        // 不同步法人手机号
        if (key !== 'boMobileNo') {
          this.form.beneficiaryInfoList[0][key] = val;
        }
      }

      // 受益人同步缓存
      const normalTemplate = cloneDeep(this.beneficiaryInfoRowTemplate);
      this.benefitLegalData[key] = val;
      this.benefitLegalData = Object.assign(normalTemplate, legalConfigData, this.benefitLegalData);
      this.syncShareHolderLegal();
    },
    /**
     * 同步股东法人信息
     */
    syncShareHolderLegal() {
      // 展示股东法人信息
      if (this.form.shareHolderInfos.length && this.form.isShareHolderPerson === 'Y') {
        const {
          uboIdDocName, //受益人姓名
          uboIdDocType, //受益人证件类型
          uboIdDocNumber, //受益人证件号码
          uboValidityType, //受益人证件有效期是否长期有效：Y/N
          uboPeriodBegin,
          uboPeriodEnd,
        } = this.benefitLegalData;
        const newLegalData = {
          name: uboIdDocName, //股东姓名
          certType: uboIdDocType, //股东证件类型
          certNo: uboIdDocNumber, //股东证件号码
          certValidityType: uboValidityType, //证件有效期是否长期有效：Y/N
          certBeginDate: uboPeriodBegin,
          certEndDate: uboPeriodEnd,
        };
        this.orgShareHolderLegal = this.form.shareHolderInfos[0];
        //
        if (this.orgShareHolderLegal?.shareHolderId) {
          newLegalData.shareHolderId = this.orgShareHolderLegal.shareHolderId;
        }

        this.form.shareHolderInfos.splice(0, 1, newLegalData);
      }
    },
    /**
     * 是否展示受益人信息删除按钮
     * @param {Number} index
     * @param {String} listName
     * @param {String} flagName
     */
    showBenefitItemDel(index, listName, flagName) {
      let showStatus = false;
      const currentList = this.form[listName];
      //
      if (currentList && currentList.length > 0) {
        showStatus = true;
        // 是法人，且第一条数据
        if (this.form[flagName] === 'Y' && index === 0) {
          showStatus = false;
          // 受益人不含法人且第一条
        } else if (flagName === 'isBenefitPerson' && index === 0) {
          showStatus = false;
        }
      }
      return showStatus;
    },
    /**
     * 同步法人信息交互
     * @param {Boolean} delAction
     */
    setBenefitLegalData(delAction = false) {
      const { beneficiaryInfoList } = this.form || {};
      // 删除法人信息
      if (delAction) {
        // 判断受益人信息长度
        if (beneficiaryInfoList.length <= 1) {
          this.form.beneficiaryInfoList = [{ ...this.beneficiaryInfoRowTemplate }];
        } else {
          this.form.beneficiaryInfoList.splice(0, 1);
        }
        // 受益人存在法人切换
      } else {
        // 判断受益人信息长度
        if (beneficiaryInfoList.length <= 1) {
          let beneficiaryInfoStr = '';
          const beneficiaryInfoFirstItem = beneficiaryInfoList[0];

          // 存在选项
          if (beneficiaryInfoFirstItem) {
            for (const keyName in beneficiaryInfoFirstItem) {
              beneficiaryInfoStr += beneficiaryInfoFirstItem[keyName];
            }

            // 未填写信息
            if (beneficiaryInfoStr === '00N') {
              this.form.beneficiaryInfoList = [{ ...this.benefitLegalData }];
            } else {
              this.form.beneficiaryInfoList.unshift(this.benefitLegalData);
            }
          } else {
            this.form.beneficiaryInfoList = [{ ...this.benefitLegalData }];
          }
        } else {
          this.form.beneficiaryInfoList.unshift(this.benefitLegalData);
        }
      }
    },
    /**
     * 添加股东信息
     */
    handleShareholderAddRow() {
      let validate = false;
      this.$refs.shareholderForm.validate((valid) => {
        validate = valid;
      });
      //校验受益人列表必填字段
      if (!validate) {
        return;
      }
      this.form.shareHolderInfos.push({
        ...this.shareholderInfoRowTemplate,
      });
      this.addShareholderLegalItem();
    },
    /**
     * 反洗钱，设置股东信息默认为法人信息
     */
    setDefaultShareholderLegal() {
      const {
        uboIdDocName, //受益人姓名
        uboIdDocType, //受益人证件类型
        uboIdDocNumber, //受益人证件号码
        uboValidityType, //受益人证件有效期是否长期有效：Y/N
        uboPeriodBegin,
        uboPeriodEnd,
      } = this.benefitLegalData || {};
      const shareholderLegalData = {
        name: uboIdDocName,
        certType: uboIdDocType,
        certNo: uboIdDocNumber,
        certValidityType: uboValidityType,
        certBeginDate: uboPeriodBegin,
        certEndDate: uboPeriodEnd,
      };
      this.form.shareHolderInfos = [shareholderLegalData];
    },
    /**
     * 同步股东法人信息
     */
    addShareholderLegalItem() {
      const legalItem = this.form.shareHolderInfos[0];
      const {
        uboIdDocName, //受益人姓名
        uboIdDocType, //受益人证件类型
        uboIdDocNumber, //受益人证件号码
        uboValidityType, //受益人证件有效期是否长期有效：Y/N
        uboPeriodBegin,
        uboPeriodEnd,
      } = this.benefitLegalData || {};
      // 判断是否包含法人
      if (this.form.isShareHolderPerson === 'Y' && legalItem.name !== uboIdDocName) {
        const shareholderLegalData = {
          name: uboIdDocName,
          certType: uboIdDocType,
          certNo: uboIdDocNumber,
          certValidityType: uboValidityType,
          certBeginDate: uboPeriodBegin,
          certEndDate: uboPeriodEnd,
        };
        this.form.shareHolderInfos.unshift(shareholderLegalData);
      }
    },
    /**
     * 同步受益人受益方式
     * @param {String} value
     * @param {Number} index
     */
    setFinalBeneficiaryMode(value, index) {
      // 同步第一条数据
      if (this.form.isBenefitPerson === 'Y' && index === 0) {
        this.benefitLegalData.finalBeneficiaryMode = value;
      }
    },
    /**
     * 同步管理员姓名
     */
    syncContactAdminName() {
      //
      if (this.form.legalName) {
        this.$emit('syncContactName', this.form.legalName);
      }
    },
  },
};
</script>
<style lang="scss" scoped>
@import '../../../../src/styles/element-variables';

.benefic-info-container {
  max-width: 1224px;

  .title {
    margin: 20px 0;
    font-size: 14px;
  }

  .add-box {
    display: flex;
    width: 100%;
    justify-content: center;
    margin: 16px 0;

    .add-btn {
      width: 160px;
      height: 36px;
      border: 1px dashed $--color-primary;
      border-radius: 2px;
      color: $--color-primary;
      cursor: pointer;
      font-size: 12px;
      line-height: 36px;
      outline: none;
      text-align: center;
      user-select: none;

      i {
        border: 1px solid $--color-primary;
        margin-right: 10px;
      }
    }
  }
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

  .shareholder-form .el-form-item__label {
    text-align: left;
  }
}

.col-margin {
  margin-top: 10px;
}

.single-upload {
  margin-top: -10px;
}

.benefic_table_wrap {
  position: relative;
  min-height: 179px;
}

.all {
  margin-top: 23px;
}
</style>
