<!-- 支付宝直连详情 -->
<template>
  <div class="content">
    <el-descriptions class="cut-line" :column="2">
      <el-descriptions-item label="申请单号">
        <template slot="label">
          <span>申请单号</span>
          <el-tooltip
            effect="light"
            content="此申请单号为微信支付宝返回单号，可在对应控台查询，非申请单号"
            placement="top-start"
          >
            <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          </el-tooltip>
        </template>
        <p>
          <span v-if="aliDirectConfig.baseInfo && aliDirectConfig.baseInfo.orderNo">
            {{ aliDirectConfig.baseInfo.orderNo }}(当面付) </span
          ><br />
          <span v-if="aliDirectConfig.miniInfo && aliDirectConfig.miniInfo.orderNo">
            {{ aliDirectConfig.miniInfo.orderNo }}(小程序)
          </span>
        </p>
      </el-descriptions-item>
      <template v-if="openStatus === 'Y'">
        <el-descriptions-item label="支付宝子商户号">{{ aliDirectConfig.baseInfo.aliSubMchId }}</el-descriptions-item>
      </template>
    </el-descriptions>
    <el-descriptions title="商户信息" class="cut-line">
      <el-descriptions-item label="商户名称">
        {{ propsMerchantDetailInfo.merName }}
      </el-descriptions-item>
      <el-descriptions-item label="商户身份">
        {{ propsMerchantDetailInfo.custType | custTypeFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="商户号">{{ propsMerchantDetailInfo.huifuId }}</el-descriptions-item>
      <el-descriptions-item label="商户支付宝商户号">{{ aliDirectConfig.aliAccount }}</el-descriptions-item>
      <el-descriptions-item label="商户交易手续费率(%)">{{ aliDirectConfig.feeRate }}</el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="产品列表" :column="1" class="cut-line" :colon="false">
      <el-descriptions-item v-if="openStatus === 'C' || miniOpenStatus === 'C'">
        <div class="top-box">
          <div class="tip-content">
            <p class="tip-title">
              <i class="tip-icon el-icon-warning"></i>
              支付宝直连业务开通进入待签约状态，请按如下步骤完成签约流程：
            </p>
            <p>1.点击右侧复制签约链接或分享签约二维码分享给商户支付宝账号拥有者</p>
            <p>2.打开支付宝APP，登录商户绑定的支付宝账号扫描签约二维码打开签约页</p>
            <p>3.通过消息Tab找到“商家平台待办申请待确认”，进入待办页面</p>
            <p>4.可单个或批量完成签约</p>
            <p class="tip-title">
              <i class="tip-icon el-icon-warning"></i>
              签约结果需手动刷新页面更新
            </p>
          </div>
        </div>
      </el-descriptions-item>
      <el-descriptions-item>
        <el-table :data="tableData" style="width: 100%">
          <el-table-column prop="title" label="产品"></el-table-column>
          <el-table-column prop="openStatus" label="开通状态" fixed="right">
            <template slot-scope="{ row }">
              <el-tooltip
                v-if="row.openStatus === 'N'"
                class="item"
                effect="dark"
                :content="row.refuseReason"
                placement="top-start"
              >
                <span class="failed">审核拒绝</span>
              </el-tooltip>
              <span v-else-if="row.openStatus === 'Y'" style="color: #00b42a">已开通</span>
              <span v-else-if="row.openStatus === 'C'" style="color: #ff7d00">待签约</span>
              <span v-else>{{ row.openStatus | configFlagFormat }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="openStatus" label="操作" fixed="right" width="290px">
            <template slot-scope="{ row }">
              <el-button v-if="!row.openStatus" type="text" @click="dialogVisible = true"> 开通 </el-button>
              <el-button v-if="openStatus === 'N' || openStatus === 'F'" type="text" @click="dialogVisible = true">
                重新开通
              </el-button>
              <div v-if="row.openStatus === 'C'">
                <el-button style="margin-right: 5px" type="text" @click="copyExample(row.signUrl)">
                  <i class="custom-icon share" />
                  复制签约链接
                </el-button>
                <el-popover v-model="popoverVisible" placement="bottom" width="166" trigger="hover">
                  <div class="code-box">
                    <normal-code
                      ref="qrcodecc"
                      class="code-box-fq"
                      :text="row.signUrl"
                      width="142"
                      height="142"
                    ></normal-code>
                  </div>
                  <el-button slot="reference" type="text">
                    <i class="custom-icon erweima" />
                    分享签约二维码
                  </el-button>
                </el-popover>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="补充材料">
      <el-descriptions-item label="商户支付宝二级类目code">
        {{ atCategoryInfo.aliShopIndustryCategoryTwoCode }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions direction="vertical" :column="6" :colon="false">
      <el-descriptions-item v-for="(item, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <ImagePreview :preview-pic-list="previewList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
    <el-dialog :visible.sync="dialogVisible" title="支付宝直连小程序开通" width="50%" append-to-body>
      <el-form ref="brandRef" :model="form" :rules="fromRules">
        <normal-form-item label="小程序APPID" prop="miniAppId">
          <el-input v-model="form.miniAppId" type="text" placeholder="请输入小程序APPID" maxlength="64"></el-input>
        </normal-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :disabled="submitDisabled" @click="submit">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
// 枚举常量
import { GetFileObj, validTimes, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
import { CUST_MAP, IDENTITY_MAP, MANAGER_TYPE_MAP } from '../../../../../src/config/enum-map/base-info-enum';
import { OPEN_STATUS_DIRECT_MAP, OPEN_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import { aliDirectConfigForm } from '../../../../../src/config/default-form/direct';
// 组件
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
import { openAliDirect } from '../../../../../src/api/bffcustmng/merchant';
import { cloneDeep } from 'lodash-es';

export default {
  name: 'MerchantDetailBusiness',
  components: { ImagePreview },
  filters: {
    managerTypeFormat(value) {
      return MANAGER_TYPE_MAP[value] || value;
    },
    custTypeFormat(value) {
      return CUST_MAP[value] || value;
    },
    configFlagFormat(value) {
      return OPEN_STATUS_DIRECT_MAP[value] || '未开通';
    },
    activityFlagFormat(value) {
      return OPEN_STATUS_MAP[value] || '未开通';
    },
    certTypeFormat(value) {
      return IDENTITY_MAP[value] || value;
    },
  },
  props: {
    propsMerchantDetailInfo: {
      type: Object,
      default: null,
    },
    propsAliDirectConfig: {
      type: Object,
      default: null,
    },
    atCategoryInfo: {
      type: Object,
      default: null,
    },
    huifuId: {
      type: String,
      default: '',
    },
    propsAliDirectMiniFlag: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      submitDisabled: false,
      popoverVisible: false,
      dialogVisible: false,
      attachmentMap: {
        additionalF47: '企业特殊资质图片',
        shopFrontDoorF50: '店铺门头照',
        businessLicenseAuthPicF48: '营业执照授权函',
      },
      form: {
        miniAppId: '',
        payWay: 'A',
      },
      fromRules: {
        miniAppId: { required: true, message: '请输入小程序APPID', trigger: 'blur' },
      },
      attachmentFile: {},
      previewList: [],
      aliDirectConfig: JSON.parse(JSON.stringify(aliDirectConfigForm)),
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
    // 开通状态
    openStatus: function () {
      return this.aliDirectConfig?.baseInfo?.openStatus || '';
    },
    // 小程序开通状态
    miniOpenStatus: function () {
      return this.aliDirectConfig?.miniInfo?.openStatus || '';
    },
    // 产品列表
    tableData: function () {
      const list = [];
      const base = { ...this.aliDirectConfig?.baseInfo };
      base.title = '当面付';
      list.push(base);
      // 有权限开通小程序
      if (this.propsAliDirectMiniFlag) {
        const mini = { ...this.aliDirectConfig?.miniInfo };

        mini.title = mini?.miniAppId ? `小程序(APPID:${mini?.miniAppId})` : '小程序';
        list.push(mini);
      }
      return list;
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
          this.aliDirectConfig = newValue;
        }
      },
    },
  },
  methods: {
    /**
     * 复制签约链接
     * @param {*} signUrl
     * @return {*}
     */
    copyExample(signUrl) {
      // const signUrl = this.aliDirectConfig?.baseInfo?.signUrl || '';
      // navigator clipboard 需要https等安全上下文
      if (navigator.clipboard && window.isSecureContext) {
        // navigator clipboard 向剪贴板写文本
        return navigator.clipboard
          .writeText(signUrl || '')
          .then(() => {
            this.$message.success('复制成功');
          })
          .catch(() => {
            this.$message.warning('复制失败，请手动复制');
          });
      }
      // 创建text area
      const textArea = document.createElement('textarea');
      textArea.value = signUrl;
      // 使text area不在viewport，同时设置不可见
      textArea.style.position = 'absolute';
      textArea.style.opacity = 0;
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      return new Promise((res, rej) => {
        // 执行复制命令并移除文本框
        // eslint-disable-next-line no-unused-expressions
        document.execCommand('copy') ? res() : rej(new Error('复制失败，请手动复制'));
        this.$message.success('复制成功');
        textArea.remove();
      });
    },
    // 初始化数据
    async initData() {
      // 图片地址不存在
      this.previewList = [];
      await this.getFileUrl();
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
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      this.previewBenefitList = [];
      for (const key in this.attachmentMap) {
        // 图片地址存在
        if (this.aliDirectConfig[key] && !this.attachmentFile[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.aliDirectConfig[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.attachmentFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewList.push(fileUrl);
          }
        }
      }
    },
    // 提交品牌设置
    submit() {
      this.$refs.brandRef.validate(async (valid) => {
        // 表单校验
        if (valid) {
          try {
            this.submitDisabled = true;
            const { huifuId, productInfo } = this.propsMerchantDetailInfo;
            const reqData = cloneDeep(this.aliDirectConfig);
            reqData.huifuId = huifuId;
            reqData.productId = productInfo?.productId;
            reqData.miniAppId = this.form.miniAppId;
            reqData.miniOpenFlag = 'Y';
            reqData.upperHuifuId = this.channel_huifu_id;
            reqData.operatorHuifuId = this.channel_huifu_id;
            await openAliDirect(reqData);
            this.$message.success('提交成功');
            this.dialogVisible = false;
            this.$emit('openConfirm');
          } finally {
            this.submitDisabled = false;
          }
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  padding: 24px 24px 90px 24px;
  background: #fff;
  border-radius: 12px;

  .top-box {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 10px 24px 10px 48px;
    margin-bottom: 24px;
    background: #fff7e8;
    line-height: 22px;

    .tip-icon {
      padding-right: 8px;
      margin-left: -28px;
      color: #ff7d00;
    }

    .tip-content {
      padding-right: 48px;
    }

    .tip-title {
      color: #1d2129;
    }
  }

  .cut-line {
    padding-bottom: 16px;
    border-bottom: 1px dashed #e5e6ebff;
  }
}

.tooltips-icon {
  padding-left: 4px;
}

.el-descriptions {
  margin-bottom: 0;
}

.img-box {
  width: 128px;
  height: 128px;
  background-color: #f7f8fa;
  border-radius: 2px;
}

.descriptions-item-button {
  padding: 0 0 0 10px;
  line-height: 22px;
}

.custom-icon {
  display: inline-block;
  width: 16px;
  height: 16px;
  align-items: center;
  margin-top: -3px;
  margin-right: 1px;
  background-size: contain;
  vertical-align: middle;
}

.erweima {
  background: url('./icon/erweima.svg') no-repeat center;
}

.share {
  background: url('./icon/share-icon.svg') no-repeat center;
}
</style>
