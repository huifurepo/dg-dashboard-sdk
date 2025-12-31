<template>
  <el-popover
    v-model="visible"
    placement="left-start"
    width="200"
    trigger="manual"
    popper-class="customPopper"
    @show="popoverShow"
  >
    <div style="color: #f53f3f">
      <i class="el-icon-error" style="color: #f53f3f"></i>
      存在错误信息，请检查。
    </div>
    <div
      ref="anchor"
      slot="reference"
      :class="showAnchorFlag ? 'anchor-wrapper' : 'anchor-wrapper-hide'"
      :style="{ maxHeight: maxHeight + 'px' }"
      @mouseleave="showAnchorFlag = fixed"
      @mouseenter="onMouseenter"
    >
      <div :class="showAnchorFlag ? 'anchor-list' : 'anchor-list-hide'">
        <div v-if="title && showAnchorFlag" class="anchor-title">
          <div class="anchor-sub-title">
            <span>{{ title }}</span>
            <i
              :class="fixed ? 'el-icon-s-unfold' : 'el-icon-s-fold'"
              :style="{ color: fixed ? '#0D6EFF' : 'black' }"
              @click="fixed = !fixed"
            ></i>
          </div>
          <div v-if="propsValidNode && falseCnt > 0" style="margin-top: 12px; color: #f53f3f; font-size: 13px">
            <i class="el-icon-error" style="color: #f53f3f"></i>
            存在错误信息，请检查。
          </div>
        </div>
        <div v-if="title && !showAnchorFlag" class="anchor-title-hide" style="align-items: center"></div>
        <el-tree
          ref="anchorTree"
          :data="list"
          :default-expand-all="true"
          :class="showAnchorFlag ? 'custom-tree' : 'custom-tree-hide'"
          :style="{
            marginTop: showAnchorFlag ? (propsValidNode && falseCnt > 0 ? '50px' : '22px') : '0px',
          }"
          @node-expand="handleNodeExpand"
          @node-collapse="handleNodeCollapse"
        >
          <div slot-scope="{ node, data }" :class="showAnchorFlag ? 'custom-tree-node' : 'custom-tree-node-hide'">
            <div
              :key="node.label"
              :label="data.index"
              :class="[
                showAnchorFlag
                  ? data.ismain
                    ? 'anchor-main-node'
                    : 'anchor-sub-node'
                  : data.ismain
                  ? 'anchor-main-node-hide'
                  : 'anchor-sub-node-hide',
                { 'anchor-node-active': currentSection === node.label && showAnchorFlag },
                { 'anchor-node-active-hide': currentSection === node.label && !showAnchorFlag },
                { 'anchor-node': showAnchorFlag },
                { 'anchor-node-hide': !showAnchorFlag },
              ]"
              @click="handleClick(node.label)"
            >
              <template v-if="data.children && data.children.length && showAnchorFlag">
                <i v-if="node.expanded" class="el-icon-arrow-down" style="margin-right: 5px; margin-left: -17px"></i>
                <i v-else class="el-icon-arrow-right" style="margin-right: 5px; margin-left: -17px"></i>
              </template>
              <el-tooltip v-if="showAnchorFlag" placement="top-start" :disabled="node.label.length <= 8">
                <div slot="content">{{ node.label }}</div>
                <span v-if="showAnchorFlag">{{ node.label | formatLabel }}</span>
              </el-tooltip>
              <template v-if="propsValidNode">
                <i
                  v-if="propsValidNode[node.label] === true"
                  class="el-icon-circle-check"
                  :style="{
                    color: '#00b42a',
                    position: showAnchorFlag ? 'absolute' : '',
                    top: '10px',
                    right: '0px',
                    fontSize: '14px',
                  }"
                ></i>
                <i
                  v-if="propsValidNode[node.label] === false"
                  class="el-icon-warning-outline"
                  :style="{
                    color: '#f53f3f',
                    position: showAnchorFlag ? 'absolute' : '',
                    top: '10px',
                    right: '0px',
                    fontSize: '14px',
                  }"
                ></i>
              </template>
              <div
                v-if="!showAnchorFlag && !propsValidNode"
                class="node-hide"
                :style="{ backgroundColor: currentSection !== node.label ? '#e5e6ebff' : '#0D6EFF' }"
              ></div>
            </div>
          </div>
        </el-tree>
        <div v-if="showAnchorFlag" class="go-top-box" @click="handleClick(list[0].label)">
          <i class="el-icon-top"></i>
          <span>回到顶部</span>
        </div>
      </div>
    </div>
  </el-popover>
</template>
<script>
import { debounce } from 'lodash-es';

export default {
  name: 'BindCardInfo',
  components: {},
  filters: {
    /**
     * 格式化
     * @param {*} value
     * @return {*}
     */
    formatLabel(value) {
      //没有值返回空
      if (!value) return '';
      //大于八个字，多余的字显示...
      if (value.length > 8) {
        return value.slice(0, 8) + '...';
      }
      return value;
    },
  },
  props: {
    pageBlock: HTMLElement,
    scrollRef: HTMLElement,
    propsValidNode: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      sections: [],
      currentSection: '',
      title: '',
      list: [],
      showAnchorFlag: false,
      fixed: false,
      activeNode: [],
      anchorTop: 100,
      showAllSubNodes: 'true',
      maxHeight: '',
      percentage: 0,
      progressColor: '#F53F3F',
      visible: false,
      falseCnt: 0,
    };
  },
  watch: {
    // 获取章节
    currentSection() {
      this.showCurrentSectionsAnchor();
    },
    //表单校验是展开所有节点，便于定位
    propsValidNode() {
      const node = this.$refs.anchorTree.store.root;
      this.isUnfold(node, true);
      this.formatProgress();
    },
    showAnchorFlag: {
      immediate: true,
      deep: true,
      //监听导航栏内容变化
      handler: function () {
        //更新距离顶部的位置
        setTimeout(() => {
          const screenHeight = window.innerHeight;
          this.maxHeight = screenHeight - 292;
        }, 300);
      },
    },
  },
  mounted() {
    this.sections = this.getSectionsData(this.pageBlock);
    // 初始化时就尝试获取当前章节
    this.currentSection = this.getCurrentSection();
    this.debouncedPageScrollHandler = debounce(this.handlePageScroll, 300);
    // 添加监听
    if (this.scrollRef) {
      this.scrollRef.addEventListener('scroll', this.debouncedPageScrollHandler);
    }
  },
  beforeDestroy() {
    // 移除监听
    if (this.scrollRef) {
      this.scrollRef.removeEventListener('scroll', this.handlePageScroll);
    }
  },
  methods: {
    /**
     * 节点展开
     * @param {*} draggingNode
     * @return {*}
     */
    handleNodeExpand(draggingNode) {
      this.activeNode.push(draggingNode.label);
    },
    /**
     * 节点收起
     * @param {*} draggingNode
     * @return {*}
     */
    handleNodeCollapse(draggingNode) {
      const index = this.activeNode.indexOf(draggingNode.label);
      this.activeNode.splice(index, 1);
    },
    // 更新列表
    refresh() {
      this.sections = this.getSectionsData(this.pageBlock);
      setTimeout(() => {
        const screenHeight = window.innerHeight;
        this.maxHeight = screenHeight - 292;
      }, 300);
    },

    /**
     * 获取页面锚点
     * @param {*} pageBlock
     */
    getSectionsData(pageBlock) {
      let mainIndex = 0; // 主节点的数字序号
      let subIndex = 0; // 子节点的数字序号

      // 查询出data-section的节点，并转化成数组
      const sections = Array.from(pageBlock.querySelectorAll('[data-section]'));
      // map转化节点数组为最终的数据
      const list = [];
      const sectionList = [];
      sections.forEach((item) => {
        let ismain = false;
        //  标题
        if ('istitle' in item.dataset) {
          this.title = item.dataset.section;
        } else {
          // 一级
          if ('ismain' in item.dataset) {
            ismain = true;
            mainIndex++;
            // 遇到新的主节点，重置subIndex
            subIndex = 0;
          } else {
            subIndex++;
          }
          // 一级
          if (ismain) {
            list.push({
              ismain: true,
              index: mainIndex,
              label: item.dataset.section,
              top: item.offsetTop,
              children: [],
            });
          } else {
            list[list.length - 1].children.push({
              ismain: false,
              index: `${mainIndex}.${subIndex}`,
              label: item.dataset.section,
              top: item.offsetTop,
            });
          }
          sectionList.push({
            ismain,
            index: ismain ? mainIndex : `${mainIndex}.${subIndex}`,
            label: item.dataset.section,
            top: item.offsetTop,
          });
        }
      });
      this.list = list;
      return sectionList;
    },
    /**
     * 页面的滚动事件处理函数
     * @param {*} e
     * @return {*}
     */
    handlePageScroll(e) {
      e.stopPropagation();
      this.currentSection = this.getCurrentSection();
    },
    /**
     * 点击菜单
     * @param {*} label
     * @return {*}
     */
    handleClick(label) {
      this.showAllSubNodes = false;
      // 设置当前锚点对应章节
      this.currentSection = label;
      // 查找到到该章节的dom
      const section = this.pageBlock.querySelector(`[data-section=${label}]`);
      this.$emit('setCollapseActive', label);
      // 延迟执行
      setTimeout(() => {
        // 平滑滚动至该章节
        section.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 400);
    },
    // 计算出当前滚动到的章节
    getCurrentSection() {
      // 当前表单的的scrollTop
      const currentScrollTop = this.scrollRef?.scrollTop;
      const { sections = [] } = this;
      const { length } = sections;
      let currentSection;
      // 依次和各节点原先的offsetTop进行比较
      for (let i = 0; i < length; i++) {
        // 如果scrollTop正好和某节点的offsetTop相等
        // 或者scrollTop介于当前判断的节点和下一个节点之间
        // 由于需要下一个节点，所以当前节点不能是最后一个节点
        if (
          currentScrollTop === sections[i].top ||
          (i < length - 1 && currentScrollTop > sections[i].top && currentScrollTop < sections[i + 1].top)
        ) {
          currentSection = sections[i].label;
          break;
        }
        // 最后一个节点
        else if (i === length - 1) {
          // 如果判断到一个节点，只要 scrollTop大于节点的offsetTop即可
          if (currentScrollTop > sections[i].top) {
            currentSection = sections[i].label;
            break;
          }
        }
      }
      return currentSection;
    },
    // mehthods里增加showCurrentSectionsAnchor方法
    showCurrentSectionsAnchor() {
      // 给锚点增加data-anchor属性，便于查找
      const anchor = this.$refs['anchor'].querySelector(`[data-anchor=${this.currentSection}]`);
      // 存在anchor
      if (anchor) {
        const wrapper = anchor.parentElement;
        const { clientHeight } = wrapper;
        const { offsetTop } = anchor;
        // 计算当前元素是否处于容器可视区域中间偏下的位置，如果是的，则让容器滚动使得元素可视居中
        if (offsetTop > clientHeight / 2) {
          wrapper.scrollTop = offsetTop - clientHeight / 2;
        } else {
          wrapper.scrollTop = 0;
        }
      }
    },
    /**
     * 全部收起或展开
     * @param {*} label
     * @return {*}
     */
    isUnfold(node, flag) {
      // 全部展开or收起
      const that = this;
      node.childNodes.forEach((subNodes) => {
        subNodes.expanded = flag;
        //子节点递归展开或收起
        if (subNodes.childNodes && subNodes.childNodes.length > 0) {
          that.isUnfold(subNodes);
        }
      });
    },
    //处理进度条
    formatProgress() {
      this.falseCnt = 0;
      for (const key in this.propsValidNode) {
        //获取填写失败的项目个数
        if (!this.propsValidNode[key]) {
          this.falseCnt++;
        }
      }
      //存在填写错误的项目
      if (this.falseCnt > 0) {
        this.visible = true;
        // 打印需要填写的项
        console.warn(this.propsValidNode);
      }
    },
    //鼠标移入，显示导航详情，隐藏错误提示
    onMouseenter() {
      this.showAnchorFlag = true;
      this.visible = false;
    },
    //错误提示显示3秒后消失
    popoverShow() {
      setTimeout(() => {
        this.visible = false;
      }, 3000);
    },
  },
};
</script>
<style lang="scss" scoped>
.custom-tree {
  margin-top: 60px;
}

.custom-tree-node {
  width: 100%;
}

.anchor-wrapper {
  position: fixed;
  z-index: 199;
  top: 140px;
  right: 24px;
  overflow: scroll;
  width: 200px;
  height: auto;

  // max-height: 400px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
}

.anchor-wrapper-hide {
  position: fixed;
  z-index: 199;
  top: 140px;
  right: 24px;
  overflow: scroll;
  width: 36px;
  height: auto;
  max-height: 400px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
}

.anchor-icon {
  position: fixed;
  z-index: 199;
  top: 32%;
  right: 24px;
  width: 20px;
  height: 20px;
  box-shadow: 0 2px 20px 0 rgba(78, 89, 105, 0.13);
  line-height: 20px;
  text-align: center;
}

.anchor {
  position: relative;
  width: 100%;
  height: 100%;
}

.anchor-title {
  position: absolute;
  top: 7px;
  right: 12px;
  left: 12px;
  display: flex;
  height: 60px;
  flex-direction: column;
  color: rgba(29, 33, 41, 1);
  cursor: pointer;
  font-size: 14px;
}

.anchor-title-hide {
  display: flex;
  height: 16px;
  flex-direction: column;
  align-items: center;
  color: rgba(29, 33, 41, 1);
  cursor: pointer;
  font-size: 14px;
  line-height: 36px;
}

.anchor-track {
  position: absolute;
  top: -10px;
  bottom: -10px;
  left: 4px;
  width: 1px;
  background: #aaa;

  // 上下的空心圆圈
}

.anchor-list {
  position: relative;
  width: 100%;

  // 宽高尽量依赖外界容器
  // 如果容器未处理，则使用默认最小值
  min-width: 120px;
  height: 100%;
  min-height: 120px;
  padding: 12px;
  overflow-x: visible;
  overflow-y: auto;

  // 隐藏滚动条
  &::-webkit-scrollbar {
    display: none;
  }
}

::-webkit-scrollbar {
  display: none;
}

.anchor-list-hide {
  position: relative;
  overflow: hidden;
  width: 100%;

  // 宽高尽量依赖外界容器
  // 如果容器未处理，则使用默认最小值
  min-width: 36px;
  height: 100%;
  min-height: 120px;
  padding: 10px;
}

.anchor-node {
  width: 100%;
  height: 36px;
  padding-left: 12px;
  color: rgba(134, 144, 156, 1);
  font-size: 12px;
  line-height: 36px;
}

.anchor-node-left {
  width: 100%;
  height: 36px;
  padding-left: 0;
  color: rgba(134, 144, 156, 1);
  font-size: 12px;
  line-height: 36px;
}

.anchor-main-node {
  position: relative;
  padding-left: 20px;
  cursor: pointer;
}

.anchor-main-node-hide {
  position: relative;
  padding-left: 0;
  cursor: pointer;
}

.anchor-sub-node {
  position: relative;
  overflow: hidden;
  padding-left: 28px;
  cursor: pointer;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.anchor-sub-node-hide {
  position: relative;
  overflow: hidden;
  padding-left: 0;
  cursor: pointer;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.anchor-node-active {
  color: #0d6eff;
}

.anchor-node-hide-active {
  color: #0d6eff;
}

::v-deep {
  .el-tree-node__expand-icon {
    display: none;
  }
}

::v-deep .custom-tree-hide .el-tree-node .el-tree-node__children .el-tree-node__content {
  padding-left: 0 !important;
  background: white;
}

::v-deep .custom-tree-hide .el-tree-node .el-tree-node__content {
  padding-left: 0 !important;
  background: white;
}

::v-deep .custom-tree .el-tree-node .el-tree-node__children .el-tree-node__content {
  padding-left: 0 !important;
}

::v-deep .custom-tree .el-tree-node .el-tree-node__content {
  padding-left: 0 !important;
}

::v-deep .progress .el-progress-bar__outer {
  width: 145px !important;
}

::v-deep .progress .el-progress__text {
  margin-left: 35px;
}

.node-hide {
  width: 14px;
  height: 2px;
  background: #e5e6ebff;
  border-radius: 1px;
  opacity: 1;
}

.anchor-sub-title {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  line-height: 22px;
}

.progress {
  width: 100%;
  margin-top: 4px;
  font-size: 12px;
  line-height: 20px;
}
</style>
<style lang="scss">
.customPopper {
  border-color: #f53f3f !important;
  background-color: #ffece8 !important;
}

.customPopper[x-placement^='left'] .popper__arrow {
  border-left-color: #f53f3f !important;
}

.customPopper[x-placement^='left'] .popper__arrow::after {
  border-left-color: #ffece8 !important;
}

.go-top-box {
  margin-top: 10px;
  color: #86909c;
  cursor: pointer;
  font-size: 12px;

  .el-icon-top {
    padding-right: 5px;
  }
}
</style>
