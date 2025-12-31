<template>
  <div :disabled="false" class="fee-config-btn" @click="showServiceCharge()">
    <el-link type="primary" :underline="false">手续费配置</el-link>
  </div>
</template>
<script>
// import { mapGetters, mapMutations } from 'vuex';

export default {
  name: "ServiceChargeBtn",
  props: {
    activeNames: {
      type: Array,
      default: () => {
        return [];
      },
    },
    subServiceChargeFlag: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  computed: {
    // ...mapGetters(['serviceChargeActiveNames']),
    serviceChargeActiveNames() {
      return this.$hfStore.getters.serviceChargeActiveNames;
    },
  },
  watch: {
    activeNames: {
      immediate: true,
      /**
       * 设置当前展示的模块
       * @param {Array} newValue
       */
      handler(newValue) {
        this.showServiceCharge(newValue);
      },
    },
    subServiceChargeFlag: {
      immediate: true,
      /**
       * 设置当前展示的子模块
       * @param {Array} newValue
       */
      handler(newValue) {
        this.showServiceCharge(newValue);
      },
    },
  },
  methods: {
    // ...mapMutations('config', [
    //   'SET_SERVICE_CHARGE_VISIBLE',
    //   'SET_SERVICE_CHARGE_ACTIVE_NAMES',
    //   'SET_SUB_SERVICE_CHARGE_FLAG',
    // ]),
    // 显示手续费配置
    showServiceCharge(newValue) {
      //点击按钮时，保存当前展开的手续费名称
      console.log("--activeNames--", this.activeNames);
      console.log("--subServiceChargeFlag--", this.subServiceChargeFlag);
      console.log("-showServiceCharge-newValue--", newValue);
      this.$hfStore.commit("config/SET_SERVICE_CHARGE_VISIBLE", true);
      this.$hfStore.commit(
        "config/SET_SERVICE_CHARGE_ACTIVE_NAMES",
        this.activeNames
      );
      this.$hfStore.commit(
        "config/SET_SUB_SERVICE_CHARGE_FLAG",
        this.subServiceChargeFlag
      );

      // this.SET_SERVICE_CHARGE_ACTIVE_NAMES(this.activeNames);
      // // 保存子手续费展示名称
      // this.SET_SUB_SERVICE_CHARGE_FLAG(this.subServiceChargeFlag);
      // this.SET_SERVICE_CHARGE_VISIBLE(true);
      // const activeName = this.activeNames?.length ? this.activeNames[0] : '';
      // window.HuifuMonitor?.track(
      //   '0087_00008061_商户入驻普通商户业务信息页手续费配置按钮',
      //   { name: '商户业务信息页手续费配置按钮', activeName },
      //   true,
      // );
    },
  },
};
</script>
<style lang="scss" scoped>
.fee-config-btn {
  color: #0d6eff;
}
</style>
