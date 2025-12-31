<template>
  <div>
    <el-drawer
      ref="drawer"
      title="银行实体账户配置"
      :visible.sync="drawerVisible"
      direction="rtl"
      custom-class="demo-drawer"
      :wrapper-closable="false"
      @close="handleClose(null)"
    >
      <div class="drawer-box">
        <el-form ref="drawerForm" :model="drawerForm" :rules="rules" label-position="top" :disabled="disabled">
          <normal-form-item label="账户类型" prop="cardType" tooltip="绑定同名卡">
            <el-select v-model="drawerForm.cardType" placeholder="请选择账户类型" disabled>
              <el-option label="对公" value="0"></el-option>
              <el-option label="对私法人" value="1"></el-option>
            </el-select>
          </normal-form-item>
          <normal-form-item label="账户号" prop="cardNo">
            <el-input
              v-model.trim="drawerForm.cardNo"
              placeholder="请输入账户号"
              :maxlength="32"
              show-word-limit
              @blur="getBankName($event, drawerForm.cardNo)"
            ></el-input>
          </normal-form-item>
          <normal-form-item label="账户名称" prop="cardName">
            <el-input
              v-model.trim="drawerForm.cardName"
              placeholder="请输入账户名称"
              :maxlength="64"
              show-word-limit
            ></el-input>
          </normal-form-item>
          <normal-form-item label="开户行名称" prop="bankCode">
            <el-select v-model="drawerForm.bankCode" placeholder="请选择/搜索开户行" filterable @change="selectBank">
              <el-option v-for="item in bankList" :key="item.value" :label="item.bankName" :value="item.bankCode" />
            </el-select>
          </normal-form-item>
          <normal-form-item label="开户行省市" prop="areaData" :required="true">
            <el-cascader
              :key="areaKey"
              v-model="drawerForm.areaData"
              :props="areaProps"
              placeholder="请选择开户行省市"
              @change="resetBranch"
            />
          </normal-form-item>
          <normal-form-item label="支行" prop="branchCode">
            <el-select
              v-model="drawerForm.branchCode"
              :loading="branchListLoading"
              placeholder="请选择开户支行"
              filterable
              @change="selectBranch"
            >
              <el-option
                v-for="(branchInf, index) in branchList"
                :key="index"
                :label="branchInf.branchName"
                :value="branchInf.branchCode"
              />
            </el-select>
          </normal-form-item>
          <template v-if="drawerForm.cardType === '1'">
            <normal-form-item label="个人商户用户授权协议版本号" prop="authVersion">
              <el-input v-model.trim="drawerForm.authVersion" placeholder="请输入个人商户用户授权协议版本号"></el-input>
            </normal-form-item>
            <normal-form-item label="个人商户用户授权协议流水号" prop="authNo">
              <el-input v-model.trim="drawerForm.authNo" placeholder="请输入个人商户用户授权协议流水号"></el-input>
            </normal-form-item>
            <normal-form-item label="银行预留手机号" prop="mp">
              <el-input
                v-model.trim="drawerForm.mp"
                placeholder="请输入银行预留手机号"
                :maxlength="11"
                show-word-limit
              ></el-input>
            </normal-form-item>
          </template>
          <normal-form-item v-if="!hasDefaultCash" prop="defaultCashFlag">
            <el-checkbox v-model="drawerForm.defaultCashFlag" true-label="1" false-label="0">
              中信E管家默认提现卡
            </el-checkbox>
          </normal-form-item>
        </el-form>
        <div v-if="!disabled" class="drawer-footer">
          <el-button type="default" @click="handleClose(null)">取消</el-button>
          <el-button type="primary" @click="getSubmitData">确定</el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
<script>
import { cloneDeep } from 'lodash-es';
import { queryAreaList, queryBankList, queryBranchList, queryCardBinInfo } from '@/api/bffcustmng/common';
import { validateBankAddrSelect, validateBankcardNo } from '@/utils/validate.js';
export default {
  name: 'SplitPayConfig',
  components: {},
  props: {
    propsDrawerVisible: { type: Boolean, default: false },
    cardInfo: { type: Object, default: null },
    custType: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    hasDefaultCash: { type: Boolean, default: false },
  },
  data() {
    return {
      areaKey: 'normal',
      drawerVisible: false,
      branchListLoading: false,
      drawerForm: {
        cardType: '',
        cardName: '',
        cardNo: '',
        bankCode: '',
        bankName: '',
        areaData: [],
        branchCode: '',
        branchName: '',
        authVersion: '',
        authNo: '',
        mp: '',
        defaultCashFlag: '1',
      },
      rules: {
        cardNo: [
          { required: true, message: '请输入账户号', trigger: ['change', 'blur'] },
          { validator: validateBankcardNo, trigger: ['change', 'blur'] },
        ],
        cardName: { required: true, message: '请输入账户名称', triggers: ['change', 'blur'] },
        bankCode: { required: true, message: '请选择开户行', triggers: 'change' },
        areaData: [{ validator: validateBankAddrSelect, trigger: ['change', 'blur'] }],
        branchCode: [{ required: true, message: '请选择开户支行', triggers: 'change' }],
        authVersion: { required: true, message: '请输入个人商户用户授权协议版本号', triggers: 'blur' },
        authNo: { required: true, message: '请输入个人商户用户授权协议流水号', triggers: 'blur' },
        mp: { required: true, message: '请输入银行预留手机号', triggers: 'blur' },
      },
      areaProps: {
        lazy: true,
        lazyLoad(node, callBack) {
          const { level } = node;
          const params = { areaType: String(level) };
          // 省级
          if (level === 1) {
            params.parentCode = node.value;
          }
          setTimeout(async () => {
            const response = await queryAreaList(params);
            const resultList = response.data || [];
            const result = resultList.map(({ areaName: label, areaCode: value }) => {
              return { label, value, leaf: level >= 1 ? true : false };
            });
            callBack(result);
          }, 100);
        },
      },
      bankList: [],
      branchList: [],
    };
  },
  computed: {},
  watch: {
    'custType': {
      immediate: true,
      /**
       * 抽屉打开状态
       * @param {*} val
       * @return {*}
       */
      handler(val) {
        // 企业
        if (val === '1') {
          this.drawerForm.cardType = '0';
        } else {
          this.drawerForm.cardType = '1';
        }
      },
    },
    'propsDrawerVisible': {
      immediate: true,
      /**
       * 抽屉打开状态
       * @param {*} val
       * @return {*}
       */
      handler(val) {
        this.drawerVisible = val;
      },
    },
    'cardInfo': {
      deep: true,
      immediate: true,
      /**
       * 卡信息
       * @param {*} newValue
       * @return {*}
       */
      handler(newValue) {
        // newValue存在
        if (newValue) {
          Object.assign(this.drawerForm, newValue);
          const { provId = '', areaId = '' } = newValue;
          //如果有省市信息，刷新areaKey重新渲染,触发级联选择器的lazyLoad
          if (provId) {
            this.areaKey = 'areaKey' + provId;
          }
          this.drawerForm.areaData = [provId, areaId];
        }
      },
    },
    'drawerForm.areaData': {
      deep: true,
      // 查询支行
      handler() {
        this.getBranchList();
      },
    },
    'drawerForm.bankCode': {
      // 查询支行
      handler() {
        this.getBranchList();
      },
    },
  },
  mounted() {
    this.getBankList();
  },
  methods: {
    /**
     * @description: 根据卡bin获取银行卡信息
     * @param {*} event
     * @param {*} val
     * @return {*}
     */
    async getBankName(event, val) {
      //对公不校验
      if (val && this.drawerForm.cardType !== '0') {
        const { data, resp_code } = await queryCardBinInfo({ cardNo: val });
        // 银行卡号格式不正确
        if (resp_code === 'F01005' || resp_code === 'F03005') {
          this.$set(this.drawerForm, 'bankCode', '');
          this.$set(this.drawerForm, 'bankName', '');
          this.$message({
            type: 'error',
            message: '银行卡号格式不正确',
          });
        } else {
          this.$set(this.drawerForm, 'bankCode', data.bankCode);
          this.$set(this.drawerForm, 'bankName', data.bankName.split('\n')[0]);
        }
      }
    },
    // 获取银行列表
    async getBankList() {
      const response = await queryBankList({});
      this.bankList = response.data || [];
    },
    /**
     * 获取支行
     */
    async getBranchList() {
      const { areaData, bankCode } = this.drawerForm;
      // 判断银行开户地区长度
      if (areaData?.length !== 2 || !bankCode) {
        return;
      }
      try {
        this.branchListLoading = true;
        this.branchList = [];
        const { data } = await queryBranchList({
          provCode: areaData[0],
          cityCode: areaData[1],
          bankCode,
        });
        this.branchListLoading = false;
        this.branchList = data || [];
      } catch (error) {
        this.branchListLoading = false;
      }
    },
    /**
     * 银行名称
     * @params {String} val 选择的银行code
     */
    selectBank(val) {
      this.resetBranch();
      this.bankList.forEach((item) => {
        // 判断银行value
        if (item.bankCode === val) {
          this.drawerForm.bankName = item.bankName;
        }
      });
    },
    /**
     * 选择支行
     * @params {String} 支行code
     */
    selectBranch(val) {
      this.branchList.forEach((item) => {
        // 判断支行value
        if (item.branchCode === val) {
          this.drawerForm.branchName = item.branchName;
        }
      });
    },
    // 重置支行信息
    resetBranch() {
      this.branchList = [];
      this.drawerForm.branchName = '';
      this.drawerForm.branchCode = '';
    },
    /**
     * 关闭
     * @param {*} type
     * @return {*}
     */
    handleClose(data) {
      this.drawerVisible = false;
      this.$refs.drawerForm.resetFields();
      this.$emit('closeDraw', data);
    },
    // 获取提交的数据
    getSubmitData() {
      this.$refs.drawerForm.validate((valid) => {
        // 表单校验
        if (valid) {
          const reqData = cloneDeep(this.drawerForm);
          const { areaData } = reqData;
          // 地区
          if (areaData?.length === 2) {
            reqData.provId = areaData[0];
            reqData.areaId = areaData[1];
          }
          // 默认卡
          if (this.hasDefaultCash) {
            reqData.defaultCashFlag = '0';
          }
          delete reqData.areaData;
          this.handleClose(reqData);
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.drawer-box {
  padding: 24px 24px 70px 24px;
}

::v-deep .el-drawer__header {
  height: 48px;
  padding: 0 24px;
  border-bottom: 1px solid #e5e6eb;
  margin: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
  line-height: 48px;
}

.drawer-footer {
  position: absolute;
  z-index: 999;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 14px 0;
  border-top: 1px solid #e5e6eb;
  background: #fff;
  text-align: center;
}
</style>
