<!-- 商户详情经营信息 -->
<template>
  <div>
    <CommonCollapseItem
      head-title="经营信息"
      head-bg-color="grey"
      name="business"
    >
      <el-descriptions title="">
        <el-descriptions-item label="公司类型">{{
          propsBusinessInfo.entType | entTypeFormat
        }}</el-descriptions-item>
        <el-descriptions-item label="商户简称">
          <span>{{ propsBusinessInfo.shortName }}</span>
          <el-button
            v-if="!propsFromMyFlag"
            class="descriptions-item-button"
            type="text"
            @click="showEditShortName"
          >
            AT信息修改
          </el-button>
        </el-descriptions-item>
        <el-descriptions-item label="英文名称">{{
          propsBusinessInfo.enName
        }}</el-descriptions-item>
        <el-descriptions-item label="小票名称">{{
          propsBusinessInfo.receiptName
        }}</el-descriptions-item>
        <el-descriptions-item label="客服电话">{{
          propsBusinessInfo.servicePhone
        }}</el-descriptions-item>
        <el-descriptions-item label="商户经营地址">{{
          regAddress
        }}</el-descriptions-item>
        <el-descriptions-item label="所属行业">{{ mcc }}</el-descriptions-item>
        <el-descriptions-item label="外部商户号">{{
          propsBusinessInfo.extMerId
        }}</el-descriptions-item>
      </el-descriptions>
      <el-descriptions title="" direction="vertical" :column="6">
        <el-descriptions-item
          v-for="(value, key) in attachmentFile"
          :key="key"
          :label="attachmentMap[key]"
        >
          <el-image
            class="img-box"
            fit="contain"
            :src="value"
            :preview-src-list="previewPicList"
          ></el-image>
        </el-descriptions-item>
      </el-descriptions>
    </CommonCollapseItem>
    <!-- 修改商户简称 -->
    <el-dialog
      :visible.sync="editShortNameVisible"
      title="AT信息修改"
      width="80%"
    >
      <EditShortName
        :huifu-id="huifuId"
        :short-name="propsBusinessInfo.shortName"
        :props-visible="editShortNameVisible"
      />
    </el-dialog>
  </div>
</template>
<script>
// 枚举常量
import { ENT_TYPE_MAP } from "../../../../src/config/enum-map/base-info-enum";
import {
  GetAreaString,
  GetFiles,
} from "../../../../src/utils/bffcustmng/common"; // 组件
import CommonCollapseItem from "../../../../src/components/Common/CollapseItem.vue";
import EditShortName from "./EditShortName.vue";

import { queryHuiFuMccDetail } from "../../../../src/api/bffcustmng/common";

export default {
  name: "MerchantDetailBusiness",
  components: {
    CommonCollapseItem,
    EditShortName,
  },
  filters: {
    entTypeFormat(value) {
      return ENT_TYPE_MAP[value] || value;
    },
  },
  props: {
    propsBusinessInfo: {
      type: Object,
      default: () => ({}),
    },
    huifuId: {
      type: String,
      default: "",
    },
    propsFromMyFlag: {
      type: Boolean,
      default: false, // 是否展示的我的信息页
    },
  },
  data() {
    return {
      editShortNameVisible: false,
      attachmentFile: {},
      attachmentMap: {
        companyReceptionPicIdF478: "公司前台照",
        companyWorkspacePicIdF371: "工作区域照",
        shopFrontDoorPicIdF22: "店铺门头照",
        shopInnerPicIdF24: "店铺内景/工作区域照",
        shopCheckoutCounterPicIdF105: "店铺收银台/公司前台照",
      },
      previewPicList: [],
      regAddress: "",
    };
  },
  asyncComputed: {
    // mcc
    mcc: async function () {
      const { mcc } = this.propsBusinessInfo;
      // mcc 存在
      if (mcc) {
        const { data } = await queryHuiFuMccDetail({ mccCode: mcc });
        // data存在
        if (data) {
          const { mccName = "", largeName = "", smallName = "" } = data;
          return `${mcc}-${largeName}-${smallName}-${mccName}`;
        }
      }
      return mcc;
    },
  },
  watch: {},
  methods: {
    /**
     * AT信息修改
     */
    showEditShortName() {
      this.editShortNameVisible = true;
    },
    // 初始化数据
    async initData() {
      // 图片地址不存在
      if (!this.previewPicList.length) {
        this.previewPicList = [];
        await this.getFileUrl();
      }
      // 商户注册地址不存在
      if (!this.regAddress) {
        await this.getAreaString();
      }
    },
    /**
     * 商户经营地址
     * @return {*}
     */
    async getAreaString() {
      const { provId, areaId, districtId, detailAddr } = this.propsBusinessInfo;
      const str = `${provId}-${areaId}-${districtId}`;
      const list = await GetAreaString([str]);
      this.regAddress = `${list[0]} ${detailAddr}`;
    },
    /**
     * 获取图片地址
     * @return {*}
     */
    async getFileUrl() {
      for (const key in this.attachmentMap) {
        // 图片地址不存在
        if (!this.attachmentFile[key] && this.propsBusinessInfo[key]) {
          // eslint-disable-next-line no-await-in-loop
          this.attachmentFile[key] = await GetFiles(
            this.propsBusinessInfo[key]
          );
          this.previewPicList.push(this.attachmentFile[key]);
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
</style>
