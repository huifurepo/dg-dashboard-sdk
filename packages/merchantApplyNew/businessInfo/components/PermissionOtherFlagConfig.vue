<template>
  <div>
    <div class="group-split-line"></div>
    <h2 class="header-title"> 其它配置权限 </h2>
    <el-form>
      <template v-for="item in permissionOtherFlagConfList">
        <normal-form-item v-if="item.authConfig" :key="item.name" class="wrapper-form-item">
          <el-checkbox v-model="permissionCheckList" :label="item.name" @change="(e) => selectedChange(e, item)">
            {{ item.label }}
          </el-checkbox>
        </normal-form-item>
      </template>
    </el-form>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import { defaultsDeep } from 'lodash-es';
import { validateFeeAmount } from '@/utils/validate';
import permissionPayConfigs from '@/config/default-form/permissionPayConfigList';

export default {
  name: 'PermissionOtherFlagConfig',
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    flagList: {
      type: Array,
      default: () => [],
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      syncState: true, // 同步状态
      // 面板展开项
      activeName: '',
      // 其它配置权限开关列表
      permissionOtherFlagConfList: [
        {
          label: '全支付托管',
          ...permissionPayConfigs.allPayHost,
        },
        {
          label: '半支付托管',
          ...permissionPayConfigs.halfPayHost,
        },
        {
          label: '账单支付',
          ...permissionPayConfigs.allowMerBillPay,
        },
        {
          label: '退款垫资',
          ...permissionPayConfigs.refundMendOpen,
        },
        {
          label: '交易手续费外扣',
          ...permissionPayConfigs.transFeeOut,
        },
        {
          label: '交易手续费后收',
          ...permissionPayConfigs.allowFeeChargeAfter,
        },
        {
          label: '全支付托管',
          ...permissionPayConfigs.forcedDelayFlag,
        },
        {
          label: '半支付托管',
          ...permissionPayConfigs.halfPayHostFlag,
        },
        {
          label: '开通合利宝',
          ...permissionPayConfigs.allowHelipayFlag,
        },
      ],
      permissionCheckList: [],
      form: {
        // 其他业务配置
        otherBusiConfig: {},
      },
      rules: {
        feeRate: [
          {
            required: true,
            message: '手续费率不能为空',
            trigger: ['blur', 'change'],
          },
          { validator: this.reValidateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateBusiFeeRate, trigger: ['blur', 'change'] },
        ],
        feeFixAmt: [
          { required: true, message: '手续费固定值不能为空', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validateBusiFeeFixAmt, trigger: ['blur', 'change'] },
        ],
      },
      validateStatus: true, // 开关数据索引值
      waitSyncFloorFeeList: [], // 等待需要同步的数据
      openedFlags: [], // 可配置的开关支持列表
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
  },
  watch: {
    flagList: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue = []) {
        const temFlagList = [];
        this.permissionOtherFlagConfList.forEach((item) => {
          const openStatus = newValue.includes(item.attributeType);
          // 在开关配置权限里
          item.authConfig = openStatus;
          temFlagList.push(item);
          // 支持配置的
          if (openStatus) {
            const { prop, flag } = item;
            this.openedFlags.push({ prop, flag });
          }
        });
        this.permissionOtherFlagConfList = temFlagList;
      },
    },
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 存在传入数据
        if (newValue) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const newFormData = defaultsDeep(cloneValue, this.form.otherBusiConfig);
          this.form.otherBusiConfig = Object.assign({}, newFormData);
          // 回填已经选择的模块
          const selectModules = [];
          const flagList = Object.keys(this.form.otherBusiConfig);
          flagList.forEach((key) => {
            // 已开通
            if (this.form.otherBusiConfig[key] === 'Y') {
              const configData = this.permissionOtherFlagConfList.find((v) => v.flag === key) || {};
              // 找到配置数据
              if (configData.name && configData.authConfig) {
                selectModules.push(configData.name);
              }
            }
          });

          // 同步开关数据
          this.permissionCheckList = selectModules;
        }
      },
    },
  },
  methods: {
    /**
     * 获取选择的支付权限配置项
     * @param {String} e
     * @param {Object} item
     */
    selectedChange(e, item) {
      const { flag } = item;
      // 开关配置
      if (flag) {
        this.form.otherBusiConfig[flag] = e ? 'Y' : 'N';
      }
    },
    // 获取清结算权限配置数据
    getFormData() {
      const flagList = Object.keys(this.form.otherBusiConfig);
      // 判断是否存在其它配置
      if (flagList.length) {
        flagList.forEach((flagName) => {
          const configFlagData = this.openedFlags.find((v) => v.flag === flagName);
          // 不存在配置开关权限，则删除该数据
          if (!configFlagData && this.form.otherBusiConfig[flagName]) {
            delete this.form.otherBusiConfig[flagName];
          }
        });
      }
      return this.form.otherBusiConfig;
    },

    // 校验
    validateForm() {
      return true;
    },
  },
};
</script>
<style lang="scss" scoped>
.header-title {
  color: #333;
  font-size: 16px;
}

.group-split-line {
  border-top: 1px dashed #ccc;
  margin: 20px 0 30px;
}
</style>
