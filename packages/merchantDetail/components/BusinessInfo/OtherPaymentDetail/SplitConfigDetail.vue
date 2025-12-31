<!-- 商户详情pos支付信息 -->
<template>
  <div class="content">
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="分账规则来源">
        {{ propsSplitConfig.ruleOrigin | ruleOriginFormat }}
      </el-descriptions-item>
      <el-descriptions-item label="分账模式">{{ propsSplitConfig.scene | sceneFormat }}</el-descriptions-item>
      <el-descriptions-item label="申请分账最大比例">
        <span v-if="propsSplitConfig.applyRatio || propsSplitConfig.applyRatio === 0">{{
          `${propsSplitConfig.applyRatio}%`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="分账手续费费率">
        <span v-if="propsSplitConfig.feeRate || propsSplitConfig.feeRate === 0">{{
          `${propsSplitConfig.feeRate}%`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item label="分账手续费固定金额">
        <span v-if="propsSplitConfig.feeFixAmt || propsSplitConfig.feeFixAmt === 0">{{
          `${propsSplitConfig.feeFixAmt}元`
        }}</span>
        <span v-else>--</span>
      </el-descriptions-item>
      <el-descriptions-item v-if="propsSplitConfig.ruleOrigin === '02'" label="分账接收方配置">
        <el-button class="descriptions-item-button" type="text" @click="drawerVisible = true">查看分账接收方</el-button>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions v-if="sceneShowFlag" title="" :column="1">
      <el-descriptions-item label="业务模式说明">{{ propsSplitConfig.busiInstruction }} </el-descriptions-item>
      <el-descriptions-item label="资金流向说明">{{ propsSplitConfig.capitalInstruction }} </el-descriptions-item>
      <el-descriptions-item label="功能开通用途说明">{{ propsSplitConfig.functionInstruction }} </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" direction="vertical" column="5" :colon="false" class="descriptions-img-box">
      <el-descriptions-item v-for="(item, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <ImagePreview :preview-pic-list="previewPicList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="" :column="1">
      <el-descriptions-item label="手续费内外扣标记">
        {{ propsOutFeeConfig.outFeeFlag | outFeeFlagFormat }}
      </el-descriptions-item>
      <template v-if="propsOutFeeConfig.outFeeFlag === '1'">
        <el-descriptions-item label="手续费外扣ID">{{ propsOutFeeConfig.outFeeHuifuId }} </el-descriptions-item>
        <el-descriptions-item label="手续费外扣子账户号">{{ propsOutFeeConfig.outFeeAcctId }}</el-descriptions-item>
      </template>
      <el-descriptions-item label="手续费收取类型">
        {{ propsOutFeeConfig.feeChargeType | feeChargeTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
    <el-drawer title="分账接收方" :visible.sync="drawerVisible" :append-to-body="true" direction="rtl" size="40%">
      <div class="drawer-box">
        <el-descriptions title="" :column="1" :colon="false">
          <el-descriptions-item v-if="propsSplitConfig.acctSplitBunchList" label="">
            <el-table :data="propsSplitConfig.acctSplitBunchList" style="width: 100%">
              <el-table-column type="index" width="50" label="序号"> </el-table-column>
              <!-- <el-table-column prop="type" label="分账接收方类型"> </el-table-column> -->
              <el-table-column prop="huifuId" label="分账接收方ID"></el-table-column>
              <!-- <el-table-column prop="name" label="分账接收方名称"></el-table-column> -->
              <el-table-column prop="acctId" label="分账接收方账户号"> </el-table-column>
              <el-table-column prop="feeRate" label="分账比例">
                <template slot-scope="scope">
                  {{ `${scope.row.feeRate}%` }}
                </template>
              </el-table-column>
            </el-table>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-drawer>
  </div>
</template>
<script>
// 枚举常量
import {
  RULE_ORIGIN_MAP,
  SCENE_MAP,
  FEE_CHARGE_MAP,
  OUT_FEE_MAP,
} from '../../../../../src/config/enum-map/business-info-enum.js';
import { GetFileObj, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
export default {
  name: 'MerchantDetailLicense',
  components: { ImagePreview },
  filters: {
    sceneFormat(value) {
      return SCENE_MAP[value] || value;
    },
    ruleOriginFormat(value) {
      return RULE_ORIGIN_MAP[value] || value;
    },
    feeChargeTypeFormat(value) {
      return FEE_CHARGE_MAP[value] || value;
    },
    outFeeFlagFormat(value) {
      return OUT_FEE_MAP[value] || value;
    },
  },
  props: {
    propsSplitConfig: {
      type: Object,
      default: () => ({}),
    },
    propsOutFeeConfig: {
      type: Object,
      default: () => ({}),
    },
    propsCust: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      attachmentFile: {},
      attachmentMap: {
        attachmentF454: '分账双方合作项目',
        attachmentF455: '被分账方营业执照',
        attachmentF456: '被分账方身份证明',
        attachmentF457: '被分账方经营场所',
        attachmentF458: '教育机构和被分账方签订的真实有效的合作协议',
        attachmentF459: '分账方与被分账方之间的协议或明确了合作关系及学校代收款和分账比例的双方盖章承诺函',
        attachmentF460: '与分账方的相关合作协议',
        attachmentF461: '医美渠道与被分账方合作协议',
        attachmentF462: '销售实地走访照片',
        attachmentF463: '渠道与医院分开收款的收据凭证/发票',
        attachmentF464: '医院和渠道之间的合作协议或者医院授权有股权关系的渠道进行收款的说明函',
        attachmentF465: '医美医院和被分账方签订的真实有效的合作协议',
        attachmentF466: '医师执业证书',
        attachmentF467: '医疗许可证',
        attachmentF468: '供应商协议',
        attachmentF469: '服务佣金相关协议',
        attachmentF470: '入驻合作协议',
      },
      previewPicList: [],
      drawerVisible: false,
    };
  },
  computed: {
    // 分账业务说明显示判断
    sceneShowFlag() {
      const { scene, applyRatio } = this.propsSplitConfig;
      // 企业商户其他模式分账比例大于20% 个人商户其他模式分账比例大于10% 显示分账业务说明
      return (
        scene === '00' && ((applyRatio > 20 && this.propsCust === '1') || (applyRatio > 10 && this.propsCust === '2'))
      );
    },
  },
  watch: {},
  methods: {
    // 初始化数据
    async initData() {
      // 图片地址不存在
      if (!this.previewPicList.length) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.propsSplitConfig[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.propsSplitConfig[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.attachmentFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewPicList.push(fileUrl);
          }
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.descriptions-img-box {
  ::v-deep .el-descriptions-item__label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}

.descriptions-item-button {
  padding: 0 0 0 10px;
  line-height: 22px;
}

.drawer-box {
  padding: 24px;
}

::v-deep .el-drawer__header {
  height: 48px;
  padding: 0 24px;
  border-bottom: 1px solid #e5e6eb;
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  line-height: 48px;
}
</style>
