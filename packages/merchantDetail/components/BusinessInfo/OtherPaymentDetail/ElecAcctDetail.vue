<!-- 商户详情手动取现信息 -->
<template>
  <div class="content">
    <el-descriptions title="">
      <el-descriptions-item label="账户所属银行">
        {{
          ELEC_ACCT_TYPE[propsElecAcctConfig.acctType]
            ? ELEC_ACCT_TYPE[propsElecAcctConfig.acctType].text
            : propsElecAcctConfig.acctType
        }}
      </el-descriptions-item>
      <el-descriptions-item v-if="merLevel !== 'L0'" label="电子账户提现手续费默认承担方">
        {{
          CASH_FEE_PARTY[propsElecAcctConfig.cashFeeParty]
            ? CASH_FEE_PARTY[propsElecAcctConfig.cashFeeParty].text
            : propsElecAcctConfig.cashFeeParty
        }}
      </el-descriptions-item>
      <el-descriptions-item label="场景">{{ sceneObj.sceneValue }}</el-descriptions-item>
      <el-descriptions-item v-if="merLevel !== 'L0'" label="角色类型">
        {{ roleType }}
      </el-descriptions-item>
      <el-descriptions-item v-if="propsElecAcctConfig.bankStatus === 'F'" label="失败原因">
        {{ propsElecAcctConfig.bankMsg }}
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions v-if="merLevel !== 'L0'" title="" :column="1" :colon="false">
      <el-descriptions-item label="">
        <el-table :data="propsElecAcctConfig.elecCardList" style="width: 100%">
          <el-table-column prop="bankName" label="开户行名称"> </el-table-column>
          <el-table-column prop="branchName" label="支行名称"> </el-table-column>
          <el-table-column prop="cardName" label="账户名称"> </el-table-column>
          <el-table-column prop="cardNo" label="账户号"> </el-table-column>
          <el-table-column prop="area" label="开户行省市"> </el-table-column>
          <template v-if="custType === '2'">
            <el-table-column prop="authVersion" label="个人商户用户授权协议版本号"> </el-table-column>
            <el-table-column prop="authNo" label="个人商户用户授权协议流水号"> </el-table-column>
            <el-table-column prop="mp" label="银行预留手机号"> </el-table-column>
          </template>
          <el-table-column prop="cardType" label="账户类型" :formatter="ELEC_CARD_TYPE.formatter"> </el-table-column>
          <el-table-column prop="defaultCashFlag" label="默认e管家提现卡">
            <template slot-scope="{ row }">
              {{ YES_STATUS_MAP[row.defaultCashFlag] }}
            </template>
          </el-table-column>
          <el-table-column prop="defaultCashFlag" label="绑卡状态">
            <template slot-scope="{ row }">
              {{
                ELEC_CARD_STATUS_MAP[row.bindCardStatus]
                  ? ELEC_CARD_STATUS_MAP[row.bindCardStatus].text
                  : row.bindCardStatus
              }}
              <el-tooltip
                v-if="row.bindCardMsg"
                popper-class="normal-tooltips"
                effect="light"
                :content="row.bindCardMsg"
                placement="top-start"
              >
                <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions v-else title="" direction="vertical" :column="4" :colon="false" class="descriptions-img-box">
      <el-descriptions-item v-for="(item, key) in attachmentFile" :key="key" :label="attachmentMap[key]">
        <ImagePreview :preview-pic-list="previewPicList" :file-data="item"></ImagePreview>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
// 枚举常量
import {
  ELEC_ACCT_TYPE,
  ELEC_CARD_TYPE,
  CASH_FEE_PARTY,
  ELEC_CARD_STATUS_MAP,
} from '../../../../../src/config/enum-map/elec-acct-enum.js';
import { YES_STATUS_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import { GetFileObj, GetAreaString, IMAGE_FORMAT_MAP } from '../../../../../src/utils/bffcustmng/common';
import ImagePreview from '../../../../../src/components/ImagePreview/index.vue';
export default {
  name: 'MerchantDetailElecAcctConfig',
  components: { ImagePreview },
  filters: {},
  props: {
    propsElecAcctConfig: {
      type: Object,
      default: () => ({}),
    },
    merLevel: {
      type: String,
      default: '',
    },
    custType: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      ELEC_ACCT_TYPE,
      ELEC_CARD_TYPE,
      CASH_FEE_PARTY,
      YES_STATUS_MAP,
      ELEC_CARD_STATUS_MAP,
      attachmentFile: {},
      attachmentMap: {
        additionalF518: '与银行的合作协议',
        additionalF519: '加盟合作协议',
        additionalF520: '结算授权委托书',
      },
      previewPicList: [],
    };
  },
  computed: {
    // ...mapGetters(['electRolesInfoTree']),
    electRolesInfoTree() {
      return this.$hfStore.getters.electRolesInfoTree;
    },
    // 场景
    sceneObj() {
      const obj = this.electRolesInfoTree?.find((item) => {
        return item.sceneCode === this.propsElecAcctConfig.scene;
      });
      return obj || {};
    },
    // 角色
    roleType() {
      const obj = this.sceneObj?.roleList?.find((item) => {
        return item.roleCode === this.propsElecAcctConfig.roleType;
      });
      return obj?.roleValue || this.propsElecAcctConfig.roleType;
    },
  },
  watch: {},
  methods: {
    // 初始化数据
    async initData() {
      await this.getAreaString();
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
        if (!this.attachmentFile[key] && this.propsElecAcctConfig[key]) {
          // eslint-disable-next-line no-await-in-loop
          const urlObj = await GetFileObj(this.propsElecAcctConfig[key]);
          const { fileSuffix, fileUrl } = urlObj;
          this.$set(this.attachmentFile, key, urlObj);
          // 图片格式判断
          if (IMAGE_FORMAT_MAP.includes(fileSuffix)) {
            this.previewPicList.push(fileUrl);
          }
        }
      }
    },
    /**
     * 商户经营地址
     * @return {*}
     */
    async getAreaString() {
      const { elecCardList } = this.propsElecAcctConfig;
      // elecCardList
      if (elecCardList?.length) {
        const list = elecCardList.map(({ provId, areaId }) => {
          return `${provId}-${areaId}`;
        });
        const res = await GetAreaString(list);
        elecCardList.forEach((item, index) => {
          this.$set(item, 'area', res[index]);
        });
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}

.descriptions-img-box {
  ::v-deep .el-descriptions-item__label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
