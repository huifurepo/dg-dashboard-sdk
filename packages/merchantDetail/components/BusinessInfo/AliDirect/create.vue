<!-- 支付宝直连创建 -->
<template>
  <div class="content">
    <el-form ref="formRef" :model="form" label-position="top" :rules="fromRules">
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
      <el-descriptions title="商户信息">
        <el-descriptions-item label="商户名称">
          {{ propsMerchantDetailInfo.merName }}
        </el-descriptions-item>
        <el-descriptions-item label="商户身份">
          {{ propsMerchantDetailInfo.custType | custTypeFormat }}
        </el-descriptions-item>
        <el-descriptions-item label="商户号">{{ propsMerchantDetailInfo.huifuId }}</el-descriptions-item>
      </el-descriptions>
      <el-row class="cut-line">
        <el-col>
          <normal-form-item label="商户支付宝商户号" prop="aliAccount">
            <span slot="tooltip">
              商户打开
              <a style="color: #0d6eff" target="_blank" href="https://b.alipay.com">支付宝官网</a>
              登录支付宝账号后，可查看支付宝商户号（2088开头）。
            </span>
            <el-input v-model="form.aliAccount" type="text" placeholder="请输入商户支付宝商户号"></el-input>
          </normal-form-item>
        </el-col>
        <el-col>
          <normal-form-item label="商户交易手续费率" prop="feeRate">
            <el-input
              v-model="form.feeRate"
              placeholder="请输入商户交易手续费率"
              maxlength="9"
              @input="handleInput($event)"
            >
              <span slot="suffix">%</span>
            </el-input>
          </normal-form-item>
        </el-col>
      </el-row>
      <el-row class="cut-line" style="margin-top: 20px">
        <el-col>
          <normal-form-item label="开通产品">
            <el-checkbox v-model="checkedAli" disabled
              >当面付
              <el-tooltip
                class="item"
                effect="dark"
                content="商家开通支付宝直连功能需默认开通当面付产品。"
                placement="top-start"
              >
                <i class="el-icon-question"></i>
              </el-tooltip>
            </el-checkbox>
            <el-checkbox v-if="propsAliDirectMiniFlag" v-model="form.miniOpenFlag" true-label="Y" false-label="N">
              小程序
            </el-checkbox>
          </normal-form-item>
        </el-col>
        <el-col v-if="form.miniOpenFlag === 'Y' && propsAliDirectMiniFlag">
          <normal-form-item label="小程序APPID" prop="miniAppId">
            <el-input v-model="form.miniAppId" placeholder="请输入小程序APPID" maxlength="64" />
          </normal-form-item>
        </el-col>
      </el-row>
      <el-descriptions title="补充材料"></el-descriptions>
      <div class="top-box">
        <i class="tip-icon el-icon-warning"></i>
        <span>
          部分特殊行业需要在进件时上传补充材料，请点此前往
          <a style="color: #0d6eff" target="_blank" href="https://opendocs.alipay.com/common/02khjv">支付宝官网</a>
          通过商户支付宝二级类目code确认您的商户是否需要补充材料。 如未上传必要材料，将无法开通直连功能。
        </span>
      </div>
      <el-descriptions>
        <el-descriptions-item label="商户支付宝二级类目code">
          {{ atCategoryInfo.aliShopIndustryCategoryTwoCode }}
        </el-descriptions-item>
      </el-descriptions>
      <div class="row-box">
        <normal-form-item
          class="row-box-item"
          label="店铺门头照"
          :rules="{ required: true, message: '请上传店铺门头照', trigger: 'change' }"
          prop="shopFrontDoorF50"
          tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
        >
          <normal-upload v-model="form.shopFrontDoorF50" />
        </normal-form-item>
        <normal-form-item
          class="row-box-item"
          label="企业特殊资质图片"
          tooltip="仅支持JPG，JPEG，PNG图片，图片最大支持10M。"
          prop="additionalF47"
        >
          <normal-upload v-model="form.additionalF47" />
        </normal-form-item>
        <normal-form-item
          class="row-box-item"
          label="营业执照授权函"
          tooltip="个体工商户如果使用总公司或其他公司的营业执照认证时需上传该授权函图片。"
          prop="businessLicenseAuthPicF48"
        >
          <normal-upload v-model="form.businessLicenseAuthPicF48" />
        </normal-form-item>
      </div>
    </el-form>
    <div class="drawer-footer">
      <el-button class="btn-plain" @click="$emit('closeDrawer')"> 取消</el-button>
      <el-button type="primary" :disabled="confirmDisable" @click="submit"> 确定</el-button>
    </div>
  </div>
</template>
<script>
// vuex
// import { mapGetters } from 'vuex';
import { openAliDirect, queryAliDirect, queryPlatFormHuifuId } from '../../../../../src/api/bffcustmng/merchant'; // 枚举常量
import { CUST_MAP, IDENTITY_MAP } from '../../../../../src/config/enum-map/base-info-enum';
import { OPEN_STATUS_DIRECT_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import { aliDirectConfigForm } from '../../../../../src/config/default-form/direct';
import { formatFeeRate } from '../../../../../src/utils/comm';

export default {
  name: 'MerchantDetailWechatPay',
  components: {},
  filters: {
    custTypeFormat(value) {
      return CUST_MAP[value] || value;
    },
    configFlagFormat(value) {
      return OPEN_STATUS_DIRECT_MAP[value] || '未开通';
    },
    legalCertTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
  },
  props: {
    propsAliDirectConfig: {
      type: Object,
      default: null,
    },
    propsWechatPayConfig: {
      type: Object,
      default: () => ({}),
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
    propsAliDirectMiniFlag: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    /**
     * 信用卡活动费率校验
     * @param {String} newValue
     */
    var validateAH01Rate = (rule, value, callback) => {
      this.validfeeRate(value, callback, this.AH01Rate, '商户交易');
    };
    return {
      form: JSON.parse(JSON.stringify(aliDirectConfigForm)),
      fromRules: {
        aliAccount: { required: true, message: '请输入商户支付宝账号', trigger: 'blur' },
        miniAppId: { required: true, message: '请输入小程序APPID', trigger: 'blur' },
        feeRate: [
          { required: true, message: '请输入商户交易手续费率', trigger: 'blur' },
          { validator: validateAH01Rate, trigger: 'blur' },
        ],
      },
      fileCount: 1,
      confirmDisable: false,
      feeRateDisable: false,
      checkedAli: true,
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
    AH01Rate() {
      return this.getChannelFeeForType('AH01');
    },
    // 开通状态
    openStatus: function () {
      return this.form?.baseInfo?.openStatus || '';
    },
  },
  watch: {
    propsAliDirectConfig: {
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
        }
      },
    },
  },
  methods: {
    // 获取平台商户直连配置费率
    async getHeadMerchantFee() {
      const { merType, huifuId, productInfo } = this.propsMerchantDetailInfo;
      //非平台商户
      if (merType !== '2' && huifuId && merType !== 'L0') {
        try {
          const { data: resData } = await queryPlatFormHuifuId({ branchHuifuId: huifuId });
          // 平台商户的商户号存在
          if (resData?.platformHuifuId) {
            this.feeRateDisable = true;
            const { data } = await queryAliDirect({
              huifuId: resData?.platformHuifuId,
              productId: productInfo?.productId,
            });
            // 费率存在
            if (data?.feeRate) {
              this.form.feeRate = data?.feeRate || '';
            } else {
              this.$message.error('所属上级商户未配置费率，请先为上级商户开通并配置费率。');
            }
          }
        } catch (error) {
          this.$message.error('所属上级商户未配置费率，请先为上级商户开通并配置费率。');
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
          callback(new Error(feeType + '手续费率不能低于渠道商底价' + feeRate + '%'));
        }
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeType + '手续费率不能大于100！'));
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
        const { aliDirectConfig } = this.permissionConfig?.otherPayConf || {};
        return aliDirectConfig?.feeRate || 0;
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
    handleInput(val) {
      this.form.feeRate = formatFeeRate(val, 100);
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
            reqData.upperHuifuId = this.channel_huifu_id;
            reqData.huifuId = huifuId;
            reqData.operatorHuifuId = this.channel_huifu_id;
            reqData.productId = productInfo.productId;
            // 非平台商户不传费率
            // if (this.feeRateDisable) {
            //   delete reqData.feeRate;
            // }
            delete reqData.baseInfo;
            const { data } = await openAliDirect(reqData);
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
}

.cut-line {
  padding-bottom: 16px;
  border-bottom: 1px dashed #e5e6ebff;
}

.row-box {
  display: flex;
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
</style>
