<!-- 微信直连支付创建 -->
<template>
  <div class="content">
    <el-descriptions v-if="openStatus" class="cut-line">
      <el-descriptions-item label="申请单号">
        <span>{{ form.baseInfo.orderNo }}</span>
        <el-tooltip
          effect="light"
          content="此申请单号为微信支付宝返回单号，可在对应控台查询，非申请单号"
          placement="top-start"
        >
          <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
        </el-tooltip>
      </el-descriptions-item>
      <el-descriptions-item label="开通状态">
        <template slot="label">
          <span>开通状态</span>
          <el-tooltip
            effect="light"
            content="提交申请后请手动刷新页面更新开通状态，审核需要时间请耐心等待。如有问题可登录商户微信控台查看"
            placement="top-start"
          >
            <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </template>
        <el-tooltip
          v-if="openStatus === 'N'"
          class="item"
          effect="dark"
          :content="form.baseInfo.refuseReason"
          placement="top-start"
        >
          <span class="failed">审核拒绝</span>
        </el-tooltip>
        <span v-else>{{ openStatus | configFlagFormat }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="商户信息" class="cut-line">
      <el-descriptions-item label="商户名称">
        {{ propsMerchantDetailInfo.merName }}
      </el-descriptions-item>
      <el-descriptions-item label="商户身份">
        {{ propsMerchantDetailInfo.custType | custTypeFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="商户号">{{ propsMerchantDetailInfo.huifuId }}</el-descriptions-item>
    </el-descriptions>
    <el-form ref="formRef" :model="form" label-position="top" :rules="fromRules">
      <el-descriptions title="管理员信息"></el-descriptions>
      <normal-form-item
        label="管理员身份"
        prop="managerInfo.type"
        tooltip="后续签约实名认证动作，需要通过此处选择的管理员身份认证的微信号来操作。"
      >
        <el-radio-group v-model="form.managerInfo.type">
          <el-radio label="1">法人</el-radio>
          <el-radio label="2">联系人</el-radio>
        </el-radio-group>
      </normal-form-item>
      <template v-if="form.managerInfo.type === '2'">
        <div class="row-box">
          <template v-if="form.managerInfo.certType === '00'">
            <normal-form-item
              class="row-box-item"
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="身份证人像面"
              :rules="{ required: true, message: '请上传身份证人像面', trigger: 'change' }"
              prop="managerInfo.certAvatarPicIdF28"
            >
              <normal-upload
                v-model="form.managerInfo.certAvatarPicIdF28"
                :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'front', 'manager')"
                :bg-img="require('@/assets/ico/default-idcard-front.svg')"
                @change="clearValidate('managerInfo.certAvatarPicIdF28')"
              />
              <el-input v-show="false" v-model="form.managerInfo.certAvatarPicIdF28" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="身份证国徽面"
              :rules="{ required: true, message: '请上传身份证国徽面', trigger: 'change' }"
              prop="managerInfo.certNationalEmblemPicIdF29"
            >
              <normal-upload
                v-model="form.managerInfo.certNationalEmblemPicIdF29"
                :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'back', 'manager')"
                :bg-img="require('@/assets/ico/default-idcard-back.svg')"
                @change="clearValidate('managerInfo.certNationalEmblemPicIdF29')"
              />
              <el-input v-show="false" v-model="form.managerInfo.certNationalEmblemPicIdF29" />
            </normal-form-item>
          </template>
          <normal-form-item
            class="row-box-item"
            label="微信业务办理授权函"
            :rules="{ required: true, message: '请上传微信业务办理授权函', trigger: 'change' }"
            prop="managerInfo.wxBusinessF227"
            tooltip="支持文件上传，最大支持10M。"
          >
            <normal-upload
              v-model="form.managerInfo.wxBusinessF227"
              type="doc"
              :need-compress-flag="true"
              @change="clearValidate('managerInfo.wxBusinessF227')"
            />
            <el-input v-show="false" v-model="form.managerInfo.wxBusinessF227" />
          </normal-form-item>
          <a :href="$URL_OSS_CONFIG.WECHAT_ACCREDIT_URL" target="_blank">
            <el-button icon="el-icon-download">下载微信业务办理授权函</el-button>
          </a>
        </div>
        <el-row>
          <el-col>
            <normal-form-item label="管理员姓名" prop="managerInfo.name">
              <el-input
                v-model="form.managerInfo.name"
                type="text"
                placeholder="请输入管理员姓名"
                :maxlength="10"
                show-word-limit
                disabled
              ></el-input>
            </normal-form-item>
          </el-col>
          <el-col class="date-picker-box">
            <el-form-item label="管理员证件类型" prop="managerInfo.certType">
              <el-select v-model="form.managerInfo.certType" placeholder="请选择管理员证件类型">
                <el-option v-for="item in certTypeOptions" :key="item.key" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col>
            <el-form-item label="管理员证件号码" prop="managerInfo.certNo">
              <el-input
                v-model.trim="form.managerInfo.certNo"
                type="text"
                placeholder="请输入管理员证件号码"
                :maxlength="18"
                show-word-limit
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <el-descriptions title="受益人信息">
        <el-descriptions-item label="企业受益人">{{ benefitPerson }}</el-descriptions-item>
      </el-descriptions>
      <el-descriptions :column="1" class="cut-line" :colon="false">
        <el-descriptions-item v-if="benefitPerson === '非法人'">
          <el-table :data="beneficiaryInfoList" style="width: 100%">
            <el-table-column type="index" width="50" label="序号"></el-table-column>
            <el-table-column prop="uboIdDocName" label="姓名"></el-table-column>
            <el-table-column prop="uboIdDocType" label="证件类型">
              <template slot-scope="{ row }">
                {{ row.uboIdDocType | legalCertTypeFormat }}
              </template>
            </el-table-column>
            <el-table-column prop="uboIdDocNumber" label="证件号码"></el-table-column>
            <el-table-column label="证照有效期">
              <template slot-scope="{ row }">
                {{ legalCertDateFormat(row) }}
              </template>
            </el-table-column>
            <el-table-column prop="uboIdDocAddress" label="地址" width="200"></el-table-column>
            <el-table-column prop="uboIdDocType" label="补充证件照" fixed="right" width="110">
              <template slot-scope="{ row }">
                <el-button type="text" @click="openDialog(row)">上传</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions title="费率信息">
        <el-descriptions-item label="基础费率(%)">
          <template slot="label">
            <span>基础费率(%)</span>
            <el-tooltip effect="light" content="不参与活动时的默认费率，由经营类目确定，不可配置" placement="top-start">
              <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
            </el-tooltip>
          </template>
          <span> {{ atCategoryInfo.wxFeeRate | wxFeeRateFormat }}</span>
        </el-descriptions-item>
      </el-descriptions>
      <el-row class="cut-line">
        <el-col>
          <normal-form-item label="参与活动" tooltip="活动开启后无法通过控台修改或关闭">
            <el-switch
              v-model="form.settleFeeRateInfo.activityFlag"
              active-value="Y"
              inactive-value="N"
              :disabled="activeList.length === 0"
            >
            </el-switch>
          </normal-form-item>
        </el-col>
        <template v-if="form.settleFeeRateInfo.activityFlag === 'Y'">
          <el-col>
            <el-form-item label="活动名称" prop="settleFeeRateInfo.activityId">
              <el-select v-model="form.settleFeeRateInfo.activityId" placeholder="请选择活动名称">
                <el-option label="泛行业活动" value="1" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col>
            <normal-form-item label="信用卡费率" prop="settleFeeRateInfo.creditActivitiesRate">
              <el-input
                v-model.trim="form.settleFeeRateInfo.creditActivitiesRate"
                placeholder="请输入信用卡费率"
                maxlength="9"
                @input="handleInput($event, 'creditActivitiesRate')"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col>
            <normal-form-item label="非信用卡费率" prop="settleFeeRateInfo.debitActivitiesRate">
              <el-input
                v-model.trim="form.settleFeeRateInfo.debitActivitiesRate"
                placeholder="请输入非信用卡费率"
                maxlength="9"
                @input="handleInput($event, 'debitActivitiesRate')"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
        </template>
      </el-row>
      <el-descriptions title="结算账户信息"></el-descriptions>
      <div class="cut-line">
        <el-row>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
            <normal-form-item label="选择银行卡" prop="bankAccountInfo.accountNumber">
              <el-select
                v-model="form.bankAccountInfo.accountNumber"
                placeholder="请选择银行卡"
                @change="settleCardChange"
              >
                <el-option
                  v-for="item in validCardList"
                  :key="item.cardNo"
                  :label="`${item.cardNoMask}  ${item.cardName}`"
                  :value="item.cardNo"
                >
                </el-option>
              </el-select>
            </normal-form-item>
          </el-col>
        </el-row>
        <div v-if="form.bankAccountInfo.accountNumber" class="settle-card-container">
          <div class="bank-card-container">
            <img class="bank-icon" :src="settleCard.bankLogoPic" />
            <div class="bank-card-no-mask">{{ settleCard.bankName }}</div>
          </div>
          <div class="card-no-mask-lb">
            {{ settleCard.cardNoMask }}
          </div>
          <div class="settler-container">
            <div class="card-name-lb">{{ settleCard.cardName }}</div>
            <div class="card-name-lb-1">{{ settleCard.mpMask }}</div>
          </div>
          <div class="settler-container">
            <div class="card-type-lb">{{ getCardType(settleCard.cardType) }}</div>
            <div class="card-type-lb-1">{{ settleCard.areaStr }}</div>
          </div>
        </div>
      </div>
      <el-descriptions title="授权配置"></el-descriptions>
      <div class="top-box">
        <i class="tip-icon el-icon-warning"></i>
        <span> 以下APPID及授权网址，请根据自身业务实际情况添加，将用于后续交易 </span>
      </div>
      <!-- <el-descriptions :colon="false" direction="vertical"> -->
      <normal-form-item
        label="选择交易场景"
        prop="salesScenesList"
        :rules="[{ required: true, message: '请选择交易场景', trigger: 'change' }]"
      >
        <el-checkbox-group v-model="form.salesScenesList">
          <el-checkbox label="storeFlag" name="salesScenes">线下场所</el-checkbox>
          <el-checkbox label="mpFlag" name="salesScenes">公众号</el-checkbox>
          <el-checkbox label="miniFlag" name="salesScenes">小程序</el-checkbox>
          <el-checkbox label="appFlag" name="salesScenes">App</el-checkbox>
          <el-checkbox label="webFlag" name="salesScenes">网站</el-checkbox>
          <el-checkbox label="weworkFlag" name="salesScenes">企业微信</el-checkbox>
        </el-checkbox-group>
      </normal-form-item>
      <!-- </el-descriptions> -->
      <el-collapse v-model="activeNames" class="cut-line">
        <!-- 线下门店 -->
        <common-collapse-item
          v-if="form.salesScenesList.includes('storeFlag')"
          head-title="线下场所"
          head-bg-color="grey"
          name="storeFlag"
        >
          <el-row>
            <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12">
              <normal-form-item label="线下场所对应商家AppID" prop="salesScenesInfo.storeAppId">
                <el-input v-model.trim="form.salesScenesInfo.storeAppId" placeholder="请输入线下场所对应商家AppID">
                  <el-select slot="prepend" v-model="appIdType" placeholder="请选择" style="width: 100px">
                    <el-option label="公众号" value="1"></el-option>
                    <el-option label="小程序" value="2"></el-option>
                  </el-select>
                </el-input>
              </normal-form-item>
            </el-col>
          </el-row>
          <div class="row-box">
            <normal-form-item
              class="row-box-item"
              label="店铺门头照"
              :rules="{ required: true, message: '请上传店铺门头照', trigger: 'change' }"
              prop="salesScenesInfo.storeFrontDoorPicF50"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.storeFrontDoorPicF50" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="店铺内景照"
              :rules="{ required: true, message: '请上传店铺内景照', trigger: 'change' }"
              prop="salesScenesInfo.storeInnerPicF49"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.storeInnerPicF49" />
            </normal-form-item>
          </div>
        </common-collapse-item>
        <!-- 公众号 -->
        <common-collapse-item
          v-if="form.salesScenesList.includes('mpFlag')"
          head-title="公众号"
          head-bg-color="grey"
          name="mpFlag"
        >
          <el-row>
            <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12">
              <normal-form-item label="商家公众号AppID" prop="salesScenesInfo.mpAppId">
                <div class="appid-box">
                  <el-input
                    v-model.trim="form.salesScenesInfo.mpAppId"
                    placeholder="请输入商家公众号AppID"
                    :disabled="userHlmChecked"
                  ></el-input>
                  <el-checkbox v-model="userHlmChecked" style="margin-left: 20px" @change="checkedChange">
                    使用汇来米台牌
                  </el-checkbox>
                </div>
              </normal-form-item>
            </el-col>
          </el-row>
          <div class="row-box">
            <normal-form-item
              class="row-box-item"
              label="公众号页面截图一"
              :rules="{ required: true, message: '请上传公众号页面截图', trigger: 'change' }"
              prop="salesScenesInfo.mpPicF95"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.mpPicF95" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="公众号页面截图二"
              :rules="{ required: true, message: '请上传公众号页面截图', trigger: 'change' }"
              prop="salesScenesInfo.mpPicF96"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.mpPicF96" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="公众号页面截图三"
              :rules="{ required: true, message: '请上传公众号页面截图', trigger: 'change' }"
              prop="salesScenesInfo.mpPicF97"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.mpPicF97" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="公众号页面截图四"
              :rules="{ required: true, message: '请上传公众号页面截图', trigger: 'change' }"
              prop="salesScenesInfo.mpPicF98"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.mpPicF98" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="公众号页面截图五"
              :rules="{ required: true, message: '请上传公众号页面截图', trigger: 'change' }"
              prop="salesScenesInfo.mpPicF99"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.mpPicF99" />
            </normal-form-item>
          </div>
        </common-collapse-item>
        <!-- 小程序 -->
        <common-collapse-item
          v-if="form.salesScenesList.includes('miniFlag')"
          head-title="小程序"
          head-bg-color="grey"
          name="miniFlag"
        >
          <el-row>
            <el-col>
              <normal-form-item label="商家小程序AppID" prop="salesScenesInfo.miniAppId">
                <el-input v-model.trim="form.salesScenesInfo.miniAppId" placeholder="请输入商家小程序AppID"></el-input>
              </normal-form-item>
            </el-col>
          </el-row>
          <div class="row-box">
            <normal-form-item
              class="row-box-item"
              label="小程序页面截图一"
              :rules="{ required: true, message: '请上传小程序页面截图', trigger: 'change' }"
              prop="salesScenesInfo.miniPicF60"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.miniPicF60" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="小程序页面截图二"
              :rules="{ required: true, message: '请上传小程序页面截图', trigger: 'change' }"
              prop="salesScenesInfo.miniPicF61"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.miniPicF61" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="小程序页面截图三"
              :rules="{ required: true, message: '请上传小程序页面截图', trigger: 'change' }"
              prop="salesScenesInfo.miniPicF62"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.miniPicF62" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="小程序页面截图四"
              :rules="{ required: true, message: '请上传小程序页面截图', trigger: 'change' }"
              prop="salesScenesInfo.miniPicF63"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.miniPicF63" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="小程序页面截图五"
              :rules="{ required: true, message: '请上传小程序页面截图', trigger: 'change' }"
              prop="salesScenesInfo.miniPicF64"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.miniPicF64" />
            </normal-form-item>
          </div>
        </common-collapse-item>
        <!-- APP -->
        <common-collapse-item
          v-if="form.salesScenesList.includes('appFlag')"
          head-title="App"
          head-bg-color="grey"
          name="appFlag"
        >
          <el-row>
            <el-col>
              <normal-form-item label="商家应用AppID" prop="salesScenesInfo.appId">
                <el-input v-model.trim="form.salesScenesInfo.appId" placeholder="请输入商家应用AppID"></el-input>
              </normal-form-item>
            </el-col>
          </el-row>
          <div class="row-box">
            <normal-form-item
              class="row-box-item"
              label="APP首页截图"
              :rules="{ required: true, message: '请上传APP首页截图', trigger: 'change' }"
              prop="salesScenesInfo.appFrontPageF65"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.appFrontPageF65" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="APP尾页截图"
              :rules="{ required: true, message: '请上传APP尾页截图', trigger: 'change' }"
              prop="salesScenesInfo.appLastPageF66"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.appLastPageF66" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="APP应用内截图"
              :rules="{ required: true, message: '请上传APP应用内截图', trigger: 'change' }"
              prop="salesScenesInfo.appInnerF67"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.appInnerF67" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="APP支付页截图"
              :rules="{ required: true, message: '请上传APP支付页截图', trigger: 'change' }"
              prop="salesScenesInfo.appPageF68"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.appPageF68" />
            </normal-form-item>
          </div>
        </common-collapse-item>
        <!-- PC网站 -->
        <common-collapse-item
          v-if="form.salesScenesList.includes('webFlag')"
          head-title="网站"
          head-bg-color="grey"
          name="webFlag"
        >
          <el-row>
            <el-col>
              <normal-form-item label="商家授权网址AppId" prop="salesScenesInfo.webAppId">
                <el-input v-model.trim="form.salesScenesInfo.webAppId" placeholder="请输入商家授权网址AppId"></el-input>
              </normal-form-item>
            </el-col>
            <el-col>
              <normal-form-item label="授权网址" prop="salesScenesInfo.webDomain">
                <el-input v-model="form.salesScenesInfo.webDomain" placeholder="请输入授权网址"></el-input>
              </normal-form-item>
            </el-col>
          </el-row>
          <div class="row-box">
            <normal-form-item
              class="row-box-item"
              label="网站授权函"
              :rules="{ required: true, message: '请上传网站授权函', trigger: 'change' }"
              prop="salesScenesInfo.webAuthF69"
              tooltip="支持文件上传，最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.webAuthF69" type="doc" />
            </normal-form-item>
            <a href="https://kf.qq.com/faq/180315EZjIfe180315JFFVVr.html" target="_blank">
              <el-button icon="el-icon-download">下载网站授权函模板</el-button>
            </a>
          </div>
        </common-collapse-item>
        <!-- 企业微信 -->
        <common-collapse-item
          v-if="form.salesScenesList.includes('weworkFlag')"
          head-title="企业微信"
          head-bg-color="grey"
          name="weworkFlag"
        >
          <el-row>
            <el-col>
              <normal-form-item label="商家企业微信CorpId" prop="salesScenesInfo.weworkCorpId">
                <el-input v-model.trim="form.salesScenesInfo.weworkCorpId" placeholder="请输入商家企业微信CorpId">
                </el-input>
              </normal-form-item>
            </el-col>
          </el-row>
          <div class="row-box">
            <normal-form-item
              class="row-box-item"
              label="企业微信页面截图一"
              :rules="{ required: true, message: '请上传企业微信页面截图', trigger: 'change' }"
              prop="salesScenesInfo.weworkPicF70"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.weworkPicF70" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="企业微信页面截图二"
              :rules="{ required: true, message: '请上传企业微信页面截图', trigger: 'change' }"
              prop="salesScenesInfo.weworkPicF71"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.weworkPicF71" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="企业微信页面截图三"
              :rules="{ required: true, message: '请上传企业微信页面截图', trigger: 'change' }"
              prop="salesScenesInfo.weworkPicF72"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.weworkPicF72" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="企业微信页面截图四"
              :rules="{ required: true, message: '请上传企业微信页面截图', trigger: 'change' }"
              prop="salesScenesInfo.weworkPicF73"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.weworkPicF73" />
            </normal-form-item>
            <normal-form-item
              class="row-box-item"
              label="企业微信页面截图五"
              :rules="{ required: true, message: '请上传企业微信页面截图', trigger: 'change' }"
              prop="salesScenesInfo.weworkPicF74"
              tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
            >
              <normal-upload v-model="form.salesScenesInfo.weworkPicF74" />
            </normal-form-item>
          </div>
        </common-collapse-item>
      </el-collapse>
      <el-descriptions title="补充材料"></el-descriptions>
      <div class="top-box">
        <i class="tip-icon el-icon-warning"></i>
        <span>
          部分特殊行业需要在进件时上传特殊资质补充材料，请点此前往
          <a style="color: #0d6eff" target="_blank" href="https://kf.qq.com/faq/220228IJb2UV220228uEjU3Q.html">
            微信官网
          </a>
          通过结算规则ID和行业ID确认您的商户是否需要补充材料。 如未上传必要材料，将无法开通直连功能。
        </span>
      </div>
      <el-descriptions>
        <el-descriptions-item label="商户微信结算规则ID">{{ atCategoryInfo.wxSettlementId }}</el-descriptions-item>
        <el-descriptions-item label="商户行业ID"> {{ atCategoryInfo.wxIndustryId }}</el-descriptions-item>
      </el-descriptions>
      <div class="row-box">
        <normal-form-item
          v-if="fileCount > 0"
          class="row-box-item"
          label="特殊资质补充材料一"
          prop="settleFeeRateInfo.identityF75"
          tooltip="支持文件上传，最大支持10M。"
        >
          <normal-upload v-model="form.settleFeeRateInfo.identityF75" />
        </normal-form-item>
        <normal-form-item
          v-if="fileCount > 1"
          class="row-box-item"
          label="特殊资质补充材料二"
          prop="settleFeeRateInfo.identityF76"
          tooltip="支持文件上传，最大支持10M。"
        >
          <normal-upload v-model="form.settleFeeRateInfo.identityF76" />
        </normal-form-item>
        <normal-form-item
          v-if="fileCount > 2"
          class="row-box-item"
          label="特殊资质补充材料三"
          prop="settleFeeRateInfo.identityF77"
          tooltip="支持文件上传，最大支持10M。"
        >
          <normal-upload v-model="form.settleFeeRateInfo.identityF77" />
        </normal-form-item>
        <normal-form-item
          v-if="fileCount > 3"
          class="row-box-item"
          label="特殊资质补充材料四"
          prop="settleFeeRateInfo.identityF78"
        >
          <normal-upload v-model="form.settleFeeRateInfo.identityF78" />
        </normal-form-item>
        <normal-form-item
          v-if="fileCount > 4"
          class="row-box-item"
          label="特殊资质补充材料五"
          prop="settleFeeRateInfo.identityF79"
          tooltip="支持文件上传，最大支持10M。"
        >
          <normal-upload v-model="form.settleFeeRateInfo.identityF79" />
        </normal-form-item>
        <normal-form-item v-if="fileCount < 5" class="row-box-item" label="">
          <div class="avatar-uploader" @click="fileCount++">
            <i class="el-icon-plus avatar-uploader-icon"></i>
          </div>
        </normal-form-item>
      </div>
    </el-form>
    <div class="drawer-footer">
      <el-button class="btn-plain" @click="$emit('closeDrawer')"> 取消</el-button>
      <el-button type="primary" :disabled="confirmDisable" @click="submit"> 确定</el-button>
    </div>
    <el-dialog title="补充证件照" :visible.sync="dialogVisible" width="30%" :modal="false">
      <el-descriptions :column="1">
        <el-descriptions-item label="姓名">
          {{ dialogBenefitInfo.uboIdDocName }}
        </el-descriptions-item>
        <el-descriptions-item label="证件类型">
          {{ dialogBenefitInfo.uboIdDocType | legalCertTypeFormat }}
        </el-descriptions-item>
        <el-descriptions-item label="证件号码">{{ dialogBenefitInfo.uboIdDocNumber }}</el-descriptions-item>
        <el-descriptions-item label="证照有效期">{{ legalCertDateFormat(dialogBenefitInfo) }}</el-descriptions-item>
        <el-descriptions-item label="地址">{{ dialogBenefitInfo.uboIdDocAddress }}</el-descriptions-item>
      </el-descriptions>
      <el-form :model="dialogBenefitInfo">
        <el-row v-if="dialogBenefitInfo.uboIdDocType === '00'">
          <el-col>
            <normal-form-item
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="身份证人像面"
              :rules="{ required: true, message: '请上传身份证人像面', trigger: 'change' }"
              prop="uboCertPicIdF229"
            >
              <normal-upload
                v-model="dialogBenefitInfo.uboCertPicIdF229"
                :on-success="(r, f) => handelImgUploadSuccessCallback(r, f, 'front')"
                :bg-img="require('@/assets/ico/default-idcard-front.svg')"
              />
            </normal-form-item>
          </el-col>
          <el-col>
            <normal-form-item
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="身份证国徽面"
              :rules="{ required: true, message: '请上传身份证国徽面', trigger: 'change' }"
              prop="uboCertPicIdF228"
            >
              <normal-upload
                v-model="dialogBenefitInfo.uboCertPicIdF228"
                :bg-img="require('@/assets/ico/default-idcard-back.svg')"
              />
            </normal-form-item>
          </el-col>
        </el-row>
        <el-row v-else>
          <el-col>
            <normal-form-item
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="证件正面照片"
              :rules="{ required: true, message: '请上传证件正面照片', trigger: 'change' }"
              prop="uboCertPicIdF228"
            >
              <normal-upload
                v-model="dialogBenefitInfo.uboCertPicIdF228"
                :bg-img="require('@/assets/ico/default-other-card.svg')"
              />
            </normal-form-item>
          </el-col>
          <el-col>
            <normal-form-item
              tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
              label="证件反面照片"
              :rules="{ required: true, message: '请上传证件反面照片', trigger: 'change' }"
              prop="uboCertPicIdF229"
            >
              <normal-upload
                v-model="dialogBenefitInfo.uboCertPicIdF229"
                :bg-img="require('@/assets/ico/default-other-card.svg')"
              />
            </normal-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import { multiply } from 'lodash-es';
import { openWxDirect, queryPlatFormHuifuId, queryWxDirect } from '../../../../../src/api/bffcustmng/merchant'; // 枚举常量
import { queryBindBankList } from '../../../../../src/api/bffcustmng/settle';
import { CUST_MAP, IDENTITY_MAP } from '../../../../../src/config/enum-map/base-info-enum';
import { OPEN_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import { validTimes } from '../../../../../src/utils/bffcustmng/common';
import { wxDirectConfigForm } from '../../../../../src/config/default-form/direct';
import { idCardIdentify, queryIdCardIdentify, queryAreaString } from '../../../../../src/api/bffcustmng/common'; //调用bff OCR识别
import { endLoading, startLoading } from '../../../../../src/utils/loading';
import { formatFeeRate } from '../../../../../src/utils/comm';
import CommonCollapseItem from '../../../../../src/components/Common/CollapseItem.vue';

export default {
  name: 'MerchantDetailWechatPay',
  components: {
    CommonCollapseItem,
  },
  filters: {
    custTypeFormat(value) {
      return CUST_MAP[value] || value;
    },
    configFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    legalCertTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
    wxFeeRateFormat(value) {
      return multiply(value, 100);
    },
  },
  props: {
    propsWxDirectConfig: {
      type: Object,
      default: null,
    },
    drawerVisible: {
      type: Boolean,
      default: false,
    },
    propsMerchantDetailInfo: {
      type: Object,
      default: null,
    },
    atCategoryInfo: {
      type: Object,
      default: null,
    },
    permissionConfig: {
      type: Object,
      default: null,
    },
  },
  data() {
    /**
     * 信用卡活动费率校验
     * @param {String} newValue
     */
    var validateWH01Rate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.WH01Rate, '信用卡');
    };
    /**
     * 非信用卡活动费率校验
     * @param {String} newValue
     */
    var validateWH02Rate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.WH02Rate, '非信用卡');
    };

    return {
      validCardList: [],
      userHlmChecked: false,
      settleCard: {
        areaStr: '',
      },
      appIdType: '1',
      form: JSON.parse(JSON.stringify(wxDirectConfigForm)),
      dialogVisible: false,
      dialogBenefitInfo: {},
      certTypeOptions: [{ label: '身份证', value: '00' }],
      fromRules: {
        'managerInfo.type': [{ required: true, message: '请选择管理员身份', trigger: 'change' }],
        'managerInfo.name': { required: true, message: '请输入管理员姓名', trigger: 'blur' },
        'managerInfo.certNo': { required: true, message: '请输入管理员证件号码', trigger: 'blur' },
        'managerInfo.certType': { required: true, message: '请选择管理员证件类型', trigger: 'change' },
        'bankAccountInfo.accountNumber': { required: true, message: '请选择银行卡', trigger: 'change' },
        'settleFeeRateInfo.activityFlag': { required: true, message: '请选择参与活动', trigger: 'change' },
        'settleFeeRateInfo.activityId': { required: true, message: '请选择活动名称', trigger: 'change' },
        'settleFeeRateInfo.creditActivitiesRate': [
          { required: true, message: '请输入信用卡费率', trigger: 'blur' },
          { validator: validateWH01Rate, trigger: ['blur', 'change'] },
        ],
        'settleFeeRateInfo.debitActivitiesRate': [
          { required: true, message: '请输入非信用卡费率', trigger: 'blur' },
          { validator: validateWH02Rate, trigger: ['blur', 'change'] },
        ],
        'salesScenesInfo.storeAppId': { required: true, message: '请输入线下场所对应商家AppId', trigger: 'blur' },
        'salesScenesInfo.mpAppId': { required: true, message: '请输入公众号AppId', trigger: 'blur' },
        'salesScenesInfo.appId': { required: true, message: '请输入应用AppId', trigger: 'blur' },
        'salesScenesInfo.miniAppId': { required: true, message: '请输入小程序AppId', trigger: 'blur' },
        'salesScenesInfo.webAppId': { required: true, message: '请输入授权网址AppId', trigger: 'blur' },
        'salesScenesInfo.webDomain': { required: true, message: '请输入授权网址', trigger: 'blur' },
        'salesScenesInfo.weworkCorpId': { required: true, message: '请输入企业微信CorpId', trigger: 'blur' },
      },
      activeNames: ['appFlag', 'miniFlag', 'mpFlag', 'storeFlag', 'webFlag', 'weworkFlag'],
      fileCount: 1,
      confirmDisable: false,
      feeRateDisable: false,
      hasRate: '',
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'channelDetail']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 渠道商信用卡活动费率
    WH01Rate() {
      return this.getChannelFeeForType('WH01');
    },
    // 渠道商非信用卡活动费率
    WH02Rate() {
      return this.getChannelFeeForType('WH02');
    },
    // 开通状态
    openStatus: function () {
      return this.propsWxDirectConfig?.baseInfo?.openStatus || '';
    },
    // 受益人
    benefitPerson: function () {
      const { custType, entBaseInfo } = this.propsMerchantDetailInfo;
      // 企业商户
      if (custType === '1') {
        return entBaseInfo?.legalCertInfo.isBenefitPerson === 'Y' ? '法人' : '非法人';
      }
      return '法人';
    },
    // 受益人列表
    beneficiaryInfoList: function () {
      return this.propsMerchantDetailInfo?.entBaseInfo?.legalCertInfo?.beneficiaryInfoList || [];
    },
    // // 结算卡列表
    // bankCardList: function () {
    //   const { accountInfoList = [] } = this.propsMerchantDetailInfo?.productInfo;
    //   const cardList = [];
    //   accountInfoList.forEach((item) => {
    //     //
    //     if (item?.settleConfigInfo?.settleCard) {
    //       cardList.push(item?.settleConfigInfo?.settleCard);
    //     }
    //   });
    //   return cardList;
    // },

    // 活动列表
    activeList: function () {
      // 直连业务配置存在
      if (this.channelDetail?.channelDirectBusiConfs?.length) {
        const wechatObj = this.channelDetail?.channelDirectBusiConfs.find(({ payWay }) => payWay === 'W');
        return wechatObj?.feeRateConfs || [];
      }
      return [];
    },
  },
  watch: {
    propsWxDirectConfig: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 值存在
        if (newValue) {
          Object.assign(this.form, newValue);
          // 场景多选框数据回显
          if (newValue?.salesScenesInfo) {
            const { storeFlag, mpFlag, miniFlag, appFlag, webFlag, weworkFlag } = newValue?.salesScenesInfo;
            const map = {
              storeFlag,
              mpFlag,
              miniFlag,
              appFlag,
              webFlag,
              weworkFlag,
            };
            for (const key in map) {
              // 场景开通
              if (map[key] === 'Y') {
                this.form.salesScenesList.push(key);
              }
            }
          }
        }
      },
    },
    // validCardList: {
    //   deep: true,
    //   immediate: true,
    //   /**
    //    * 监听传入数据，回显页面
    //    * @param {Object} newValue
    //    */
    //   handler(newValue) {
    //     // newValue
    //     if (newValue?.length) {
    //       this.form.bankAccountInfo.accountNumber = newValue[0]?.cardNo;
    //       this.settleCardChange(this.form.cardNo);
    //     }
    //   },
    // },
  },
  methods: {
    // 数据初始化
    async initData() {
      this.form.managerInfo.name = this.propsMerchantDetailInfo?.entBaseInfo?.contactInfo?.contactName;
      await this.queryBankCardList();
      // await this.getHeadMerchantFee();
    },
    /**
     * 使用汇来米配置
     * @param {*} val
     * @return {*}
     */
    checkedChange(val) {
      //
      if (val) {
        this.form.salesScenesInfo.mpAppId = 'wxf3f3dd77f7a2c515';
      } else {
        this.form.salesScenesInfo.mpAppId = '';
      }
    },
    /**
     * 查询银行卡列表
     * @param {Object} params
     */
    async queryBankCardList() {
      const { huifuId, productInfo } = this.propsMerchantDetailInfo;
      const defaultParams = {
        huifuId: huifuId,
        productId: productInfo.productId,
        showAcctListFlag: 'Y',
      };
      try {
        this.isLoading = true;
        const { data = {} } = await queryBindBankList(defaultParams);
        this.isLoading = false;
        // 有银行卡
        if (data.resultList?.length) {
          // 有效银行卡
          this.validCardList = data.resultList.filter((item) => item.status === 'N');
        }
      } catch (error) {
        this.isLoading = false;
      }
    },
    /**
     * 选择银行卡
     */
    settleCardChange(cardNo) {
      const settleCardList = this.validCardList.filter((item) => item.cardNo === cardNo) || [];
      this.settleCard = settleCardList[0] || {};
      this.form.bankAccountInfo.accountNumber = cardNo;
      this.getBankArea();
    },
    /**
     * 获取银行地区
     */
    async getBankArea() {
      // 获取所有银行名称的省市id
      // 根据省市id的数组，获取对应中文
      const res = await queryAreaString({
        addrList: [`${this.settleCard.provId}-${this.settleCard.areaId}`],
      });
      //
      if (res.data && res.data?.length > 0) {
        this.settleCard.areaStr = res.data[0];
      }
    },
    /**
     *
     * @param {*} type
     */
    getCardType(type) {
      const map = {
        0: '对公',
        1: '对私法人',
        2: '对私非法人',
      };
      return map[type] || type;
    },
    /**
     * 参与活动开关打开
     * @param {string} value
     */
    openRateMessage(value) {
      // 活动开关打开 平台商户没有配置费率
      if (value === 'Y' && this.hasRate === false) {
        this.$message.error('所属平台商户未配置费率，请先为平台商户开通并配置费率。');
      }
    },
    // 获取平台商户直连配置费率
    async getHeadMerchantFee() {
      const { merType, huifuId, productInfo } = this.propsMerchantDetailInfo;
      //非平台商户
      if (merType !== '2' && merType !== 'L0') {
        try {
          const { data: resData } = await queryPlatFormHuifuId({ branchHuifuId: huifuId });
          // 平台商户的商户号存在
          if (resData?.platformHuifuId) {
            this.feeRateDisable = true;
            const { data } = await queryWxDirect({
              huifuId: resData?.platformHuifuId,
              productId: productInfo?.productId,
            });
            // 费率信息存在
            if (data?.settleFeeRateInfo) {
              const { creditActivitiesRate, debitActivitiesRate } = data?.settleFeeRateInfo;
              // eslint-disable-next-line max-depth
              if (creditActivitiesRate && debitActivitiesRate) {
                this.form.settleFeeRateInfo.creditActivitiesRate = creditActivitiesRate;
                this.form.settleFeeRateInfo.debitActivitiesRate = debitActivitiesRate;
                this.hasRate = true;
                return;
              }
            }

            this.hasRate = false;
          }
        } catch (error) {
          this.hasRate = false;
        }
      }
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, feeRate, feeType) {
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (Number(value) < feeRate) {
        // 下级商户
        if (this.permissionConfig) {
          callback(new Error(feeType + '费率不能低于上级配置价格' + feeRate + '%'));
        } else {
          callback(new Error(feeType + '费率不能低于渠道商底价' + feeRate + '%'));
        }
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商支付宝费率
     * @description:
     * @param {*} type
     * @return {*} rate
     */
    getChannelFeeForType(type) {
      // 下级商户权限
      if (this.permissionConfig) {
        const { wxDirectConfig } = this.permissionConfig?.otherPayConf || {};
        return type === 'WH01' ? wxDirectConfig?.creditFeeRate : wxDirectConfig?.debitFeeRate;
      }
      const configItem = this.channelDetail?.floorFeeConfigList.find(({ busiType }) => busiType === type);
      return configItem?.feeFormulaDescDetail?.rate || 0;
    },
    /**
     * 费率金额判断
     * @param {*} val
     * @param {*} type
     * @return {*}
     */
    handleInput(val, type) {
      this.form.settleFeeRateInfo[type] = formatFeeRate(val, 100);
    },
    /**
     * 表单校验移除
     * @param {*} props
     * @return {*}
     */
    clearValidate(props) {
      this.$refs.formRef.clearValidate(props);
    },
    /**
     * ocr图片识别上传成功回调
     * @param {*} resp
     * @param {*} file
     * @param {*} picFlag
     */
    async handelImgUploadSuccessCallback(resp, file, picFlag, type) {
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
        this.heartbeatQuery(tokenNo, picFlag, type);
      } catch (e) {
        endLoading();
      }
    },
    /**
     * 循环查询上传的身份证照片信息
     * @param {string} ocrSeqId 图片的koken_no
     * @param {string} picFlag front-正面，back-反面
     */
    heartbeatQuery(ocrSeqId, picFlag, type) {
      // 不存在token_no
      if (!ocrSeqId) {
        return;
      }
      let flag = 0;
      // eslint-disable-next-line complexity
      const intFlag = setInterval(async () => {
        flag++;
        const { data } = await queryIdCardIdentify({ ocrSeqId });
        const { fullName, idNumber, expireDate } = data || {};
        // 带背景正面
        if (picFlag === 'front') {
          // 管理员
          if (type === 'manager') {
            const { name, certNo } = this.form?.managerInfo;

            // 识别到法人姓名及证件号码，且跟填写的不一致
            if (fullName && idNumber && (name !== fullName || certNo !== idNumber)) {
              this.openMessage();
            }
            //正面 法人姓名/证件号码
            if (fullName || idNumber) {
              clearInterval(intFlag);
              endLoading();
              this.form.managerInfo.name = fullName || name;
              this.form.managerInfo.certNo = idNumber || certNo;
            }
          } else {
            const { uboIdDocName, uboIdDocNumber } = this.dialogBenefitInfo;
            // 识别到法人姓名及证件号码，且跟填写的不一致
            if (fullName && idNumber && (uboIdDocName !== fullName || uboIdDocNumber !== idNumber)) {
              this.$message({ message: '您上传证件与预留信息不符，请确认后再传', type: 'warning' });
            }
          }
        } //背面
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
              // 识别到开始日期
              if (begin) {
                this.form.managerInfo.certBeginDate = begin;
              }
              // 识别到结束日期
              if (end) {
                this.form.managerInfo.certEndDate = end === '长期' ? '' : end;
                this.form.managerInfo.validityType = end === '长期' ? 'Y' : 'N';
              }
            }
          }
        }
        // flag=5
        if (flag === 5) {
          clearInterval(intFlag);
          endLoading();
        }
      }, 1000);
    },
    // 页面信息确认提示
    openMessage() {
      this.$message({
        message: '图片识别成功，若信息不正确可进行调整',
        type: 'success',
      });
    },
    /**
     * 证照有效期format
     * @param {*} info
     * @return {*}
     */
    legalCertDateFormat(info) {
      const { uboPeriodBegin, uboPeriodEnd, uboValidityType } = info;
      return validTimes(uboPeriodBegin, uboPeriodEnd, uboValidityType);
    },
    /**
     * 打开弹窗
     * @param {*} row
     * @return {*}
     */
    openDialog(row) {
      this.dialogBenefitInfo = row;
      this.dialogVisible = true;
    },
    // 提交数据
    submit() {
      this.$refs.formRef.validate(async (valid) => {
        // 表单校验
        if (valid) {
          this.confirmDisable = true;
          try {
            const reqData = JSON.parse(JSON.stringify(this.form));
            const { huifuId, productInfo } = this.propsMerchantDetailInfo;
            const { wxSettlementId, wxIndustryName } = this.atCategoryInfo;
            // 受益人为非法人
            if (this.benefitPerson === '非法人') {
              reqData.isBenefitPerson = 'N';
              reqData.beneficiaryInfoList = this.beneficiaryInfoList;
            } else {
              reqData.isBenefitPerson = 'Y';
            }
            reqData.upperHuifuId = this.channel_huifu_id;
            reqData.huifuId = huifuId;
            reqData.productId = productInfo.productId;
            reqData.operatorHuifuId = this.channel_huifu_id;
            reqData.settleFeeRateInfo.qualificationType = wxIndustryName;
            reqData.settleFeeRateInfo.settlementId = wxSettlementId;
            // 非平台商户不传费率
            // if (this.feeRateDisable) {
            //   delete reqData.settleFeeRateInfo.creditActivitiesRate;
            //   delete reqData.settleFeeRateInfo.debitActivitiesRate;
            // }
            // 场景开关
            if (reqData?.salesScenesList?.length) {
              reqData?.salesScenesList.forEach((val) => {
                reqData.salesScenesInfo[val] = 'Y';
              });
              delete reqData.salesScenesList;
            }
            delete reqData.baseInfo;
            const { data } = await openWxDirect(reqData);
            this.confirmDisable = false;
            this.$emit('openConfirm', data);
          } catch (error) {
            this.confirmDisable = false;
          }
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.content {
  padding: 0 24px 90px 24px;
  background: #fff;
  border-radius: 12px;

  .top-box {
    display: flex;
    align-items: flex-start;
    padding: 10px;
    margin-bottom: 24px;
    background: #e8f3ff;
    line-height: 22px;

    .tip-icon {
      padding-right: 4px;
      color: #0d6eff;
      line-height: 22px;
    }
  }

  ::v-deep .el-form-item__error {
    white-space: nowrap;
  }
}

.cut-line {
  padding-bottom: 16px;
  border-bottom: 1px dashed #e5e6ebff;
}

.row-box {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;

  &-item {
    margin-right: 24px;
  }
}

.tooltips-icon {
  padding-left: 4px;
}

.avatar-uploader {
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
}

.avatar-uploader:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  width: 128px;
  height: 124px;
  color: #8c939d;
  font-size: 28px;
  line-height: 124px;
  text-align: center;
}

.drawer-footer {
  position: absolute;
  z-index: 999;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 14px 0;
  border-top: 1px solid #e5e6eb;
  background: #fff;
  text-align: center;
}

.bank-card-container {
  display: flex;
  align-items: center;
}

.bank-icon {
  width: 16px;
  height: 16px;
}

.bank-card-no-mask {
  margin-left: 8px;
  color: #1d2129;
  font-size: 14px;
  font-weight: 400;
}

.bank-card-holder {
  margin-left: 8px;
  color: #1d2129;
  font-size: 14px;
  font-weight: 400;
}

.settle-card-container {
  width: 300px;
  height: 158px;
  padding: 14px;
  border: 1px solid #e5e6ebff;
  margin-bottom: 24px;
  border-radius: 8px;
  opacity: 1;
}

.card-no-mask-lb {
  margin-top: 16px;
  color: #1d2129;
  font-size: 20px;
}

.settler-container {
  display: flex;
  align-items: center;
  margin-top: 16px;
}

.card-name-lb {
  color: #1d2129;
  font-size: 14px;
}

.card-name-lb-1 {
  margin-left: 8px;
  color: #1d2129;
  font-size: 14px;
}

.card-type-lb {
  color: #86909c;
  font-size: 14px;
}

.card-type-lb-1 {
  margin-left: 8px;
  color: #86909c;
  font-size: 14px;
}

.appid-box {
  display: flex;
  width: 100%;
}
</style>
