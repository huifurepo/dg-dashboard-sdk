import EnumFactory from './enum-factory.js';

/**
 * 基本信息页面枚举值map
 */

// 商户身份
export const CUST_MAP = {
  1: '企业商户',
  2: '小微商户',
};
// 身份证类型
export const IDENTITY_MAP = {
  '00': '身份证',
  '01': '护照',
  '02': '军官证',
  '03': '士兵证',
  '04': '回乡证',
  '05': '户口本',
  '06': '外国护照',
  '07': '其他',
  '08': '暂住证',
  '09': '警官证',
  '10': '文职干部证',
  '11': '港澳同胞回乡证',
  '12': '营业执照',
  '13': '外国人居留证',
  '14': '台胞证',
  '15': '港澳台居住证',
};

// 受益方式
export const BENEFIT_MODE = [
  { label: '直接或间接控股25%（含）以上', value: 'A01' },
  { label: '通过人事、财务等其他方式对公司进行控制', value: 'A02' },
  { label: '高级管理人员', value: 'A03' },
  { label: '法人或公司负责人', value: 'A04' },
  { label: '其他', value: 'A05' },
];

// 营业执照类型
export const LICENSE_MAP = {
  1: '营业执照多证合一',
  2: '营业执照',
  3: '事业单位法人证书',
  4: '业主委员会备案证明',
  5: '社会团体法人登记证书',
  6: '民办非企业单位登记证书',
  7: '基金会法人登记证书',
  8: '宗教活动场所登记证',
  9: '其他证书/批文/证明',
  10: '执业许可证/执业证',
  11: '基层群众性自治组织特别法人统一社会信用代码证',
  12: '农村集体经济组织登记证',
  NATIONAL_LEGAL: '营业执照',
  NATIONAL_LEGAL_MERGE: '营业执照(多证合一)',
  INST_RGST_CTF: '事业单位法人证书',
  OWNERS_COMMITTEE: '业主委员会备案证明',
  CERTIFICATE_TYPE_0001: '社会团体法人登记证书',
  CERTIFICATE_TYPE_0002: '民办非企业单位登记证书',
  CERTIFICATE_TYPE_0003: '基金会法人登记证书',
  CERTIFICATE_TYPE_0004: '宗教活动场所登记证',
  CERTIFICATE_TYPE_0005: '其他证书/批文/证明',
  CERTIFICATE_TYPE_0006: '执业许可证/执业证',
  CERTIFICATE_TYPE_0007: '基层群众性自治组织特别法人统一社会信用代码证',
  CERTIFICATE_TYPE_0008: '农村集体经济组织登记证',
};
// 公司类型
export const ENT_TYPE_MAP = {
  1: '政府机构',
  2: '国营企业',
  3: '私营企业',
  4: '外资企业',
  5: '个体工商户',
  6: '其他组织',
  7: '事业单位',
  8: '集体经济',
  9: '业主委员会',
};
// 公司类型-准入变更
export const ENT_TYPE_ENTER_MAP = {
  1: '政府机构',
  2: '国营企业',
  3: '私营企业',
  4: '外资企业',
  5: '个体工商户',
  6: '其他组织',
  7: '事业单位',
  9: '业主委员会',
};

// 协议类型
export const AGREEMENT_MAP = {
  0: '电子协议',
  1: '纸质协议',
  2: '后补协议',
  3: '挂网协议',
  4: '客户承诺书',
};

// 协议类型
export const AGREEMENT_SIGN_TYPE_MAP = {
  0: '法人',
  1: '经办人',
  2: '结算人',
};

// 协议使用场景
export const AGREEMENT_ORDER_MAP = {
  C01: '渠道商准入',
  C02: '渠道商基本信息变更',
  C03: '渠道商业务权限变更',
  M01: '商户准入',
  M02: '商户基本信息变更',
  M03: '商户业务权限变更',
  M04: '商户分账开通及变更',
};

// 性别类型
export const SEX_MAP = {
  1: '男',
  2: '女',
  3: '未知',
};

// 职业类型
export const JOB_MAP = {
  '1A': '各类专业,技术人员',
  '1B': '国家机关,党群组织,企事业单位的负责人',
  '1C': '办事人员和有关人员',
  '1D': '商业工作人员',
  '1E': '服务性工作人员',
  '1F': '农林牧渔劳动者',
  '1G': '生产工作,运输工作和部分体力劳动者',
  '1H': '不便分类的其他劳动者',
};

// 管理员类型
export const MANAGER_TYPE_MAP = {
  1: '法人',
  2: '联系人',
};

// 商户身份
export const MERCHANT_IDENTITY = new EnumFactory({
  C: '渠道商',
  M1: '总部商户',
  M2: '下级商户',
  M: '普通商户',
  0: '门店商户',
  1: '商户',
  2: '平台商户',
});

// 商户控台商户层级
export const MERCHANT_LEVEL = new EnumFactory({
  0: '门店',
  1: '商户',
  2: '平台商户',
  L0: '总部',
  L1: '一级',
  L2: '二级',
  L3: '三级',
  L4: '四级',
  LX: '普通商户',
});

// 商户控台商户层级（列表显示专用，普通商户显示为-）
// src\views\spin-merchant\merchant-switch\list.vue
export const MERCHANT_LEVEL_FOR_LIST = new EnumFactory({
  0: '门店',
  1: '商户',
  2: '平台商户',
  L0: '总部',
  L1: '一级',
  L2: '二级',
  L3: '三级',
  L4: '四级',
  LX: '-',
});

// 商户控台商户层级
export const MERCHANT_LEVEL_DETAIL = new EnumFactory({
  1: '一级',
  2: '二级',
  3: '三级',
  L0: '总部',
  L1: '一级',
  L2: '二级',
  L3: '三级',
  L4: '四级',
  LX: '普通商户',
});
// 服务商控台商户层级
export const MERCHANT_LEVEL_LIST = new EnumFactory({
  0: '门店',
  1: '商户',
  2: '平台商户',
  L0: '总部',
  L1: '一级',
  L2: '二级',
  L3: '三级',
  L4: '四级',
  LX: '普通商户',
});

// 商户验证信息verificationMode
export const VERIFICATION_MODE = new EnumFactory({
  0: '法人验证',
  1: '授权认证',
  2: '无需验证',
});

// 商户验证信息verificationMode
export const CUST_TYPE_MODE = new EnumFactory({
  1: '企业商户',
  2: '小微商户',
});

// 商户验证信息verificationMode
export const CHANNEL_LEVEL_MODE = new EnumFactory({
  1: '顶级渠道商',
  2: '一级代理商',
  3: '二级代理商',
});

// 商户验证信息verificationMode
export const MERCHANTL_STATUS_MODE = new EnumFactory({
  4: '正常',
  5: '冻结出金',
  6: '关闭',
  7: '冻结入金',
});

// 商户验证信息verificationMode
export const UTAB_STATUS_MODE = new EnumFactory({
  S: '开通成功',
  F: '开通失败',
  P: '处理中',
  I: '未开通',
});
// 协议类型
export const AGREEMENT_MAP_MODE = new EnumFactory({
  0: '电子协议',
  1: '纸质协议',
  2: '后补协议',
  3: '挂网协议',
  4: '客户承诺书',
});
// 协议类型
export const AFTER_AUDIT_STATUS_MODE = new EnumFactory({
  0: '待审核',
  1: '已完成',
  2: '已拒绝',
});

// 协议类型
export const FILS_STATUS_MODE = new EnumFactory({
  '01': '待后补',
  '02': '已过期',
  '03': '已后补',
  '04': '无需后补',
});

// 公司类型-准入变更
export const ENT_TYPE_ENTER_MODE = new EnumFactory({
  1: '政府机构',
  2: '国营企业',
  3: '私营企业',
  4: '外资企业',
  5: '个体工商户',
  6: '其他组织',
  7: '事业单位',
  9: '业主委员会',
});

// 协议类型
export const AT_AUTH_STATUS_MODE = new EnumFactory({
  2: '全部已认证',
  3: '支付宝未认证',
  4: '微信未认证',
});

// 模板类型
export const TEMPLATE_TYPE_MODE = new EnumFactory({
  0: '通用',
  1: '自建',
});

// 通道类型
export const CHANNEL_TYPE_MODE = new EnumFactory({
  W: '微信',
  A: '支付宝',
  U: '银联',
  W_U: '微信',
  U_U: '银联',
  A_U: '支付宝-银联通道',
  A_N: '支付宝-网联通道',
  U_015: '银联',
  U_000: '银联',
  U_HF000: '银联',
  U_1308: '银联-聚分期',
  U_0136: '银联-线上收银台',
  U_1701: '银联-电子回单',
});

// 费率类型
export const FEE_TYPE_MODE = new EnumFactory({
  '01': '标准费率线上',
  '02': '标准费率线下',
  '03': '非盈利费率',
  '04': '缴费费率',
  '05': '保险费率',
  '06': '行业活动费率',
  '07': '高校活动费率',
  '08': 'K12中小幼费率',
  '09': '非在线教培',
});

// 默认通道标记
export const DEFAULT_CHANNEL_MODE = new EnumFactory({
  1: '是',
  0: '否',
});

// 默认通道标记
export const REAL_AUTH_STATUS_MODE = new EnumFactory({
  0: '未授权',
  1: '已授权',
});

// 实名申请状态
export const REAL_APPLY_STATUS_MODE = new EnumFactory({
  AUDITING: '审核中',
  CONTACT_CONFIRM: '待联系人确认',
  LEGAL_CONFIRM: '待法人确认',
  AUDIT_PASS: '审核通过',
  AUDIT_REJECT: '审核失败',
  AUDIT_FREEZE: '已冻结',
  CANCELED: '已撤回',
  UN_SUBMIT_APPLICATION: '待申请',
  NOT_APPLY: '未申请',
  APPLYMENT_STATE_EDITTING: '编辑中',
  APPLYMENT_STATE_WAITTING_FOR_AUDIT: '审核中',
  APPLYMENT_STATE_WAITTING_FOR_CONFIRM_CONTACT: '待确认联系信息',
  APPLYMENT_STATE_REJECTED: '审核驳回',
  APPLYMENT_STATE_WAITTING_FOR_CONFIRM_LEGALPERSON: '待账户验证',
  APPLYMENT_STATE_FREEZED: '已冻结',
  APPLYMENT_STATE_NOAPPLY: '未申请',
  APPLYMENT_STATE_PASSED: '审核通过',
  APPLYMENT_STATE_CANCELED: '已作废',
  AUTHORIZE_STATE_AUTHORIZED: '授权成功',
  AUTHORIZE_STATE_UNAUTHORIZED: '未授权',
  WAIT_FOR_UPLOAD_DATA: '等待上送资料',
  UPLOAD_DATA_FAIL: '上送资料失败',
  APPLYMENT_STATE_OPENACCOUNT: '已开户—表示该主体已经在微信完成过实名认证',
  CLOSED: '已销户',
  AUTHORIZED: '已授权',
  UNAUTHORIZED: '未授权',
});

// 默认通道标记
export const ORDER_SOURCE_MODE = new EnumFactory({
  0: '控台',
  1: '接口',
  2: '小程序',
  3: '斗拱管家APP',
  4: '斗拱销售APP',
  5: '斗拱商户APP',
  6: '斗拱运营控台',
  7: '斗拱服务商控台',
  8: '斗拱商户控台',
  9: 'SAAS',
  a: 'H5',
  b: '慧美云',
  c: '智慧管家',
});

// 商户角色
export const MERCHANT_ROLE_TYPE = new EnumFactory({
  '04': '落地公司（自有）',
  '05': '落地公司（合作）',
  '06': '用工企业',
});
