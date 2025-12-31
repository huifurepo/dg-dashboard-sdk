<template>
  <div>
    <el-form ref="categoryForm" :rules="categoryFormRules" :model="categoryForm" label-position="top">
      <normal-form-item label="MCC" prop="currentMcc">
        <el-select v-model="categoryForm.currentMcc" placeholder="请选择MCC" filterable>
          <el-option
            v-for="item in categoryForm.currentMccList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </normal-form-item>
      <normal-form-item
        label="微信经营类目"
        prop="currentCategory"
        tooltip="入驻时仅支持线上/线下普通费率入驻，特殊活动需普通费率入驻完成后再进行活动报名。"
      >
        <el-select v-model="categoryForm.currentCategory" placeholder="请选择微信经营类目" filterable>
          <el-option
            v-for="item in categoryForm.categoryList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </normal-form-item>
    </el-form>
    <div class="drawer-box-footer">
      <el-button @click="closeDrawer">取 消</el-button>
      <el-button type="primary" :disabled="disable" @click="reapplyWxSubmit"> 确 定 </el-button>
    </div>
  </div>
</template>

<script>
import { querySplitMccCategoryList } from '../../../../../../src/partners-src/api/mcc.js';
import { regMerBusiInfo } from '../../../../../../src/partners-src/api/merchant';

export default {
  props: {
    propsAlipayClsCode: {
      type: String,
      default: '',
    },
    propsInfo: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      categoryForm: {
        currentMcc: '', // mcc cls
        currentCategory: '',
        categoryList: [],
        currentMccList: [], //MCC,CLS,列表
      },
      categoryFormRules: {
        currentMcc: [{ required: true, message: '请选择MCC', trigger: 'change' }],
        currentCategory: [{ required: true, message: '请选择微信经营类目', trigger: 'change' }],
      },
      disable: false,
    };
  },
  watch: {
    propsInfo: {
      deep: true,
      immediate: true,
      /**
       * wechat_mcc
       * @param {*} newValue
       * @return {*}
       */
      handler: function (newValue) {
        // 值存在
        if (newValue) {
          this.categoryForm.currentCategory = newValue?.wechat_mcc;
        }
      },
    },
  },
  async mounted() {
    await this.getMccList();
    await this.getSplitMccCategoryList();
  },
  methods: {
    //
    async getSplitMccCategoryList() {
      const { data } = await querySplitMccCategoryList({
        data: JSON.stringify({
          pay_way: 'W',
          page_num: '1',
          page_size: '9999',
        }),
      });
      const resData = JSON.parse(data).result_list;
      const mccList = [];
      // 结果存在
      if (resData?.length > 0) {
        for (const item of resData) {
          const { wechat_category_code, category_name_one, category_name_two, category_name_three } = item;
          // 企业
          if (this.propsInfo?.cust_type === '1' && item.wechat_ent_type === '1') {
            mccList.push({
              label: `${wechat_category_code}-${category_name_one}-${category_name_two}-${category_name_three}`,
              value: wechat_category_code,
            });
          }
          // 小微
          else if (this.propsInfo?.cust_type === '2' && item.wechat_ent_type === '2') {
            mccList.push({
              label: `${wechat_category_code}-${category_name_one}-${category_name_two}-${category_name_three}`,
              value: wechat_category_code,
            });
          }
        }
        this.categoryForm.categoryList = mccList;
      }
    },
    // 获取MCC CLS列表pay_way: 'A',
    async getMccList() {
      const { data } = await querySplitMccCategoryList({
        data: JSON.stringify({
          pay_way: 'A',
          page_num: '1',
          page_size: '9999',
        }),
      });
      const resData = JSON.parse(data).result_list;
      const list = [];
      // mcc存在值
      if (resData?.length > 0) {
        for (const item of resData) {
          const { alipay_cls_code, category_name_one, category_name_two, category_name_three } = item;
          list.push({
            label: ` ${alipay_cls_code}-${category_name_one}-${category_name_two}-${category_name_three}`,
            value: item.alipay_cls_code,
          });
        }
        this.categoryForm.currentMccList = list;
      }
    },
    /**
     * 获取随机值
     * @param {number} min 最小值
     * @param {number} max 最大值
     * @return {number}
     */
    getRandomInt(min, max) {
      //获取随机值
      const min_num = Math.ceil(min);
      const max_num = Math.floor(max);
      return new Date().getTime() + Math.floor(Math.random() * (max_num - min_num)) + min_num;
    },
    // 提交
    reapplyWxSubmit() {
      this.$refs.categoryForm.validate(async (valid) => {
        // 表单校验
        if (valid) {
          const { huifu_id, product_id, upper_huifu_id, business_code, small_area, big_area, detail_addr, fee_type } =
            this.propsInfo;
          const param = {
            huifu_id, //huifuId
            product_id, //产品编号
            upper_huifu_id, //渠道商id
            big_area, //行业大类
            small_area, //行业小类
            business_code, //事业部
            wechat_mcc: this.categoryForm.currentCategory, //商户MCC
            alipay_cls_code: this.categoryForm.currentMcc, // 微信MCC cls
            detail_addr: detail_addr + this.getRandomInt(10000, 99999), //经营地址
            wx_pay_config_list: [],
          };
          //线上
          if (fee_type === '01') {
            param.wx_pay_config_list = [
              {
                fee_type,
                wx_pay_rate: this.getConfigRate('C06'),
                busi_type: 'T_JSAPI',
              },
              {
                fee_type,
                wx_pay_rate: this.getConfigRate('C07'),
                busi_type: 'T_MINIAPP',
              },
            ];
          } else {
            //线下
            param.wx_pay_config_list = [
              {
                fee_type,
                wx_pay_rate: this.getConfigRate('C03'),
                busi_type: 'T_MICROPAY',
              },
              {
                fee_type,
                wx_pay_rate: this.getConfigRate('C04'),
                busi_type: 'T_JSAPI',
              },
              {
                fee_type,
                wx_pay_rate: this.getConfigRate('C05'),
                busi_type: 'T_MINIAPP',
              },
            ];
          }
          try {
            this.disable = true;
            const { data } = await regMerBusiInfo({ data: JSON.stringify(param) });
            const newData = JSON.parse(data);
            const apply_desc = newData?.order_id ? `新增成功，请等待审核，申请单号：${newData.order_id}` : '新增成功';
            this.$message.success(apply_desc);
            this.disable = false;
            this.closeDrawer('submit');
          } catch (error) {
            this.disable = false;
          }
        }
      });
    },
    /**
     * 获取业务费率
     * @description:
     * @param {*} type
     * @return {String}
     */
    getConfigRate(type) {
      const obj = this.propsInfo.qry_wechat_payment_conf_list.find(
        ({ busi_type, switch_state }) => busi_type === type && switch_state === '1',
      );
      // query_fee_formula_info_li有值
      if (obj?.query_fee_formula_info_list?.length) {
        return obj?.query_fee_formula_info_list[0]?.query_fee_formula_detail?.rate;
      }
      return '';
    },
    /**
     * 关闭弹窗
     * @param {*} type 关闭的类型
     * @return {*}
     */
    closeDrawer(type) {
      this.$emit('closeDrawer', type);
    },
  },
};
</script>
<style lang="scss" scoped>
.drawer-box-footer {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
