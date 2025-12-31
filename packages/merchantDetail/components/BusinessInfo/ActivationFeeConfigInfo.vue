<!-- 商户详情其他配置 -->
<template>
  <CommonCollapseItem :head-title="dataSection" head-bg-color="grey" name="enterFeeConfigInfo">
    <el-descriptions v-if="propsEnterFeeConfig.enterFeeFlag" title="">
      <el-descriptions-item :label="getActivationType(propsEnterFeeConfig.enterFeeFlag)">
        {{ propsEnterFeeConfig.enterFee }}
        <span class="unitTxt">{{ getActivationUnit(propsEnterFeeConfig.enterFeeFlag) }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions v-else title="">
      <el-descriptions-item label="服务费用"> 暂未配置</el-descriptions-item>
    </el-descriptions>
  </CommonCollapseItem>
</template>
<script>
// vuex
import CommonCollapseItem from '../../../../src/components/Common/CollapseItem.vue';

export default {
  name: 'EnterFeeConfigInfo',
  components: {
    CommonCollapseItem,
  },
  props: {
    propsEnterFeeConfig: {
      type: Object,
      default: () => ({
        enterFeeFlag: '1',
        enterFee: '1000',
      }),
    },
    dataSection: {
      type: String,
      default: '',
    },
  },
  methods: {
    getActivationType(value) {
      const map = { 1: '斗拱平台一次性开通费', 2: '斗拱平台套餐费' };
      return map[value] || value;
    },
    getActivationUnit(value) {
      const map = { 1: '元', 2: '元/年' };
      return map[value] || value;
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}

.active {
  color: #00da9a;
}

.unitTxt {
  padding-left: 5px;
  color: #808080;
}
</style>
