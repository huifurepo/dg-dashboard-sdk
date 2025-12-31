<template>
  <CommonCard
    :header="headerName"
    :data-section="headerName"
    :is-fold="isFold"
    data-ismain
    :class="propsSetMarginTop ? 'set-margin-top' : ''"
  >
    <div v-if="isFold" slot="left" class="apply-wrap">
      {{ applyName }}
    </div>
    <div v-else slot="tooltip">
      点击同步费率将自动填充功能开关以及相关费率信息，同步后还可以自行修改。<br />
      <span class="protrude-txt"
        >注：该功能仅同步一次费率，后续修改不会改变费率模板内容。</span
      >
    </div>
    <el-button slot="right" type="text" @click="clickFold">
      {{ isFold ? "展开" : "收起" }}
      <i :class="isFold ? 'el-icon-arrow-down' : 'el-icon-arrow-up'"></i>
    </el-button>
    <el-form ref="merFeeRateConfigApplyRef" label-position="top">
      <div class="fee-rate-list">
        <ul class="fee-rate-wrap">
          <li
            v-for="item in feeRateTemplateList"
            :key="item.templateId"
            :class="{ 'fee-rate-active': item.applyUsed }"
            class="fee-rate-item"
            @click="feeRateApplyConfirm(item.templateId)"
          >
            <div class="fee-rate-name">
              <template v-if="withToolTip(item.templateName, 18)">
                <el-tooltip
                  effect="light"
                  :content="item.templateName"
                  popper-class="normal-tooltips"
                  placement="top-start"
                >
                  <div class="fee-rate-name-tooltip">
                    {{ item.templateName }}
                  </div>
                </el-tooltip>
              </template>
              <template v-else>
                {{ item.templateName }}
              </template>
            </div>
            <div class="fee-rate-ctrl">
              <span class="fee-rate-apply">{{
                item.applyText || "同步费率"
              }}</span>
              <span
                class="fee-rate-type"
                :class="{ 'fee-rate-private': item.templateType === '1' }"
                >{{ enumType(item.templateType) }}</span
              >
            </div>
          </li>
        </ul>
      </div>
    </el-form>
  </CommonCard>
</template>
<script>
// import { mapGetters } from 'vuex';
import { cloneDeep, defaultsDeep, isEmpty } from "lodash-es";
import {
  feeRateTemplateDetail,
  queryFeeRateTemplate,
} from "@/api/bffcustmng/draft";
import CommonCard from "@/components/CommonCard.vue";
import { calculateLength } from "@/utils/comm";

export default {
  name: "MerFeeRateConfigApply",
  components: { CommonCard },
  props: {
    configData: { type: Object, default: () => ({}) },
    propsControlFlags: {
      type: Object,
      default: () => ({ materialExemptFlags: [], kycFlag: "Y" }),
    },
    propsOptionId: {
      type: String,
      default: "",
    },
    propsRelatedHuifuId: {
      type: String,
      default: "",
    },
    propsSetMarginTop: {
      type: Boolean,
      default: false,
    },
    applyId: {
      type: String,
      default: "",
    },
    enterType: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      feeRateTemplateList: [],
      isFold: false,
      headerName: "商户入驻费率模板列表",
      tipDefaultVal: "", // 默认提示信息
      applyName: "", // 当前选择的模板名称
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'channel_huifu_id', 'mer_huifu_id', 'login_name']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    login_name() {
      return this.$hfStore.getters.login_name;
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 监听值存在
        if (!isEmpty(newValue)) {
          this.form = defaultsDeep(newValue, this.form);
          // 设置归集开通类型
          const allOptions = cloneDeep(this.defaultOptions);
          const { huifuId } = this.$route.query;
          allOptions.unshift({
            label: `总部（${huifuId}）（默认）`,
            value: "0",
          });
          this.modeOptions = allOptions;
          // 判断是否存在值
          if (!this.form.modelType) {
            this.form.modelType = "0";
          }

          this.materialData = Object.assign(this.materialData, {
            additionalF525: newValue.additionalF525 || "",
          });
        }
      },
    },
  },
  created() {
    // let checkHuifuId = this.channel_huifu_id;
    // // 平台判断
    // if (this.$SYS_ID === '4') {
    //   checkHuifuId = this.mer_huifu_id;
    // }
    //
    if (!this.propsControlFlags.hideMerFeeRateConfigApplyModule) {
      this.getFeeRateList();
    }
    console.log(this.enterType === "self");
  },
  methods: {
    /**
     * 模板类型枚举
     */
    enumType(typeVal) {
      const enums = {
        1: "自建",
        0: "通用",
      };
      return enums[typeVal] || typeVal;
    },
    /**
     * 获取费率模板列表
     */
    getFeeRateList() {
      let huifuId = this.channel_huifu_id;
      let nature = "";
      // 商户控台
      if (this.$SYS_ID === "4") {
        huifuId = this.mer_huifu_id;
        nature = "2";
      }
      const params = {
        huifuId,
        templateName: "",
        templateType: "",
        pageNo: 1,
        pageSize: 100,
        nature,
      };
      queryFeeRateTemplate(params)
        .then((res) => {
          const resData = res.data || {};
          this.feeRateTemplateList = resData.templateList || [];
          // 存在费率模板
          if (this.feeRateTemplateList.length) {
            this.$emit("syncDataBack", true);
          } else {
            this.$emit("syncDataBack", false);
          }
        })
        .catch(() => {
          this.$emit("syncDataBack", false);
        });
    },
    /**
     * 同步费率模板操作确认
     * @param {Number} templateId
     */
    feeRateApplyConfirm(templateId) {
      let huifuId = this.channel_huifu_id;
      let platform = "服务商控台";
      // 商户控台
      if (this.$SYS_ID === "4") {
        huifuId = this.mer_huifu_id;
        platform = "商户控台";
      }
      console.log("this.enterType", this.enterType);

      this.$confirm(
        '点击确定将自动填充功能开关以及相关费率信息，同步后还可以自行修改。<br/><span style="color: #ff7d00;">该功能仅同步一次费率，后续修改不会改变费率模板内容。</span>',
        "确定使用该费率模板吗？",
        {
          distinguishCancelAndClose: true,
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          dangerouslyUseHTMLString: true,
        }
      ).then(() => {
        console.log("this.enterType", this.enterType);
        // 预设商户
        this.feeRateApply(templateId);
      });
    },
    /**
     * 同步费率模板操作
     * @param {Number} templateId
     */
    async feeRateApply(templateId) {
      const loading = this.$loading({
        lock: true,
        text: "Loading",
        spinner: "el-icon-loading",
        background: "rgba(0, 0, 0, 0.7)",
      });
      const statusFeeRateTemplateList = this.feeRateTemplateList.map((item) => {
        // 当前费率模板
        if (item.templateId === templateId) {
          item.applyText = "使用中";
        } else {
          item.applyText = "同步费率";
        }
        item.applyUsed = item.templateId === templateId;
        return item;
      });
      try {
        let nature = "";
        // 商户控台
        if (this.$SYS_ID === "4") {
          nature = "2";
        }
        const { data } = await feeRateTemplateDetail({
          templateId,
          filterFlag: "Y",
          optionId: this.propsOptionId,
          headHuifuId: this.propsRelatedHuifuId,
          nature,
        });

        // 判断是否为空数据
        if (!isEmpty(data)) {
          this.$emit("syncMerFeeRateApplyBack", data);
          // 更新费率模板展示名称
          this.applyName = data.templateName || "";
        }

        // 更新费率模板状态
        this.feeRateTemplateList = statusFeeRateTemplateList;
        loading.close();
      } catch (e) {
        loading.close();
      }
    },
    // 点击展开/折叠卡片
    clickFold() {
      this.isFold = !this.isFold;
      // 关闭状态
      if (this.isFold && this.applyName) {
        this.headerName = "费率模板名称:";
      } else {
        this.headerName = "商户入驻费率模板列表";
      }
    },
    /**
     * 计算模板名称字节长度，区分单双字节
     * @param {String} templateName
     * @param {Number} len
     */
    withToolTip(templateName, len) {
      let checkFlag = false;
      // 判断是否超过了指定长度
      if (calculateLength(templateName) > len) {
        checkFlag = true;
      }
      return checkFlag;
    },
  },
};
</script>
<style lang="scss" scoped>
.fee-rate-wrap {
  width: 100%;
  height: 86px;
  padding: 0;
  margin: 0;
  font-size: 14px;
  list-style: none;
  overflow-x: auto;
  white-space: nowrap;
}

.fee-rate-item {
  position: relative;
  display: inline-block;
  overflow: hidden;
  width: 186px;
  height: 80px;
  padding: 13px 16px;
  border: 1px solid #e5e6eb;
  margin-right: 24px;
  border-radius: 4px;
  cursor: pointer;
}

.fee-rate-active {
  border-color: #0d6eff;
  pointer-events: auto;
}

.fee-rate-active::after {
  position: absolute;
  right: 0;
  bottom: 0;
  border-bottom: 20px solid #0d6eff;
  border-left: 20px solid transparent;
  content: "";
}

.fee-rate-active::before {
  position: absolute;
  z-index: 9;
  right: 2px;
  bottom: 4px;
  width: 10px;
  height: 6px;
  border: 2px solid white;
  border-top: none;
  border-right: none;
  background: transparent;
  content: "";
  transform: rotate(-55deg);
}

.fee-rate-item:last-child {
  margin-right: 0;
}

.fee-rate-name {
  overflow: hidden;
  width: 100%;
  color: #1d2129;
  font-family: Courier, Arial, sans-serif, serif;
  line-height: 20px;
  text-overflow: ellipsis;
}

.fee-rate-ctrl {
  overflow: hidden;
  padding-top: 10px;
}

.fee-rate-apply {
  padding-top: 2px;
  color: #0d6eff;
  cursor: pointer;
  float: right;
}

.fee-rate-active .fee-rate-apply {
  color: #ff7d00;
}

.fee-rate-type {
  display: inline-block;
  padding: 4px 8px;
  background: #e8f3ff;
  border-radius: 2px;
  color: #0d6eff;
  font-size: 12px;
}

.fee-rate-private {
  background: #e8ffea;
  color: #00b42a;
}

.apply-wrap {
  padding-left: 5px;
  color: #0d6eff;
}

.fee-rate-name-tooltip {
  z-index: 9;
  overflow: hidden;
  width: 100%;
  cursor: pointer;
  pointer-events: auto;
  text-overflow: ellipsis;
  transform: translate3d(0, 0, 0);
}

.protrude-txt {
  color: #ff7d00;
}

.set-margin-top {
  margin-top: 20px;
}
</style>
