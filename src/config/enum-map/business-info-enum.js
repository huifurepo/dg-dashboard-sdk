/**
 * 商户电子账户枚举
 */
import EnumFactory from './enum-factory';
// 国际外卡组织标识
export const HK_FEE_CATEGORY_CODE = {
  '001': 'Visa',
  '002': 'Mastercard',
  '003': 'AMEX("American Express")',
  '004': 'Discover',
  '007': 'JCB',
};

// 收款方配置模式
export const SETTLE_MER_TYPE_MAP = new EnumFactory({
  1: '单商户',
  2: '连锁商户',
  3: '滴灌通',
});
// 结算出款方式
export const SETTLE_MODE_MAP = new EnumFactory({
  1: '定时自动出款',
  2: '业务指令出款',
});
/**
 * 业务信息页面枚举值map
 */

// 开关标识
export const YES_STATUS_MAP = {
  Y: '是',
  N: '否',
  1: '是',
  0: '否',
};

// 账户类型
export const SPIN_ACCT_MAP = {
  '01': '基本户',
  '02': '现金户',
  '03': '延迟户',
  '07': '锡商户',
};

// 结算账户类型
export const SETTLE_ACCT_MAP = {
  0: '对公',
  1: '对私法人',
  2: '对私非法人',
};

// 支付账户标记
export const PAY_ACCT_MAP = {
  '01': '支付账户',
  '02': '非支付账户',
};

// 开关标识
export const OPEN_STATUS_MAP = {
  Y: '开通',
  N: '关闭',
  1: '开通',
  0: '关闭',
  HP: '审核中',
};

// 允许标识
export const ALLOW_STATUS_MAP = {
  Y: '允许',
  N: '不允许',
  1: '允许',
  0: '不允许',
};

// 开通标识
export const OPEND_STATUS_MAP = {
  Y: '开通',
  N: '未开通',
  1: '开通',
  0: '未开通',
};

// 开关标识
export const OPEN_STATUS_NUMBER_MAP = {
  1: '开通',
  0: '关闭',
};

// 开关标识 AT直连
export const OPEN_STATUS_ZL_MAP = {
  Y: '已开通',
  N: '审核拒绝',
  P: '审核中',
  C: '待签约',
  F: '系统处理失败',
};

// 资金模式
export const BUSINESS_MODEL_MAP = {
  rechargeMode: '充值模式',
  acquiringMode: '收单模式',
};
// 开关标识 AT直连
export const OPEN_STATUS_DIRECT_MAP = {
  Y: '已开通',
  N: '审核拒绝',
  P: '审核中',
  C: '待签约',
  F: '系统处理失败',
  I: '待处理',
  HP: '审核中',
};

// 开关标识
export const OPEN_STATUS_FIVE_MAP = {
  Y: '开通',
  N: '关闭',
  P: '开通中',
  S: '成功',
  F: '开通失败',
  I: '开通中',
};

// 手续费收取方式
export const FEE_CHARGE_MAP = {
  1: '实收',
  2: '后收',
};

// 手续费外扣标记
export const OUT_FEE_MAP = {
  1: '外扣',
  2: '内扣',
};

// 内扣外扣标记 外扣
export const CHARGEMODE_1 = {
  10: '指定方承担',
  11: '出款方承担',
  12: '接口指定承担方',
};
// 内扣外扣标记 内扣
export const CHARGEMODE_2 = {
  '01': '默认规则',
  '02': '收款方分摊',
  '03': '接口指定承担方',
};

// 入账来源枚举
// 01:抖音02:美团03:快手04:拼多多05:小红书06:支付宝07:微信08:京东09:饿了么 多个逗号分隔 示
export const ACCT_SOURCE_MAP = {
  '01': '抖音',
  '02': '美团',
  '03': '快手',
  '04': '拼多多',
  '05': '小红书',
  '06': '淘宝天猫飞猪',
  '07': '微信视频号',
  '08': '京东',
  '09': '饿了么',
  10: '拼多多',
  11: '得物',
  12: '唯品会',
  13: '携程',
  14: '支付宝直连',
  15: '微信直连',
  16: '滴滴加油',
  17: '团油',
  18: '通联',
  19: '易宝',
  20: '百度',
};
// 微信费率类型
export const WECHAT_FEE_MAP = {
  '01': '标准费率线上',
  '02': '标准费率线下',
  '03': '非盈利费率',
  '04': '缴费费率',
  '05': '保险费率',
  '06': '行业活动费率',
  '07': '校园餐饮费率',
  '08': '中小幼费率',
};

// 微信行业类型
export const WECHAT_INDUSTRY_FEE_MAP = {
  '01': '线上',
  '02': '线下',
  '03': '非盈利',
  '04': '缴费',
  '05': '保险',
  '08': '中小幼',
  10: '游戏',
};

// 实名认证申请单状态
export const REALME_STATE_MAP = {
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
};

// 余额支付模式
export const BALANCE_MODEL_MAP = {
  1: '纯线下场景',
  2: '入驻商户货款（周期性结算）',
  3: '营销补贴（周期性结算）',
  4: '推广方（渠道/代理/个人）的服务佣金/抽成',
  5: '红包发放',
  6: '钱包功能',
  7: '其他模式',
};

// 调账标识申请类型
export const ADJUST_APPLY_MAP = {
  '01': '四要素（金额、户名、银行卡号、缴费易账户号）',
  '02': '二要素（18位入账标识、金额）',
  '03': '三要素（18位入账标识、金额、付款人姓名）',
  '04': '新二要素（12位入账标识、金额）',
  '05': '新三要素（12位入账标识、金额、付款人姓名）',
};

// 分账规则来源
export const RULE_ORIGIN_MAP = {
  '01': '接口动态规则',
  '02': '控台固定规则',
};

// 分账模式
export const SCENE_MAP = {
  '00': '其他',
  '01': '医美医院分账',
  A1: '教培机构分账',
  A2: '公办/民办学校分账',
  A3: '医美渠道独立收款分账',
  A4: '线上供应商货款',
  A5: '线上推广方（渠道/代理/个人）的服务佣金/抽成',
  A6: '企业商户-纯线下-其他',
  A7: '入驻商户货款',
  A8: '线下供应商货款',
  A9: '线下推广方（渠道/代理/个人）的服务佣金/抽成',
  A10: '个人与合作方分账',
};

// 文件
export const FILE_MAP = {
  F08: '开户许可证',
  F12: '对公账户材料',
  F13: '银行卡正面',
  F14: '银行卡反面',
  F55: '持卡人身份证人像面',
  F56: '持卡人身份证国徽面',
  F103: '持卡人身份证人像面',
  F104: '持卡人身份证国徽面',
  F100: '持卡人护照人像面',
  F101: '持卡人台胞证/回乡证',
  F102: '持卡人其它证件照片',
  F513: '持卡人外国人居留证',
  F514: '持卡人港澳台居住证',
};
// 多方分账材料枚举
export const SPLIT_MATERIALS_MAP = {
  // 企业
  enterpriseOffline: {
    A1: {
      value: 'A1',
      label: '线下教培机构分账',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '教育机构和被分账方签订的真实有效的合作协议	',
          prop: 'attachmentF458',
          type: 'doc',
          exempt: 'F458',
        },
      ],
    },
    A2: {
      value: 'A2',
      label: '公办/民办学校分账',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '分账方与被分账方之间的协议或明确了合作关系及学校代收款和分账比例的双方盖章承诺函	',
          prop: 'attachmentF459',
          type: 'doc',
          exempt: 'F459',
        },
      ],
    },
    A3: {
      value: 'A3',
      label: '医美渠道独立收款分账',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '医美渠道与被分账方合作协议	',
          prop: 'attachmentF461',
          type: 'doc',
          exempt: 'F461',
        },
        {
          label: '销售实地走访照片',
          prop: 'attachmentF462',
          type: 'img',
          exempt: 'F462',
        },
        {
          label: '渠道与医院分开收款的收据凭证/发票',
          prop: 'attachmentF463',
          type: 'doc',
          exempt: 'F463',
        },
        {
          label: '医院和渠道之间的合作协议 或者 医院授权有股权关系的渠道进行收款的说明函',
          prop: 'attachmentF464',
          type: 'doc',
          exempt: 'F464',
        },
      ],
    },
    '011': {
      value: '01',
      label: '医美医院分账(50%)以上',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '医美医院和被分账方签订的真实有效的合作协议		',
          prop: 'attachmentF465',
          type: 'doc',
          exempt: 'F465',
        },
        {
          label: '若分账对象为医生的，提供医生的医师执业证书		',
          prop: 'attachmentF466',
          type: 'doc',
          exempt: 'F466',
        },
      ],
    },
    '012': {
      value: '01',
      label: '医美医院分账(20%-50%)以内',
      fileList: [
        {
          label: '医疗许可证',
          prop: 'attachmentF467',
          type: 'doc',
          exempt: 'F467',
        },
      ],
    },
    A4: {
      value: 'A4',
      label: '线上供应商货款',
      fileList: [
        {
          label: '供应商协议		',
          prop: 'attachmentF468',
          type: 'doc',
          exempt: 'F468',
        },
      ],
    },
    A5: {
      value: 'A5',
      label: '推广方（渠道/代理/个人）的服务佣金/抽成',
      fileList: [
        {
          label: '服务佣金相关协议		',
          prop: 'attachmentF469',
          type: 'doc',
          exempt: 'F469',
        },
      ],
    },
    '00': {
      value: '00',
      label: '其他',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '与分账方的相关合作协议		',
          prop: 'attachmentF460',
          type: 'doc',
          exempt: 'F460',
        },
      ],
    },
    '02': {
      value: '02',
      label: '线上/其他',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '与分账方的相关合作协议		',
          prop: 'attachmentF460',
          type: 'doc',
          exempt: 'F460',
        },
      ],
    },
    A7: {
      value: 'A7',
      label: '入驻商户货款',
      fileList: [
        {
          label: '入驻合作协议',
          prop: 'attachmentF470',
          type: 'doc',
          exempt: 'F470',
        },
      ],
    },
    A8: {
      value: 'A8',
      label: '线下供应商货款',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '供应商协议		',
          prop: 'attachmentF468',
          type: 'doc',
          exempt: 'F468',
        },
      ],
    },
    A9: {
      value: 'A9',
      label: '线下推广方（渠道/代理/个人）的服务佣金/抽成',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '服务佣金相关协议		',
          prop: 'attachmentF469',
          type: 'doc',
          exempt: 'F469',
        },
      ],
    },
  },
  // 个人
  indOnOffline: {
    A5: {
      value: 'A5',
      label: '推广方（渠道/代理/个人）的服务佣金/抽成',
      fileList: [
        {
          label: '服务佣金相关协议		',
          prop: 'attachmentF469',
          type: 'doc',
          exempt: 'F469',
        },
      ],
    },
    '00': {
      value: '00',
      label: '其他',
      fileList: [
        {
          label: '与分账方的相关合作协议',
          prop: 'attachmentF460',
          type: 'doc',
          exempt: 'F460',
        },
      ],
    },
    A10: {
      value: 'A10',
      label: '个人与合作方分账',
      fileList: [
        {
          label: '分账双方合作项目照片',
          prop: 'attachmentF454',
          type: 'img',
          exempt: 'F454',
        },
        {
          label: '被分账方营业执照',
          prop: 'attachmentF455',
          type: 'img',
          exempt: 'F455',
        },
        {
          label: '被分账方身份证明文件',
          prop: 'attachmentF456',
          type: 'doc',
          exempt: 'F456',
        },
        {
          label: '被分账方经营场所照片',
          prop: 'attachmentF457',
          type: 'img',
          exempt: 'F457',
        },
        {
          label: '与分账方的相关合作协议',
          prop: 'attachmentF460',
          type: 'doc',
          exempt: 'F460',
        },
      ],
    },
  },
};

// 余额支付出入金规则 身份
export const TRANS_IN_OUT_MAP = {
  6: '渠道商',
  1: '商户',
  2: '用户',
  13: '企业',
  23: '个人',
};

// 余额支付上传材料枚举
export const BALANCE_MATERIALS_MAP = {
  onOffLine: {
    2: {
      value: '2',
      label: '入驻商户货款（周期性结算）',
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
        {
          label: '入驻合作协议',
          prop: 'regCooperationAgreementF449',
          type: 'doc',
          exempt: 'F449',
        },
      ],
    },
    3: {
      value: '3',
      label: '营销补贴（周期性结算）',
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
        {
          label: '营销补贴相关说明及协议',
          prop: 'marketingAgreementF450',
          type: 'doc',
          exempt: 'F450',
        },
      ],
    },
    4: {
      value: '4',
      label: '推广方（渠道/代理/个人）的服务佣金/抽成',
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
        {
          label: '服务佣金相关说明及协议',
          prop: 'serveAgreementF451',
          type: 'doc',
          exempt: 'F451',
        },
      ],
    },
    5: {
      value: '5',
      label: '红包发放',
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
        {
          label: '红包模式对应的说明及协议',
          prop: 'awardAgreementF452',
          type: 'doc',
          exempt: 'F452',
        },
      ],
    },
    6: {
      value: '6',
      label: '钱包功能',
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
      ],
    },
    7: {
      value: '7',
      label: '其他模式',
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
        {
          label: '其他交易双方合作协议',
          prop: 'otherCooperationAgreementF453',
          type: 'doc',
          exempt: 'F453',
        },
      ],
    },
  },
  offLine: {
    value: '1',
    label: '其他模式',
    1: {
      fileList: [
        {
          label: '交易双方历史合作项目流水证明',
          prop: 'cooperationFlowF447',
          type: 'doc',
          exempt: 'F447',
        },
        {
          label: '入驻合作协议',
          prop: 'transCooperationAgreementF448',
          type: 'doc',
          exempt: 'F448',
        },
      ],
    },
  },
};

// 多方分账分账模式（企业）
export const ENT_SPLIT_SCENE_LIST = [
  { label: '教培机构分账', value: 'A1' },
  { label: '公办/民办学校分账', value: 'A2' },
  { label: '医美渠道独立收款分账', value: 'A3' },
  { label: '医美医院分账', value: '01' },
  { label: '线上供应商货款', value: 'A4' },
  { label: '线上推广方（渠道/代理/个人）的服务佣金/抽成', value: 'A5' },
  { label: '入驻商户货款', value: 'A7' },
  { label: '线下供应商货款', value: 'A8' },
  { label: '线下推广方（渠道/代理/个人）的服务佣金/抽成', value: 'A9' },
  { label: '其他', value: '00' },
];
// 多方分账分账模式（个人）
export const INV_SPLIT_SCENE_LIST = [
  { label: '线上推广方（渠道/代理/个人）的服务佣金/抽成', value: 'A5' },
  { label: '个人与合作方分账', value: 'A10' },
  { label: '其他', value: '00' },
];

// 其它材料枚举值
export const OTHER_MATERIALS_LIST = [
  {
    prop: 'otherRegBusiFile1',
    label: '其它进件材料1',
    defaultType: 'doc', // 默认展示类型
    acceptSuffix: '.doc,.docx,.xlsx,.zip,.pdf,.png,.jpg,.jpeg', // 支付的附件类型
    imgNeedCompress: false, // 图片类型是否开启压缩
    id: 'F531',
  },
  {
    prop: 'otherRegBusiFile2',
    label: '其它进件材料2',
    defaultType: 'doc', // 默认展示类型
    acceptSuffix: '.doc,.docx,.xlsx,.zip,.pdf,.png,.jpg,.jpeg', // 支付的附件类型
    imgNeedCompress: false, // 图片类型是否开启压缩
    id: 'F532',
  },
  {
    prop: 'otherRegBusiFile3',
    label: '其它进件材料3',
    defaultType: 'doc', // 默认展示类型
    acceptSuffix: '.doc,.docx,.xlsx,.zip,.pdf,.png,.jpg,.jpeg', // 支付的附件类型
    imgNeedCompress: false, // 图片类型是否开启压缩
    id: 'F533',
  },
];
