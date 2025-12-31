<template>
  <div v-if="hasAtList">
    <el-table v-loading="loadingTable" :data="table_data" style="width: 100%" highlight-current-row>
      <el-table-column label="商户简称" width="120">{{ shortName }}</el-table-column>
      <el-table-column prop="bank_channel_no" label="渠道号" width="120"></el-table-column>
      <el-table-column prop="pay_way" :formatter="payWayTranslate" label="通道类型" width="80"></el-table-column>
      <el-table-column prop="fee_type" :formatter="feeTypeTranslate" label="费率类型" width="120"></el-table-column>
      <el-table-column prop="at_short_name" label="通道简称" width="120"></el-table-column>
      <el-table-column prop="service_phone" label="通道客服电话" width="120"></el-table-column>
      <el-table-column prop="remark" show-overflow-tooltip label="备注" min-width="140" />

      <el-table-column label="操作" width="120">
        <template slot-scope="{ row }">
          <el-button type="primary" size="mini" @click="editMerchantShotName(row)"> 修改 </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      :current-page.sync="pageNum"
      :total="total"
      :page-size.sync="pageSize"
      @size-change="handleSizeChange"
      @current-change="handleCurrrentChange"
    />
    <el-dialog :visible.sync="visible" title="通道信息修改" :append-to-body="true" width="500px">
      <el-form ref="form" :model="form" :rules="formRules">
        <el-form-item label="商户名称" prop="mer_name" label-width="110px">
          <span>{{ form.mer_name }}</span>
        </el-form-item>
        <el-form-item label="通道简称" prop="short_name" label-width="110px">
          <el-input v-model="form.short_name" autocomplete="off" :maxlength="32" show-word-limit></el-input>
        </el-form-item>
        <el-form-item label="通道客服电话" prop="service_phone" label-width="110px">
          <el-input v-model="form.service_phone" autocomplete="off" :maxlength="32" show-word-limit></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button size="mini" @click="visible = false">取消</el-button>
        <el-button size="mini" :loading="loadingBtn" type="primary" @click="editMerName('form')">确定</el-button>
      </div>
    </el-dialog>
  </div>
  <div v-else>
    <el-divider content-position="center">您暂未入驻微信/支付宝通道，无法修改</el-divider>
  </div>
</template>
<script>
import { modifyBusinessReg, enterInfs } from '../../../../src/api/merchant';
export default {
  name: 'EditShortName',
  props: {
    huifuId: {
      type: String,
      default: '',
    },
    shortName: {
      type: String,
      default: '',
    },
    propsVisible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      // 是否有AT入驻列表
      hasAtList: true,
      // table loading开关
      loadingTable: false,
      // 修改商户简称loading开关
      loadingBtn: false,
      // 修改商户简称弹窗开关
      visible: false,
      // 商户列表
      table_data: [],
      pageNum: 1,
      pageSize: 10,
      total: 0,
      // 待修改商户简称表单对象
      form: {
        product_id: '',
        huifu_id: '',
        fee_type: '',
        sub_mer_id: '',
        mer_name: '',
        pay_way: '',
        wx_pay: '',
        ali_pay: '',
        short_name: '', // 修改商户名
        service_phone: '',
      },
      formRules: {
        short_name: [
          {
            required: true,
            message: '请输入新的通道简称',
            trigger: 'blur',
          },
          {
            validator: (rule, value, callback) => {
              //
              if (!value.trim()) {
                callback(new Error('通道简称不能为空格'));
              } else {
                callback();
              }
            },
            trigger: 'blur',
          },
        ],
        service_phone: { required: true, message: '请输入通道客服电话', trigger: 'blur' },
      },
      payWayMap: {
        A: '支付宝',
        W: '微信',
      },
      feeType: {
        '01': '标准费率线上',
        '02': '标准费率线下',
        '03': '非盈利费率',
        '04': '缴费费率',
        '05': '保险费率',
        '06': '行业活动费率',
        '07': '校园餐饮费率',
        '08': '中小幼费率',
        '09': '非在线教培',
      },
    };
  },
  watch: {
    propsVisible: {
      immediate: true,
      handler(newVal) {
        // newVal
        if (newVal) {
          this.getMerchList();
        }
      },
    },
  },
  methods: {
    // 获取商户列表
    async getMerchList() {
      this.loadingTable = true;
      try {
        const res = await enterInfs({
          page_num: this.pageNum, // 页码
          page_size: this.pageSize, // 每页大小
          huifu_id: this.huifuId, // 商户号
        });
        // table loading
        this.loadingTable = false;
        // 处理表格数据
        const { result, total_count } = res;
        // result有值
        if (result?.length) {
          this.table_data = result;
          this.total = Number(total_count);
        } else {
          this.hasAtList = false;
        }
      } catch (error) {
        this.loadingTable = false;
      }
    },
    /**
     * 页码发生变化
     * @params page 页码
     */
    handleCurrrentChange(pageNum) {
      this.pageNum = pageNum;
      this.getMerchList();
    },
    /**
     * 每页条数发生变化
     * @params page 每页条数
     */
    handleSizeChange(pageSize) {
      this.pageSize = pageSize;
      this.getMerchList();
    },
    /**
     * 通道类型格式化
     * @params cellValue 通道类型代码值
     */
    payWayTranslate(_, __, cellValue) {
      return this.payWayMap[cellValue] || '';
    },
    /**
     * 费率类型格式化
     * @params cellValue 费率类型代码值
     */
    feeTypeTranslate(_, __, cellValue) {
      return this.feeType[cellValue] || '';
    },
    /**
     * 打开修改商户简称弹窗
     * @params row 当前编辑行数据
     */
    editMerchantShotName(row) {
      // 深拷贝，避免表单变动对行数据产生影响
      this.form = JSON.parse(JSON.stringify(row));
      this.visible = true;
      //清除校验
      this.$refs.form?.resetFields();
    },
    /**
     * @description: 校验表单后修改商户简称
     * @param {string} el 表单ref
     * @return {void}
     */
    editMerName(el) {
      this.$refs[el].validate(async (valid) => {
        // 交验
        if (valid) {
          this.loadingBtn = true;
          const { product_id, huifu_id, fee_type, sub_mer_id, short_name, pay_way, service_phone } = this.form;
          const params = {
            product_id,
            huifu_id,
            fee_type,
            sub_mer_id,
            short_name,
            pay_way,
            service_phone,
          };
          try {
            await modifyBusinessReg(params);

            this.loadingBtn = false;
            this.visible = false;

            this.$message({
              message: '修改成功',
              type: 'success',
            });
            this.getMerchList();
          } catch (error) {
            this.loadingBtn = false;
            this.visible = false;
          }
        }
      });
    },
  },
};
</script>
