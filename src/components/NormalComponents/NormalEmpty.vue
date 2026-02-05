<!-- 表格空样式组件 -->
<template>
  <div>
    <img :src="emptyImg" :width="emptyImgWidth" :height="emptyImgHeight" />
    <div>{{ emptyTip }}</div>
  </div>
</template>

<script>
export default {
  name: 'NormalEmpty',
  props: {
    emptyImg: {
      default: require('@/assets/images/empty_table.png')
    },
    emptyTip: {
      default: '暂无数据',
    },
    emptyImgWidth: {
      default: '128px',
    },
    emptyImgHeight: {
      default: '86px',
    },
  },
};
</script>
