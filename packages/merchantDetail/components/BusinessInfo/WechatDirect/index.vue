<!-- 微信直连配置入口 -->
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
        v-if="['Y', 'C', 'P', 'I'].includes(openStatus)"
        class="content-box-button"
        type="text"
        @click="showDrawer('2')"
      >
        详情
      </el-button>
    </div>
    <el-drawer :title="drawerTitle" :visible.sync="drawerVisible" direction="rtl" size="65%">
      <WechatCreate
        v-if="drawerTitle === '微信直连开通'"
        ref="wechatCreateRef"
        :props-merchant-detail-info="propsMerchantDetailInfo"
        :props-wx-direct-config="wxDirectConfig"
        :at-category-info="atCategoryInfo"
        :permission-config="permissionConfig"
        @closeDrawer="drawerVisible = false"
        @openConfirm="openConfirm($event)"
      />
      <WechatDetail
        v-if="drawerTitle === '微信直连'"
        ref="wechatDetailRef"
        :props-merchant-detail-info="propsMerchantDetailInfo"
        :props-wx-direct-config="wxDirectConfig"
        :at-category-info="atCategoryInfo"
        @closeDrawer="drawerVisible = false"
      />
    </el-drawer>
  </div>
</template>

<script>
// 枚举常量
import { OPEN_STATUS_DIRECT_MAP } from '../../../../../src/config/enum-map/business-info-enum';
import WechatCreate from './create.vue';
import WechatDetail from './detail.vue';
import { queryWxDirect } from '../../../../../src/api/bffcustmng/merchant';

export default {
  components: {
    WechatCreate,
    WechatDetail,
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
  },
  data() {
    return {
      drawerVisible: false,
      drawerTitle: '',
      statusClass: {
        P: 'state',
        Y: 'active',
        C: 'state',
        N: 'failed',
        F: 'failed',
      },
      wxDirectConfig: null,
    };
  },
  computed: {
    // 开通状态
    openStatus: function () {
      const { otherPayConf, auditingBusiTypeList } = this.propsMerchantDetailInfo;
      // 审核状态
      if (auditingBusiTypeList?.length && auditingBusiTypeList?.includes('wxDirect')) {
        return 'HP';
      }
      return otherPayConf?.wxDirectStatus?.openStatus || '';
    },
    // 拒绝原因
    refuseReason: function () {
      return this.propsMerchantDetailInfo?.otherPayConf?.wxDirectStatus?.refuseReason || '';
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
      this.$confirm('请耐心等待微信审核', '微信直连开通申请提交成功', {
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
        1: '微信直连开通',
        2: '微信直连',
      };
      this.drawerTitle = typeMap[type];
      // 查询直连详情
      if (this.openStatus) {
        await this.getWxDirect();
      }
      this.drawerVisible = true;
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
      // 数据初始化
      if (type === '2' && this.$refs.wechatDetailRef) {
        this.$refs.wechatDetailRef.initData();
      }
      // 数据初始化
      if (type === '1' && this.$refs.wechatCreateRef) {
        this.$refs.wechatCreateRef.initData();
      }
    },
    // 获取微信直连详情
    async getWxDirect() {
      const { huifuId, productInfo } = this.propsMerchantDetailInfo;
      const { data } = await queryWxDirect({ huifuId, productId: productInfo?.productId });
      this.wxDirectConfig = data;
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
