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
      default: 'https://cloudpnrcdn.oss-cn-shanghai.aliyuncs.com/opps/dashboard_sdk/empty_table.png',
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
