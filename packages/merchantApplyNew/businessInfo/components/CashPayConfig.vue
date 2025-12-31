<template>
  <el-form ref="cashConfigRef" :model="form" :disabled="disabled" label-position="top">
    <el-row>
      <el-col>
        <normal-form-item label="取现业务类型" prop="selectedCashList" class="checkbox-label" style="width: 370px">
          <el-checkbox-group v-model="form.selectedCashList">
            <el-checkbox :disabled="channelDetail.allowCashOpenFlagD0 !== 'Y'" label="D0" />
            <el-checkbox :disabled="channelDetail.allowCashOpenFlagT1 !== 'Y'" label="T1" />
            <el-checkbox :disabled="channelDetail.allowCashOpenFlagD1 !== 'Y'" label="D1" />
            <el-checkbox :disabled="channelDetail.allowCashOpenFlagDM !== 'Y'" label="DM" />
            <el-checkbox v-if="$SYS_ID === '1'" label="DS" :disabled="dsDisabled">
              <span>交接班</span>
              <el-tooltip
                popper-class="normal-tooltips"
                effect="light"
                content="根据签到时间和签退时间之间的交易金额进行取现，即时到账。"
                placement="top-start"
              >
                <span class="tooltips-icon"><svg-icon icon-class="question" /></span>
              </el-tooltip>
            </el-checkbox>
          </el-checkbox-group>
        </normal-form-item>
      </el-col>
    </el-row>
    <el-row>
      <div v-for="item in form.selectedCashList" :key="item">
        <template v-if="$SYS_ID === '1' || item !== 'DS'">
          <el-col :xs="24" :sm="12" :md="8" :lg="12" :xl="12">
            <normal-form-item
              :label="getCashLabel(item, '0')"
              :prop="`${item}.fixAmt`"
              :tooltip="tooltips[item]"
              :rules="[
                { required: true, message: `请输入${getCashLabel(item, '0')}`, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    validFixAmt(value, callback, item);
                  },
                },
              ]"
            >
              <span v-if="showPriorityCash(item)" slot="labelEnd">
                <el-checkbox v-model="form[item].settleMerLevel" true-label="4" false-label="3">
                  是否优先取现
                </el-checkbox>
              </span>
              <el-input
                v-model="form[item].fixAmt"
                :placeholder="`请输入${getCashLabel(item, '0')}`"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                maxlength="9"
              >
                <span slot="suffix">元</span>
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="12" :xl="12">
            <normal-form-item
              :label="getCashLabel(item, '1')"
              :prop="`${item}.feeRate`"
              :rules="[
                { required: true, message: `请输入${getCashLabel(item, '1')}`, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    validfeeRate(value, callback, item);
                  },
                },
              ]"
            >
              <el-input
                v-model="form[item].feeRate"
                :placeholder="`请输入${getCashLabel(item, '1')}`"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                maxlength="6"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
        </template>
        <template v-if="showDaysCash(item)">
          <el-col :xs="24" :sm="12" :md="8" :lg="12" :xl="12">
            <normal-form-item
              :label="`${item}工作日取现手续费`"
              :prop="`${item}.weekdayFixAmt`"
              :tooltip="tooltips[item]"
              :rules="[
                { required: false, message: `请输入${item}工作日取现手续费`, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    validFixAmt(value, callback, item + 'W');
                  },
                },
              ]"
            >
              <el-input
                v-model="form[item].weekdayFixAmt"
                :placeholder="`请输入${item}工作日取现手续费`"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                maxlength="9"
              >
                <span slot="suffix">元</span>
              </el-input>
            </normal-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="12" :xl="12">
            <normal-form-item
              :label="`${item}工作日取现费率`"
              :prop="`${item}.weekdayFeeRate`"
              :rules="[
                { required: false, message: `请输入${item}工作日取现费率`, trigger: ['blur', 'change'] },
                {
                  validator: (rule, value, callback) => {
                    validfeeRate(value, callback, item + 'W');
                  },
                },
              ]"
            >
              <el-input
                v-model="form[item].weekdayFeeRate"
                :placeholder="`请输入${item}工作日取现费率`"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                maxlength="6"
              >
                <span slot="suffix">%</span>
              </el-input>
            </normal-form-item>
          </el-col>
        </template>
        <template v-if="item === 'DS'">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="col-upload">
            <normal-form-item
              style="margin-right: 24px"
              label="加油站定位截图"
              :prop="`${item}.gasStationLocationF521`"
              :rules="[{ required: true, message: '请上传加油站定位截图', trigger: ['blur', 'change'] }]"
            >
              <div class="upload-block">
                <normal-upload v-model="form[item].gasStationLocationF521" type="img"></normal-upload>
                <el-input v-show="false" v-model="form[item].gasStationLocationF521" />
              </div>
            </normal-form-item>
            <normal-form-item
              label="交接班取现纸质协议"
              :prop="`${item}.dsCashAgreementF522`"
              :rules="[{ required: true, message: '请上传交接班取现纸质协议', trigger: ['blur', 'change'] }]"
            >
              <div class="upload-block">
                <normal-upload v-model="form[item].dsCashAgreementF522" type="doc"></normal-upload>
                <el-input v-show="false" v-model="form[item].dsCashAgreementF522" />
              </div>
            </normal-form-item>
          </el-col>
        </template>
      </div>
    </el-row>
    <div class="dashed-divider"></div>
    <!-- 手续费配置 -->
    <ServiceChargeBtn :active-names="['手动取现']" />
  </el-form>
</template>
<script>
// import { mapGetters } from 'vuex';
import ServiceChargeBtn from './ServiceChargeBtn.vue';
import { EventBus } from '../../../../src/utils/comm';
import { difference } from 'lodash-es';
// import  { getChannelDetail } from '../../../../src/utils/auth';

export default {
  name: 'CashPayConfig',
  components: {
    ServiceChargeBtn,
  },
  props: {
    configList: { type: Array, default: () => [] },
    // 是否支持编辑
    disabled: {
      type: Boolean,
      default: false,
    },
    otherPayConfigFlags: {
      type: Object,
      default: () => ({}),
    },
    // 渠道商底价配置
    channelFloorFeeConfigList: {
      type: Array,
      default: () => [],
    },
    //是否允许商户费率低签
    allowMerRateLowSignFlag: {
      type: String,
      default: 'N',
    },
    baseInfo: {
      type: Object,
      default: () => ({}),
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        selectedCashList: [],
        orgSelectedCashList: [], // 变更历史选择的数据
        D0: {
          feeRate: '',
          fixAmt: '',
        },
        D1: {
          feeRate: '', // 节假日
          fixAmt: '', // 节假日
          weekdayFeeRate: '', // 工作日
          weekdayFixAmt: '', // 工作日
          settleMerLevel: '3', // 优先取现
        },
        T1: {
          feeRate: '',
          fixAmt: '',
          settleMerLevel: '3', // 优先取现
        },
        DM: {
          feeRate: '',
          fixAmt: '',
        },
        DS: {
          feeRate: '',
          fixAmt: '',
          gasStationLocationF521: '',
          dsCashAgreementF522: '',
        },
      },
      rules: {},
      tooltips: {
        D0: 'D0取现每笔交易固定收取的手续费',
        D1: 'D1取现每笔交易固定收取的手续费',
        T1: 'T1取现每笔交易固定收取的手续费',
        DM: 'DM取现指非在途资金取现，即非当前取现周期产生的可取现资金；举例：用户开通了D0（T1、D1同理）取现后，1月1日交易100元，1月2日交易50元，1日当日发起取现20元（小于100元），1月2日时，剩余可取现100-20+50=130元，其中100-20=80元部分属于DM资金',
      },
      weekdayCashList: ['D1'], // 区分工作日，工作日的取现类型

    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
    // 交接班禁用
    dsDisabled() {
      const mcc = this.baseInfo?.entBaseInfo?.businessInfo?.mcc || '';
      return this.channelDetail.allowCashOpenFlagDs !== 'Y' || !['5541', 'H5541L'].includes(mcc);
    },
  },
  watch: {
    'configList': {
      immediate: true,
      /**
       * 回显 取现业务类型，取现手续费及取现费率
       * @param {Array} newValue
       */
      handler: function (newValue) {
        // 监听的值存在
        if (newValue) {
          // this.form.selectedCashList = [];
          // newValue.forEach((item) => {
          //   const { cashType, feeRate, fixAmt } = item;
          //   // 此处为了处理商户在服务商关闭该权限前开通了该配置，这里默认取消该配置
          //   if (this.channelDetail[`allowCashOpenFlag${cashType}`] === 'Y') {
          //     console.log('------', '有命中。。。。。');
          //     // 已选中的取现业务类型
          //     this.form.selectedCashList.push(cashType);
          //     // 表单中存在取现类型
          //     if (this.form[cashType]) {
          //       this.form[cashType].feeRate = feeRate;
          //       this.form[cashType].fixAmt = fixAmt;
          //     }
          //   }
          // });
          // console.log('当前手动取现配置类型----：', this.form.selectedCashList);
          // 如果为空关闭取现配置的开关
          // if (!this.form.selectedCashList.length) {
          //   console.log(this.form.selectedCashList.length, 'tttt');
          //   this.otherPayConfigFlags.cashConfigFlag = 'N';
          // }
        }
      },
    },
    'channelDetail': {
      immediate: true,
      /**
       * 回显 取现业务类型，取现手续费及取现费率
       * @param {Array} newValue
       */
      handler: function (newValue) {
        // 监听的值存在
        if (newValue) {
          this.form.selectedCashList = [];
          this.configList?.forEach((item) => {
            const {
              cashType,
              feeRate,
              fixAmt,
              weekdayFeeRate,
              weekdayFixAmt,
              settleMerLevel,
              switchState,
              gasStationLocationF521,
              dsCashAgreementF522,
            } = item;

            const _cashType = cashType === 'DS' ? 'Ds' : cashType;
            // 此处为了处理商户在服务商关闭该权限前开通了该配置，这里默认取消该配置
            if (this.channelDetail[`allowCashOpenFlag${_cashType}`] === 'Y') {
              // 已选中的取现业务类型
              if (switchState === 'Y') {
                this.form.selectedCashList.push(cashType);
              }
              // 变更，历史已经开通的数据
              if (this.isEdit) {
                this.form.orgSelectedCashList.push(cashType);
              }
              // 表单中存在取现类型
              if (this.form[cashType]) {
                this.form[cashType].feeRate = feeRate;
                this.form[cashType].fixAmt = fixAmt;

                // 有工作日配置项
                if (weekdayFeeRate && weekdayFixAmt) {
                  this.form[cashType].weekdayFeeRate = weekdayFeeRate;
                  this.form[cashType].weekdayFixAmt = weekdayFixAmt;
                }

                // 判断是否存在优先取现配置
                if (this.showPriorityCash(cashType) && settleMerLevel) {
                  this.form[cashType].settleMerLevel = settleMerLevel; // 默认未开通值为3
                }
                // 交接班材料
                if (cashType === 'DS') {
                  this.form[cashType].gasStationLocationF521 = gasStationLocationF521;
                  this.form[cashType].dsCashAgreementF522 = dsCashAgreementF522;
                }
              }
            }
          });
        }
      },
    },
    'baseInfo.custType': {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       */
      handler: function () {
        this.validateForm();
      },
    },
    'form': {
      deep: true,
      immediate: true,
      /**
       * 监听传入数据，回显页面
       * @param {Object} newValue
       */
      handler: function (newValue) {
        EventBus.$emit('businessSettlementPayHandle', newValue);
      },
    },
  },
  methods: {
    /**
     * 获取手动取现业务label标签
     * @param {String} item
     * @param {String} key
     */
    getCashLabel(item, key) {
      const txtMap = {
        0: '取现手续费',
        1: '取现费率',
      };
      let labelTxt = item + txtMap[key];
      // D1
      if (this.weekdayCashList.includes(item)) {
        labelTxt = `${item}节假日` + txtMap[key];
      }

      // DS 交接班
      if (item === 'DS') {
        labelTxt = '交接班' + txtMap[key];
      }
      return labelTxt;
    },
    /**
     * 是否展示优先结算配置
     */
    showPriorityCash(item) {
      let showStatus = false;

      // 判断配置项
      if (this.weekdayCashList.includes(item)) {
        showStatus = true;
      }

      return showStatus;
    },
    /**
     * 是否展示优先结算配置
     */
    showDaysCash(item) {
      const cashList = ['D1'];
      let showStatus = false;

      // 判断配置项
      if (cashList.includes(item)) {
        showStatus = true;
      }

      return showStatus;
    },
    // 校验
    validateForm() {
      let flag = false;
      this.$refs?.cashConfigRef?.validate((valid) => {
        flag = valid;
      });
      return flag;
    },

    // 获取form数据
    getFormData() {
      const { selectedCashList, orgSelectedCashList } = this.form;
      const formList = [];
      selectedCashList.forEach((item) => {
        const formItemData = this.form[item];
        const { feeRate, fixAmt, weekdayFeeRate, weekdayFixAmt } = formItemData;
        const cashData = {
          cashType: item,
          feeRate: feeRate,
          fixAmt: fixAmt,
          switchState: 'Y',
        };

        // 判断存在工作日
        if (weekdayFeeRate && weekdayFixAmt) {
          cashData.weekdayFeeRate = weekdayFeeRate;
          cashData.weekdayFixAmt = weekdayFixAmt;
        }
        // 判断是否有优先取现配置
        if (this.showPriorityCash(item)) {
          cashData.settleMerLevel = this.form[item].settleMerLevel;
        }
        // 交接班材料
        if (item === 'DS') {
          cashData.gasStationLocationF521 = this.form[item].gasStationLocationF521;
          cashData.dsCashAgreementF522 = this.form[item].dsCashAgreementF522;
        }
        formList.push(cashData);
      });

      // 查找是否存在历史开通变关闭的数据
      if (orgSelectedCashList.length) {
        const diffItems = difference(orgSelectedCashList, selectedCashList);
        // 存在开到关数据
        if (diffItems.length) {
          diffItems.forEach((closeItem) => {
            const cashCloseData = {
              cashType: closeItem,
              feeRate: this.form[closeItem].feeRate,
              fixAmt: this.form[closeItem].fixAmt,
              switchState: 'N',
            };
            formList.push(cashCloseData);
          });
        }
      }

      return {
        cashConfigList: formList,
      };
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validfeeRate(value, callback, types) {
      const weekWorkList = [
        {
          name: 'D1',
          txt: 'D1节假日',
        },
        {
          name: 'D1W',
          txt: 'D1工作日',
        },
        {
          name: 'DS',
          txt: '交接班',
        },
      ];
      let feeTypeTxt = types;
      const wwItem = weekWorkList.find((item) => item.name === types);
      //
      if (wwItem) {
        feeTypeTxt = wwItem.txt;
      }

      const { rate } = this.getFeeRate(types);
      let validMsg = feeTypeTxt + '取现费率不能低于渠道商底价' + rate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeTypeTxt + '取现费率不能低于上级配置价格' + rate + '%';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeTypeTxt + '取现费率不能低于商户业务价格' + rate + '%';
      }
      //不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < rate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error(feeTypeTxt + '取现费率不能大于100！'));
      } else {
        callback();
      }
    },
    /**
     * 校验费率
     * @param {string} value
     * @param {string} feeRate
     */
    validFixAmt(value, callback, feeType) {
      const weekWorkList = [
        {
          name: 'D1',
          txt: 'D1节假日',
        },
        {
          name: 'D1W',
          txt: 'D1工作日',
        },
        {
          name: 'DS',
          txt: '交接班',
        },
      ];
      const { fixAmt } = this.getFeeRate(feeType);
      let feeTypeTxt = feeType;
      const wwItem = weekWorkList.find((item) => item.name === feeType);
      //
      if (wwItem) {
        feeTypeTxt = wwItem.txt;
      }
      let validMsg = feeTypeTxt + '取现手续费不能低于渠道商底价' + fixAmt + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = feeTypeTxt + '取现手续费不能低于上级配置价格' + fixAmt + '元';
        // 总部
      } else if (this.sourceName) {
        validMsg = feeTypeTxt + '取现手续费不能低于商户业务价格' + fixAmt + '元';
      }
      //不允许商户费率低签，且商户输入的手续费低于渠道商底价
      if (this.allowMerRateLowSignFlag === 'N' && Number(value) < fixAmt) {
        callback(new Error(validMsg));
        //费率为100
      } else {
        callback();
      }
    },
    /**
     * 获取渠道商底价
     * @param {string} feeType
     */
    getFeeRate(feeType) {
      let busiType = '';
      let personType = '';
      switch (feeType) {
        case 'D0':
          busiType = 'NN01';
          personType = 'NN11';
          break;
        case 'D1':
          busiType = 'NN02';
          personType = 'NN12';
          break;
        case 'D1W':
          busiType = 'NN06';
          personType = 'NN16';
          break;
        case 'T1':
          busiType = 'NN03';
          personType = 'NN13';
          break;
        case 'DM':
          busiType = 'NN04';
          personType = 'NN14';
          break;
        case 'DS':
          busiType = 'NN05';
          personType = 'NN15';
          break;
        default:
          break;
      }
      const personConfigItem = this.channelFloorFeeConfigList.find((j) => j.busiType === personType);
      let rate = '';
      let fixAmt = '';
      // 判断是否存在个人商户费率
      if (personConfigItem && this.baseInfo.custType === '2') {
        rate = personConfigItem?.feeFormulaDescDetail?.rate || '';
        fixAmt = personConfigItem?.feeFormulaDescDetail?.fixAmt || '';
      } else {
        const configItem = this.channelFloorFeeConfigList.find((j) => j.busiType === busiType);
        // const { rate = '', fixAmt = '' } = configItem?.feeFormulaDescDetail || {};
        rate = configItem?.feeFormulaDescDetail?.rate || '';
        fixAmt = configItem?.feeFormulaDescDetail?.fixAmt || '';
      }
      return { rate, fixAmt };
    },
  },
};
</script>
<style lang="scss" scoped>
::v-deep {
  .el-checkbox-group {
    height: 36px;
  }

  .el-form-item {
    margin-bottom: 22px !important;
  }

  .el-form-item__label {
    width: 100%;
  }
}

.col-upload {
  display: flex;
  padding-top: 20px;
}
</style>
