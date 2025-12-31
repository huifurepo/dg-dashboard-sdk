<template>
  <el-form-item class="normal-form-item" v-bind="$attrs">
    <slot v-if="showLabel && $slots.label" name="label" />
    <div v-else-if="!showLabel"></div>
    <div v-else slot="label" class="normal-label" :style="labelWidth ? `width:${labelWidth}` : ''">
      <div>
        <el-tooltip
          v-if="labelEllipsis"
          :offset="8"
          effect="light"
          popper-class="normal-tooltips"
          :content="labelEllipsisTitle"
          placement="top-start"
        >
          <span :class="['normal-label-txt', { 'normal-label-ellipsis': labelEllipsis }]">{{ $attrs.label }}</span>
        </el-tooltip>
        <span v-else class="normal-label-txt">{{ $attrs.label }}</span>
        <!-- 存在 tooltip 或存在 tooltip插槽-->
        <el-tooltip
          v-if="tooltip || $slots.tooltip"
          :offset="8"
          popper-class="normal-tooltips"
          effect="light"
          :content="tooltip"
          placement="top-start"
        >
          <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
          <slot v-if="$slots.tooltip" slot="content" name="tooltip" />
        </el-tooltip>
      </div>
      <slot name="labelEnd" />
    </div>
    <!-- label尾部操作slot -->
    <slot name="default" />
  </el-form-item>
</template>

<script>
export default {
  name: 'NormalFormItem',
  props: {
    // 展示label
    showLabel: { type: Boolean, default: true },
    // 气泡提示
    tooltip: { type: String, default: '' },
    // 当存在labelh行尾插槽时，label宽度，默认为280, 根据实际容器调节
    labelWidth: { type: String, default: 'auto' },
    labelEllipsis: { type: Boolean, default: false },
    labelEllipsisTitle: { type: String, default: '' },
  },
};
</script>
<style lang="scss" scoped>
.normal-form-item {
  .normal-label {
    display: flex;
    justify-content: space-between;

    .normal-label-txt {
      margin-right: 4px;
    }

    .normal-label-ellipsis {
      position: relative;
      z-index: 10;
      display: inline-block;
      overflow: hidden;
      max-width: 128px;
      cursor: pointer;
      text-overflow: ellipsis;
      white-space: nowrap;

      & + span {
        top: -6px;
      }
    }

    .tooltips-icon {
      position: relative;
      z-index: 100;
    }
  }

  &.is-required {
    ::v-deep .el-form-item__label {
      &::before {
        display: none;
      }
    }

    .normal-label {
      .normal-label-txt {
        &::before {
          margin-right: 4px;
          color: #f53f3f;
          content: '*';
        }
      }
    }
  }

  ::v-deep {
    .el-select,
    .el-cascader {
      width: 100%;
    }
  }
}
</style>
