<template>
  <el-card
    :class="['common-card', customStyle ? 'custom_style' : '']"
    v-bind="$attrs"
    :body-style="isFold ? 'display:none' : ''"
  >
    <slot v-if="$slots.header" name="header" />
    <div v-else-if="header" slot="header" class="card-header">
      <div class="header-left">
        <div :class="['header-text', { 'header-text-no-color': noHeaderColor }]">{{ header }}</div>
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
        <slot name="left"></slot>
        <span class="left_hint">{{ hint }}</span>
      </div>
      <div>
        <slot name="right"></slot>
      </div>
    </div>
    <!-- label尾部操作slot -->
    <slot v-if="!isFold" name="default"></slot>
  </el-card>
</template>

<script>
export default {
  name: 'CommonCard',
  props: {
    header: { type: String, default: '' },
    // 气泡提示
    tooltip: { type: String, default: '' },
    // 页面提示
    hint: { type: String, default: '' },
    // 是否折叠
    isFold: {
      type: Boolean,
      default: false,
    },
    noHeaderColor: {
      type: Boolean,
      default: false,
    },
    customStyle: String,
  },
};
</script>
<style lang="scss" scoped>
.common-card {
  margin-bottom: 24px;

  ::v-deep {
    .el-card__header {
      padding: 20px 24px;
      border-bottom: none;

      .card-header {
        display: flex;
        width: 100%;
        min-height: 40px;
        align-items: center;
        justify-content: space-between;
        font-size: 18px;
        font-weight: 500;

        .header-left {
          display: flex;
          align-items: center;
        }

        .header-text {
          position: relative;

          &::after {
            position: absolute;
            right: 0;
            right: 4px;
            bottom: 0;
            left: 4px;
            height: 6px;
            background: linear-gradient(270deg, rgba(13, 110, 255, 1) 0%, rgba(13, 110, 255, 0) 100%);
            border-radius: 3px;
            content: '';
            opacity: 1;
          }
        }

        .header-text-no-color {
          &::after {
            background: transparent;
          }
        }

        .tooltips-icon {
          position: relative;
          z-index: 100;
          margin-left: 5px;
          font-size: 14px;
        }
      }
    }

    .el-card__body {
      padding: 0 24px 24px;
    }
  }
}

.custom_style {
  ::v-deep {
    .el-card__body {
      padding-bottom: 4px;
    }
  }
}

.common-card.is-always-shadow {
  border-radius: 6px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
}

.left_hint {
  font-size: 13px;
  margin-left: 10px;
}
</style>
