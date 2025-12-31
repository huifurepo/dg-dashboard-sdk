<template>
  <div>
    <el-form ref="wxIndustryCategoryFormRef" :model="wxIndustryCategoryForm" :rules="wxIndustryCategoryFormRules">
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" center>
          <el-form-item label="目标微信行业类目" prop="fee_rule_id_arr">
            <el-cascader
              v-if="propsInfo.cust_type === '1'"
              v-model="wxIndustryCategoryForm.fee_rule_id_arr"
              :options="wxIndustryCategoryDataList"
              :show-all-levels="false"
              :props="{ value: 'key' }"
              placeholder="请选择目标微信行业类目"
              @change="wxIndustryCategoryChange"
            >
            </el-cascader>
            <el-cascader
              v-if="propsInfo.cust_type === '2'"
              v-model="wxIndustryCategoryForm.fee_rule_id_arr"
              :options="wxIndustryCategoryDataListMicro"
              :show-all-levels="false"
              :props="{ value: 'key' }"
              placeholder="请选择目标微信行业类目"
              @change="xwCategoryChange"
            >
            </el-cascader>
          </el-form-item>
        </el-col>
      </el-row>
      <el-descriptions title="前后微信行业类目" :column="1" :colon="false">
        <el-descriptions-item label="">
          <el-table :data="CategoryTableData" style="width: '100%'" :row-class-name="tableRowClassName">
            <el-table-column prop="title" label=""> </el-table-column>
            <el-table-column prop="fee_type" label="费率大类">
              <template slot-scope="{ row }">{{ row.fee_type | feeTypeFormat }}</template>
            </el-table-column>
            <el-table-column prop="fee_rule_id" label="微信行业类目"> </el-table-column>
            <el-table-column prop="fee_txt" label="渠道商费率底价（%）"> </el-table-column>
          </el-table>
        </el-descriptions-item>
      </el-descriptions>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <el-form-item>
            <p>说明：</p>
            <p>1.微信行业类目修改后需微信人工审核</p>
            <p>2.审核完成后第二个自然日0点生效</p>
            <p>3.当日审核中或修改成功的记录则不允许修改商户对应费率</p>
            <p>4.若商户有生效中的微信活动，则不允许修改微信行业类目</p>
            <p style="color: red">
              5.变更微信行业类目可能会导致渠道商微信成本底价的变更，进而影响到渠道商分润等费用，请谨慎变更
            </p>
            <p style="color: red">
              6.若未尽告知义务或告知后各级代理商有任何异议，渠道商应负责解决。否则，有权从渠道商的分润中扣除任何损失
            </p>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="drawer-box-footer">
      <div class="check_box">
        <el-checkbox v-model="confirmChecked">我已知晓并同意以上相关内容</el-checkbox>
      </div>
      <div>
        <el-button type="primary" size="small" plain @click="closeDrawer">取消</el-button>
        <el-button type="primary" size="small" :disabled="!confirmChecked" @click="submitWxIndustryCategory"
          >同意修改
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
import global from '../../../../../../src/global.conf';
import { WECHAT_INDUSTRY_FEE_MAP } from '../../../../../../src/config/enum-map/business-info-enum';
import { updateModifyWxCategory } from '../../../../../../src/partners-src/api/bff/merchant';
export default {
  name: 'PrivateSecretDrawer',
  filters: {
    feeTypeFormat(value) {
      return WECHAT_INDUSTRY_FEE_MAP[value] || '';
    },
  },
  props: {
    propsInfo: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      disable: false,
      appId: '',
      wxIndustryCategoryForm: {},
      wxIndustryCategoryDataList: [],
      wxIndustryCategoryDataListMicro: [],
      wxIndustryCategoryFormRules: {
        fee_rule_id_arr: [{ required: true, message: '请选择微信行业类目', trigger: 'change' }],
        fee_rule_id: [{ required: true, message: '请选择微信行业类目', trigger: 'change' }],
      },
      wxCategoryNew: {},
      CategoryTableData: [],
      confirmChecked: false,
      floorFeeConfigLists: {
        '01': [], // 线上
        '02': [], // 线下
        '03': [], // 非盈利
        '04': [], // 缴费
        '05': [], // 保险
        '08': [], // 中小幼
        10: [], // 游戏
      },
    };
  },
  computed: {
    // 判断微信配置数据显示状态
    allWechatWoaAppId() {
      const { all_wx_woa_app_id } = this.propsInfo;
      // 授权目录存在
      if (all_wx_woa_app_id) {
        return all_wx_woa_app_id.split(';');
      }
      return [];
    },
  },
  watch: {
    propsInfo: {
      immediate: true,
      deep: true,
      // eslint-disable-next-line @fone/func-annotation
      handler: function (value) {
        // value存在
        if (value?.floor_fee_config_list) {
          const { fee_type, fee_rule_id, floor_fee_config_list } = value;
          this.getFloorFeeLists(floor_fee_config_list);
          const feeTypeList = this.floorFeeConfigLists[fee_type];
          let fee_txt = '';

          // 判断是否有变动率费
          if (feeTypeList && feeTypeList.length) {
            fee_txt = feeTypeList.join(';');
          }
          this.updateWxIndustryCategoryConfig(value);
          this.CategoryTableData = [
            {
              title: '变更前',
              fee_type,
              fee_rule_id,
              fee_txt,
            },
            {
              title: '变更后',
              fee_type: '',
              fee_rule_id: '',
              fee_txt: '',
            },
          ];
        }
      },
    },
  },
  mounted() {
    this.handleWxIndustryCategoryDataList();
  },
  methods: {
    /**
     * 处理微信行业类目修改数据
     * @param {Object}  itemChild 当前数据的itemChild
     */
    updateWxIndustryCategoryConfig(itemChild) {
      const { fee_rule_id: feeRuleId } = itemChild;
      // 企业商户
      if (itemChild.cust_type === '1') {
        this.wxIndustryCategoryForm.fee_rule_id_arr = [];
        const groupBitsList = JSON.parse(JSON.stringify(global.WX_INDUSTRY_GROUPS));
        let groupId = '1';
        global.WX_INDUSTRY_CATEGORY_ENUMS.forEach((v) => {
          const { key, pid, feeType } = v;
          // 如果当前的类目相等
          if (key === feeRuleId) {
            const groupData = groupBitsList.find((val) => {
              return val.feeType === feeType;
            });
            // 查找到大类
            if (groupData) {
              groupId = groupData.key;
            }
            this.wxIndustryCategoryForm.fee_rule_id_arr = [groupId, pid, key];
          }
        });
      } else {
        // 小微
        global.WX_INDUSTRY_CATEGORY_MICRO.forEach((v) => {
          // 查找
          if (v.key === feeRuleId) {
            let gId = '1';
            // 线下
            if (feeRuleId === '770') {
              gId = '2';
            }
            this.wxIndustryCategoryForm.fee_rule_id_arr = [gId, 'wxMicro', feeRuleId];
          }
        });
      }
    },
    /**
     * @param {*} row
     * @param {*} rowIndex
     * @return {*}
     */
    tableRowClassName({ rowIndex }) {
      return rowIndex === 1 ? 'warning-row' : '';
    },
    /**
     * 处理级连选择变化
     * @param {Array} value 当前数据的
     */
    wxIndustryCategoryChange(value) {
      const groupId = value[0];
      const feeId = value[2];
      const groupBitsList = JSON.parse(JSON.stringify(global.WX_INDUSTRY_GROUPS));
      const groupData = groupBitsList.find((v) => v.key === groupId);
      const { feeType } = groupData;
      const feeTypeList = this.floorFeeConfigLists[feeType];
      let fee_txt = '';
      // 判断是否有变动率费
      if (feeTypeList && feeTypeList.length) {
        fee_txt = feeTypeList.join(';');
      }
      // 判断是否是同一个rule_id
      if (this.CategoryTableData[0].fee_rule_id !== feeId) {
        this.$set(this.CategoryTableData, 1, {
          title: '变更后',
          fee_type: feeType,
          fee_rule_id: feeId,
          fee_txt,
        });
        this.wxIndustryCategoryForm.fee_rule_id = feeId;
        this.wxIndustryCategoryForm.fee_type = feeType;
      } else {
        this.$set(this.CategoryTableData, 1, {
          title: '变更后',
          fee_type: '',
          fee_rule_id: '',
          fee_txt: '',
        });
      }
    },
    /**
     * 同步小微行业类目修改
     */
    xwCategoryChange(val) {
      const cId = val[2];
      const groupId = { 770: '2', 775: '1' };
      const groupBitsList = JSON.parse(JSON.stringify(global.WX_INDUSTRY_GROUPS));
      const groupData = groupBitsList.find((v) => v.key === groupId[cId]);
      const { feeType } = groupData;
      const feeTypeList = this.floorFeeConfigLists[feeType];
      let fee_txt = '';
      // 判断是否有变动率费
      if (feeTypeList && feeTypeList.length) {
        fee_txt = feeTypeList.join(';');
      } else {
        this.$alert('请先配置对应费率类型手续费底价', '提示');
        return;
      }
      // 判断是否是同一个rule_id
      if (this.CategoryTableData[0].fee_rule_id !== cId) {
        this.$set(this.CategoryTableData, 1, {
          title: '变更后',
          fee_type: feeType,
          fee_rule_id: cId,
          fee_txt,
        });
        this.wxIndustryCategoryForm.fee_rule_id = cId;
        this.wxIndustryCategoryForm.fee_type = feeType;
      } else {
        this.$set(this.CategoryTableData, 1, {
          title: '变更后',
          fee_type: '',
          fee_rule_id: '',
          fee_txt: '',
        });
      }
    },
    /**
     * 获取微信费率底价
     */
    // eslint-disable-next-line complexity,max-lines-per-function,@fone/func-annotation
    getFloorFeeLists(feeLists) {
      // 判断是否存在费率
      if (feeLists && feeLists.length) {
        for (const item of feeLists) {
          const { feeFormulaDescDetail, busiType } = item;
          const feeDetail = feeFormulaDescDetail || {};
          const { rate, ladder_fee_rate_list } = feeDetail;
          let numFeeFormula = rate;
          // 判断是否存在多个费率
          if (ladder_fee_rate_list && ladder_fee_rate_list.length) {
            numFeeFormula = ladder_fee_rate_list[0].rate;
          }
          switch (busiType) {
            case 'C02': // 微信线下正扫支付
              this.floorFeeConfigLists['02'].push('被扫费率底价' + numFeeFormula);
              break;
            case 'C03': // 微信线下反扫支付
              this.floorFeeConfigLists['02'].push('反扫费率底价' + numFeeFormula);
              break;
            case 'C04': // 微信线下公众号支付
              this.floorFeeConfigLists['02'].push('公众号费率底价' + numFeeFormula);
              break;
            case 'C05': // 微信线下小程序支付
              this.floorFeeConfigLists['02'].push('小程序费率底价' + numFeeFormula);
              break;
            case 'C23': // 微信线上反扫支付
              this.floorFeeConfigLists['01'].push('反扫费率底价' + numFeeFormula);
              break;
            case 'C06': // 微信线上公众号支付
              this.floorFeeConfigLists['01'].push('公众号费率底价' + numFeeFormula);
              break;
            case 'C07': // 微信线上小程序支付
              this.floorFeeConfigLists['01'].push('小程序费率底价' + numFeeFormula);
              break;
            case 'W103': // 非盈利小程序
              this.floorFeeConfigLists['03'].push('小程序费率底价' + numFeeFormula);
              break;
            case 'W203': // 非盈利被扫
              this.floorFeeConfigLists['03'].push('被扫费率底价' + numFeeFormula);
              break;
            case 'W303': // 非盈利公众号
              this.floorFeeConfigLists['03'].push('公众号费率底价' + numFeeFormula);
              break;
            case 'W104': // 缴费小程序
              this.floorFeeConfigLists['04'].push('小程序费率底价' + numFeeFormula);
              break;
            case 'W204': // 缴费被扫
              this.floorFeeConfigLists['04'].push('被扫费率底价' + numFeeFormula);
              break;
            case 'W304': // 缴费公众号
              this.floorFeeConfigLists['04'].push('公众号费率底价' + numFeeFormula);
              break;
            case 'W105': // 保险小程序
              this.floorFeeConfigLists['05'].push('小程序费率底价' + numFeeFormula);
              break;
            case 'W205': // 保险被扫
              this.floorFeeConfigLists['05'].push('被扫费率底价' + numFeeFormula);
              break;
            case 'W305': // 保险公众号
              this.floorFeeConfigLists['05'].push('公众号费率底价' + numFeeFormula);
              break;
            case 'W108': // 中小幼小程序
              this.floorFeeConfigLists['08'].push('小程序费率底价' + numFeeFormula);
              break;
            case 'W208': // 中小幼被扫
              this.floorFeeConfigLists['08'].push('被扫费率底价' + numFeeFormula);
              break;
            case 'W308': // 中小幼公众号
              this.floorFeeConfigLists['08'].push('公众号费率底价' + numFeeFormula);
              break;
            case 'W113': // 游戏行业小程序
              this.floorFeeConfigLists['10'].push('游戏行业小程序费率底价' + numFeeFormula);
              break;
            case 'W213': // 游戏行业小程序
              this.floorFeeConfigLists['10'].push('游戏行业被扫费率底价' + numFeeFormula);
              break;
            case 'W313': // 游戏行业小程序
              this.floorFeeConfigLists['10'].push('游戏行业公众号费率底价' + numFeeFormula);
              break;
            default:
          }
        }
      }
    },
    // 处理微信行业类目数据
    handleWxIndustryCategoryDataList() {
      const wxIndustryCategoryDataList = JSON.parse(JSON.stringify(global.WX_INDUSTRY_CATEGORY_OPTIONS));
      const groupBitsList = JSON.parse(JSON.stringify(global.WX_INDUSTRY_GROUPS));

      // 设置行业类目名称
      wxIndustryCategoryDataList.forEach((item) => {
        // 设置label名称
        item.children.forEach((children) => {
          const { key, label } = children;
          children.label = `${key}-${label}`;
        });
        // 添加行业类目分组
        groupBitsList.forEach((v) => {
          const { key, feeType } = v;
          const bit = Number(key);
          // 根据group来分组
          if ((item.group & bit) === bit) {
            // 克隆新数据
            const cloneItem = JSON.parse(JSON.stringify(item));
            const feeTypeData = cloneItem.children.filter((sun) => {
              return sun.feeType === feeType;
            });
            // 存在分大类数据
            if (feeTypeData.length) {
              cloneItem.children = feeTypeData;
            }
            v.children.push(cloneItem);
          }
        });
      });
      this.wxIndustryCategoryDataList = groupBitsList;
      // 小微
      const microWxCategory = [];
      global.WX_INDUSTRY_CATEGORY_MICRO.forEach((v) => {
        const vClone = JSON.parse(JSON.stringify(v));
        const { key, label } = vClone;
        vClone.label = `${key}-${label}`;
        // 线下
        if (v.key === '770') {
          microWxCategory.push({
            key: '2',
            label: '线下',
            feeType: '02',
            children: [
              {
                key: 'wxMicro',
                label: '小微',
                children: [vClone],
              },
            ],
          });
        } else {
          microWxCategory.push({
            key: '1',
            label: '线上',
            feeType: '01',
            children: [
              {
                key: 'wxMicro',
                label: '小微',
                children: [vClone],
              },
            ],
          });
        }
      });
      this.wxIndustryCategoryDataListMicro = microWxCategory;
    },
    // 添加微信绑定appid
    async submitWxIndustryCategory() {
      // 判断是否存在修改
      if (this.CategoryTableData[1]?.fee_type) {
        try {
          this.confirmChecked = true;
          // 表单校验
          const { fee_rule_id } = this.wxIndustryCategoryForm;
          const { huifu_id, product_id, bank_channel_no, fee_type } = this.propsInfo;
          const params = {
            category_id: fee_rule_id,
            fee_type,
            huifu_id,
            product_id,
            bank_channel_no,
          };
          await updateModifyWxCategory(params);
          this.confirmChecked = false;
          this.closeDrawer('submit');
          this.$message.success('操作成功！');
        } catch (error) {
          this.confirmChecked = false;
        }
      } else {
        this.$message.error('无任何修改，请先修改');
      }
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
.el-descriptions {
  margin-bottom: 0;
}

.drawer-box-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 24px;
}

.tip-box {
  padding-bottom: 24px;
  font-size: 14px;
  line-height: 22px;
}

::v-deep .el-table .warning-row {
  color: red;
}
</style>
