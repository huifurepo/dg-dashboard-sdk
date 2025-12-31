<template>
  <div class="form-table-box">
    <el-form ref="paymentRateForm" :model="form" :disabled="disabled">
      <el-table highlight-current-row fit :data="form.tableData">
        <template slot="empty">
          <el-empty
            :image-size="30"
            :description="
              usableBankList && usableBankList.length > 0
                ? '暂无数据'
                : '渠道商未配置可用银行，建议先不开通此功能，后续添加完可用银行再进行业务变更'
            "
          ></el-empty>
        </template>
        <el-table-column :label="`${dcFlagLabel[dcFlag]}费率`" prop="feeRate">
          <template slot-scope="scope">
            <el-form-item :rules="rules.feeRate" :prop="`tableData.${scope.$index}.feeRate`">
              <el-input
                v-model="form.tableData[scope.$index].feeRate"
                :placeholder="`请输入${dcFlagLabel[dcFlag]}费率`"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                maxlength="9"
              >
                <span slot="suffix">%</span>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <template v-if="dcFlag === '02' && !sourceName">
          <el-table-column label="单笔最低手续费" prop="feeMinAmt">
            <template slot-scope="scope">
              <el-form-item :prop="`tableData.${scope.$index}.feeMinAmt`">
                <el-input
                  v-model="form.tableData[scope.$index].feeMinAmt"
                  :disabled="!!form.tableData[scope.$index].fixAmt"
                  placeholder="请输入"
                  oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                  maxlength="9"
                >
                  <span slot="suffix">元</span>
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column label="单笔固定收取手续费" prop="fixAmt">
            <template slot-scope="scope">
              <el-form-item :prop="`tableData.${scope.$index}.fixAmt`">
                <el-input
                  v-model="form.tableData[scope.$index].fixAmt"
                  :disabled="!!form.tableData[scope.$index].feeMinAmt"
                  placeholder="请输入"
                  oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                  maxlength="9"
                >
                  <span slot="suffix">元/笔</span>
                </el-input>
              </el-form-item>
            </template>
          </el-table-column>
        </template>
        <el-table-column v-else label="单笔固定收取手续费" prop="fixAmt">
          <template slot-scope="scope">
            <el-form-item :rules="rules.fixAmt" :prop="`tableData.${scope.$index}.fixAmt`">
              <el-input
                v-model="form.tableData[scope.$index].fixAmt"
                placeholder="请输入单笔固定收取手续费"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                maxlength="9"
              >
                <span slot="suffix">元/笔</span>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column label="支持银行" prop="bankList">
          <template slot-scope="scope">
            <el-form-item :rules="rules.bankList" :prop="`tableData.${scope.$index}.bankList`">
              <el-select
                v-model="form.tableData[scope.$index].bankList"
                multiple
                collapse-tags
                placeholder="请选择"
                size="small"
                style="width: 100%"
                @visible-change="
                  (val) => {
                    handlecVisibleChange(val, scope.$index);
                  }
                "
                @change="
                  (val) => {
                    handlecChangeSelect(val, scope.row);
                  }
                "
              >
                <el-option
                  v-if="usableBankList.length"
                  label="全选"
                  value="全选"
                  @click.native="selectAll(scope.row)"
                ></el-option>
                <el-option
                  v-for="item in usableBankList"
                  :key="item.bankCode"
                  :label="item.bankName"
                  :value="item.bankCode"
                  :disabled="item.disabled"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template slot-scope="scope">
            <el-button v-if="scope.$index > 0" type="text" class="danger" @click="handleDeleteRow(scope.$index)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form>

    <div class="add-box" @click="handleAddRow()">
      <i class="el-icon-plus add-btn"></i>
      <span>增加一行</span>
    </div>
  </div>
</template>

<script>
import { validateFeeAmount, validateFeeRate } from '../../../../src/utils/validate';
import { querySerBankOnline } from '../../../../src/api/bffcustmng/common';
// import { mapGetters } from 'vuex';
import global_enum from '../../../../src/global.conf';
import { cloneDeep } from 'lodash-es';
import { E_BANK_LIST } from '@/spin-utils/rate-bank.js';
// 常量全选选项值
const CHOOSE_ALL = '全选';
export default {
  name: 'PayRateTable',
  props: {
    // busi_type	OL-网银；QK-快捷；WH-代扣；WB-手机网页；AP-银行APP
    busiType: {
      type: String,
      default: '',
    },
    // 00-借记；02-B2B
    dcFlag: {
      type: String,
      default: '',
    },
    paymentRateData: {
      type: Array,
      default: () => [],
    },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    // 入驻选择的产品
    productId: {
      type: String,
      default: '',
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    // 调用来源
    sourceName: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      form: {
        tableData: [],
      },
      //区分过A、B、C、D、其他的银行列
      bankFeeRate: [],
      // cascader配置项
      cascaderProps: {
        multiple: true,
        label: 'bankName',
        value: 'bankCode',
      },
      // 借贷记标识
      dcFlagLabel: global_enum.DC_TYPE_MAP,
      rules: {
        feeRate: [
          {
            required: true,
            message: `${global_enum.DC_TYPE_MAP[this.dcFlag]}费率不能为空`,
            trigger: ['blur', 'change'],
          },
          { validator: this.reValidateFeeRate, trigger: ['blur', 'change'] },
        ],
        fixAmt: [
          { required: true, message: '单笔最低手续费不能为空', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
        ],
        feeMinAmt: [
          { required: true, message: '单笔最低收取手续费不能为空', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
        ],
        bankList: [{ required: true, message: '支持银行不能为空', trigger: 'change' }],
      },
      syncState: false, // 数据同步状态
      // 可用的银行列表
      usableBankList: [],
      bankList: E_BANK_LIST,
    };
  },
  computed: {
    // ...mapGetters(['channel_huifu_id', 'products', 'channelDetail']),
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    products() {
      return this.$hfStore.getters.products;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
  },
  watch: {
    paymentRateData: {
      deep: true,
      /**
       * 监听传入数据，回显页面
       */
      handler() {
        this.syncState = true;
        this.getTableFeeRate();
      },
    },
  },
  mounted() {
    // 根据费率类型设置可选择的银行
    this.rebuildBankList();
  },
  methods: {
    async rebuildBankList() {
      const params = {
        busiType: this.busiType,
        dcFlag: this.dcFlag,
        upperHuifuId: this.channel_huifu_id,
        productId: this.productId,
      };

      // 如果是下级商户，则取关联的上级商户huifuid
      if (this.channelDetail && this.channelDetail.isSubMerchant) {
        params.upperHuifuId = this.channelDetail.__relatedHuifuId__;
      }

      const { data } = await querySerBankOnline(params);
      this.usableBankList = data;
      // 获取费率表格中的银行列表
      this.getTableFeeRate();
    },
    /**
     * 银行下拉选择 全选
     * @param {Object} row 操作的行
     */
    selectAll(row) {
      // 可用的银行列表
      const undisableBankList = this.usableBankList.filter(({ disabled = false }) => {
        return !disabled;
      });
      let { bankList = [] } = row;
      if (bankList.length < undisableBankList.length) {
        // 全选
        bankList = [];
        undisableBankList.forEach((item) => {
          bankList.push(item.bankCode);
        });
        bankList.unshift(CHOOSE_ALL);
        row.bankList = bankList;
      } else {
        // 取消全选
        row.bankList = [];
      }
    },
    /**
     * 选择银行下拉框出现/隐藏时触发
     * @param {Boolean} val true-显示 false-隐藏
     * @param {string} $index table行对应的index
     */
    handlecVisibleChange(val, $index) {
      // 显示
      if (val) {
        // 已经选择的银行code 集合
        let disableBankCode = [];
        this.form.tableData.forEach((item, index) => {
          // 获取已经选择的银行code
          if (index !== $index) {
            disableBankCode = disableBankCode.concat(item.bankList);
          }
        });
        // 遍历银行列表 已经选择的银行 设置disabled为true
        this.usableBankList.forEach((item) => {
          this.$set(item, 'disabled', disableBankCode.indexOf(item.bankCode) !== -1);
        });
      }
    },
    /**
     * 选择银行改变 判断是否选中全选
     * @param {Array} val 选中的银行code列表
     * @param {Object} row 操作的行
     */
    handlecChangeSelect(val, row) {
      const hasAll = val.includes(CHOOSE_ALL);
      // 可用的银行列表
      const undisableBankList = this.usableBankList.filter(({ disabled = false }) => {
        return !disabled;
      });
      const usableBankListLength = undisableBankList.length;
      const valLength = val.length;
      // 如果没有全选选项，选中的列表长度等于可用银行列表长度
      if (!hasAll && valLength === usableBankListLength) {
        row.bankList.unshift(CHOOSE_ALL);
      }
      // 如果有全选项，列表没有选中完全 则去掉全选项
      if (hasAll && valLength - 1 < usableBankListLength) {
        row.bankList.shift();
      }
    },
    // 存在费率数据，回显
    getTableFeeRate() {
      // 费率数据存在
      if (this.paymentRateData?.length) {
        const tmpTableData = [];
        const tmpFormData = [];
        // 计算需要提交的数据
        this.form.tableData.forEach((formItem) => {
          formItem?.bankList.forEach((bankItem) => {
            tmpFormData.push(bankItem[1]);
          });
        });
        this.paymentRateData.forEach((rateItem) => {
          const { bankList, feeRate, fixAmt, dcFlag, feeMinAmt } = rateItem;
          // const list = [];
          // 有银行列表
          if (bankList && bankList.length) {
            // 将 bankList 转换为字符串数组
            const bankCodes = bankList.map((item) => item.bankId);
            // 全选选项
            if (bankCodes.length === this.usableBankList.length) {
              bankCodes.unshift(CHOOSE_ALL);
            }
            const obj = {
              fixAmt,
              feeRate,
              dcFlag,
              feeMinAmt: feeMinAmt,
              bankList: bankCodes,
              beforeBankList: cloneDeep(bankCodes),
            };
            // B2B增加字段
            // if (dcFlag === '02') {
            //   obj.feeMinAmt = feeMinAmt;
            // }
            tmpTableData.push(obj);
          }
        });
        this.form.tableData = tmpTableData;
      } else {
        const obj = {
          fixAmt: '',
          feeRate: '',
          feeMinAmt: '',
          dcFlag: this.dcFlag,
          bankList: [],
        };
        // B2B增加字段
        // if (this.dcFlag === '02') {
        //   obj.feeMinAmt = '';
        // }
        // 默认有一条数据
        this.form.tableData.push(obj);
      }
    },

    /**
     * 删除一行表格
     * @param {number} index 行数
     */
    handleDeleteRow(index) {
      // 费率信息少于等于1条
      if (this.form.tableData.length <= 1) {
        this.$message.warning('至少保留一条费率信息!');
        return;
      }
      this.form.tableData.splice(index, 1);
    },

    //增加一行表格 并将其他行已经选中的银行设置为disabled
    handleAddRow() {
      const obj = {
        dcFlag: this.dcFlag,
        feeRate: '',
        fixAmt: '',
        bankList: [],
        beforeBankList: [],
      };
      // B2B增加字段
      if (this.dcFlag === '02') {
        obj.feeMinAmt = '';
      }
      this.$set(this.form.tableData, this.form.tableData.length, obj);
    },

    /**
     * @description: 校验 费率
     * @param {Object} rule 规则
     * @param {String} value 值
     * @param {Function} callback 返回值
     */
    reValidateFeeRate(rule, value, callback) {
      // 超过100
      if (value > 100) {
        callback('费率不能超过100');
      }
      // 超过两位小数
      if (String(value).split('.')[1]?.length > 4) {
        callback('费率最多保留四位小数');
      }
      validateFeeRate(rule, value, callback);
    },

    // 校验表单
    validateForm() {
      let dcFlag = false;
      this.$refs.paymentRateForm.validate((valid) => {
        dcFlag = valid;
      });
      return dcFlag;
    },

    // 获取费率数据
    getFormData() {
      const { tableData } = this.form;
      const feeRateList = [];
      const editType = this.$route.query.type === 'edit';
      tableData.forEach((item) => {
        const { dcFlag, feeRate, fixAmt, bankList, beforeBankList, feeMinAmt } = item;
        const newBankList = [];
        bankList.forEach((bankItem) => {
          const bank = this.usableBankList.find(({ bankCode }) => bankCode === bankItem);
          // 存在对应的银行信息
          if (bank) {
            newBankList.push({
              bankId: bank.bankCode,
              bankName: bank.bankName,
              statFlag: 'Y', // 存在或新增的银行 送'Y'
            });
          }
        });
        //
        if (beforeBankList?.length > 0) {
          beforeBankList.forEach((bankItem) => {
            const index = newBankList.findIndex(({ bankId }) => {
              return bankId === bankItem;
            });
            // 不存在对应的银行信息
            if (index === -1) {
              const bank = this.usableBankList.find(({ bankCode }) => bankCode === bankItem);
              // 银行总数据里查询
              if (bank && editType) {
                newBankList.push({
                  bankId: bank.bankCode,
                  bankName: bank.bankName,
                  statFlag: 'N', // 不存在的银行 送'N'
                });
              }
            }
          });
        }
        const obj = {
          bankList: newBankList,
          dcFlag,
          feeRate,
          fixAmt,
          feeMinAmt: feeMinAmt,
        };
        // B2B增加字段
        // if (dcFlag === '02') {
        //   obj.feeMinAmt = feeMinAmt;
        // }
        feeRateList.push(obj);
      });
      return feeRateList;
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep {
  .el-table .el-table__empty-block {
    min-height: 40px;
  }
}
</style>
