<template>
  <div>
    <el-descriptions title="">
      <el-descriptions-item label="商户号">
        <span class="val-class">{{ propsBaseData.huifuId }}</span>
        <i
          v-if="propsBaseData.huifuId"
          class="el-icon-copy-document state_class"
          @click="copyExample(propsBaseData.huifuId)"
        ></i>
        <el-button
          v-if="showMerconAction && $checkPermissionsAuthWithoutConfig"
          v-loading="doMerconLoading"
          class="descriptions-button"
          type="text"
          @click="doMerconAction"
        >
          商户补报备
        </el-button>
      </el-descriptions-item>
      <el-descriptions-item label="商户类型">{{ propsBaseData.custType | custTypeFormat(this) }}</el-descriptions-item>
      <el-descriptions-item label="开户时间">{{ propsBaseData.openDate }}</el-descriptions-item>
      <el-descriptions-item v-if="showSourceItem && $checkPermissionsAuthWithoutConfig" label="创建来源"
        >{{ propsBaseData.createSource }}
      </el-descriptions-item>
      <el-descriptions-item
        v-if="propsBaseData.isATflag !== 'Y' && $checkPermissionsAuthWithoutConfig"
        label="是否使用上级商户号发起AT交易"
      >
        <span>否</span>
      </el-descriptions-item>
      <el-descriptions-item v-if="propsBaseData.status" label="商户状态">
        <span>{{ propsBaseData.status | statusFormat }}</span>
        <el-button v-if="operateStatusDesc" class="descriptions-button" type="text" @click="handelMerStatus()">
          {{ operateStatusDesc }}
        </el-button>
      </el-descriptions-item>
      <el-descriptions-item v-if="propsBaseData.roleType" label="商户角色">
        {{ propsBaseData.roleType | roleTypeFormat }}
      </el-descriptions-item>
    </el-descriptions>
    <template v-if="propsBaseData.isATflag === 'Y' && $checkPermissionsAuthWithoutConfig">
      <el-descriptions title="" :column="1" style="margin-top: 15px">
        <el-descriptions-item
          v-for="item in AtMerInfoList"
          :key="item.chainFlag"
          :label="`是否使用上级商户号发起${item.chainFlagZn}交易`"
        >
          <span>是</span>
          <span> （商户号：{{ item.huifuId }}，商户名称：{{ item.merName }}，商户层级：{{ item.merLevel }}） </span>
        </el-descriptions-item>
      </el-descriptions>
    </template>
    <!-- 商户状态开启、关闭 弹窗 -->
    <UpdateMerStatus
      :visible.sync="updateMerStatusVisible"
      :mer-info="propsBaseData"
      @dialogSubmit="$emit('relaodDetail')"
    />
  </div>
</template>

<script>
// import { mapGetters } from 'vuex'; // 常量
import { validRole } from '../utils/role-utils.js';
import { doModifyMerSign } from '../api/bffcustmng/merchant';
import { YES_STATUS_MAP } from '../config/enum-map/business-info-enum.js';
import { CUST_MAP, MERCHANT_ROLE_TYPE, MERCHANTL_STATUS_MODE } from '../config/enum-map/base-info-enum.js';
import { changeRecord } from '../api/bff/merchant';
import UpdateMerStatus from '../../packages/merchantList/components/UpdateMerStatus.vue';

export default {
  name: 'BaseHeadeDetail',
  components: { UpdateMerStatus },
  filters: {
    custTypeFormat(value, that) {
      let newValue;
      // 判断是反洗钱且是个人
      if (value === '2' && !that.$checkPermissionsAuthWithoutConfig) {
        newValue = '个人商户';
      } else {
        newValue = CUST_MAP[value] || value;
      }
      return newValue;
    },
    isATFormat(value) {
      return YES_STATUS_MAP[value] || value;
    },
    statusFormat(value) {
      return MERCHANTL_STATUS_MODE[value]?.text || value;
    },
    roleTypeFormat(value) {
      return MERCHANT_ROLE_TYPE[value]?.text || value;
    },
  },
  props: {
    propsBaseData: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      doMerconLoading: false,
      updateMerStatusVisible: false,
      role_tree:[],
    };
  },
  computed: {
    // ...mapGetters(['role_tree']),
    //
    operateStatusDesc() {
      let desc = '';
      // 关闭状态 判断是否有权限开启
      if (this.propsBaseData.status === '6') {
        const flag = validRole(this.role_tree, 'service:merch:info:open');
        desc = flag ? '开启商户' : '';
      }
      // 开启状态 判断是否有权限关闭
      else if (this.propsBaseData.status === '4') {
        const flag = validRole(this.role_tree, 'service:merch:info:close');
        desc = flag ? '关闭商户' : '';
      }
      return desc;
    },
    // 上级商户号发起AT交易数据
    AtMerInfoList() {
      const map = { W: '微信', A: '支付宝' };
      let list = [];
      // 有数据
      if (this.propsBaseData?.atMerInfoList?.length) {
        list = this.propsBaseData?.atMerInfoList.map((item) => {
          item.chainFlagZn = map[item.chainFlag] || item.chainFlag;
          return item;
        });
      }
      return list || [];
    },
    showMerconAction() {
      let showStatus = false;
      //
      if (this.$SYS_ID === '1') {
        showStatus = true;
      }

      return showStatus;
    },
    showSourceItem() {
      let result = false;
      // 非商户控台
      if (this.$SYS_ID !== '4') {
        result = true;
      }
      return result;
    },
  },
  methods: {
    /**
     * 点击商户状态开启、关闭按钮
     * @param {object} row 行数据
     * @return {void}
     */
    async handelMerStatus() {
      // 点击开启
      if (this.propsBaseData.status === '6') {
        const power = await this.openMerchantPower();
        // 判断是否有权限开启商户
        if (power) {
          this.updateMerStatusVisible = true;
        } else {
          this.$message.warning('您无法开启此商户，请联系业务运营开通！');
        }
      } else {
        this.updateMerStatusVisible = true;
      }
    },
    /**
     * 判断是否有权限开启商户
     * @param {Object} row 行数据
     * @return {Boolean} true: 有开启权限 false: 没有开启权限
     */
    async openMerchantPower() {
      const { productId, huifuId } = this.propsBaseData;
      const param = {
        huifu_id: huifuId,
        product_id: productId,
        operate_type: 'R',
      };
      const { data } = await changeRecord(param);
      const { busi_status_log_list } = data;
      //
      if (Array.isArray(busi_status_log_list) && busi_status_log_list.length) {
        const flag = busi_status_log_list[0].apply_type === '3' ? true : false;
        return flag;
      }
      return false;
    },
    /**
     * @description: 展示图标
     * @param {object} row 当前数据
     * @return {boolean} 开关
     */
    showTongTuIcon(row) {
      let flag = false;
      // 当前商户加个图标
      if (row.tongtu_flag && row.tongtu_flag === 'Y') {
        flag = true;
      }
      return flag;
    },
    /**
     * 商户补报备处理
     */
    doMerconAction() {
      const { huifuId, productId } = this.propsBaseData;
      this.doMerconLoading = true;
      // huifuId && productId 存在
      if (huifuId) {
        doModifyMerSign({ huifuId, productId })
          .then(() => {
            this.doMerconLoading = false;
            this.$message.success('操作成功！');
          })
          .catch(() => {
            this.doMerconLoading = false;
          });
      }
    },
    /**
     * 复制
     * @param {*} text
     * @return {*}
     */
    copyExample(text) {
      // navigator clipboard 需要https等安全上下文
      if (navigator.clipboard && window.isSecureContext) {
        // navigator clipboard 向剪贴板写文本
        return navigator.clipboard
          .writeText(text || '')
          .then(() => {
            this.$message.success('复制成功');
          })
          .catch(() => {
            this.$message.warning('复制失败，请手动复制');
          });
      }
      // 创建text area
      const textArea = document.createElement('textarea');
      textArea.value = text;
      // 使text area不在viewport，同时设置不可见
      textArea.style.position = 'absolute';
      textArea.style.opacity = 0;
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      return new Promise((res, rej) => {
        // 执行复制命令并移除文本框
        // eslint-disable-next-line no-unused-expressions
        document.execCommand('copy') ? res() : rej(new Error('复制失败，请手动复制'));
        this.$message.success('复制成功');
        textArea.remove();
      });
    },
  },
};
</script>

<style scoped>
.desc-txt {
  padding-left: 5px;
  color: #868686;
}

.descriptions-button {
  padding: 0 0 0 15px;
}

.el-icon-location-outline {
  color: #409eff;
}

.state_class {
  padding-left: 8px;
  color: #0d6eff;
  cursor: pointer;
}
</style>
