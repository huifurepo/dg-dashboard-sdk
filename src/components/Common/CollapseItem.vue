<template>
  <div class="my-collapse-item" :class="getHeadClass">
    <el-collapse-item :name="name" :disabled="disabled">
      <template slot="title">
        <slot v-if="$slots.header" name="header"> </slot>
        <template v-else>
          <span
            >{{ headTitle }}
            <el-tooltip
              v-if="tooltip || $slots.tooltip"
              popper-class="normal-tooltips custom-radius"
              :content="tooltip"
              effect="light"
              placement="top-start"
            >
              <span> <svg-icon icon-class="question" /></span>
              <slot v-if="$slots.tooltip" slot="content" name="tooltip" />
            </el-tooltip>
          </span>
          <template v-if="errNum > 0">
            <slot name="err-msg">
              <div class="err-box">
                <img class="img" src="@/assets/icons/question-circle.png" />
                <div class="txt">
                  存在<span>{{ errNum }}</span
                  >个问题，请修改。
                </div>
              </div>
            </slot>
          </template>
          <template v-if="showEditBtn">
            <el-button type="text" @click.stop="handleEdit">{{ editBtnTxt }}</el-button>
          </template>
        </template>
      </template>
      <slot></slot>
    </el-collapse-item>
  </div>
</template>

<script>
export default {
  name: 'CommonCollapseItem',
  props: {
    headTitle: String,
    headBgColor: String,
    errNum: Number,
    name: String,
    showEditBtn: {
      type: Boolean,
      default: false,
    },
    editBtnTxt: {
      type: String,
      default: '编辑',
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false,
    },
    tooltip: {
      type: String,
      default: '',
    },
  },
  computed: {
    getHeadClass() {
      return this.headBgColor;
    },
  },
  methods: {
    handleEdit() {
      this.$emit('click', {});
    },
  },
};
</script>

<style lang="scss" scoped>
.my-collapse-item {
  margin-bottom: 16px;

  ::v-deep {
    .el-collapse-item {
      border: 1px solid rgba(229, 230, 235, 1);
      border-radius: 8px;

      .el-collapse-item__wrap {
        border: none;
        border-radius: 0 0 8px 8px;
      }

      .el-collapse-item__content {
        padding: 24px;
        color: #1d2129;
        font-size: 14px;
        font-weight: regular;
      }

      .el-collapse-item__header {
        position: relative;
        height: 48px;
        justify-content: space-between;
        padding: 0 24px 0 38px;
        border: none;
        border-radius: 8px;
        color: #1d2129;
        font-size: 14px;
        line-height: 48px;

        .el-collapse-item__arrow {
          position: absolute;
          left: 18px;
        }

        &.is-active {
          border-radius: 8px 8px 0 0;
        }
      }

      .custom-radius {
        border-radius: 5px;
      }
    }
  }

  &.grey {
    ::v-deep {
      .el-collapse-item__header {
        background: rgba(247, 248, 250, 1);
      }
    }
  }

  .err-box {
    display: flex;
    align-items: center;

    .img {
      width: 16px;
      height: 16px;
    }

    .txt {
      margin-left: 8px;
      color: #4e5969;
      font-size: 14px;

      span {
        margin: 0 4px;
        color: #ff7d00;
      }
    }
  }
}
</style>
