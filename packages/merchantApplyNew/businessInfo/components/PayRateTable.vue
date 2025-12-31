<template>
  <div class="form-table-box">
    <el-form ref="paymentRateForm" :model="form" :disabled="disabled">
      <el-table highlight-current-row fit :data="form.tableData">
        <template slot="empty">
          <el-empty
            :image-size="30"
            :description="
              bankFeeRate && bankFeeRate.length > 0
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
        <el-table-column v-else label="单笔最低收取手续费" prop="fixAmt">
          <template slot-scope="scope">
            <el-form-item :rules="rules.fixAmt" :prop="`tableData.${scope.$index}.fixAmt`">
              <el-input
                v-model="form.tableData[scope.$index].fixAmt"
                placeholder="请输入单笔最低收取手续费"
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
              <el-cascader
                v-model="form.tableData[scope.$index].bankList"
                :options="bankFeeRate"
                :props="cascaderProps"
                :show-all-levels="false"
                collapse-tags
                placeholder="请选择支持银行"
                @visible-change="checkDisabled(form.tableData[scope.$index].bankList, scope.$index)"
              />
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
import { queryOnlineBankList, querySerBankOnline } from '../../../../src/api/bffcustmng/common';
import { validateFeeAmount, validateFeeRate } from '../../../../src/utils/validate';
// import { mapGetters } from 'vuex';
import global_enum from '../../../../src/global.conf';
import { cloneDeep } from 'lodash-es';

export default {
  name: 'PayRateTable',
  props: {
    // busi_type	OL-网银；QK-快捷；WH-代扣；WB-手机网页；AP-银行APP
    busiType: {
      type: String,
      default: '',
    },
    // 00-借记；01-贷记；02-B2B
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
        tableData: [
          // {
          //   dcFlag: this.dcFlag,
          //   feeRate: '',
          //   fixAmt: '',
          //   bankList: [],
          // },
        ],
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
          { required: true, message: '单笔最低收取手续费不能为空', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
        ],
        feeMinAmt: [
          { required: true, message: '单笔最低手续费不能为空', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
        ],
        bankList: [{ required: true, message: '支持银行不能为空', trigger: 'change' }],
      },
      // 支持银行列表
      originBankList: [],
      syncState: false, // 数据同步状态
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
  created() {
    this.rebuildBankList();
  },
  methods: {
    // 重新组装银行列表
    async rebuildBankList() {
      let queryOnlineBankListFunc = queryOnlineBankList;
      const params = {
        busiType: this.busiType,
        dcFlag: this.dcFlag,
      };
      // 运营控台用全量数据的查询接口,服务商的用服务商的查询接口
      if (this.$SYS_ID !== '1') {
        queryOnlineBankListFunc = querySerBankOnline;
        params.upperHuifuId = this.channel_huifu_id;
        params.productId = this.productId;
      }

      // 如果是下级商户，则取关联的上级商户huifuid
      if (this.channelDetail && this.channelDetail.isSubMerchant) {
        params.upperHuifuId = this.channelDetail.__relatedHuifuId__;
      }

      const { data } = await queryOnlineBankListFunc(params);
      this.originBankList = data;
      // 获取费率表格中的银行列表
      this.getTableBankList(data);
      this.getTableFeeRate();
    },

    /**
     * 获取费率表格中的银行列表
     * @param {Array} data
     */
    getTableBankList(data = []) {
      const list = ['A', 'B', 'C', 'D', 'E', ''];
      list.forEach((item) => {
        const bankList = data.filter((val) => val.bankGrade === item);
        // 存在银行列表
        if (bankList?.length) {
          const newBankList = bankList.map((ele) => {
            ele.disabled = false;
            return ele;
          });
          this.bankFeeRate.push({
            bankName: item || '其他',
            bankCode: item || 'others',
            children: newBankList,
          });
        }
      });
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
          const list = [];
          // 有银行列表
          if (bankList && bankList.length) {
            bankList.forEach((bankItem) => {
              // 从银行列表查找对应银行，要使用bankGrade
              const bank = this.originBankList.find((item) => item.bankCode === bankItem.bankId) || {};
              // 查找是否是需要提交的数据
              if (tmpFormData && tmpFormData.length) {
                // 数据已经回显完成
                if (tmpFormData.includes(bankItem.bankId)) {
                  list.push([bank.bankGrade || 'others', bankItem.bankId]);
                }
              } else {
                list.push([bank.bankGrade || 'others', bankItem.bankId]);
              }
            });
            const obj = {
              fixAmt,
              feeRate,
              dcFlag,
              bankList: list,
              beforeBankList: cloneDeep(list),
            };
            // B2B增加字段
            if (dcFlag === '02') {
              obj.feeMinAmt = feeMinAmt;
            }
            tmpTableData.push(obj);
          }
        });
        this.form.tableData = tmpTableData;
      } else {
        const obj = {
          fixAmt: '',
          feeRate: '',
          dcFlag: this.dcFlag,
          bankList: [],
        };
        // B2B增加字段
        if (this.dcFlag === '02') {
          obj.feeMinAmt = '';
        }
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
          const bank = this.originBankList.find(({ bankCode }) => bankCode === bankItem[1]);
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
              return bankId === bankItem[1];
            });
            // 不存在对应的银行信息
            if (index === -1) {
              const bank = this.originBankList.find(({ bankCode }) => bankCode === bankItem[1]);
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
        };
        // B2B增加字段
        if (dcFlag === '02') {
          obj.feeMinAmt = feeMinAmt;
        }
        feeRateList.push(obj);
      });
      return feeRateList;
    },
    /**
     * 获取费率表格中的银行列表
     * @param {Array} data
     */
    checkDisabled(currentList, idx) {
      const { bankFeeRate } = this;
      let currentBankCodeList = [];
      currentList.forEach((bank) => {
        currentBankCodeList.push(...bank);
      });
      // 去重
      currentBankCodeList = [...new Set(currentBankCodeList)];
      const newBankFeeRate = [];
      bankFeeRate.forEach((propBank) => {
        const children = [];
        propBank.disabled = false;
        propBank.children.forEach((bank) => {
          bank.disabled = false;
          //已经选过的银行禁用
          if (currentBankCodeList.includes(bank.bankCode)) {
            bank.disabled = false;
          }
          for (let i = 0; i < this.form.tableData.length; i++) {
            const { bankList } = this.form.tableData[i];
            bankList.forEach((item) => {
              //已经选过的银行禁用
              if (item.includes(bank.bankCode) && i !== idx) {
                bank.disabled = true;
              }
            });
          }
          children.push(bank);
        });
        propBank.children = children;
        // 如果二级子元素都为disabled，则一级也不能选
        propBank.disabled = propBank.children.every((bank) => bank?.disabled);
        newBankFeeRate.push(propBank);
      });
      this.bankFeeRate = newBankFeeRate;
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
