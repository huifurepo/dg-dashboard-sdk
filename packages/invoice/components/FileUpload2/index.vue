<!-- eslint-disable @fone/func-annotation -->
<!-- eslint-disable no-empty-function -->
<template>
  <div class="file-upload">
    <el-upload
      v-if="uploadFlag"
      v-bind="$attrs"
      :action="actionUrl"
      :before-upload="initialBeforeUpload"
      :on-success="initialOnSuccess"
      :before-remove="initialBeforeRemove"
      :on-remove="initialOnRemove"
      :on-error="initialOnError"
      :on-preview="initialOnPreview"
      :multiple="multiple"
      :limit="maxSize"
      :data="uploadData"
      :file-list="fileList"
      :headers="headers"
    >
      <el-button style="display: inline-block" size="medium" type="primary" :loading="loadFlag" :disabled="disabled">
        <i class="el-icon-upload" />&nbsp;点击上传</el-button
      >
      <div style="display: inline-block; width: 10px" />
      <div slot="tip" style="display: inline-block" class="el-upload__tip">
        {{ uploadTip ? uploadTip : '单个文件不超过10MB' }}
        <a v-if="showModelThings" style="display: inline-block" :href="modelFileUrl">
          <span class="el-icon-download" style="color: red; font-size: 12px">{{ modelFileDesc }}</span>
        </a>
      </div>
    </el-upload>
    <div v-if="!uploadFlag" style="margin-top: 1px">
      <div v-for="(item, index) in showFileList" :key="index" style="list-style: none">
        <el-link type="primary" :underline="false" @click="openUrl(item.url, item.name)">{{ item.name }}</el-link>
      </div>
    </div>
  </div>
</template>

<script>
import { file_url } from '@/api/invoice/file.js';
import { getToken } from '@/utils/auth';
import axios from 'axios';

export default {
  name: 'FileUpload',
  props: {
    uploadTip: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    maxSize: {
      type: Number,
      default: 10,
    },
    // 文件大小
    limitMb: {
      type: Number,
      default: 10,
    },
    uploadFlag: {
      type: Boolean,
      default: true,
    },
    value: {
      type: Array,
      default: function () {
        return [];
      },
    }, // 这个是组件通过v-model默认绑定到value
    onPreview: {
      type: Function,
      // eslint-disable-next-line no-empty-function
      default: function () {},
    },
    onRemove: {
      type: Function,
      // eslint-disable-next-line no-empty-function
      default: function () {},
    },
    onSuccess: {
      type: Function,
      // eslint-disable-next-line no-empty-function
      default: function () {},
    },
    onError: {
      type: Function,
      default: function () {
        this.$message.error('文件上传失败，请重新上传');
      },
    },
    beforeRemove: {
      type: Function,
      // eslint-disable-next-line no-empty-function
      default: function () {},
    },
    beforeUpload: {
      type: Function,
      // eslint-disable-next-line no-empty-function
      default: function () {},
    },
    modelFileUrl: {
      type: String,
      default: '',
    },
    modelFileDesc: {
      type: String,
      default: '',
    },
    fileType: {
      type: String,
      default: '',
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    // 切割文件名称，显示真实名称
    realpicname: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      fileList: [],
      status: '',
      uploadData: {},
      showFileList: [],
      actionUrl: process.env.VUE_APP_FILEUPLOAD_URL,
      loadFlag: false,
      headers: {
        hf_token: getToken(),
        Accept: 'application/json;charset=UTF-8',
      },
    };
  },
  computed: {
    //
    showModelThings: function () {
      //
      if (this.modelFileUrl && this.modelFileDesc) {
        return true;
      }
      return false;
    },
  },
  watch: {
    value: {
      deep: true,
      immediate: true,
      /**
       * 监听value的变化，如果value有值，就把value的值赋值给fileList
       * @param {*} v
       */
      handler: function (v) {
        // 特别注意，不能用箭头函数，箭头函数，this指向全局
        if (v.length > 0) {
          this.showFileList = [];
          for (const item in v) {
            file_url({
              file_token: v[item].file_token,
            }).then((resp) => {
              //
              if (this.showFileList === undefined) {
                this.showFileList = [];
              }
              this.showFileList.push({
                name: this.shortenedFileName(resp.file_name),
                file_token: v[item].file_token,
                url: String(resp.download_url).replace(/"/g, ''),
              });
              this.fileList = this.showFileList;
            });
          }
        } else {
          this.showFileList = [];
          this.fileList = [];
        }
      },
    },
  },
  mounted() {
    this.bgUrl = this.backgroundUrl;
  },
  methods: {
    /**
     * 文件名缩减
     * @param {*} fileName
     */
    shortenedFileName(fileName) {
      console.log('this.realpicname: ', this.realpicname);
      if (this.realpicname) {
        const strs = fileName.split('-');
        // 删除strs第一个
        if (strs.length > 1) {
          strs.shift();
        }
        // strs拼接起来
        return strs.join('-');
      } else {
        //文件名大于小于等于12位
        if (fileName.length <= 20) {
          // 如果文件名长度小于或等于12个字符，直接返回原始文件名
          return fileName;
        }
        // 否则，返回前四个字符和后八个字符，并用省略号连接
        return fileName.slice(0, 8) + '...' + fileName.slice(-12);
      }
    },
    /**
     * 删除上传的文件
     * @param {*} v1
     */
    deleteUploadValue(v1) {
      var that = this;
      for (const item in that.fileList) {
        //
        if (that.fileList[item].file_token === v1.file_token) {
          that.fileList.splice(item, 1);
        }
      }
      this.$emit('input', that.fileList);
    },
    /**
     * 设置上传的文件
     * @param {*} v1
     * @param {*} v2
     */
    setUploadValue(v1, v2) {
      var that = this;
      that.fileList.push({
        name: v1,
        file_token: v2,
      });
      this.$emit('input', that.fileList);
    },
    /**
     * 上传文件之前的校验
     * @param {*} file
     */
    initialBeforeUpload(file) {
      this.beforeUpload(file);
      let canUpload = true;
      const isLtMb = file.size / 1024 / 1024 < this.limitMb;
      //文件大小校验
      if (!isLtMb) {
        this.$message.error(`上传文件大小不能超过 ${this.limitMb}MB!`);
        canUpload = false;
      }
      //文件类型校验
      if (this.fileType) {
        const fileType = file.name.substring(file.name.lastIndexOf('.') + 1);
        // 文件类型不符合
        const typeList = this.fileType.split(',').map((item) => item.replace('.', ''));
        const target = typeList.find((item) => item === fileType);
        if (!target) {
          this.$message.error(`上传文件只能是${this.fileType}格式！`);
          canUpload = false;
        }
      }
      //校验成功
      if (canUpload) {
        this.headers.hf_token = getToken();
        this.loadFlag = true;
        return true;
      }
      return false;
    },
    // eslint-disable-next-line no-empty-function
    initialOnChange() {},
    //
    initialBeforeRemove() {
      this.beforeRemove();
    },
    /**
     * 删除文件
     * @param {*} value
     */
    initialOnRemove(value) {
      this.beforeRemove();
      this.deleteUploadValue(value);
    },
    /**
     * 上传成功
     * @param {*} resp
     * @param {*} file
     */
    initialOnSuccess(resp, file) {
      // debugger;
      if (resp.resp_code !== '000000') {
        this.setUploadValue(file.name, String(resp.file_token));
        this.fileList.splice(this.fileList.length - 1, 1);
        this.$message.error('上传失败:' + resp.resp_desc);
        return false;
      }
      this.loadFlag = false;
      this.setUploadValue(file.name, String(resp.file_token)); // 改成统一需要保存的参数
      this.onSuccess(resp, file);
      return true;
    },
    /**
     * 上传失败
     */
    initialOnError() {
      this.onError();
    },
    /**
     * 点击预览
     */
    initialOnPreview(file) {
      this.onPreview(file);
    },
    /**
     * 打开文件
     */
    async openUrl(url, name) {
      const response = await axios.get(url, { responseType: 'blob' });
      // 创建一个 Blob 对象，指定 MIME 类型为 text/html
      const blob = new Blob([response.data], { type: 'text/html' });

      // 创建一个指向该 Blob 对象的 URL
      const downloadUrl = window.URL.createObjectURL(blob);

      // 创建一个隐藏的 <a> 标签，并设置其 href 属性为 Blob 对象的 URL
      const link = document.createElement('a');
      link.href = downloadUrl;
      // 设置文件名
      link.setAttribute('download', name);

      // 触发点击事件以开始下载
      document.body.appendChild(link);
      link.click();

      // 清理，移除 <a> 标签并释放 URL 对象
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    },
  },
};
</script>

<style scoped>
.file-upload {
  width: 310px;
}
</style>
