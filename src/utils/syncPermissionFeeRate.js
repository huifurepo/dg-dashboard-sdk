import { get, intersection, isArray, isObject, uniqBy } from 'lodash-es'; // 费率取值字体集合，默认为rate
import permissionPayConfigs from '../config/default-form/permissionPayConfigList.js';
import { EventBus } from '../utils/comm.js'; // 费率取值字体集合，默认为rate
// 费率取值字体集合，默认为rate
const otherFeeNames = ['{fixAmt}'];
// 分组对应关系
const permissionGroupData = {
  0: 'basePayConf',
  1: 'otherPayConf',
  2: {
    flag: 'settleConfig.settleAuthInfo',
    prop: 'settleConfig.settleFloorFeeInfos',
  },
  3: 'otherPayConf.otherBusiConfig',
};

/**
 * 同步借记，贷记区间费率
 * @param {Object} syncData
 */
const syncCardFeeRateData = function (syncData) {
  const { syncItemKey, syncItemData, item, syncChannelFloorFeeConfigList } = syncData;
  const syncItemKeys = Object.keys(syncItemKey);
  // eslint-disable-next-line complexity
  syncItemKeys.forEach((key) => {
    // 查找费率
    if (item.busiType === key) {
      const defaultFeeRateData = syncChannelFloorFeeConfigList.find((v) => v.busiType === key);
      // 获取借记卡和贷记卡的费率配置详情
      const { debitFeeFormulaDescDetail, creditFeeFormulaDescDetail } = defaultFeeRateData || {};
      const syncItem = syncItemKey[key];
      // 解构取值层级 debit-rate-1（借记卡-取rate字段-取ladderFeeRateList第0个）
      const syncItemArr = syncItem.split('-');
      let feeFormulaVal = '';
      const syncArrIndex = Number(syncItemArr[2]);
      // 借记卡
      if (syncItemArr[0] === 'debit' && debitFeeFormulaDescDetail) {
        // 存在区间值
        if (syncItemArr[2]) {
          const { ladderFeeRateList } = debitFeeFormulaDescDetail;
          //
          if (ladderFeeRateList) {
            feeFormulaVal = debitFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex][syncItemArr[1]] || '';
          } else {
            feeFormulaVal = '';
          }
        } else {
          feeFormulaVal = debitFeeFormulaDescDetail[syncItemArr[1]] || '';
        }
        // 贷记卡
      } else if (creditFeeFormulaDescDetail) {
        // 存在区间值
        if (syncItemArr[2]) {
          const { creditFeeFormulaDescDetail } = debitFeeFormulaDescDetail;
          //
          if (creditFeeFormulaDescDetail) {
            feeFormulaVal = creditFeeFormulaDescDetail?.ladderFeeRateList[syncArrIndex][syncItemArr[1]] || '';
          } else {
            feeFormulaVal = '';
          }
        } else {
          feeFormulaVal = creditFeeFormulaDescDetail[syncItemArr[1]] || '';
        }
      }
      let syncRateVal = '';
      // 是否同步最大值
      if (syncItemData) {
        // 取两个最大值
        syncRateVal = Math.max(Number(feeFormulaVal), Number(syncItemData));
      } else {
        syncRateVal = feeFormulaVal;
      }

      // 借记
      if (!item.debitFeeFormulaDescDetail) {
        item.debitFeeFormulaDescDetail = {};
      }

      // 贷记
      if (!item.creditFeeFormulaDescDetail) {
        item.creditFeeFormulaDescDetail = {};
      }

      // 存在区间
      if (syncItemArr[2]) {
        // 兼容数据
        if (!item.creditFeeFormulaDescDetail.ladderFeeRateList) {
          item.creditFeeFormulaDescDetail.ladderFeeRateList = [];
          item.creditFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex] = {};
        }

        // 兼容数据
        if (!item.debitFeeFormulaDescDetail.ladderFeeRateList) {
          item.debitFeeFormulaDescDetail.ladderFeeRateList = [];
          item.debitFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex] = {};
        }

        // 同步数据
        if (syncItemArr[0] === 'debit') {
          //
          if (!item.debitFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex]) {
            item.debitFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex] = {};
          }
          item.debitFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex][syncItemArr[1]] = syncRateVal;
        } else {
          //
          if (!item.creditFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex]) {
            item.creditFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex] = {};
          }
          item.creditFeeFormulaDescDetail.ladderFeeRateList[syncArrIndex][syncItemArr[1]] = syncRateVal;
        }
      } else {
        // 同步数据
        if (syncItemArr[0] === 'debit') {
          item.debitFeeFormulaDescDetail[syncItemArr[1]] = syncRateVal;
        } else {
          item.creditFeeFormulaDescDetail[syncItemArr[1]] = syncRateVal;
        }
      }
    }
  });
  return item;
};

/**
 * 同步业务及渠道商保底费率
 * @param {Object} syncData
 */
const syncValidFeeRateData = function (syncData) {
  const {
    syncItemKey,
    syncItemData,
    feeMinAmt,
    feeMinAmtVal,
    channelFloorFeeConfigList,
    syncChannelFloorFeeConfigList,
  } = syncData;
  channelFloorFeeConfigList?.map((item) => {
    // 在配置的费率枚举中，则替换值
    if (isArray(syncItemKey)) {
      // 查找费率
      if (syncItemKey.includes(item.busiType)) {
        const defaultFeeRateData = syncChannelFloorFeeConfigList.find((v) => v.busiType === item.busiType) || {};
        // 存在取其它字段值
        const otherValName = intersection(syncItemKey, otherFeeNames);
        let rateVal = defaultFeeRateData.feeFormulaDescDetail?.rate || 0;
        let otherKeyName = '';
        // 判断是否取的别的字段
        if (otherValName && otherValName.length) {
          otherKeyName = otherValName[0].replace(/{|}/g, '');
          //
          if (defaultFeeRateData.feeFormulaDescDetail) {
            rateVal = defaultFeeRateData.feeFormulaDescDetail[otherKeyName] || 0;
          } else {
            rateVal = 0;
          }
        }
        // 取两个最大值
        const syncRateVal = Math.max(Number(rateVal), Number(syncItemData));
        //
        if (!item.feeFormulaDescDetail) {
          item.feeFormulaDescDetail = {};
        }
        // 判断是否设置的别的字段
        if (otherKeyName) {
          item.feeFormulaDescDetail[otherKeyName] = syncRateVal;
        } else {
          item.feeFormulaDescDetail.rate = syncRateVal;
        }

        // 最低收取手续费
        if (feeMinAmt) {
          const minFeeAmt = defaultFeeRateData?.feeFormulaDescDetail?.floorAmt || 0;
          item.feeFormulaDescDetail.floorAmt = Math.max(Number(minFeeAmt), Number(feeMinAmtVal));
        }
      }
    } else {
      syncCardFeeRateData({ syncItemKey, syncItemData, item, syncChannelFloorFeeConfigList });
    }
    return item;
  });
};

/**
 * 统一处理总部商户权限费率底价校验同步方法
 * @param {Object} syncDatas
 */
export function syncFeeRateCheck(syncDatas) {
  const { syncData, permissionPayConfList, channelFloorFeeConfigList, syncChannelFloorFeeConfigList } = syncDatas;
  const { name, value } = syncData || {};
  // 同步业务费率配置底价到权限校验
  const syncPayConfigData = permissionPayConfList.find((item) => item.prop === name);
  const { checkFeeRateList, feeMinAmt } = syncPayConfigData || {};
  // 存有需要同步的费率底价字段
  if (checkFeeRateList) {
    const checkFeeRateKeys = Object.keys(checkFeeRateList);
    // 保底手续费
    const feeMinAmtVal = get(value, feeMinAmt, '');
    checkFeeRateKeys.forEach((key) => {
      // 取对象数组配置信息
      // 使用正则表达式 /\[(.*?)\]/g 进行匹配
      const matches = key.match(/\[(.*?)\]/g);
      // 如果你只需要匹配到的内容，不需要方括号，可以进一步处理
      const contentArray = matches?.map((match) => match.slice(1, -1)) || [];
      let syncItemData = null;
      // 当前配置信息是对象数组
      if (contentArray.length) {
        // 取出对象数组配置的查询条件内容
        const syncListCondition = contentArray[0];
        // 解构对象数组配置的查询条件
        const conditionArr = syncListCondition.split(':');
        // 查询条件key
        const conditionKey = conditionArr[0] || '';
        // 查询条件值
        const conditionVal = conditionArr[1] || '';
        // 同步数组名称及数组内获取对象值的key
        const syncItemKeys = key.replace(/\[[^\]]*\]/g, '');
        // 解构数组名称及数组内获取对象值的key
        const syncItemNames = syncItemKeys.split('.');
        // 数组名称
        const syncListName = syncItemNames[0];
        // 数组对象取值属性key
        const syncItemValKey = syncItemNames[1];
        // 查找对应的数据
        const findItemData = value[syncListName]?.find((syncItem) => syncItem[conditionKey] === conditionVal);
        // 找到了对应的数组对象
        if (findItemData) {
          syncItemData = get(findItemData, syncItemValKey, '');
        } else {
          syncItemData = get(value, syncItemValKey, '');
        }
      } else {
        syncItemData = get(value, key, '');
      }
      const syncItemKey = checkFeeRateList[key];
      // 存在需要替换的费率值
      if (syncItemData) {
        syncValidFeeRateData({
          syncItemKey,
          syncItemData,
          feeMinAmt,
          feeMinAmtVal,
          channelFloorFeeConfigList,
          syncChannelFloorFeeConfigList,
        });
      }
    });
  }
}

/**
 * 同步上级费率数据到底价校验
 * @param {Object} syncDatas
 */
export function syncDefaultFeeRateCheck(syncDatas) {
  const { permissionPayConfList, payFlagList, channelFloorFeeConfigList, syncChannelFloorFeeConfigList } = syncDatas;
  const basePayFlagKeys = Object.keys(payFlagList);
  for (let i = 0; i < basePayFlagKeys.length; i++) {
    const flagName = basePayFlagKeys[i];
    // 同步业务费率配置底价到权限校验
    const syncPayConfigData = permissionPayConfList.find((item) => item.flag === flagName);
    // 找到配置项，且关闭状态
    if (syncPayConfigData && payFlagList[flagName] !== 'Y') {
      const { checkFeeRateList } = syncPayConfigData;
      // 存有需要同步的费率底价字段
      if (checkFeeRateList) {
        // 配置的费率底价字段名
        const checkFeeRateKeys = Object.keys(checkFeeRateList);
        let temChannelFloorFeeConfigList = channelFloorFeeConfigList;
        checkFeeRateKeys.forEach((key) => {
          const syncItemKey = checkFeeRateList[key];
          const temFloorFeeList = [];
          temChannelFloorFeeConfigList.forEach((item) => {
            const { busiType } = item;
            const defaultItem = syncChannelFloorFeeConfigList.find((val) => val.busiType === busiType);
            // AT费率模式
            if (isArray(syncItemKey)) {
              // 在配置的费率枚举中，则替换值
              if (syncItemKey.includes(busiType)) {
                //
                if (defaultItem) {
                  // 存在取其它字段值
                  const otherValName = intersection(syncItemKey, otherFeeNames);
                  const { feeFormulaDescDetail } = defaultItem;
                  const { rate, floorAmt } = feeFormulaDescDetail || {};
                  //
                  if (!item.feeFormulaDescDetail) {
                    item.feeFormulaDescDetail = {};
                  }
                  item.feeFormulaDescDetail.rate = rate || '';
                  //
                  if (floorAmt) {
                    item.feeFormulaDescDetail.floorAmt = floorAmt;
                  }

                  // 判断是否取的别的字段
                  if (otherValName && otherValName.length) {
                    const otherKeyName = otherValName[0].replace(/{|}/g, '');
                    item.feeFormulaDescDetail[otherKeyName] = feeFormulaDescDetail[otherKeyName];
                  }
                }
              }
              // 银行费率
            } else {
              syncCardFeeRateData({ syncItemKey, item, syncChannelFloorFeeConfigList });
            }
            temFloorFeeList.push(item);
          });
          temChannelFloorFeeConfigList = temFloorFeeList;
        });
        syncDatas.channelFloorFeeConfigList = temChannelFloorFeeConfigList;
      }
    }
  }
}

/**
 * 同步上级配置开关
 * @param {Object} syncDatas
 */
export function syncPermissionDetail(syncDatas) {
  const openPermissionConfigFlagList = [];
  const permissionPayConfigKeys = Object.keys(permissionPayConfigs);
  const permissionPayConfigArray = [];
  permissionPayConfigKeys.forEach((key) => {
    permissionPayConfigArray.push(permissionPayConfigs[key]);
  });
  for (const permissionGroupId in permissionGroupData) {
    const groupVal = permissionGroupData[permissionGroupId];
    const groupItems = permissionPayConfigArray.filter((item) => item.groupId === Number(permissionGroupId)) || [];
    let groupName = '';
    // const customerDataProp = '';
    // 判断是否是多个groupVal
    if (isObject(groupVal)) {
      groupName = groupVal.flag;
      // customerDataProp = groupVal.prop;
    } else {
      groupName = groupVal;
    }
    // 根据分组数据，获取对应的配置数据
    const syncGroupNameData = get(syncDatas, groupName);
    // // 获取自定义其它取值属性的数据
    // const syncCustomerPropData = get(syncDatas, customerDataProp);
    // // 需要同步的结算配置数据
    // const syncSettleConfigData = {
    //   selectedCashList: [],
    // };
    groupItems.forEach((item) => {
      const { flag, attributeType } = item;
      // 校验是否存在数据，且是开通状态
      if (syncGroupNameData && syncGroupNameData[flag] === 'Y') {
        openPermissionConfigFlagList.push({ attributeType });
      }
    });
  }
  return uniqBy(openPermissionConfigFlagList, 'attributeType');
}

/**
 * 清洗同步配置的小开关
 * @param {Object} syncData
 */
const syncSubFlag = function ({ subFlag, syncGroupNameData, channelDetail }) {
  const subFlagKeys = Object.keys(subFlag);
  subFlagKeys.forEach((subFlagName) => {
    // 是否是数组查找
    const subFlagSplit = subFlagName.split('-');
    let subFlagNameData = '';
    // 数组查找关系
    if (subFlagSplit.length > 1) {
      const getFlagName = subFlagSplit[0];
      const findPropAndVal = subFlagSplit[1].split('.');
      const findPropName = findPropAndVal[0];
      const finePropVal = findPropAndVal[1];
      const findPropData = get(syncGroupNameData, getFlagName);
      //
      if (findPropData) {
        const findFlagData = findPropData.find((getV) => getV[findPropName] === finePropVal);
        //   找到对应的数据，且开关为开
        if (findFlagData && findFlagData.switchState === 'Y') {
          subFlagNameData = 'Y';
        }
      }
    } else {
      // 取对象数组配置信息
      // 使用正则表达式 /\[(.*?)\]/g 进行匹配
      const matches = subFlagName.match(/\[(.*?)\]/g);
      // 如果你只需要匹配到的内容，不需要方括号，可以进一步处理
      const contentArray = matches?.map((match) => match.slice(1, -1)) || [];
      // 当前配置信息是对象数组
      if (contentArray.length) {
        // 取出对象数组配置的查询条件内容
        const syncListCondition = contentArray[0];
        // 解构对象数组配置的查询条件
        const conditionArr = syncListCondition.split(':');
        // 查询条件key
        const conditionKey = conditionArr[0] || '';
        // 查询条件值
        const conditionVal = conditionArr[1] || '';
        // 同步数组名称及数组内获取对象值的key
        const syncItemKeys = subFlagName.replace(/\[[^\]]*\]/g, '');
        // 解构数组名称及数组内获取对象值的key
        const syncItemNames = syncItemKeys.split('.');
        // 数组名称
        const syncListName = syncItemNames[0];
        // 数组对象取值属性key
        const syncItemValKey = syncItemNames[1];
        // 查找对应的数据
        const findItemData = syncGroupNameData[syncListName]?.find(
          (syncItem) => syncItem[conditionKey] === conditionVal,
        );
        // 找到了对应的数组对象
        if (findItemData) {
          subFlagNameData = get(findItemData, syncItemValKey, '');
        } else {
          subFlagNameData = get(syncGroupNameData, syncItemValKey, '');
        }
      } else {
        // 小开关对应的服务值
        subFlagNameData = get(syncGroupNameData, subFlagName);
      }
    }
    // 小开关对应的上级开关名称
    const subFlagTopName = subFlag[subFlagName];

    // 同步上级开关状态
    subFlagTopName.forEach((topFlagName) => {
      channelDetail[topFlagName] = subFlagNameData || 'N';
    });
  });
};

/**
 * 同步上级配置开关和费率底价到queryChannelDetail返回值
 * @param {Object} syncDatas
 * @param {Object} channelDetail
 * @param {Boolean} isSubMerchant
 */
// eslint-disable-next-line max-lines-per-function,@fone/func-annotation
export function syncPermissionDetailToChannelDetail(syncDatas, channelDetail, isSubMerchant = false) {
  // 下级商户
  channelDetail.isSubMerchant = isSubMerchant;
  let returnData = null;
  const permissionPayConfigKeys = Object.keys(permissionPayConfigs);
  const permissionPayConfigArray = [];
  permissionPayConfigKeys.forEach((key) => {
    permissionPayConfigArray.push(permissionPayConfigs[key]);
  });
  for (const permissionGroupId in permissionGroupData) {
    const groupVal = permissionGroupData[permissionGroupId];
    const groupItems = permissionPayConfigArray.filter((item) => item.groupId === Number(permissionGroupId)) || [];
    let groupName = '';
    let customerDataProp = '';
    // 判断是否是多个groupVal
    if (isObject(groupVal)) {
      groupName = groupVal.flag;
      customerDataProp = groupVal.prop;
    } else {
      groupName = groupVal;
    }
    // 根据分组数据，获取对应的配置数据
    const syncGroupNameData = get(syncDatas, groupName);
    // 获取自定义其它取值属性的数据
    const syncCustomerPropData = get(syncDatas, customerDataProp);
    // 需要同步的结算配置数据
    const syncSettleConfigData = {
      selectedCashList: [],
    };
    // eslint-disable-next-line max-lines-per-function
    groupItems.forEach((item) => {
      const { topFlag, subFlag, flag, prop, syncProp } = item;
      // 校验是否存在数据，且是开通状态
      if (syncGroupNameData && syncGroupNameData[flag] === 'Y') {
        topFlag.forEach((flagName) => {
          channelDetail[flagName] = 'Y';
        });

        // 小开关
        if (subFlag) {
          syncSubFlag({
            subFlag,
            syncGroupNameData: syncGroupNameData[prop],
            channelDetail,
          });
        }

        // 其它支付配置不同步费率
        if (permissionGroupId !== '3') {
          // 非清结算数据
          if (permissionGroupId !== '2') {
            const syncGroupNameFeeRate = get(syncGroupNameData, prop);
            const syncGroupData = {
              name: prop,
              value: syncGroupNameFeeRate,
            };
            //
            if (prop === 'agentPayConfig') {
              const agentPayFeeRateList = syncGroupNameFeeRate?.agentPayFeeRateList || [];
              agentPayFeeRateList.forEach((agent) => {
                const map = {
                  T1: 'LL03',
                  D1: 'LL02',
                  D0: 'LL01',
                };
                //
                if (map[agent?.agentPayType]) {
                  const feeFormulas = channelDetail.floorFeeConfigList.find(
                    (v) => v.busiType === map[agent?.agentPayType],
                  );
                  //
                  if (feeFormulas?.subConfigList?.length) {
                    feeFormulas?.subConfigList.forEach((item) => {
                      //
                      if (item.feeFormulaType === agent.feeFormulaType) {
                        //
                        if (toString(agent.feeRate)) {
                          item.feeRate = agent.feeRate;
                        }
                        //
                        if (toString(agent.fixAmt)) {
                          item.fixAmt = agent.fixAmt;
                        }
                        //
                        if (toString(agent.floorAmt)) {
                          item.feeMinAmt = agent.floorAmt;
                        }
                        //
                        if (toString(agent.topAmt)) {
                          item.feeMaxAmt = agent.topAmt;
                        }
                      }
                    });
                  }
                }
              });
            } else {
              // 同步校验费率
              syncFeeRateCheck({
                syncData: syncGroupData,
                permissionPayConfList: groupItems,
                allFlag: true,
                payFlagList: {},
                channelFloorFeeConfigList: channelDetail.floorFeeConfigList,
                syncChannelFloorFeeConfigList: [],
              });
            }
          } else {
            const settleConfigData = syncCustomerPropData.find((v) => v.floorType === prop);
            // 查找到了对应的数据
            if (settleConfigData && settleConfigData.feeInfo && syncProp) {
              const { feeInfo } = settleConfigData;
              syncSettleConfigData[syncProp] = {
                feeRate: feeInfo.feeRate,
                fixAmt: feeInfo.feeFixAmt,
              };
              syncSettleConfigData.selectedCashList.push(syncProp);
            }
          }
        }
      } else {
        topFlag.forEach((flagName) => {
          channelDetail[flagName] = 'N';
        });

        // 小开关
        if (subFlag) {
          syncSubFlag({
            subFlag,
            syncGroupNameData: syncGroupNameData[prop],
            channelDetail,
          });
        }
      }
    });

    // 结算需要特殊处理底价同步
    if (permissionGroupId === '2') {
      EventBus.$emit('businessSettlementPayHandle', syncSettleConfigData);
      returnData = syncSettleConfigData;
    }
  }

  return returnData;
}

/**
 * 同步权限方案与渠道商交集
 * @param {Array} permissionConfigFlagList
 * @param {Object} channelDetail
 */
export function syncPermissionConfigFlagList(permissionConfigFlagList, channelDetail) {
  const permissionPayConfigKeys = Object.keys(permissionPayConfigs);
  const permissionPayConfigArray = [];
  permissionPayConfigKeys.forEach((key) => {
    permissionPayConfigArray.push(permissionPayConfigs[key]);
  });
  const permissionConfigFlags = [];
  permissionConfigFlagList.forEach((item) => {
    const permissionPayConfigItem = permissionPayConfigArray.find((v) => v.attributeType === item.attributeType);
    //
    if (permissionPayConfigItem) {
      permissionConfigFlags.push(item.attributeType);
    }
  });
  permissionPayConfigKeys.forEach((key) => {
    const vData = permissionPayConfigs[key];
    const { topFlag, subFlag, attributeType } = vData;

    // 取权限交集数据
    if (permissionConfigFlags.includes(attributeType)) {
      topFlag.forEach((flagName) => {
        channelDetail[flagName] = 'Y';
      });
    } else {
      topFlag.forEach((flagName) => {
        channelDetail[flagName] = 'N';
      });
    }

    // 存在小开关，清洗小开关
    if (subFlag) {
      const subFlagKeys = Object.keys(subFlag);
      subFlagKeys.forEach((key) => {
        const subFlagNames = subFlag[key];
        subFlagNames.forEach((subFlagName) => {
          // eslint-disable-next-line max-nested-callbacks
          const subFlagVal = permissionConfigFlagList.find((val) => val.attributeType === subFlagName);
          let subFlagStatus = 'N';
          // 存在子开关配置
          if (subFlagVal) {
            subFlagStatus = subFlagVal.attributeValue || 'N';
          }
          channelDetail[subFlagName] = subFlagStatus;
        });
      });
    }
  });
}

/**
 * 获取结算大开关
 * @param {Object} channelDetailData 渠道商详情
 */
export function getSettleStatus(channelDetailData) {
  let closed = false;
  // 前端处理结算大开关
  const settleFlags = ['allowSettleOpenFlagD1', 'allowSettleOpenFlagT1', 'allowSettleOpenFlagTs'];
  const settleFlagStatus = [];
  settleFlags.forEach((key) => {
    settleFlagStatus.push(channelDetailData[key]);
  });

  // 判断是否为全部关闭
  if (!settleFlagStatus.includes('Y')) {
    closed = true;
  }
  return closed;
}

/**
 * 清洗代发数据同步费率校验
 * @param {Object} agentPayConfig
 */
export function syncAgentPayConfigFeeRateList(agentPayConfig) {
  const agentPayFeeRateList = agentPayConfig?.agentPayFeeRateList || [];
  agentPayFeeRateList.forEach((item) => {
    const { agentPayType, feeRate, fixAmt } = item;
    agentPayConfig[agentPayType] = {
      feeRate,
      fixAmt,
    };
  });
}

/**
 * 清洗全域资金(华通)数据同步费率校验
 * @param {Object} outOrderConfig
 * @param {Array} channelDetailData
 */
export function syncOutOrderConfigFeeRateList(outOrderConfig, channelDetailData) {
  const { feeFixAmt, feeRate, privateFeeFixAmt, publicFeeFixAmt, batchFeeRate, batchFeeFixAmt } = outOrderConfig;
  channelDetailData?.floorFeeConfigList.forEach((item) => {
    // 找到当前需要同步的数据
    if (item.busiType === 'F101') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.rate = feeRate;
      item.feeFormulaDescDetail.floorAmt = feeFixAmt;
    }
    //
    if (item.busiType === 'F102') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.rate = batchFeeRate;
      item.feeFormulaDescDetail.floorAmt = batchFeeFixAmt;
    }
    // 对公
    if (item.busiType === 'F103') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.fixAmt = publicFeeFixAmt;
    }
    // 对私
    if (item.busiType === 'F104') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.fixAmt = privateFeeFixAmt;
    }
  });
}

/**
 * 清洗全域资金(新网）数据同步费率校验
 * @param {Object} outOrderConfig
 * @param {Array} channelDetailData
 */
export function syncOutOrderNewNetConfigFeeRateList(outOrderConfig, channelDetailData) {
  const { minFixAmt, feeRate, privateFeeFixAmt, publicFeeFixAmt } = outOrderConfig;
  channelDetailData?.floorFeeConfigList.forEach((item) => {
    // 找到当前需要同步的数据
    if (item.busiType === 'F105') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.rate = feeRate;
      item.feeFormulaDescDetail.floorAmt = minFixAmt;
    }
    // 对公
    if (item.busiType === 'F106') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.fixAmt = publicFeeFixAmt;
    }
    // 对私
    if (item.busiType === 'F107') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.fixAmt = privateFeeFixAmt;
    }
  });
}
/**
 * 清洗全域资金(苏商）数据同步费率校验
 * @param {Object} outOrderConfig
 * @param {Array} channelDetailData
 */
export function syncOutOrderSuShangConfigFeeRateList(outOrderConfig, channelDetailData) {
  const { minFixAmt, feeRate, privateFeeFixAmt, publicFeeFixAmt } = outOrderConfig;
  channelDetailData?.floorFeeConfigList.forEach((item) => {
    // 找到当前需要同步的数据
    if (item.busiType === 'F108') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.rate = feeRate;
      item.feeFormulaDescDetail.floorAmt = minFixAmt;
    }
    // 对公
    if (item.busiType === 'F109') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.fixAmt = publicFeeFixAmt;
    }
    // 对私
    if (item.busiType === 'F110') {
      //
      if (!item.feeFormulaDescDetail) {
        item.feeFormulaDescDetail = {};
      }
      item.feeFormulaDescDetail.fixAmt = privateFeeFixAmt;
    }
  });
}

/**
 * 清洗手动取现同步费率校验
 * @param {Array} cashPayConfigFeeRateList
 * @param {Array} channelDetailData
 */
export function syncCashPayConfigFeeRateList(cashPayConfigFeeRateList, channelDetailData) {
  const feeTypeList = {
    NN01: ['NN11', 'NN01'], // 取现
    NN02: ['NN12', 'NN02'],
    NN06: ['NN16', 'NN06'],
    NN03: ['NN13', 'NN03'],
    NN04: ['NN14', 'NN04'],
    NN05: ['NN15', 'NN05'],
    MM01: ['MM01'], // 结算
    MM02: ['MM02'],
    MM03: ['MM03'],
  };
  Object.keys(feeTypeList).forEach((key) => {
    const feeType = feeTypeList[key];
    const feeData = cashPayConfigFeeRateList.find((v) => v.floorType === key);
    //
    if (feeData) {
      const { feeInfo } = feeData;
      //
      if (feeInfo) {
        const { feeRate, feeFixAmt } = feeInfo;
        channelDetailData?.floorFeeConfigList?.map((item) => {
          // 找到当前需要同步的数据
          if (feeType.includes(item.busiType)) {
            //
            if (!item.feeFormulaDescDetail) {
              item.feeFormulaDescDetail = {};
            }
            item.feeFormulaDescDetail.rate = feeRate;
            item.feeFormulaDescDetail.fixAmt = feeFixAmt;
          }
          return item;
        });
      }
    }
  });
}

/**
 * 清洗总部权限配置清结算与渠道商低价费率校验
 * @param {Object} channelDetailData
 */
export function syncSettlementFeeRateList(channelDetailData) {
  const feeTypeList = {
    NN01: 'NN01', // 取现
    NN02: 'NN02',
    NN06: 'NN06',
    NN03: 'NN03',
    NN04: 'NN04',
    NN05: 'NN05',
    PNN01: 'NN11', // 取现
    PNN02: 'NN12',
    PNN03: 'NN13',
    PNN04: 'NN14',
    PNN15: 'NN15',
    PNN06: 'NN16',
    MM01: 'MM01', // 结算
    MM02: 'MM02',
    MM03: 'MM03',
  };
  // 需要同步的结算配置数据
  const syncSettleConfigData = {
    isPermissionSys: true,
  };
  const floorFeeConfigList = channelDetailData?.floorFeeConfigList;
  //
  if (floorFeeConfigList) {
    Object.keys(feeTypeList).forEach((key) => {
      const feeType = feeTypeList[key];
      const feeData = floorFeeConfigList.find((v) => v.busiType === feeType);
      //
      if (feeData) {
        const { feeFormulaDescDetail } = feeData;
        //
        if (feeFormulaDescDetail) {
          const { rate, fixAmt } = feeFormulaDescDetail;
          syncSettleConfigData[key] = {
            feeInfo: {
              feeRate: rate,
              feeFixAmt: fixAmt,
            },
          };
        }
      }
    });
  }

  return syncSettleConfigData;
}
