<template>
  <div>
    <div class="group-split-line"></div>
    <h2 class="header-title"> 清结算权限配置 </h2>
    <el-form>
      <template v-for="item in permissionSettlementPayConfList">
        <normal-form-item v-if="item.authConfig" :key="item.name" class="wrapper-form-item">
          <el-checkbox v-model="permissionCheckList" :label="item.name" @change="(e) => selectedChange(e, item)">
            {{ item.label }}
          </el-checkbox>
        </normal-form-item>
      </template>
    </el-form>
    <el-form
      v-if="permissionCheckList.length && form.settleFloorFeeInfos.length"
      ref="paymentSettlementRateForm"
      :model="form"
    >
      <el-table highlight-current-row fit :data="form.settleFloorFeeInfos">
        <el-table-column label="" prop="floorType">
          <template slot-scope="scope">
            <el-form-item :prop="`settleFloorFeeInfos.${scope.$index}.feeInfo.floorType`">
              <strong>{{ formatTypeName(form.settleFloorFeeInfos[scope.$index].floorType) }}</strong>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column :label="`手续费率`" prop="feeRate">
          <template slot-scope="scope">
            <el-form-item :rules="rules.feeRate" :prop="`settleFloorFeeInfos.${scope.$index}.feeInfo.feeRate`">
              <el-input
                v-model="form.settleFloorFeeInfos[scope.$index].feeInfo.feeRate"
                placeholder="请输入手续费率"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d\d\d).*$/, '$1$2.$3');if(value>100){value=100}"
                maxlength="9"
              >
                <span slot="suffix">%</span>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="手续费固定值" prop="feeFixAmt">
          <template slot-scope="scope">
            <el-form-item :rules="rules.feeFixAmt" :prop="`settleFloorFeeInfos.${scope.$index}.feeInfo.feeFixAmt`">
              <el-input
                v-model="form.settleFloorFeeInfos[scope.$index].feeInfo.feeFixAmt"
                placeholder="请输入手续费固定值"
                oninput="value=value.replace(/[^\d.]/g, '').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');if(value>100000){value=100000}"
                maxlength="9"
              >
                <span slot="suffix">元</span>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
  </div>
</template>
<script>
// import { mapGetters } from 'vuex';
import { EventBus, unionArraysByProperty } from '@/utils/comm';
import { cloneDeep, defaultsDeep, has, pull } from 'lodash-es';
import { validateFeeAmount, validateFeeRate } from '@/utils/validate';
import permissionPayConfigs from '@/config/default-form/permissionPayConfigList';
import { syncSettlementFeeRateList } from '@/utils/syncPermissionFeeRate';

export default {
  name: 'PermissionSettlementPayConfig',
  props: {
    configData: {
      type: Object,
      default: () => ({}),
    },
    // 基础信息
    baseInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    flagList: {
      type: Array,
      default: () => [],
    },
    merchantCheck: {
      type: String,
      default: '',
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      // 面板展开项
      activeName: '',
      // 基础支付权限配置模块列表
      permissionSettlementPayConfList: [
        {
          label: 'T1结算',
          ...permissionPayConfigs.MM01,
        },
        {
          label: 'D1结算',
          ...permissionPayConfigs.MM02,
        },
        {
          label: 'TS结算',
          ...permissionPayConfigs.MM03,
        },
        {
          label: '优先结算',
          ...permissionPayConfigs.allowMerPriorSettle,
        },
        {
          label: '定时结算',
          ...permissionPayConfigs.allowMerTimingSettle,
        },
        {
          label: '结算手续费外扣',
          ...permissionPayConfigs.allowSettleOutFee,
        },
        {
          label: 'D0取现',
          ...permissionPayConfigs.NN01,
        },
        {
          label: 'DM实时取现',
          ...permissionPayConfigs.NN04,
        },
        {
          label: 'D1节假日取现',
          ...permissionPayConfigs.NN02,
        },
        {
          label: 'D1工作日取现',
          ...permissionPayConfigs.NN06,
        },
        {
          label: 'T1取现',
          ...permissionPayConfigs.NN03,
        },
        {
          label: '交接班',
          ...permissionPayConfigs.NN05,
        },
        {
          label: '取现手续费外扣',
          ...permissionPayConfigs.allowCashOutFee,
        },
        {
          label: '资金归集',
          ...permissionPayConfigs.fundCollectionConfig,
        },
      ],
      permissionCheckList: [],
      form: {
        settleFloorFeeInfos: [], // 费率信息
        settleAuthInfo: {}, // 开关状态
      },
      rules: {
        feeRate: [
          {
            required: true,
            message: '手续费率不能为空',
            trigger: ['blur', 'change'],
          },
          { validator: this.reValidateFeeRate, trigger: ['blur', 'change'] },
          { validator: this.validateBusiFeeRate, trigger: ['blur', 'change'] },
        ],
        feeFixAmt: [
          { required: true, message: '手续费固定值不能为空', trigger: ['blur', 'change'] },
          { validator: validateFeeAmount, trigger: ['blur', 'change'] },
          { validator: this.validateBusiFeeFixAmt, trigger: ['blur', 'change'] },
        ],
      },
      validateStatus: true, // 开关数据索引值
      waitSyncFloorFeeList: [], // 等待需要同步的数据
      waitSyncChannelFloorFeeData: {}, // 等待需要对比的渠道商数据
      openedFlags: [], // 可配置的开关支持列表
    };
  },
  computed: {
    // ...mapGetters(['channelDetail']),
    channelDetail() {
      return this.$hfStore.getters.channelDetail;
    },
  },
  watch: {
    flagList: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue = []) {
        const temFlagList = [];
        this.openedFlags = [];
        this.permissionSettlementPayConfList.forEach((item) => {
          const openStatus = newValue.includes(item.attributeType);
          // 在开关配置权限里
          item.authConfig = openStatus;
          temFlagList.push(item);
          // 支持配置的
          if (openStatus) {
            const { prop, flag } = item;
            this.openedFlags.push({ prop, flag });
          }
        });
        this.permissionSettlementPayConfList = temFlagList;
      },
    },
    configData: {
      immediate: true,
      deep: true,
      /**
       * 监听传入的信息
       * @param {Object} newValue
       */
      handler: function (newValue) {
        // 存在传入数据
        if (newValue) {
          const cloneValue = JSON.parse(JSON.stringify(newValue));
          const orgForm = {
            settleFloorFeeInfos: [], // 费率信息
            settleAuthInfo: {}, // 开关状态
          };
          const newFormData = defaultsDeep(cloneValue, orgForm);
          this.form = Object.assign({}, newFormData);

          // 回填已经选择的模块
          const selectModules = [];
          const flagList = Object.keys(this.form.settleAuthInfo);
          flagList.forEach((key) => {
            const configData = this.permissionSettlementPayConfList.find((v) => v.flag === key) || {};
            // 已开通
            if (this.form.settleAuthInfo[key] === 'Y') {
              // 找到配置数据
              if (configData.name && configData.authConfig) {
                selectModules.push(configData.name);
                // 配置关联数组枚举
                const unionConfigs = {
                  NN02: 'NN06',
                };
                const unionProp = unionConfigs[configData.prop];
                // 存在关联数组
                if (unionProp) {
                  const unionData = this.permissionSettlementPayConfList.find((v) => v.prop === unionProp);
                  // 查找关联费率
                  const unionRate = this.form.settleFloorFeeInfos.find((item) => item.floorType === unionProp);
                  // 两个关联数据都同时存在，则选中
                  if (unionData && unionRate) {
                    selectModules.push(unionData.name);
                  }
                }
              } else {
                // 找到配置数据
                if (configData.prop) {
                  const removeIndex = this.form.settleFloorFeeInfos.findIndex(
                    (item) => item.floorType === configData.prop,
                  );
                  // 查到数据
                  if (removeIndex > -1) {
                    this.form.settleFloorFeeInfos.splice(removeIndex, 1);
                  }
                }
              }
            } else {
              // 找到配置数据
              if (configData.prop) {
                const removeIndex = this.form.settleFloorFeeInfos.findIndex(
                  (item) => item.floorType === configData.prop,
                );
                // 查到数据
                if (removeIndex > -1) {
                  this.form.settleFloorFeeInfos.splice(removeIndex, 1);
                }
              }
            }
          });
          // 权限关闭 但是费率已经配置过了 需要过滤掉
          const floorFeeInfos = cloneDeep(this.form.settleFloorFeeInfos);
          floorFeeInfos.forEach((item) => {
            const data = this.permissionSettlementPayConfList.find((v) => v.prop === item.floorType);
            const key = data?.flag;
            //
            if (key && !this.form?.settleAuthInfo[key]) {
              const removeIndex = this.form.settleFloorFeeInfos.findIndex((ele) => ele.floorType === item.floorType);
              // 查到数据
              if (removeIndex > -1) {
                this.form.settleFloorFeeInfos.splice(removeIndex, 1);
              }
            }
          });
          // 同步开关数据
          this.permissionCheckList = selectModules;
          // 总部配置清结算需要对比渠道商的
          this.waitSyncChannelFloorFeeData = syncSettlementFeeRateList(this.channelDetail);
        }
      },
    },
  },
  destroyed() {
    EventBus.$off('businessSettlementPayHandle');
  },
  mounted() {
    // 设置组件通信监听事件
    EventBus.$on('businessSettlementPayHandle', (newVal) => {
      const tempSyncFloorFeeInfos = [];

      // 总部商户时，需要同步渠道商的费率
      if (newVal.isPermissionSys) {
        this.waitSyncChannelFloorFeeData = newVal;
      }

      newVal.selectedCashList?.forEach((key) => {
        const sourceProp = this.permissionSettlementPayConfList.find((v) => v.syncProp === key);
        const { prop } = sourceProp || {};
        const orgData = newVal[key];
        // 创建临时更新数据
        const tempFloorFee = {
          feeInfo: {
            feeFixAmt: orgData.fixAmt,
            feeRate: orgData.feeRate,
          },
          floorType: prop,
        };

        // 存在工作日费率
        if (has(orgData, 'weekdayFeeRate')) {
          tempFloorFee.feeInfo.weekdayFeeRate = orgData.weekdayFeeRate;
        }

        // 存在工作日手续费
        if (has(orgData, 'weekdayFixAmt')) {
          tempFloorFee.feeInfo.weekdayFixAmt = orgData.weekdayFixAmt;
        }

        tempSyncFloorFeeInfos.push(tempFloorFee);
      });

      // 暂存同步数据
      this.waitSyncFloorFeeList = unionArraysByProperty(this.waitSyncFloorFeeList, tempSyncFloorFeeInfos, 'floorType');
    });
  },
  methods: {
    /**
     * 格式化模块标题
     * @param {string} value
     */
    formatTypeName(value) {
      const findData = this.permissionSettlementPayConfList.find((item) => item.prop === value) || {};
      return findData.label || '';
    },
    /**
     * 获取选择的支付权限配置项
     * @param {String} e
     * @param {Object} item
     */
    selectedChange(e, item) {
      const { prop, flag, name } = item;
      // 费率配置
      if (prop) {
        // 打开配置
        if (e) {
          // 配置有工作日项的映射关系
          const weekdayItem = {
            NN06: 'NN02',
          };
          const findProp = weekdayItem[prop] || prop;
          // 查找是否存在待同步的数据
          const waitSyncData = this.waitSyncFloorFeeList.find((v) => v.floorType === findProp);
          const cData = this.form.settleFloorFeeInfos.find((v) => v.floorType === prop);
          // 存在待同步的数据
          if (waitSyncData) {
            const syncData = cloneDeep(waitSyncData);
            // 存在新值
            if (cData) {
              this.form.settleFloorFeeInfos.map((item) => {
                // 找到当前数据
                if (item.floorType === prop) {
                  const syncInfoData = item.feeInfo;
                  //
                  if (!syncInfoData.feeFixAmt) {
                    // 关联数据
                    if (weekdayItem[prop]) {
                      item.feeInfo.feeFixAmt = syncData.feeInfo.weekdayFixAmt;
                    } else {
                      item.feeInfo.feeFixAmt = syncData.feeInfo.feeFixAmt;
                    }
                  }

                  //
                  if (!syncInfoData.feeRate) {
                    // 关联数据
                    if (weekdayItem[prop]) {
                      item.feeInfo.feeRate = syncData.feeInfo.weekdayFeeRate;
                    } else {
                      item.feeInfo.feeRate = syncData.feeInfo.feeRate;
                    }
                  }
                }
                return item;
              });
            } else {
              syncData.floorType = prop;
              // 关联数据
              // eslint-disable-next-line max-depth
              if (weekdayItem[prop]) {
                syncData.feeInfo.feeFixAmt = syncData.feeInfo.weekdayFixAmt;
                syncData.feeInfo.feeRate = syncData.feeInfo.weekdayFeeRate;
              }
              this.form.settleFloorFeeInfos.push(syncData);
            }
          } else {
            const tempFloorFee = {
              feeInfo: {
                feeFixAmt: '',
                feeRate: '',
              },
              floorType: prop,
            };
            this.form.settleFloorFeeInfos.push(tempFloorFee);
          }
        } else {
          const removeIndex = this.form.settleFloorFeeInfos.findIndex((item) => item.floorType === prop);
          // 查到数据
          if (removeIndex > -1) {
            this.form.settleFloorFeeInfos.splice(removeIndex, 1);
          }
        }
      }

      // 开关配置
      if (flag) {
        this.form.settleAuthInfo[flag] = e ? 'Y' : 'N';
      } else {
        pull(this.permissionCheckList, name);
      }
    },
    /**
     * 获取业务同步校验费率数据
     * @param {String} fieldName
     */
    getSyncValidateFloorRate(fieldName) {
      const fieldNamePath = fieldName.split('.');
      const fieldIndex = Number(fieldNamePath[1]);
      const ruleData = this.form.settleFloorFeeInfos[fieldIndex];
      const { floorType } = ruleData || {};
      let findType = floorType;
      let hasWeekday = false;
      // 配置有工作日项的映射关系
      const weekdayItem = {
        NN06: 'NN02',
      };
      // 判断是否存在工作日费率配置
      if (weekdayItem[floorType]) {
        findType = weekdayItem[floorType];
        hasWeekday = true;
      }

      let validateFloorRateData = null;
      // 判断是否是渠道商总部权限配置入口
      if (!this.merchantCheck) {
        validateFloorRateData = this.waitSyncFloorFeeList.find((item) => item.floorType === findType);
      }
      // 判断是否取渠道
      if (!validateFloorRateData) {
        let checkFloorType = findType;
        // 存在工作日
        if (hasWeekday) {
          checkFloorType = floorType;
          findType = floorType;
        }
        const merchantCheckVal = this.baseInfo.custType || this.merchantCheck;
        // 小微且不是结算
        if (merchantCheckVal && merchantCheckVal !== '1' && !['MM01', 'MM02', 'MM03'].includes(findType)) {
          checkFloorType = 'P' + findType;
        }
        hasWeekday = false;
        validateFloorRateData = this.waitSyncChannelFloorFeeData[checkFloorType];
      }
      const { feeInfo = {} } = validateFloorRateData || {};
      // 同步是否存在工作日
      feeInfo._hasWeekday = hasWeekday;
      return feeInfo;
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
    /**
     * 校验手续费率
     * @param {Object} rule 规则
     * @param {String} value 值
     * @param {Function} callback 返回值
     */
    validateBusiFeeRate(rule, value, callback) {
      const fieldName = rule.field || '';
      const validBusinessData = this.getSyncValidateFloorRate(fieldName);
      let feeRate = Number(validBusinessData.feeRate || '');
      // 存在工作日
      if (validBusinessData._hasWeekday) {
        feeRate = Number(validBusinessData.weekdayFeeRate || '');
      }
      let validMsg = '手续费率不能低于业务配置价格' + feeRate + '%';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '手续费率不能低于上级配置价格' + feeRate + '%';
      }
      // 不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (Number(value) < feeRate) {
        callback(new Error(validMsg));
        //费率为100
      } else if (Number(value) > 100) {
        callback(new Error('手续费率不能大于100%！'));
      } else {
        callback();
      }
    },
    /**
     * 校验手续费固定值
     * @param {Object} rule 规则
     * @param {String} value 值
     * @param {Function} callback 返回值
     */
    validateBusiFeeFixAmt(rule, value, callback) {
      const fieldName = rule.field || '';
      const validBusinessData = this.getSyncValidateFloorRate(fieldName);
      let feeRate = Number(validBusinessData.feeFixAmt || '');
      // 存在工作日
      if (validBusinessData._hasWeekday) {
        feeRate = Number(validBusinessData.weekdayFixAmt || '');
      }
      let validMsg = '手续费固定值不能低于业务配置价格' + feeRate + '元';
      // 下级商户
      if (this.channelDetail.isSubMerchant) {
        validMsg = '手续费固定值不能低于上级配置价格' + feeRate + '元';
      }
      // 不允许商户费率低签，且商户输入的费率低于渠道商底价
      if (Number(value) < feeRate) {
        callback(new Error(validMsg));
      } else {
        callback();
      }
    },
    // 获取清结算权限配置数据
    getFormData() {
      let returnData = {};
      const flagList = Object.keys(this.form.settleAuthInfo);
      // 同步开关数据
      if (flagList.length) {
        flagList.forEach((flagName) => {
          const configFlagData = this.openedFlags.find((v) => v.flag === flagName);
          // 不存在配置开关权限，则删除该数据
          if (!configFlagData && this.form.settleAuthInfo[flagName]) {
            delete this.form.settleAuthInfo[flagName];
          }
        });
        returnData.settleAuthInfo = this.form.settleAuthInfo;
        // 判断是否有配置的费率
        if (this.form?.settleFloorFeeInfos?.length) {
          this.form.settleFloorFeeInfos.forEach((feeItem, index) => {
            const feeConfigItem = this.openedFlags.find((flagData) => flagData.prop === feeItem.floorType);
            // 不存在配置开关权限，则删除该数据
            if (!feeConfigItem) {
              this.form.settleFloorFeeInfos.splice(index, 1);
            }
          });
          returnData.settleFloorFeeInfos = this.form.settleFloorFeeInfos;
        }
      }
      // 判断是否有配置
      if (Object.keys(returnData).length === 0) {
        returnData = null;
      }

      return returnData;
    },

    // 校验
    validateForm() {
      // 没有配置则定义为校验通过
      let validateFlag = true;
      this.$refs?.paymentSettlementRateForm?.validate((valid) => {
        validateFlag = valid;
      });
      this.validateStatus = validateFlag;
      return { 清结算权限: validateFlag };
    },
  },
};
</script>
<style lang="scss" scoped>
.header-title {
  color: #333;
  font-size: 16px;
}

.group-split-line {
  border-top: 1px dashed #ccc;
  margin: 20px 0 30px;
}
</style>
