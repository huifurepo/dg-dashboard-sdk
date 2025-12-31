<template>
  <div class="parent-div">
    <div class="horizontal-div title-height">
      <span>{{ title }}</span>
      <el-checkbox
        v-if="showInclude"
        v-model="includeSubordinates"
        true-label="Y"
        false-label="N"
        style="margin-left: auto"
        @change="handleCheckChange"
      >
        是否包含下级
      </el-checkbox>
    </div>

    <div class="horizontal-div">
      <el-select
        v-if="type === 0"
        v-model="selectValue"
        placeholder="请选择"
        style="width: 170px"
        :disabled="isBusiness"
        @change="selectCategory"
      >
        <el-option
          v-for="item in selectOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
          :disabled="item.disabled"
        >
        </el-option>
      </el-select>

      <el-select
        v-show="selectValue === 2"
        v-model="selectNameValue"
        filterable
        clearable
        remote
        placeholder="请输入商户注册名"
        :remote-method="querySearch"
        @change="handleSelect"
        @clear="clearSelect"
      >
        <el-option
          v-for="item in relatedList"
          :key="item.sub_huifu_id"
          :label="item.sub_mer_reg_name + '-' + item.sub_huifu_id"
          :value="item.sub_huifu_id"
        />
      </el-select>
      <el-input
        v-show="selectValue === 1"
        v-model="inputValue"
        type="text"
        clearable
        placeholder="请输入商户号"
        :disabled="isBusiness"
        @input="handleInput"
      ></el-input>
    </div>
  </div>
</template>
<script>
import { queryMerchantInfo } from '../../api/bff/merchant';

export default {
  name: 'QueryMerchantInfo',
  model: {
    prop: 'value',
    event: 'change',
  },
  props: {
    //  Y-忽略 N-不忽略 不传或者传N就是表示包含自己一起模糊
    ignoreSelfFlag: {
      type: String,
      default: 'N',
    },
    // 默认 1商户号/ 2注册名 选定
    type: {
      type: Number,
      default: 0,
    },
    title: {
      type: String,
      default: '商户',
    },
    showInclude: {
      type: Boolean,
      default: true,
    },
    // 选择结果 type 1 商户号 2 为注册名
    value: {
      type: Object,
      default: null,
    },
    // 筛选数据是否包含自己
    includeSelf: {
      type: Boolean,
      default: false,
    },
    // 是否设置默认值
    showDefault: {
      type: Boolean,
      default: false,
    },
    // 是否设置的特定渠道
    isBusiness: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      relatedList: [],
      inputValue: '',
      selectNameValue: '',
      includeSubordinates: 'Y',
      queryValue: this.value,
      selectValue: this.type || 1,
      selectOptions: [
        {
          label: '商户号',
          value: 1,
        },
        {
          label: '商户注册名',
          value: 2,
        },
      ],
    };
  },
  computed: {
    mer_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    }
  },
  created() {
    this.inputValue = this.showDefault ? this.mer_huifu_id : '';
    // 把默认值传递给父组件
    if (this.showDefault) {
      this.queryValue = {
        type: 1,
        value: this.inputValue,
        includeSub: this.includeSubordinates,
      };
      this.$emit('change', this.queryValue);
    }

    // 判断是否是特定场景
    if (this.isBusiness) {
      this.inputValue = this.mer_huifu_id;
    }
  },
  methods: {
    /**
     * @description: 重置
     * @return {*}
     */
    reset() {
      // 传入要设置的值
      this.inputValue = '';
      this.selectNameValue = '';
      this.includeSubordinates = 'Y';
      this.queryValue.includeSub = 'Y';
      this.clearSelect();
    },
    /**
     * @description:
     * @param {string} queryString
     * @param {object} cb
     * @return {*}
     */
    async querySearch(queryString) {
      // 输入不为空
      if (queryString !== '') {
        try {
          const response = await queryMerchantInfo({
            cust_id: this.mer_huifu_id,
            reg_name: queryString,
            ignore_self_flag: this.ignoreSelfFlag,
          });
          // 返回列表不为空
          if (response?.data?.result_list?.length) {
            this.relatedList = response.data.result_list;
          }
        } catch (error) {
          // 网络错误
          this.relatedList = [];
        }
      }
    },

    /**
     * @description: 选择模糊查询的结果 注册名
     * @param {string} value 商户号 唯一 反向查找name
     * @return {*}
     */
    handleSelect(value) {
      // clear也会触发此方法
      const item = this.relatedList.find((item) => item.sub_huifu_id === value);
      this.queryValue = {
        type: 2,
        value: item?.sub_mer_reg_name || '',
        extra: value,
        includeSub: this.includeSubordinates,
      };
      this.$emit('change', this.queryValue);
    },

    // 清空注册名信息和下拉列表数据
    clearSelect() {
      this.relatedList = [];
      this.queryValue.value = '';
      this.queryValue.extra = '';
      this.$emit('change', this.queryValue);
    },
    /**
     * @description: 直接输入商户号
     * @param {string} input
     * @return {*}
     */
    handleInput(input) {
      // 选择输入商户号查询的时候 才回调输入的内容
      this.queryValue = {
        type: 1,
        value: input,
        includeSub: this.includeSubordinates,
      };
      this.$emit('change', this.queryValue);
    },
    /**
     * @description: 选择器选择
     * @param {number} result
     * @return {*}
     */
    selectCategory() {
      // 切换到注册名，清除商户号输入
      this.inputValue = '';
      this.selectNameValue = '';
      this.queryValue = {};
      this.$emit('change', this.queryValue);
    },

    /**
     * @description: 监听是否选择包含下级
     * @param {string} value
     * @return {*}
     */
    handleCheckChange(value) {
      this.queryValue.includeSub = value;
      this.$emit('change', this.queryValue);
    },
  },
};
</script>
<style scoped>
.parent-div {
  display: flex;
  flex-direction: column;
}

.horizontal-div {
  display: flex;
}

.title-height {
  line-height: 30px;
}

.el-autocomplete-suggestion {
  display: none;
}
</style>
