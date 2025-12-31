// 正则，匹配金额在0.00~999999999.99之间，带负数
export const MONEHASOREGM = /^(-?)([1-9]\d{0,9}|0)([.]?|(\.\d{1,2})?)$/;

// 正则，匹配金额在0.00~999999999.99之间
export const MONEHASOREG = /^([1-9]\d{0,9}|0)([.]?|(\.\d{1,2})?)$/;

// 正则，匹配金额在大于0~999999999.99之间
export const MONEYREG = /^([1-9]\d{0,9})([.]?|(\.\d{1,2})?)$/;

// 正则，匹配金额在大于0~999999999.99999999之间
export const MONEY8REG = /^([1-9]\d{0,9}|0)([.]?|(\.\d{1,6})?)$/;

// 正则，匹配金额在大于0~999999999.99999999之间
export const MONEY8REG_2 = /^([1-9]\d{0,9}|0)([.]?|(\.\d{1,8})?)$/;

// 正则，匹配金额在大于0~999999999.999999之间
export const MONEY6REG = /^([1-9]\d{0,9}|0)([.]?|(\.\d{1,6})?)$/;

// 正则，匹配金额在大于0~999999999.9999999之间
export const MONEY7REG = /^([1-9]\d{0,9}|0)([.]?|(\.\d{1,7})?)$/;

// 纳税人识别号
export const TAXREG = /^[0-9A-Z]{15,18}$/;

// 银行卡号
export const BANKREG = /^([1-9]{1})(\d{15}|\d{18})$/;

// 手机
export const PHONREG = /^1[3|4|5|7|8|9][0-9]\d{8}$/;

// 座机
export const TELREG = /^0\d{2,3}-?\d{7,8}$/;

// 单据管理上传状态
export const UPSTATUS = {
  0: '待确认',
  1: '暂存',
  2: '处理中',
  3: '成功',
  4: '失败',
};

//是否纸质发票
export const ISPAPER = {
  Y: '纸质发票',
  N: '电子发票',
};

//发票类型
export const FPTYPE = {
  '01': '增值税专用发票',
  '02': '普通发票',
};

//退回原因
export const REDREASON = {
  '01': '销货全部退回',
  '02': '销货部分退回',
  '03': '开票有误',
  '04': '应税服务中止',
  '05': '销售折让',
};

//确认状态
export const CONFIRMSTATUS = {
  '01': '无需确认',
  '02': '销方录入待购方确认',
  '03': '购方录入待销方确认',
  '04': '购销双方已确认',
  '05': '作废（销方录入购方否认）',
  '06': '作废（购方录入销方否认）',
  '07': '作废（超72小时未确认）',
};

//发票类型枚举
export const FPTYPES = [
  {
    value: '01',
    label: '增值税专用发票',
  },
  {
    value: '02',
    label: '普通发票',
  },
  // {
  //   value: '03',
  //   label: '机动车销售统一发票',
  // },
  // {
  //   value: '04',
  //   label: '二手车销售统一发票',
  // },
  // {
  //   value: '05',
  //   label: '增值税普通发票（卷式）',
  // },
  // {
  //   value: '06',
  //   label: '增值税普通发票（通行费）',
  // },
];

//发票状态
export const FPSTATUS = {
  0: '正数票',
  1: '负数票',
  2: '空白作废发票',
  3: '正数作废发票',
  4: '负数作废发票',
};

//开票来源
export const SOURCE = {
  1: '发票中心',
  2: '运营控台',
  3: '小程序',
  4: '接口',
};

//下载状态
export const DOWNRESULT = [
  {
    value: '',
    label: '请选择',
  },
  {
    value: '0',
    label: '处理中',
  },
  {
    value: '1',
    label: '成功',
  },
  {
    value: '2',
    label: '不存在符合条件的发票',
  },
  {
    value: '3',
    label: '失败',
  },
];

//发票平台类型
export const FP_PLATFORM_TYPE = [
  { label: '请选择', value: '' },
  { label: '全电票', value: '00' },
  { label: '税控票', value: '01' },
];

//发票票种-全电票
export const FP_TYPES_E = [
  { label: '请选择', value: '' },
  { label: '增值税专用发票', value: '01' },
  { label: '普通发票', value: '02' },
];

//发票票种-税控票
export const FP_TYPES_N = [
  { label: '请选择', value: '' },
  { label: '增值税专用发票', value: '01' },
  { label: '普通发票', value: '02' },
  {
    label: '增值税普通发票(卷式)',
    value: '05',
  },
  {
    label: '增值税普通发票(通行费)',
    value: '06',
  },
];

//税号标识
export const TAX_TYPES = [
  { label: '请选择', value: '' },
  { label: '进项票', value: '1' },
  { label: '销项票', value: '2' },
];

//是否纸质发票-全电票
export const IS_PAPER_TYPES_E = [{ label: '电子发票', value: 'N' }];

//是否纸质发票-税控票
export const IS_PAPER_TYPES_N = [
  { label: '请选择', value: '' },
  { label: '电子发票', value: 'N' },
  { label: '纸质发票', value: 'Y' },
];

//下载类型
export const DOWNLOAD_TYPE = [
  { label: '请选择', value: '' },
  { label: '批量下载', value: '1' },
  { label: '增量下载', value: '2' },
];

//申请结果
export const APPLY_RESULT_TYPE = [
  { label: '请选择', value: '' },
  { label: '处理中', value: '0' },
  { label: '申请成功', value: '1' },
  { label: '申请失败', value: '2' },
];

//下载结果
export const DOWNLOAD_RESULT_TYPE = [
  { label: '请选择', value: '' },
  { label: '处理中', value: '0' },
  { label: '下载成功', value: '1' },
  { label: '下载失败', value: '2' },
];

//发票票票种复选框列表
export const FP_TYPE_CHECKBOX_LIST = [
  { label: '全电票增值税专用电票', value: '0' },
  { label: '全电票普通电票', value: '1' },
  { label: '税控增值税专用电票', value: '2' },
  { label: '税控普通电票', value: '3' },
  { label: '税控增值税普通电票（卷式）', value: '4' },
  { label: '税控增值税普通电票（通行费）', value: '5' },
  { label: '税控增值税专用纸票', value: '6' },
  { label: '税控普通纸票', value: '7' },
  { label: '税控增值税普通纸票（卷式）', value: '8' },
  { label: '税控增值税普通纸票（通行费）', value: '9' },
];

// 勾选状态 Y:勾选 N:未勾选
export const TICKFLAG = {
  Y: '勾选 ',
  N: '未勾选',
};

// 发票列表查询状态
export const STATUS = {
  0: '待确认',
  1: '暂存',
  2: '处理中',
  3: '成功',
  4: '失败',
  // '5': '删除',
  6: '已红冲',
  7: '已退单',
  8: '已撤销',
};

// 发票列表已确认查询状态
export const COMSTATUS = {
  1: '暂存',
  2: '处理中',
  3: '成功',
  4: '失败',
  6: '已红冲',
  7: '已退单',
  8: '已撤销',
};

//发票类型
export const FPTYPETYPE = {
  '01': '专用发票',
  '02': '普通发票',
};

//批量下载状态
export const BATCHIMPORTSTATUS = {
  0: '处理中',
  1: '处理成功',
  2: '处理失败',
};

//系统号
export const SYSTEMID = process.env.VUE_APP_SYSTEM_ID;

//产品号
export const PRODUCTID = process.env.VUE_APP_PRODUCT_ID;

// 服务商控台欢迎页
export const PARTNERS_WELCOME_ROUTER = '/partners/welcome';
// 商户控台欢迎页
export const CUSTOMERS_WELCOME_ROUTER = '/customers/welcome';
