import request from '../utils/request';
import { PRE_CONFIG } from '../global.conf';

//PC控台草稿箱商户保存提交
export function merDraftSaveAndApply(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/merApply',
    method: 'post',
    data,
  });
}

//PC控台草稿箱商户草稿详情查询
export function merDraftDetail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/merApplyDetail',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryMerListNew(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/merlist',
    method: 'post',
    data,
  });
}

export function queryMerListKyc(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/datacenter-mer-list',
    method: 'post',
    data,
  });
}

// 批量查询商户ATUB开通状态
export function queryATUBStatusListKyc(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_SER_PRE + '/merchant/detailBusiStatus',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryMerList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/merlist',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryMerListShort(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/merList-short',
    method: 'post',
    data,
  });
}

//商户微信实名认证提交
export function applyWxRealName(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/applyWxRealName',
    method: 'post',
    data,
  });
}

//商户微信入驻配置
export function businessRegConf(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/businessRegConf',
    method: 'post',
    data,
  });
}

// 商户业务入驻变更(总)
export function queryMerBusiStatus(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMerBusiStatus',
    method: 'post',
    data,
  });
}

// 商户业务入驻变更(总)
export function modifyMerBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyMerBusiInfo',
    method: 'post',
    data,
  });
}

// 商户业务入驻变更(总) (cc接口)
export function ccModifyMerBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/modifymerbusiinfo',
    method: 'post',
    data,
  });
}

// 查询商户详细信息
export function queryMerchDetail(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMerDetail',
    method: 'post',
    data,
  });
}

// 查询商户汇分期业务的分期二维码
export function queryMerchFenqiQrcode(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/merFqQrcode',
    method: 'post',
    data,
  });
}

// 查询渠道商&商户产品列表
export function queryMerProductList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMerProductList',
    method: 'post',
    data,
  });
}

// 企业商户基本信息注册
export function regMerEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regMerEntBaseInfo',
    method: 'post',
    data,
  });
}

// 小微商户基本信息注册
export function regMerIndvBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regMerIndvBaseInfo',
    method: 'post',
    data,
  });
}

// 商户业务入驻
export function regMerBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regMerBusiInfo',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function modifyMerEntBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyMerEntBaseInfo',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function modifyMerIndvBaseInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyMerIndvBaseInfo',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function merFqQrcode(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/merFqQrcode',
    method: 'post',
    data,
  });
}

// 申请单列表查询
export function queryOrderList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryOrderList',
    method: 'post',
    data,
  });
}

// 分组代码配置查询
export function queryNotifySetting(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryMerAuditResultNotifySetting',
    method: 'post',
    data,
  });
}

// 分组代码配置修改
export function setNotifySetting(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/setMerAuditResultNotify',
    method: 'post',
    data,
  });
}

// 申请单列表查询
export function queryOrderDetail(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryOrderDetail',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryOrderDetailNew(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/order/detail',
    method: 'post',
    data,
  });
}

// 申请单审核记录列表查询
export function queryOrderAuditList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryOrderAuditList',
    method: 'post',
    data,
  });
}

// 申请单列表查询
export function queryOffLineProductList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryOffLineProductList',
    method: 'post',
    data,
  });
}

// 线上商户信息查询
export function queryOnLineMerInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryOnLineMerInfo',
    method: 'post',
    data,
  });
}

// 线上商户业务入驻
export function syncOnLineMerBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/syncOnLineMerBusiInfo',
    method: 'post',
    data,
  });
}

// 单个商户
export function modOneMerStat(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modOneMerStat',
    method: 'post',
    data,
  });
}

// 查询订单原报文
export function queryOrderInfoFromSspm(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryOrderInfoFromSspm',
    method: 'post',
    data,
  });
}

// 银联优惠减免业务入驻
export function regSaleUnionMerInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/regSaleUnionMerInfo',
    method: 'post',
    data,
  });
}

// 新增分组代码
export function addGroupCode(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/addGroupCode',
    method: 'post',
    data,
  });
}

// 审核分组代码
export function auditGroupCode(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auditGroupCode',
    method: 'post',
    data,
  });
}

// 查看分组代码
export function queryGroupCode(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/queryGroupCode',
    method: 'post',
    data,
  });
}

// 分组代码配置修改
export function modifyGroupCode(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/modifyGroupCode',
    method: 'post',
    data,
  });
}

// 登录二维码状态查询 xuecheng.zhang 2020/07/31
export function queryQrCodeState(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/auth/queryQrCodeState',
    method: 'post',
    data,
  });
}

//通道配置列表查询
export function transportconfigList(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/direct/transportconfig-list',
    method: 'post',
    data,
  });
}

//支付通入驻日志查询
export function queryZftRegLog(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/zft/queryRegLog',
    method: 'post',
    data,
  });
}

//直付通商户入驻
export function regZftMerInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/zft/regMerInfo',
    method: 'post',
    data,
  });
}

//直付通商户入驻变更
export function updZftMerInfo(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/zft/updMerInfo',
    method: 'post',
    data,
  });
}

//直付通商户入驻进度查询
export function queryZftOrder(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/zft/queryOrder',
    method: 'post',
    data,
  });
}

//合利宝入驻
export function openAccount(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/thirdparty/openAccount',
    method: 'post',
    data,
  });
}

//合利宝入驻-行业编码
export function queryDictList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/queryDictList',
    method: 'post',
    data,
  });
}

//商户入驻申请单查询
export function queryApplyInfo(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/thirdparty/channel/queryApplyInfo',
    method: 'post',
    data,
  });
}

//活动报名
export function activityAdd(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/add',
    method: 'post',
    data,
  });
}

//活动报名列表查询
export function activityList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/list',
    method: 'post',
    data,
  });
}

//活动报名明细查询
export function activityDetail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/detail',
    method: 'post',
    data,
  });
}

//支付业务首次开通时间查询
export function queryOpenPayBusiTime(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/queryopenpaybusitime',
    method: 'post',
    data,
  });
}

//支付业务首次开通时间查询
export function walletInfoQuery(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/walletinfoquery',
    method: 'post',
    data,
  });
}

//钱包开通
export function configWallet(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/wallet/configWallet',
    method: 'post',
    data,
  });
}

//数字货币商户报备
export function addDigitalWalletSubmerChant(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/addDigitalWalletSubmerChant',
    method: 'post',
    data,
  });
}

//数字货币商户报备查询
export function queryDigitalWalletFee(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/queryDigitalWalletFee',
    method: 'post',
    data,
  });
}

//数字货币消费类型与业务类型查询
export function querydigitalbusscode(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/querydigitalbusscode',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function merchant_mersplitconfig(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/mersplitconfig',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryContractList(data) {
  //查看合同明细
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/queryContractList',
    method: 'post',
    data,
  });
}

//查询省市区是否为退去地区
export function queryExitArea(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/queryExitArea',
    method: 'post',
    data,
  });
}

//查询省市区是否为退去地区-钱包
export function queryExpandableBusiInfo(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/queryExpandableBusiInfo',
    method: 'post',
    data,
  });
}

//理财pos银行卡理财 卡BIN配置
export function largeamttransAdd(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamttrans/add',
    method: 'post',
    data,
  });
}

//理财pos银行卡理财 卡BIN删除
export function largeamttransDel(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamttrans/del',
    method: 'post',
    data,
  });
}

//理财pos银行卡理财 卡BIN查询
export function largeamttransList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamttrans/list',
    method: 'post',
    data,
  });
}

// 理财pos交易限额配置列表
export function largeamtlimitList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamtlimit/list',
    method: 'post',
    data,
  });
}

//理财pos配置商家列表
export function largeamtlimitMerList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamtlimit/merlist',
    method: 'post',
    data,
  });
}

// 理财pos交易限额配置删除
export function largeamtlimitDel(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamtlimit/del',
    method: 'post',
    data,
  });
}

// 理财pos交易限额配置新增
export function largeamtlimitAdd(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamtlimit/add',
    method: 'post',
    data,
  });
}

// 理财pos交易限额配置编辑
export function largeamtlimitModify(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/largeamtlimit/modify',
    method: 'post',
    data,
  });
}

//暂时
export function batchModifyFeeChargeType(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/batchModifyFeeChargeType',
    method: 'post',
    data,
  });
}

// 商户批量进件 - 商户批量进件列表查询
export function batchopenlist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/batchopenlist',
    method: 'post',
    data,
  });
}

// 商户批量进件 - 商户批量进件
export function batchopen(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/serconbatchOpen',
    method: 'post',
    data,
  });
}

// 商户准入列表查询
export function merApplyList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/merApplyList',
    method: 'post',
    data,
  });
}

// 微信侧配置查询接口
export function queryWxConfigList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/queryWxConfigList',
    method: 'post',
    data,
  });
}

// 商户微信配置接口
// 参数app_id和授权目录wx_woa_path两个不能同时为空
export function wxConfWithoutDefault(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/wxConfWithoutDefault',
    method: 'post',
    data,
  });
}

// 商户列表查询-商户导出
export function merInfoListDown(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/merInfoListDown',
    method: 'post',
    data,
  });
}

// 商户列表查询-实名二维码导出
export function merQrcodeListDown(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/downloadMerchantQrCode',
    method: 'post',
    data,
  });
}

// 活动报名-- 刷新
export function refresh(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/refresh',
    method: 'post',
    data,
  });
}

// 活动报名状态查询
export function queryActivitiesState(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/activity/queryActivitiesState',
    method: 'post',
    data,
  });
}

// 电子协议重发
export function contractRepeat(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/contractRepeat',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function channelDetail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/channel/detail',
    method: 'post',
    data,
  });
}

// 根据huifu_id产品列表查询  xuecheng.zhang
export function query_mer_product_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/product-list',
    method: 'post',
    data,
  });
}

// 商户详情  xuecheng.zhang
export function merchant_detail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/detail',
    method: 'post',
    data,
  });
}

//补充材料
export function supply_file_batch(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/supplyfilebatch',
    method: 'post',
    data,
  });
}

//多通道入驻
export function multiChnlBusiReg(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/multiChnlBusiReg',
    method: 'post',
    data,
  });
}

//多通道入驻-资料后补-基本信息
export function modifyMerBasicsReg(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/modifyMerBasicsReg',
    method: 'post',
    data,
  });
}

//多通道入驻-资料后补 业务信息
export function modifyMerBusinessReg(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/modifyMerBusinessReg',
    method: 'post',
    data,
  });
}

//多通道入驻-详情查询
export function multiChnlBusiRegDetail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/multiChnlBusiRegDetail',
    method: 'post',
    data,
  });
}

//多通道微信授权目录配置
export function merWechantConfig(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/merWechantConfig',
    method: 'post',
    data,
  });
}

//补充入驻
export function supplyRegBusi(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/supplyRegBusi',
    method: 'post',
    data,
  });
}

// eslint-disable-next-line @fone/func-annotation
export function queryGrantStatus(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/queryGrantStatus',
    method: 'post',
    data,
  });
}

//已经入驻过 再次入驻
export function openMerchBusi(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/openMerchBusi',
    method: 'post',
    data,
  });
}

//商户微信实名认证提交-多通道
export function applyWxRealNameMore(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/multichannel/applyWxRealName',
    method: 'post',
    data,
  });
}

//套餐列表查询【套餐管理】
export function setmng_list(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/setmng/list',
    method: 'post',
    data,
  });
}

//套餐新增【套餐管理】
export function setmng_add(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/setmng/add',
    method: 'post',
    data,
  });
}

//套餐修改【套餐管理】
export function setmng_update(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/setmng/update',
    method: 'post',
    data,
  });
}

//套餐详情【套餐管理】
export function setmng_detail(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/setmng/detail',
    method: 'post',
    data,
  });
}

//订阅列表查询
export function querySubscribeList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/list',
    method: 'post',
    data,
  });
}

//创建订阅
export function addSubscribe(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/config',
    method: 'post',
    data,
  });
}

//修改订阅
export function editSubscribe(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/modify',
    method: 'post',
    data,
  });
}

//商户列表
export function queryMerSubscribeList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/mer/list',
    method: 'post',
    data,
  });
}

//已订阅商户列表
export function queryMerSubscribedList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/sub/mer/list',
    method: 'post',
    data,
  });
}

//修改订阅商户
export function editMerSubscribeInfo(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/mer/modify',
    method: 'post',
    data,
  });
}

//商户列表(过滤已订阅)
export function noSubscribedMerList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subscribe/manage/not/sub/list',
    method: 'post',
    data,
  });
}

//订阅订单列表查询
export function subscribePayList(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subtransord/chordlist',
    method: 'post',
    data,
  });
}

//订阅订单通知重发
export function rePushSubscribe(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subtransord/rePushSubscribe',
    method: 'post',
    data,
  });
}

//订阅交易列表查询
export function chtranslist(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/subtransord/chtranslist',
    method: 'post',
    data,
  });
}

//账单交易退款
export function refundord(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/billtrans/refundord',
    method: 'post',
    data,
  });
}

//商户模糊查询
export function queryMerByLike(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/trans/queryMerByLike',
    method: 'post',
    data,
  });
}

// 绑定/解绑商户
export function mercustBind(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/level/mercustBind',
    method: 'post',
    data,
  });
}

// 查询商户列表
export function getMerlist(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/level/queryMerByChannelList',
    method: 'post',
    data,
  });
}

// 根据企业总部查询直属商户列表
export function getMerlistByBranch(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/p/merchant/level/queryMerByBranchList',
    method: 'post',
    data,
  });
}

// 查询机构列表
export function queryOrganizationList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/common/branch/queryOrganizationListByPartner',
    method: 'post',
    data,
  });
}

/**
 * 商户切换默认通道
 * @param {Object} data
 * @returns Promise
 */
export function defaultMerRegSwitch(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/defaultMerRegSwitch',
    method: 'post',
    data,
  });
}

/**
 * 切换商户AT（复用或者自主）
 * @param { Object } chainsFlag 是否复用
 * @param { Object } huifuId 商户号
 * @param { Object } payWay 交易类型
 * @param { Object } productId 产品号
 * @param { Object } sysId 系统 ID
 * @return { Promise }
 */
export function switchAtChainsRelation(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFFCUSTMNG_SER_API + '/merchant/switchAtChainsRelation',
    method: 'post',
    data,
  });
}

/**
 * 密码重置(用户名/手机号/商户号)
 * @param { Object } data
 * @returns  Promise
 */
export function commonResetPwdAndSendSMS(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_UAP_PRE + '/user/commonResetPwdAndSendSMS',
    method: 'post',
    data,
  });
}

/**
 * 商户AT入驻信息修改
 * @param {*} data
 * @returns Promise
 */
export function modifyBusinessReg(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/merchant/modifyBusinessReg',
    method: 'post',
    data,
  });
}

/**
 * AT入驻列表查询

 * @param {*} data
 * @returns Promise
 */
export function enterInfs(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/atu/enterInfs',
    method: 'post',
    data,
  });
}

//查询省市区是否为退去地区-钱包
export function queryExpandableBusiInfos(data) {
  return request({
    url: PRE_CONFIG.SSPCC_PRE + '/comm/queryExpandableBusiInfos',
    method: 'post',
    data,
  });
}

/**
 * atu子商户查询
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function bankMerCodeList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/bankMerCode/list',
    method: 'post',
    data,
  });
}

/**
 * atu子商户查询
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function querySubMerInfoList(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/querySubMerInfoList',
    method: 'post',
    data,
  });
}

/**
 * atu子商户导出
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function bankMerCodeDownload(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/bankMerCode/download',
    method: 'post',
    data,
  });
}

/**
 * atu二维码导出 new
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function downloadQrCode(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/downloadQrCode',
    method: 'post',
    data,
  });
}

/**
 * atu子商户导出 new
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function downloadSubMerInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/downloadSubMerInfo',
    method: 'post',
    data,
  });
}

/**
 * 获取默认子商户号 new
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function queryDefaultAtRegInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/queryDefaultAtRegInfo',
    method: 'post',
    data,
  });
}

/**
 * 微信配置全量 new
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function businessRegConfAll(data) {
  return request({
    url: PRE_CONFIG.SSPC_PRE + '/businessRegConfAll',
    method: 'post',
    data,
  });
}

/**
 * 查询at实名信息 new
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function queryRealNameInfo(data) {
  return request({
    url: PRE_CONFIG.OPPS_BFF_PRE + '/atu/queryRealNameInfo',
    method: 'post',
    data,
  });
}

/**
 * 后补单查询
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function disposalLogList(data) {
  return request({
    url: PRE_CONFIG.SSP_SUPPORT_API + '/fils/disposalLogList',
    method: 'post',
    data,
  });
}

/**
 * 后补单查询导出
 * @description:
 * @param {*} data 请求参数
 * @return {*} promise
 */
export function disposalLogListDownload(data) {
  return request({
    url: PRE_CONFIG.SSP_SUPPORT_API + '/fils/download',
    method: 'post',
    data,
  });
}
