<!-- 商户详情微信支付分信息 -->
<template>
  <el-form label-width="140px" label-suffix=":" style="padding-top: 20px">
    <template v-for="(item, index) in propsWxFenDetail">
      <el-row :key="index">
        <el-col v-bind="colGrid">
          <el-form-item label="业务类型">
            <div slot="label">
              业务类型
              <el-tooltip
                popper-class="normal-tooltips"
                effect="light"
                content="多业务类型都开通的情况下，具体通道为微信默认通道。"
                placement="top-start"
              >
                <span><svg-icon icon-class="question" /></span>
              </el-tooltip>
            </div>
            <span class="val-class">{{ formatFeeType(item.fee_type) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :key="index">
        <el-col v-bind="colGrid">
          <el-form-item label="支付分手续费(%)" class="left-align">
            <span class="val-class">{{ item.fee_rate }}</span>
          </el-form-item>
        </el-col>
        <el-col v-bind="colGrid">
          <el-form-item label="交易场景">
            <span class="val-class">{{ formatScene(item.trade_scene) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-bind="colGrid">
          <el-form-item label="微信分配的服务ID">
            <span class="val-class">{{ item.service_id }}</span>
          </el-form-item>
        </el-col>
        <el-col v-bind="colGrid">
          <el-form-item label="商户公众号appid">
            <span class="val-class">{{ item.app_id }}</span>
          </el-form-item>
        </el-col>
        <el-col v-bind="colGrid">
          <el-form-item label="手续费收取类型">
            <span class="val-class">{{ formatFeeChargeType(item.fee_charge_type) }}</span>
          </el-form-item>
        </el-col>
        <el-col v-bind="colGrid">
          <el-form-item label="手续费扣收类型">
            <span class="val-class">{{ formatFeeFlag(item.out_fee_flag) }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="item.out_fee_flag === '1'" :key="index" :gutter="2">
        <el-col v-bind="colGrid">
          <el-form-item label="手续费外扣账户号">
            <span class="val-class">{{ item.out_fee_acctid }}</span>
          </el-form-item>
        </el-col>
        <el-col v-bind="colGrid">
          <el-form-item label="手续费外扣商户号">
            <span class="val-class">{{ item.out_fee_huifuid }}</span>
          </el-form-item>
        </el-col>
      </el-row>
    </template>
  </el-form>
</template>
<script>
export default {
  name: 'WxFenDetail',
  props: {
    propsWxFenDetail: [],
  },
  data() {
    return {
      // 栅格布局
      colGrid: { xs: 24, sm: 12, md: 12, lg: 8, xl: 6 },
      // 交易场景
      payScenes: [
        {
          key: 'PARKING',
          label: '车场停车场场景',
        },
        {
          key: 'PARKING_SPACE',
          label: '车位停车场',
        },
        {
          key: 'GAS',
          label: '加油场景',
        },
        {
          key: 'HIGHWAY',
          label: '高速场景',
        },
        {
          key: 'BRIDGE',
          label: '路桥场景',
        },
        {
          key: 'LIFE_PAY',
          label: '生活缴费行业',
        },
        {
          key: 'SHARABLE_BIKE',
          label: '共享单车',
        },
        {
          key: 'SHARABLE_CHARGERS',
          label: '共享充电宝',
        },
        {
          key: 'E-COMMERCE',
          label: '电商',
        },
        {
          key: 'OTHERS',
          label: '其他',
        },
      ],
    };
  },
  methods: {
    /**
     * 格式化场景
     */
    formatScene(key) {
      let returnTxt = '';
      // 存在key
      if (key) {
        const sceneItem = this.payScenes.find((v) => v.key === key);
        // 找到数据
        if (sceneItem) {
          returnTxt = sceneItem.label;
        }
      }
      return returnTxt;
    },
    /**
     * 格式化手续费收取类型
     */
    formatFeeChargeType(key) {
      const chargeTypes = {
        1: '实收',
        2: '后收',
      };

      return chargeTypes[key] || '';
    },
    /**
     * 格式化收取方式
     */
    formatFeeType(key) {
      const feeTypes = {
        '01': '标准费率线上',
        '02': '标准费率线下',
      };

      return feeTypes[key] || '';
    },
    /**
     * 格式化手续费扣收类型
     */
    formatFeeFlag(key) {
      const feeTypes = {
        1: '外扣',
        2: '内扣',
      };

      return feeTypes[key] || '';
    },
  },
};
</script>
<style lang="scss" scoped>
.el-descriptions {
  margin-bottom: 0;
}
.content {
  padding: 24px;
  background: #fff;
  border-radius: 12px;
}

.left-align {
  text-align: left;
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
</style>
