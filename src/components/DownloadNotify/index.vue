<template>
  <div></div>
</template>

<script>
import { dc_filelist } from '@/api/downloadcenter';
import { file_url } from '@/api/file';
export default {
  name: 'DownloadNotify',
  props: {
    tokenNo: {
      type: String,
      default: '',
    },
    fileName: {
      type: String,
      default: '',
    },
    message: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      notifyCfg: {
        type: '',
        title: '文件下载提示',
        message: '',
      },
      notifyObj: {},
    };
  },
  mounted() {},
  methods: {
    async getFileInfoByTokenNo(tokenNo) {
      let fileInfo = {};
      await dc_filelist({
        token_no: tokenNo,
        page_size: 10,
        page_num: 1,
        file_category: '',
        operator_id: '',
        create_date_start: '',
        create_date_end: '',
      })
        .then((res) => {
          if (res.file_list && res.file_list[0]) {
            fileInfo = res.file_list[0];
          }
        })
        .catch(() => {});

      return fileInfo;
    },

    async getFileInfoByFileId(fileId) {
      let fileLink = '';
      await file_url({
        file_token: fileId,
      })
        .then((res) => {
          fileLink = (res.download_url + '').replace(/"/g, '');
        })
        .catch(() => {});
      return fileLink;
    },
    //跳转到下载中心
    goToDownloadCenter(randomkey) {
      let routeUrl = this.$mainRouter.resolve({
        name: 'DowncenterMng',
      });
      window.open(routeUrl.href, '_blank');
      //window.open('/customers/download/downloadcenter', '_blank');
      this.notifyObj[randomkey].close();
    },

    //直接下载
    downloadFile(randomkey) {
      this.getFileInfoByTokenNo(this.tokenNo).then((fileInfo) => {
        if (fileInfo.status) {
          if (fileInfo.status === 'I') {
            this.$message({
              type: 'warning',
              message: '文件生成中，请稍后再试',
            });
            return false;
          }
          if (fileInfo.status === 'F') {
            this.$message({
              type: 'warning',
              message: '文件生成失败，请重新下载',
            });
            return false;
          }
        }
        if (!fileInfo.file_id) {
          this.$message({
            type: 'error',
            message: '记录查询失败，请到下载中心查看',
          });
          return false;
        }

        this.getFileInfoByFileId(fileInfo.file_id).then((file_url) => {
          if (!file_url) {
            this.$message({
              type: 'error',
              message: '未查询到文件信息，请到下载中心查看',
            });
            return false;
          }
          window.open(file_url);
          this.notifyObj[randomkey].close();
        });
      });
    },

    closeNotify(randomkey) {
      this.notifyObj[randomkey].close();
    },

    initData(randomkey) {
      if (!this.tokenNo) {
        this.notifyCfg.type = 'error';
        this.notifyCfg.title = '提示';
        this.notifyCfg.message = '参数错误，未获取到token_no';
      }
      //message不为空
      else if (this.message) {
        this.notifyCfg.message = this.message;
      } else {
        const h = this.$createElement;
        let msgObj = [];
        msgObj.push('请到下载中心下载');
        msgObj.push(h('br', null, null));
        msgObj.push('下载口令:' + this.tokenNo);
        if (this.fileName) {
          msgObj.push(h('br', null, null));
          msgObj.push('文件名:' + this.fileName);
        }
        msgObj.push(h('br', null, null));
        msgObj.push(
          h(
            'el-button',
            {
              attrs: {
                type: 'primary',
                size: 'mini',
              },
              on: {
                click: this.downloadFile.bind(this, randomkey),
              },
            },
            '直接下载',
          ),
        );
        msgObj.push(
          h(
            'el-button',
            {
              attrs: {
                size: 'mini',
              },
              on: {
                click: this.closeNotify.bind(this, randomkey),
              },
            },
            '取消',
          ),
        );

        this.notifyCfg.message = h(
          'p',
          {
            style: {
              'line-height': '30px',
            },
          },
          msgObj,
        );
      }

      this.notifyObj[randomkey] = this.$notify({
        title: this.notifyCfg.title,
        message: this.notifyCfg.message,
        duration: 0,
        dangerouslyUseHTMLString: true,
        type: this.notifyCfg.type,
      });
    },
  },
  watch: {
    tokenNo: {
      deep: true,
      immediate: true,
      handler(newVal) {
        if (!newVal) {
          return true;
        }
        let randomKey = Math.random() + 'key';
        this.initData(randomKey);
      },
    },
  },
};
</script>
