<!-- 支付宝直连配置入口 -->
<template>
  <div>
    <div class="status-box">
      <p :class="statusClass[openStatus]">
        <el-tooltip
          v-if="openStatus === 'N' || openStatus === 'F'"
          class="item"
          effect="dark"
          :content="refuseReason"
          placement="top-start"
        >
          <span class="failed"><i class="el-icon-question"></i>{{ openStatus | configFlagFormat }}</span>
        </el-tooltip>
        <span v-else>{{ openStatus | configFlagFormat }}</span>
      </p>
      <el-button
        v-if="openStatus === 'N' || openStatus === 'F'"
        class="content-box-button"
        type="text"
        @click="showDrawer('1')"
      >
        重新开通
      </el-button>
      <el-button v-if="!openStatus && !propsFromMyFlag" class="content-box-button" type="text" @click="showDrawer('1')">
        开通
      </el-button>
      <el-button
        v-if="['Y', 'C', 'P'].includes(openStatus)"
        class="content-box-button"
        type="text"
        @click="showDrawer('2')"
      >
        详情
      </el-button>
    </div>
    <el-drawer :title="drawerTitle" :visible.sync="drawerVisible" direction="rtl" size="65%">
      <AliCreate
        v-if="drawerTitle === '支付宝直连开通'"
        :props-merchant-detail-info="propsMerchantDetailInfo"
        :props-ali-direct-config="aliDirectConfig"
        :at-category-info="atCategoryInfo"
        :permission-config="permissionConfig"
        :props-ali-direct-mini-flag="propsAliDirectMiniFlag"
        @closeDrawer="drawerVisible = false"
        @openConfirm="openConfirm($event)"
      />
      <AliDetail
        v-if="drawerTitle === '支付宝直连'"
        ref="aliDetailRef"
        :props-merchant-detail-info="propsMerchantDetailInfo"
        :props-ali-direct-config="aliDirectConfig"
        :at-category-info="atCategoryInfo"
        :props-ali-direct-mini-flag="propsAliDirectMiniFlag"
        @openConfirm="openConfirm($event)"
      />
    </el-drawer>
  </div>
</template>

<script>
// 枚举常量
import { OPEN_STATUS_DIRECT_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import AliCreate from './create.vue';
import AliDetail from './detail.vue';
import { queryAliDirect } from '../../../../../src/api/bffcustmng/merchant';

export default {
  components: {
    AliCreate,
    AliDetail,
  },
  filters: {
    configFlagFormat(value) {
      return OPEN_STATUS_DIRECT_MAP[value] || '未开通';
    },
  },
  inject: ['reloadMerchantDetail'],
  props: {
    propsMerchantDetailInfo: {
      type: Object,
      default: null,
    },
    atCategoryInfo: {
      type: Object,
      default: null,
    },
    propsFromMyFlag: {
      type: Boolean,
      default: false,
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
    return {
      drawerVisible: false,
      drawerTitle: '微信直连开通',
      statusClass: {
        P: 'state',
        Y: 'active',
        C: 'state',
        N: 'failed',
        F: 'failed',
      },
      aliDirectConfig: null,
    };
  },
  computed: {
    // 开通状态
    openStatus: function () {
      const { otherPayConf, auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('aliDirect')) {
        return 'HP';
      }
      return otherPayConf?.aliDirectStatus?.openStatus || '';
    },
    // 拒绝原因
    refuseReason: function () {
      return this.propsMerchantDetailInfo?.otherPayConf?.aliDirectStatus?.refuseReason || '';
    },
    // 商户身份
    merType: function () {
      return this.propsMerchantDetailInfo?.merType || '';
    },
  },
  methods: {
    /**
     * 打开Confirm
     * @param {*} orderId
     * @return {*}
     */
    openConfirm() {
      this.drawerVisible = false;
      this.$confirm('请耐心等待支付宝审核', '支付宝直连开通申请提交成功', {
        confirmButtonText: '知道了',
        type: 'success',
        showClose: false,
        showCancelButton: false,
        center: true,
      }).then(() => {
        // 重新查询商户详情
        this.reloadMerchantDetail();
      });
    },
    /**
     * 显示抽屉
     * @param {*} type
     * @return {*}
     */
    async showDrawer(type) {
      const typeMap = {
        1: '支付宝直连开通',
        2: '支付宝直连',
      };
      this.drawerTitle = typeMap[type];
      this.drawerVisible = true;
      // 查询直连详情
      if (this.openStatus) {
        await this.getAliirect();
      }
      this.$nextTick(() => {
        this.initData(type);
      });
    },
    /**
     * 初始化drawer数据
     * @param {*} type
     * @return {*}
     */
    initData(type) {
      // 补贴数据初始化
      if (type === '2' && this.$refs.aliDetailRef) {
        this.$refs.aliDetailRef.initData();
      }
    },
    // 获取微信直连详情
    async getAliirect() {
      const { huifuId, productInfo } = this.propsMerchantDetailInfo;
      const { data } = await queryAliDirect({ huifuId, productId: productInfo?.productId });
      this.aliDirectConfig = data;
    },
  },
};
</script>

<style lang="scss" scoped>
.content-box-button {
  padding: 0 0 0 10px;
}

.status-box {
  display: flex;
  align-items: center;
}

.active {
  color: #00da9a;
}

.failed {
  color: #f53f3f;
}

.state {
  color: #ff7d00;
}
</style>
