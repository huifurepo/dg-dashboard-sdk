<template>
  <el-form ref="settleShareConfigFormRef" :rules="rules" :model="form" label-position="top">
    <el-row>
      <el-col>
        <normal-form-item label="是否有外部账单" prop="isPublic">
          <el-select v-model="form.isPublic" placeholder="请选择是否有外部账单">
            <el-option label="是" value="1" />
            <el-option label="否" value="0" />
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="结算出款方式" prop="settleMode">
          <el-select v-model="form.settleMode" placeholder="请选择结算出款方式">
            <el-option v-for="e in SETTLE_MODE_MAP.values" :key="e.key" :label="e.text" :value="e.key" />
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="是否支持日切前资金退款" prop="isFreeze">
          <el-select v-model="form.isFreeze" placeholder="请选择是否支持日切前资金退款">
            <el-option label="否" value="0" />
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="资金结算出款时间">
          <el-time-picker
            v-model.trim="form.settleTime"
            style="width: 100%"
            value-format="HHmm"
            format="HH:mm"
            :picker-options="{
              selectableRange: '00:31:00 - 22:59:00',
              format: 'HHmm',
            }"
            placeholder="请选择资金结算出款时间"
          >
          </el-time-picker>
        </normal-form-item>
      </el-col>
      <el-col>
        <normal-form-item label="收款方配置模式" prop="merType">
          <el-select v-model="form.merType" placeholder="请选择收款方配置模式">
            <el-option v-for="e in SETTLE_MER_TYPE_MAP.values" :key="e.key" :label="e.text" :value="e.key" />
          </el-select>
        </normal-form-item>
      </el-col>
      <el-col v-if="form.merType === '2'">
        <normal-form-item label="最高出款比率">
          <el-input
            v-model.trim="form.shareRate"
            placeholder="请输入最高出款比率"
            @input="handleInput($event, 'shareRate')"
          >
            <span slot="suffix">%</span>
          </el-input>
        </normal-form-item>
      </el-col>
    </el-row>
    <div v-if="form.merType !== '2'" class="form-table-box">
      <el-table highlight-current-row fit :data="form.shareAccountList">
        <el-table-column label="商户号" prop="huifuId">
          <template slot-scope="scope">
            <el-form-item :rules="rules.huifuId" :prop="`shareAccountList.${scope.$index}.huifuId`">
              <el-input
                v-model.trim="form.shareAccountList[scope.$index].huifuId"
                :placeholder="`请输入商户号`"
                @blur="huifuIdBlurHandle(scope.row)"
              >
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="账户号" prop="acctId">
          <template slot-scope="scope">
            <el-form-item :rules="rules.acctId" :prop="`shareAccountList.${scope.$index}.acctId`">
              <el-autocomplete
                v-model.trim="form.shareAccountList[scope.$index].acctId"
                :fetch-suggestions="
                  (str, cb) => {
                    cb(querySearch(str, scope.row));
                  }
                "
                value-key="acctId"
                placeholder="请输入账户号"
              ></el-autocomplete>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="比例配置" prop="shareAmtRate">
          <template slot-scope="scope">
            <el-form-item :prop="`shareAccountList.${scope.$index}.shareAmtRate`">
              <el-input
                v-model.trim="form.shareAccountList[scope.$index].shareAmtRate"
                placeholder="请输入比例配置"
                @input="handleInput($event, 'shareAmtRate', scope.$index)"
              >
                <span slot="suffix">%</span>
              </el-input>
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
      <div class="add-box" @click="handleAddRow()">
        <i class="el-icon-plus add-btn"></i>
        <span>增加一行</span>
      </div>
    </div>
    <el-row>
      <el-col>
        <normal-form-item label="申报材料" prop="decMaterialsFileId" tooltip="支持文件上传，最大支持10M。">
          <div class="upload-block">
            <normal-upload v-model="form.decMaterialsFileId" type="doc"></normal-upload>
          </div>
        </normal-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
// import { mapGetters } from 'vuex';
import { cloneDeep } from 'lodash-es';
import { SETTLE_MER_TYPE_MAP, SETTLE_MODE_MAP } from '@/config/enum-map/business-info-enum';
import { queryAcctInfoList } from '@/api/bffcustmng/merchant.js';
import { formatFeeRate } from '@/utils/comm';

export default {
  name: 'SettleShareConfig',
  components: {},
  props: {
    configData: {
      type: Object,
      default: null,
    },
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 入驻模式用来对不同的入驻模式做特判
    propsSketchType: {
      type: String,
      default: '',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      SETTLE_MER_TYPE_MAP,
      SETTLE_MODE_MAP,
      form: {
        decMaterialsFileId: '',
        isFreeze: '',
        isPublic: '',
        merType: '',
        settleMode: '',
        settleTime: '',
        shareAccountList: [],
        shareRate: '',
      },
      //校验规则
      rules: {
        isPublic: [{ required: true, message: '请选择是否有外部账单', trigger: 'change' }],
        settleMode: [{ required: true, message: '请选择结算出款方式', trigger: 'change' }],
        isFreeze: [{ required: true, message: '请选择是否支持日切前资金退款', trigger: 'change' }],
        settleTime: [{ required: true, message: '请选择资金结算出款时间', trigger: 'change' }],
        merType: [{ required: true, message: '请选择收款方配置模式', trigger: 'change' }],
        shareRate: [{ required: true, message: '请输入最高出款比率', trigger: 'blur' }],
        huifuId: [{ required: true, message: '请输入商户号', trigger: 'blur' }],
        acctId: [{ required: true, message: '请输入账户号', trigger: ['blur', 'change'] }],
        shareAmtRate: [{ required: true, message: '请输入比例配置', trigger: 'blur' }],
        decMaterialsFileId: [{ required: true, message: '请上传申报材料', trigger: 'change' }],
      },
    };
  },
  computed: {
    // ...mapGetters(['channelDetail', 'products']),
    products() {
      return this.$hfStore.getters.products;
    },
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
  },
  watch: {
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler(newValue) {
        // 存在监听值
        if (newValue) {
          Object.assign(this.form, newValue);
          this.$set(this.form, 'shareAccountList', cloneDeep(newValue?.shareAccountList) || []);
        }
      },
    },
  },
  methods: {
    /**
     * 账户号选择查询
     * @param {*} queryString
     * @param {*} item
     * @return {*}
     */
    querySearch(queryString, item) {
      const restaurants = item.acctList || [];
      const results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants;
      return results;
    },
    /**
     * 搜索过滤
     * @param {*} queryString
     * @return {*}
     */
    createFilter(queryString) {
      /**
       * 返回
       * @return {*}
       */
      return (restaurant) => {
        return restaurant?.acctId.includes(queryString);
      };
    },
    /**
     * 费率金额判断
     * @param {*} val
     * @return {*}
     */
    handleInput(val, type, index) {
      // 最高出款比率
      if (type === 'shareRate') {
        this.form.shareRate = formatFeeRate(val, 100);
      }
      // 比例配置
      if (type === 'shareAmtRate') {
        this.form.shareAccountList[index].shareAmtRate = formatFeeRate(val, 100);
      }
    },
    /**
     * @Description: item
     * @param {*} item
     * @return {*}
     */
    async huifuIdBlurHandle(item) {
      this.$set(item, 'acctId', '');
      //
      if (item.huifuId && this.products?.length) {
        const params = {
          nature: '2',
          huifuId: item.huifuId,
          productId: this.products[0]?.product_id,
        };
        const res = await queryAcctInfoList(params);
        //
        if (res?.data?.acctList?.length) {
          const acctList = res.data.acctList.map((ele) => ({
            acctName: ele.acctName,
            acctId: ele.acctId,
          }));
          this.$set(item, 'acctList', acctList);
        }
      }
    },
    // 校验表单
    validateForm() {
      let flag = false;
      this.$refs.settleShareConfigFormRef.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取表单数据
    getFormData() {
      const resData = cloneDeep(this.form);
      resData.settleTime = resData.settleTime || '';
      // 连锁商户不送shareAccountList
      if (resData?.merType === '2') {
        delete resData.shareAccountList;
      } else {
        delete resData.shareRate;
      }
      return {
        settleShareConfig: resData,
      };
    },

    /**
     * 删除一行表格
     * @param {number} index 行数
     */
    handleDeleteRow(index) {
      this.form.shareAccountList.splice(index, 1);
    },

    //增加一行表格 并将其他行已经选中的银行设置为disabled
    handleAddRow() {
      // 最多添加7条
      if (this.form.shareAccountList?.length < 7) {
        const obj = {
          acctId: '',
          huifuId: '',
          shareAmtRate: '',
        };
        this.$set(this.form.shareAccountList, this.form.shareAccountList.length, obj);
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.error_tip {
  margin-bottom: 20px;
  color: red;
  font-size: 13px;
}
</style>
