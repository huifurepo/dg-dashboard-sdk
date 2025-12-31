import URL_OSS from './config/url-oss';
import IDS from './config/ids';

/**
 * 服务调用前缀配置
 */
export const PRE_CONFIG = {
  SSPT_PRE: '/api/t',
  SSPCC_PRE: '/api/cc',
  SSPY_PRE: '/api/y',
  SSPC_PRE: '/api/c',
  OPPS_BFF_PRE: '/opps-bff-api',
  OPPS_BFF_UAP_PRE: '/bff/auth',
  OPPS_BFF_SER_PRE: '/opps-bffcustmng-ser',
  OPPS_BFFCUSTMNG_SER_API: '/opps-bffcustmng-ser',
  TOP_TRANS_API_PRE: '/top-trans-api',
  JHUO_REVENUE_PRE: '/jhuo-revenuebff-api',
  SETTLE_BFF_PRE: '/stl-settlebff-api',
  UD_GENERALBFF_API_PRE: '/ud-generalbff-api',
};

// sspc前缀
//政策中心-政策模版状态
export const policy_status_list_enums = [
  { key: 'Y', label: '生效' },
  { key: 'N', label: '禁用' },
];

//政策中心-政策分润 - 运算符
export const policy_profit_operator_list_enums = [
  { key: '(', label: '(' },
  { key: ')', label: ')' },
  { key: '+', label: '加' },
  { key: '-', label: '减' },
  { key: '*', label: '乘' },
  { key: '/', label: '除' },
];
//政策中心-政策分润 - 条件字段【for服务商】
export const policy_profit_condition_channel_list_enums = [
  { key: 'C01', label: '奖励系数' },
  { key: 'C02', label: '交易手续费系数' },
  { key: 'F03', label: '交易手续费' },
  { key: 'F02', label: '交易总金额' },
  { key: 'F08', label: '开户笔数' },
];
//政策中心-政策分润 - 条件字段【for商户】
export const policy_profit_condition_merchant_list_enums = [
  { key: 'C01', label: '奖励系数' },
  // {key: 'C02', label: '交易手续费系数'},
  // {key: 'F03', label: '交易手续费'},
  { key: 'F01', label: '交易金额' },
  // {key: 'F02', label: '交易总金额'},
];

//政策中心-筛选条件列表
export const policy_condition_type_list_enums = [
  { key: '01', label: '交易类型', type: 'trade_type' },
  { key: '02', label: '银行卡类型', type: 'card_type' },
  { key: '03', label: 'MCC号', type: 'mcc' },
  { key: '04', label: '商户号', type: 'huifu_id' },
  { key: '05', label: '交易金额', type: 'trade_amt' },
  { key: '06', label: '交易总金额', type: 'trade_sum_amt' },
  { key: '07', label: '手续费金额', type: 'fee_amt' },
  { key: '08', label: '手续费类型 ', type: 'fee_type' },
];
//分润结算状态
export const settle_stat_list_enums = [
  { key: '0', label: '未结算' },
  { key: '1', label: '已结算' },
];
//快递状态
export const express_stat_list_enums = [
  { key: '1', label: '待收货' },
  { key: '2', label: '已收货' },
];
//政策中心-所属通道道
export const policy_channel_id_list_enums = [
  { key: '9', label: '所有通道' },
  { key: '0', label: '' },
  { key: '1', label: '随行付' },
  { key: '2', label: '合利宝' },
];
//政策中心-政策类型名称
export const policy_type_name_enums = [
  { key: '1', label: '交易手续费分润' },
  // { key: '2', label: '结算手续费分润' },
  // { key: '3', label: '借记卡补贴' },
  // {key: '4', label: '微信类'},
  // {key: '5', label: '花呗类'},
  // { key: '8', label: '开户奖励模型' },
  // { key: '9', label: '交易量奖励模型' },
];

// eslint-disable-next-line @fone/func-annotation
export const huifenqi = {
  product_id: 'HUIFENQI',
};

// eslint-disable-next-line @fone/func-annotation
export const aliPayDirectPayment = {
  mer_model: [
    //经营模式
    { key: '1', label: '单店' },
    { key: '2', label: '连锁' },
  ],
  merchant_type: [
    //商家类型
    { key: '0', label: '个人商户' },
    { key: '1', label: '政府机构' },
    { key: '2', label: '国营企业' },
    { key: '3', label: '私营企业' },
    { key: '4', label: '外资企业' },
    { key: '5', label: '个体工商户' },
    { key: '7', label: '事业单位' },
    { key: '8', label: '民办非企业组织' },
    { key: '9', label: '社会团体' },
  ],

  cert_type: [
    //商户证件类型
    { key: '201', label: '营业执照' },
    { key: '2011', label: '营业执照(统一社会信用代码)' },
    { key: '204', label: '民办非企业登记证书' },
    { key: '206', label: '社会团体法人登记证书' },
    { key: '218', label: '事业单位法人证书' },
    { key: '219', label: '党政机关批准设立文件/行政执法主体资格证' },
    { key: '100', label: '个人商户身份证' },
  ],

  legal_cert_type: [
    //身份证类型
    { key: '100', label: '大陆身份证' },
    { key: '105', label: '港澳居民往来内地通行证' },
    { key: '106', label: '台湾同胞往来大陆通行证' },
    { key: '108', label: '外国人居留证' },
  ],

  contact_tag: [
    //商户联系人业务标识
    { key: '02', label: '异议处理接口人' },
    { key: '06', label: '商户关键联系人' },
    { key: '11', label: '数据反馈接口人' },
    { key: '08', label: '服务联动接口人' },
  ],

  contact_type: [
    //联系人类型
    { key: 'LEGAL_PERSON', label: '法人' },
    { key: 'CONTROLLER', label: '实际控制人' },
    { key: 'AGENT', label: '代理人' },
    { key: 'OTHER', label: '其他' },
  ],
  service: [
    //联系人类型
    { key: '1', label: '当面付' },
  ],
  card_type: [
    //账号使用类型
    { key: '0', label: '对公' },
    { key: '1', label: '对私' },
  ],

  card_flag: [
    //卡类型
    { key: 'D', label: '借记卡' },
    { key: 'C', label: '信用卡' },
  ],

  site_type: [
    //卡类型
    { key: '01', label: '网站' },
    { key: '02', label: 'APP' },
    { key: '03', label: '服务窗' },
    { key: '04', label: '公众号' },
    { key: '05', label: '其他' },
    { key: '06', label: '支付宝小程序' },
  ],

  tax_payer_qualification: [
    //纳税人资格种类
    { key: '01', label: '一般纳税人' },
    { key: '02', label: '小规模纳税人' },
  ],

  default_settle_type: [
    //结算类型
    { key: 'bankCard', label: '结算到银行卡' },
    { key: 'alipayAccount', label: '结算到支付宝账号' },
  ],
};

//微信活动费率类型列表
const wechat_activity_type_list_enums = [
  { code: 'W03', name: '非盈利' },
  { code: 'W04', name: '缴费' },
  { code: 'W05', name: '保险' },
  { code: 'W06', name: '微信活动' },
  { code: 'W07', name: '校园餐饮' },
  { code: 'W08', name: '中小幼' },
  { code: 'W09', name: '非在线教培' },
];
//支付宝活动费率类型列表
const alipay_activity_type_list_enums = [{ code: 'A06', name: '支付宝活动' }];

//总部管理 连锁性质列 表
const mer_type_list_enums = [
  { code: '0', name: '直营 ' },
  { code: '1', name: '加盟' },
];

//结算配置-结算批次号
const settle_batch_no_list_enums = [
  { key: '0', label: '00:00:00至23:59:59结算' },
  { key: '100', label: '01:00:00至00:59:59结算' },
  { key: '200', label: '02:00:00至01:59:59结算' },
  { key: '300', label: '03:00:00至次日02:59:59结算' },
  { key: '400', label: '04:00:00至次日03:59:59结算' },
  { key: '500', label: '05:00:00至次日04:59:59结算' },
  { key: '600', label: '06:00:00至次日05:59:59结算' },
  { key: '700', label: '07:00:00至次日06:59:59结算' },
  { key: '800', label: '08:00:00至次日07:59:59结算' },
  { key: '900', label: '09:00:00至次日08:59:59结算' },
  { key: '1000', label: '10:00:00至次日09:59:59结算' },
  { key: '1100', label: '11:00:00至次日10:59:59结算' },
  { key: '1200', label: '12:00:00至次日11:59:59结算' },
];

//webhook配置-模式类型列表
const webhook_mode_type_list_enums = [
  { key: '0', label: '测试' },
  { key: '1', label: '生产' },
];

//银联二维码类型
const unionpay_mchnt_type = [
  {
    value: '01',
    label: '小吃',
    children: [
      { value: '0101', label: '早餐' },
      { value: '0102', label: '烧烤' },
      { value: '0103', label: '大排档' },
      { value: '0104', label: '路边摊' },
      { value: '0199', label: '其他' },
    ],
  },
  {
    value: '02',
    label: '餐饮',
    children: [
      { value: '0201', label: '快餐' },
      { value: '0202', label: '火锅' },
      { value: '0203', label: '自助餐' },
      { value: '0204', label: '烤肉' },
      { value: '0205', label: '海鲜' },
      { value: '0299', label: '其他' },
    ],
  },
  {
    value: '03',
    label: '水果生鲜',
    children: [
      { value: '0301', label: '新鲜水果' },
      { value: '0302', label: '蔬菜蛋品' },
      { value: '0303', label: '肉类' },
      { value: '0304', label: '海鲜水产' },
      { value: '0305', label: '冷冻食品' },
      { value: '0399', label: '其他' },
    ],
  },
  {
    value: '04',
    label: '生活服务',
    children: [
      { value: '0401', label: '美容' },
      { value: '0402', label: '美发' },
      { value: '0403', label: '洗衣' },
      { value: '0404', label: '管道疏通' },
      { value: '0405', label: '维修' },
      { value: '0406', label: '汽车美容' },
      { value: '0407', label: '搬家' },
      { value: '0408', label: '回收' },
      { value: '0409', label: '文印图文' },
      { value: '0410', label: '照相馆' },
      { value: '0411', label: '书报摊' },
      { value: '0412', label: '家政' },
      { value: '0413', label: '物业' },
      { value: '0414', label: '快递' },
      { value: '0415', label: '彩票销售' },
      { value: '0416', label: '加油站' },
      { value: '0417', label: '停车场' },
      { value: '0418', label: '代驾' },
      { value: '0419', label: '旅馆' },
      { value: '0420', label: '保险' },
      { value: '0421', label: '便民缴费' },
      { value: '0422', label: '便民服务' },
      { value: '0423', label: '爱心服务' },
      { value: '0424', label: '宠物店' },
      { value: '0499', label: '其他' },
    ],
  },
  {
    value: '05',
    label: '饮品甜点',
    children: [
      { value: '0501', label: '奶茶' },
      { value: '0502', label: '咖啡' },
      { value: '0503', label: '面包甜点' },
      { value: '0504', label: '茶馆' },
      { value: '0505', label: '酒吧' },
      { value: '0599', label: '其他' },
    ],
  },
  {
    value: '06',
    label: '服饰鞋品',
    children: [
      { value: '0601', label: '衣服服饰' },
      { value: '0602', label: '鞋品' },
      { value: '0603', label: '饰品' },
      { value: '0604', label: '童装' },
      { value: '0605', label: '运动服饰' },
      { value: '0606', label: '服装鞋品定制' },
      { value: '0699', label: '其他' },
    ],
  },
  {
    value: '07',
    label: '休闲娱乐',
    children: [
      { value: '0701', label: 'KTV' },
      { value: '0702', label: '网吧' },
      { value: '0703', label: '洗浴中心' },
      { value: '0704', label: '电玩' },
      { value: '0705', label: '游乐城' },
      { value: '0706', label: '足浴按摩' },
      { value: '0707', label: '桌游棋牌' },
      { value: '0708', label: '剧场' },
      { value: '0709', label: '电影院' },
      { value: '0799', label: '其他' },
    ],
  },
  {
    value: '08',
    label: '健康保健',
    children: [
      { value: '0801', label: '药店' },
      { value: '0802', label: '中医诊所' },
      { value: '0803', label: '健身会所' },
      { value: '0804', label: '舞蹈瑜伽' },
      { value: '0805', label: '运动场馆' },
    ],
  },
  {
    value: '08',
    label: '口腔齿',
    children: [
      { value: '0806', label: '科' },
      { value: '0807', label: '卫生所' },
      { value: '0808', label: '推拿理疗' },
      { value: '0899', label: '运动场馆' },
    ],
  },

  {
    value: '09',
    label: '教育培训',
    children: [
      { value: '0901', label: '早教中心' },
      { value: '0902', label: '音乐培训' },
      { value: '0903', label: '外语培训' },
      { value: '0904', label: '儿童才艺' },
      { value: '0905', label: '学习辅导' },
      { value: '0906', label: '驾校' },
      { value: '0907', label: '技能培训' },
      { value: '0908', label: '高校食堂' },
      { value: '0999', label: '其他' },
    ],
  },
  {
    value: '10',
    label: '杂货电子',
    children: [
      { value: '1001', label: '杂货店' },
      { value: '1002', label: '五金店' },
      { value: '1003', label: '厨卫洁具' },
      { value: '1004', label: '建材' },
      { value: '1005', label: '电子产品' },
      { value: '1006', label: '软件商店' },
      { value: '1007', label: '烟草' },
      { value: '1099', label: '其他' },
    ],
  },
  {
    value: '11',
    label: '出行',
    children: [
      { value: '1101', label: '出租车' },
      { value: '1102', label: '汽车租赁' },
      { value: '1103', label: '自行车/维修' },
      { value: '1104', label: '客运' },
      { value: '1199', label: '其他' },
    ],
  },
];

// 总部、机构列表 状态
const orgStatus = [
  {
    label: '全部',
    value: '',
  },
  {
    label: '未提交',
    value: '-1',
  },
  {
    label: '生效',
    value: '1',
  },
  {
    label: '提交审核',
    value: '2',
  },
  {
    label: '签约中',
    value: '3',
  },
  {
    label: '开户失败',
    value: '4',
  },
  {
    label: '初始化',
    value: '5',
  },
  {
    label: '关闭',
    value: '0',
  },
];

// 总部签约状态
const signStatus = [
  {
    label: '全部',
    value: '',
  },
  {
    label: '已签约',
    value: '1',
  },
  {
    label: '未签约',
    value: '2',
  },
  {
    label: '签约失败',
    value: '0',
  },
];

const bank_list = [
  {
    label: '中国工商银行',
    value: '01020000',
  },
  {
    label: '中国农业银行',
    value: '01030000',
  },
  {
    label: '中国建设银行',
    value: '01050000',
  },
  {
    label: '中国银行',
    value: '01040000',
  },
  {
    label: '交通银行',
    value: '03010000',
  },
  {
    label: '中国邮政储蓄银行',
    value: '04030000',
  },
  {
    label: '中信银行',
    value: '03020000',
  },
  {
    label: '招商银行',
    value: '03080000',
  },
  {
    label: '平安银行',
    value: '03134402',
  },
  {
    label: '华夏银行',
    value: '03040000',
  },
  {
    label: '兴业银行',
    value: '03090000',
  },
  {
    label: '中国光大银行',
    value: '03030000',
  },
  {
    label: '中国民生银行',
    value: '03050000',
  },
  {
    label: '上海浦东发展银行',
    value: '03100000',
  },
  {
    label: '广发银行',
    value: '03060000',
  },
  {
    label: '深圳发展银行',
    value: '03070000',
  },
  {
    label: '北京银行',
    value: '03130011',
  },
  {
    label: '上海银行',
    value: '03130031',
  },
  {
    label: '南京银行',
    value: '03133201',
  },
  {
    label: '杭州银行',
    value: '03133301',
  },
  {
    label: '宁波银行',
    value: '03133302',
  },
];

const file_list_enum = [
  { key: 'F01', label: '法人身份证正反面' },
  { key: 'F02', label: '法人身份证正面', bg: URL_OSS.ID_CARD_FRONT },
  { key: 'F03', label: '法人身份证反面' },
  { key: 'F04', label: '股东身份证正反面' },
  { key: 'F05', label: '股东身份证正面' },
  { key: 'F06', label: '股东身份证反面' },
  { key: 'F07', label: '营业执照', bg: URL_OSS.LICENSE_PIC },
  { key: 'F08', label: '开户许可证' },
  { key: 'F09', label: '合作协议照片' },
  { key: 'F10', label: '工商局变更回执' },
  { key: 'F11', label: '变更申请表' },
  { key: 'F12', label: '对公账户材料' },
  { key: 'F13', label: '银行卡正面', bg: URL_OSS.BANK_CARD_FRONT },
  { key: 'F14', label: '银行卡反面' },
  { key: 'F15', label: '授权委托书', bg: URL_OSS.OTHER_DOC },
  { key: 'F16', label: '股东股权材料' },
  { key: 'F17', label: '其他照片1' },
  { key: 'F18', label: '其他照片2' },
  { key: 'F19', label: '其他照片3' },
  { key: 'F20', label: '其他照片4' },
  { key: 'F21', label: '其他照片5' },
  { key: 'F22', label: '店铺门头照图片' },
  { key: 'F23', label: '其他照片7' },
  { key: 'F24', label: '店铺内景图片' },
  { key: 'F49', label: '其他照片8' },
  { key: 'F50', label: '其他照片6' },
  { key: 'F25', label: '其他照片9' },
  { key: 'F26', label: '其他照片10' },
  { key: 'F27', label: '联系人身份证正反面' },
  { key: 'F28', label: '联系人身份证正面' },
  { key: 'F29', label: '联系人身份证反面' },
  { key: 'F30', label: '法人护照人像面' },
  { key: 'F31', label: '法人港澳台通行证正面' },
  { key: 'F32', label: '法人其它证件照片' },
  { key: 'F33', label: '联系人护照人像面' },
  { key: 'F34', label: '联系人港澳台通行证正面' },
  { key: 'F35', label: '联系人其它证件照片' },
  { key: 'F36', label: '股东护照人像面' },
  { key: 'F37', label: '股东港澳台通行证正面' },
  { key: 'F38', label: '股东其它证件照片' },
  { key: 'F39', label: '渠道商主体切换材料' },
  { key: 'F40', label: '个人信息身份证人像面' },
  { key: 'F41', label: '个人信息身份证国徽面' },
  { key: 'F42', label: '个人信息护照正面' },
  { key: 'F43', label: '个人信息港澳台通行证正面' },
  { key: 'F44', label: '个人信息其他证据照片' },
  { key: 'F45', label: '登记证书' },
  { key: 'F46', label: '单位证明函' },
  { key: 'F47', label: '企业特殊资质图片' },
  { key: 'F48', label: '营业执照授权函图片' },
  { key: 'F51', label: '支付宝直连应用私钥' },
  { key: 'F52', label: '支付宝直连appid的公钥证书路径' },
  { key: 'F53', label: '微信直连应用私钥{ key: 请求证书}' },
  { key: 'F54', label: '微信直连支付宝公钥{ key: 加密证书}' },
  { key: 'F55', label: '结算人身份证正面' },
  { key: 'F56', label: '结算人身份证反面' },
  { key: 'F57', label: '组织机构代码证' },
  { key: 'F58', label: '税务登记证书' },
  { key: 'F60', label: '小程序截图截图一' },
  { key: 'F61', label: '小程序截图截图二' },
  { key: 'F62', label: '小程序截图截图三' },
  { key: 'F63', label: '小程序截图截图四' },
  { key: 'F64', label: '小程序截图截图五' },
  { key: 'F65', label: 'APP首页截图' },
  { key: 'F66', label: 'APP尾页截图' },
  { key: 'F67', label: 'APP应用内截图' },
  { key: 'F68', label: 'APP支付页截图' },
  { key: 'F69', label: '网站授权函' },
  { key: 'F70', label: '企业微信页面截图一' },
  { key: 'F71', label: '企业微信页面截图二' },
  { key: 'F72', label: '企业微信页面截图三' },
  { key: 'F73', label: '企业微信页面截图四' },
  { key: 'F74', label: '企业微信页面截图五' },
  { key: 'F75', label: '特殊资质图片一' },
  { key: 'F76', label: '特殊资质图片二' },
  { key: 'F77', label: '特殊资质图片三' },
  { key: 'F78', label: '特殊资质图片四' },
  { key: 'F79', label: '特殊资质图片五' },
  { key: 'F80', label: '优惠费率活动补充材料一' },
  { key: 'F81', label: '优惠费率活动补充材料二' },
  { key: 'F82', label: '优惠费率活动补充材料三' },
  { key: 'F83', label: '优惠费率活动补充材料四' },
  { key: 'F84', label: '优惠费率活动补充材料五' },
  { key: 'F85', label: '微信直连额外补充材料一' },
  { key: 'F86', label: '微信直连额外补充材料二' },
  { key: 'F87', label: '微信直连额外补充材料三' },
  { key: 'F88', label: '微信直连额外补充材料四' },
  { key: 'F89', label: '微信直连额外补充材料五' },
  { key: 'F90', label: '法人开户承诺函' },
  { key: 'F91', label: '法人开户意愿视频' },
  { key: 'F95', label: '公众号页面截图一' },
  { key: 'F96', label: '公众号页面截图二' },
  { key: 'F97', label: '公众号页面截图三' },
  { key: 'F98', label: '公众号页面截图四' },
  { key: 'F99', label: '公众号页面截图五' },
  { key: 'F100', label: '持卡人护照人像面' },
  { key: 'F101', label: '持卡人港澳台通行证正面' },
  { key: 'F102', label: '持卡人其它证件照片' },
  { key: 'F103', label: '持卡人身份证人像面', bg: URL_OSS.ID_CARD_FRONT },
  { key: 'F104', label: '持卡人身份证国徽面' },
  { key: 'F105', label: '店铺收银台' },
  { key: 'F106', label: '法人手持营业执照' },
  { key: 'F107', label: '法人手持身份证' },
  { key: 'F108', label: '门店真实经营地址（百度截图）' },
  { key: 'F109', label: '商户机打小票照片' },
  { key: 'F110', label: 'ICP备案截图' },
  { key: 'F111', label: '支付宝申诉成功截图' },
  { key: 'F112', label: '微信申诉成功截图' },
  { key: 'F113', label: '异常情况原因说明函' },
  { key: 'F114', label: '订单信息' },
  { key: 'F115', label: '物流信息' },
  { key: 'F116', label: '协议' },
  { key: 'F117', label: '其他' },
  { key: 'F118', label: '交易APP/小程序截图' },
  { key: 'F119', label: '商户日常业务描述' },
  { key: 'F198', label: '补充协议' },
  { key: 'F120', label: '支付宝间联私钥' },
  { key: 'F121', label: '支付宝间连公钥' },
  { key: 'F172', label: '非法人结算授权函' },
  { key: 'F218', label: '法人电子协议授权协议' },

  { key: 'F219', label: '补充说明文件' },
  { key: 'F220', label: '医疗许可证' },
  { key: 'F221', label: '出款方法人身份证（正面）' },
  { key: 'F222', label: '出款方法人身份证（反面）' },
  { key: 'F223', label: '出款方营业执照' },
  { key: 'F224', label: '出款方银行卡正面照' },
  { key: 'F225', label: '被分账方法人身份证（正面）' },
  { key: 'F226', label: '被分账方法人身份证（反面）' },
  { key: 'F227', label: '被分账方营业执照' },
  { key: 'F228', label: '被分账方银行卡正面' },
  { key: 'F229', label: '经营场景照片-内景照' },
  { key: 'F230', label: '经营场景照片-门头照' },
  { key: 'F231', label: '经营场景照片-其他' },
  { key: 'F232', label: '出款方与被分帐方场景合作协议' },
  { key: 'F233', label: '特殊行业资质证明材料' },

  // 线上业务附件资料
  { label: '资质-《增值电信业务经营许可证》', key: 'F301' },
  { label: '协议-平台用户开户协议', key: 'F346' },
  { label: '协议-供应商协议', key: 'F353' },
  { label: '凭证-发货记录/物流凭证', key: 'F364' },
  { label: '资质-《拍卖经营批准证书》', key: 'F331' },
  { label: '资质-如包含艺术品交易:《艺术品收藏证书》', key: 'F312' },
  { label: '凭证-实物商品交易记录/凭证', key: 'F363' },
  { label: '协议-与平台商家的合作协议', key: 'F338' },
  {
    label: '资质-若涉及在线视频课程需提供《信息网络传播视听节目许可证》',
    key: 'F311',
  },
  { label: '协议-平台与学校合作协议', key: 'F345' },
  { label: '协议-合作学校相应资质', key: 'F351' },
  { label: '协议-教师从业资格证书', key: 'F349' },
  { label: '入驻商家如涉及“医疗相关”需补充医药平台相关类目', key: 'F359' },
  {
    label: '入驻商家如涉及“直播娱乐”，需补充直播娱乐服务平台类目',
    key: 'F358',
  },
  { label: '入驻商家如涉及“物流运输”，需补充物流运输平台类目', key: 'F360' },
  {
    label: '资质-《食品经营许可证》（食品经营者在一个经营场所从事食品经营活动）',
    key: 'F330',
  },
  {
    label: '资质-《食品生产许可证》（从事食品生产、食品销售、餐饮服务）',
    key: 'F329',
  },
  { label: '资质-《预包装食品销售备案凭证》（仅销售预包装食品）', key: 'F319' },
  {
    label: '资质-《营业执照》（营业执照范围涉及酒类或初级食用农产品相关）',
    key: 'F321',
  },
  { label: '资质-仓储照片', key: 'F318' },
  { label: '协议-采购协议', key: 'F357' },
  { label: '其他-该类目包含母婴、生鲜、酒类等', key: 'F362' },
  { label: '资质-《化妆品生产许可证》', key: 'F333' },
  { label: '资质-《委托加工协议》', key: 'F327' },
  { label: '资质-化妆品备案截图', key: 'F315' },
  { label: '其他-该类目包含玩具、鞋类、箱包、家电、3c等', key: 'F361' },
  { label: '资质-《营业执照》经营范围内需含“贵金属销售”。', key: 'F320' },
  { label: '协议-品牌授权', key: 'F347' },
  { label: '协议-黄金珠宝正品鉴定资料', key: 'F350' },
  { label: '资质-游戏版号', key: 'F303' },
  { label: '资质-游戏版权方:《计算机软件著作权登记证书》', key: 'F302' },
  { label: '协议-代理方/运营方:游戏版权方的授权协议', key: 'F354' },
  { label: '资质-《网络文化经营许可证》', key: 'F328' },
  { label: '资质-《信息网络传播视听节目许可证》', key: 'F326' },
  { label: '协议-用户开户/注册协议', key: 'F339' },
  { label: '协议-艺术家本人签署的授权销售-入驻合作协议', key: 'F341' },
  { label: '协议-数字艺术品业务申明函', key: 'F344' },
  { label: '协议-艺术家从业资质、艺术家作品所有权证明', key: 'F340' },
  { label: '资质-《互联网药品信息服务资格证书》', key: 'F334' },
  { label: '资质-《药品生产许可证》', key: 'F324' },
  { label: '协议-相应合作协议', key: 'F342' },
  { label: '资质-《药品经营许可证》', key: 'F325' },
  { label: '资质-医疗器械生产企业', key: 'F305' },
  { label: '资质-《医疗器械生产许可证》', key: 'F322' },
  { label: '资质-《医疗器械经营许可证》', key: 'F323' },
  {
    label: '资质-医疗器械网络交易服务第三方平台备案凭证（食药监局颁发）',
    key: 'F304',
  },
  {
    label: '资质-医疗机构主体-卫生健康部门的《设置医疗机构批准书》',
    key: 'F306',
  },
  {
    label: '资质-医疗机构主体-《医疗机构执业许可证》（范围均需含“互联网诊疗”或名称含“互联网医院”等相关内容）',
    key: 'F307',
  },
  { label: '资质-医疗服务平台-合作医院《医疗执业机构许可证》', key: 'F308' },
  { label: '协议-与医疗机构的合作协议', key: 'F337' },
  { label: '资质-陆路:《道路运输经营许可证》', key: 'F313' },
  { label: '资质-铁路:《铁路运输许可证》', key: 'F310' },
  { label: '资质-海运:《省级航运部门备案证明》', key: 'F316' },
  { label: '资质-空运:《公共航空运输企业经营许可证》', key: 'F314' },
  { label: '资质-危险品:《道路危险货物运输许可证》', key: 'F309' },
  { label: '协议-仓储地租赁地址、照片', key: 'F356' },
  { label: '协议-仓储地租赁合同', key: 'F355' },
  { label: '协议-合作协议', key: 'F352' },
  { label: '资质-《快递业务经营许可证》', key: 'F332' },
  { label: '协议-快递公司合作协议', key: 'F348' },
  { label: '协议-租赁地地址、照片', key: 'F336' },
  { label: '其他材料', key: 'F367' },
  { label: '办公环境照', key: 'F371' },
  { key: 'F373', label: '运营媒介(PC网站)-首页' },
  { key: 'F374', label: '运营媒介(PC网站)-商品明细页面' },
  { key: 'F375', label: '运营媒介(PC网站)-下单场景页面' },
  { key: 'F376', label: '运营媒介(PC网站)-支付页面' },
  { key: 'F377', label: '运营媒介(PC网站)-授权或开发证明材料' },
  {
    key: 'F378',
    label: '运营商签署的代理协议（移动、联通、电信、中石油、中石化）',
  },
  {
    key: 'F379',
    label: '《网络出版服务许可证》——具有编辑、制作、加工等出版特征的数字化作品时需要提供',
  },
  {
    key: 'F380',
    label: '区块链合作方：区块链信息服务备案，（适用于数字藏品展示和一级赠送等服务）',
  },
  {
    key: 'F381',
    label: '区块链信息服务备案，（适用于数字藏品展示和一级赠送等服务）',
  },
  {
    key: 'F382',
    label: '合作商户与区块链主体的合作协议，（适用于数字藏品展示和一级赠送等服务）',
  },
  {
    key: 'F383',
    label: '合作商户与区块链主体的上链证明，（适用于数字藏品展示和一级赠送等服务）',
  },
  {
    key: 'F381',
    label: '区块链信息服务备案*——至少需要在备案中，（适用于数字藏品展示和一级赠送等服务）',
  },
  {
    key: 'F384',
    label: '数字藏品发布制度或规则，（适用于数字藏品展示、赠送和混合市场转售等服务）',
  },
  {
    key: 'F385',
    label: '平台介绍，（适用于数字藏品展示、赠送和混合市场转售等服务）',
  },
  { key: 'F386', label: '平台或者其控股保险经纪/保险代理公司的相关执照' },
  { key: 'F387', label: '寄售市场规则，包括不予以退货声明及其他相关售后规则' },
  {
    key: 'F388',
    label: '用户投诉处理规则，（适用于数字藏品展示、赠送和混合市场转售等服务）',
  },
  { key: 'F389', label: '对客户开展现场/远程尽职调查，并填写尽职调查表' },
  {
    key: 'F390',
    label: '合作对象的公共航空运输企业经营许可证（可在中国民航管理局官网上查询到）',
  },
  { key: 'F391', label: '航司合作协议' },
  {
    key: 'F392',
    label: '中国航空运输协会航空运输代理业务资质许可证书（客运）',
  },
  { key: 'F393', label: '供应商机票类销售协议' },
  { key: 'F394', label: '《网络预约出租汽车经营许可证》' },
  { key: 'F395', label: '网约车营运证' },
  { key: 'F396', label: '《市政公用事业特许经营许可证》' },
  {
    key: 'F397',
    label: '《人力资源许可证》，（用于婚介平台/就业信息平台/其他信息服务平台：人力资源）',
  },
  {
    key: 'F398',
    label: '《劳动派遣许可证》，（用于婚介平台/就业信息平台/其他信息服务平台：人力资源）',
  },
  {
    key: 'F399',
    label: '发薪需求企业的签章版合作协议，（用于婚介平台/就业信息平台/其他信息服务平台：人力资源）',
  },
  {
    key: 'F400',
    label:
      '发薪需求企业与发薪对象的协议或人资公司与发薪对象签署的合同协议（仅限劳动/劳务合同），（用于婚介平台/就业信息平台/其他信息服务平台：人力资源）',
  },
  {
    key: 'F401',
    label: '发薪对象的协议（用于婚介平台/就业信息平台/其他信息服务平台：众包）',
  },
  {
    key: 'F402',
    label: '《代征委托书》，（用于婚介平台/就业信息平台/其他信息服务平台：众包）',
  },
  {
    key: 'F403',
    label: '《代征委托协议》，（用于婚介平台/就业信息平台/其他信息服务平台：众包）',
  },
  {
    key: 'F404',
    label: '承包项目的个体或自然人签章版的分包服务协议，（用于婚介平台/就业信息平台/其他信息服务平台：众包）',
  },
  {
    key: 'F405',
    label: '用工企业的签章版合作协议，（用于婚介平台/就业信息平台/其他信息服务平台众包）',
  },
  { key: 'F406', label: '《房地产经纪企业备案证书》，（用于房屋中介）' },
  { key: 'F407', label: '房地产经纪协议，（用于房屋中介）' },
  { key: 'F408', label: '《物业服务业企业资质证书》，（用于物业服务）' },
  {
    key: 'F409',
    label: '物业协议，适用于提供房屋物业费用缴纳，物业资讯、门禁、访客等（用于物业服务）',
  },
  {
    key: 'F410',
    label: '《住房租赁经营机构开业报告（信息记载）》（用于房屋中介、住房租赁）',
  },
  { key: 'F411', label: '旅行社业务经营许可证' },
  {
    key: 'F412',
    label: '应收账款材料（适用于提供商业保理等，买卖贸易服务合同等）',
  },
  { key: 'F413', label: '保理合作协议（适用于提供商业保理等相关服务）' },
  { key: 'F414', label: '保理合同（适用于提供商业保理等相关服务）' },
  { key: 'F415', label: '融资方基本材料（适用于提供商业保理等相关服务）' },
  { key: 'F416', label: '融资租赁合同、还款计划表（用于融资租赁）' },
  {
    key: 'F417',
    label: '直接租赁项目，需提供承租人、商户、销货方的三方采购协议（用于融资租赁）',
  },
  {
    key: 'F418',
    label:
      '若为售后回租项目，需提供售后回租合同、回租赁物件清单以及对应的租赁物的所有权转移及所有权证明材料；（用于融资租赁）',
  },
  { key: 'F419', label: '承租人基本资质材料（用于融资租赁）' },
  { key: 'F420', label: '租赁人基本资料（用于融资租赁）' },
  {
    key: 'F421',
    label: '保险公司/保险经纪/保险代理/保险中介的保险中介资质可通过中国保险监督管理委员会——保险中介监管信息体系查询；',
  },
  { key: 'F422', label: '《经营保险经纪业务许可证》' },
  { key: 'F423', label: '合作对象—保险公司/保险经纪/保险代理合作协议' },
  { key: 'F424', label: '《经营保险代理业务许可证》（用于保险经纪/代理业务）' },
  {
    key: 'F425',
    label: '保险经纪资质可通过保险中介监管信息系统中查询（用于保险经纪/代理业务）',
  },
  {
    key: 'F426',
    label: '保险资质可在中国保险监督管理委员会官网上查询（用于保险经纪/代理业务）',
  },
  {
    key: 'F427',
    label: '产品合作协议：与保险经纪人的协议（用于保险经纪/代理业务）',
  },
  {
    key: 'F428',
    label: '产品合作协议：保险经纪人与商户及提供保险产品公司的三方协议（用于保险经纪/代理业务）',
  },
  { key: 'F429', label: '小额贷款机构经营许可证（互联网）' },
  {
    key: 'F430',
    label: '贷款协议，用于互联网小额贷款公司或消费金融公司互联网业务',
  },
  {
    key: 'F431',
    label: '《金融许可证》，适用于提供消费金融线上服务或交易等服务',
  },
  { key: 'F432', label: '《经营证券期货业务许可证》，业务范围必须包含基金' },
  {
    key: 'F433',
    label: '公募基金/基金销售公司的资质可在中国证券业监督管理委员会官网上查询到',
  },
  { key: 'F434', label: '省、直销市、自治区级政府批准成立及验收开业的批文' },
  { key: 'F435', label: '《建设用地规划许可证》' },
  { key: 'F436', label: '《建设工程规划许可证》' },
  { key: 'F437', label: '《建筑工程施工许可证》' },
  { key: 'F438', label: '《国有土地使用证》' },
  { key: 'F439', label: '《商品房预售许可证》' },
  { key: 'F440', label: '《动物诊疗许可证》' },
  { key: 'F441', label: '《电影放映经营许可证》' },
  { key: 'F442', label: '《营业性演出许可证》' },
  {
    key: 'F443',
    label: '成品油批准证书，《成品油批发经营批准证书》或《成品油仓储经营批准证书》或《成品油零售经营批准证书》',
  },
  {
    key: 'F444',
    label: '汽车加气站请提供《燃气经营许可证》，证件经营类别为“燃气汽车加气站”等字样',
  },
  { key: 'F445', label: '宗教类提供《宗教活动场所登记证》' },
  { key: 'F446', label: '《机动车停车场许可证》' },
  { key: 'F447', label: '余额支付-交易双方历史合作项目流水证明' },
  { key: 'F448', label: '余额支付-交易双方合作协议' },
  { key: 'F449', label: '余额支付-入驻合作协议' },
  { key: 'F450', label: '余额支付-营销补贴相关协议' },
  { key: 'F451', label: '余额支付-服务佣金相关协议' },
  { key: 'F452', label: '余额支付-红包模式对应协议' },
  { key: 'F453', label: '余额支付-其他交易双方合作协议' },
  { key: 'F454', label: '分账配置-分账双方合作项目照片' },
  { key: 'F455', label: '分账配置-被分账方营业执照' },
  { key: 'F456', label: '分账配置-被分账方身份证明文件' },
  { key: 'F457', label: '分账配置-被分账方经营场所照片' },
  { key: 'F458', label: '分账配置-教育机构和被分账方签订的真实有效的合作协议' },
  {
    key: 'F459',
    label: '分账配置-分账方与被分账方之间的协议或明确了合作关系及学校代收款和分账比例的双方盖章承诺函',
  },
  { key: 'F460', label: '分账配置-与分账方的相关合作协议' },
  { key: 'F461', label: '分账配置-医美渠道与被分账方合作协议' },
  { key: 'F462', label: '分账配置-销售实地走访照片' },
  { key: 'F463', label: '分账配置-渠道与医院分开收款的收据凭证/发票' },
  {
    key: 'F464',
    label: '分账配置-医院和渠道之间的合作协议 或者 医院授权有股权关系的渠道进行收款的说明函',
  },
  { key: 'F465', label: '分账配置-医美医院和被分账方签订的真实有效的合作协议' },
  { key: 'F466', label: '分账配置-若分账对象为医生的，提供医生的医师执业证书' },
  { key: 'F467', label: '分账配置-医疗许可证' },
  { key: 'F468', label: '分账配置-供应商协议' },
  { key: 'F469', label: '分账配置-服务佣金相关协议' },
  { key: 'F470', label: '分账配置-入驻合作协议' },
  { key: 'F471', label: '代发-代发说明函' },
  { key: 'F472', label: '代发-代发业务开通资质审核表' },
  { key: 'F473', label: '代发-代发业务用途证明材料' },
  { key: 'F474', label: '代发-场景支撑协议或资料' },
  { key: 'F475', label: '代发-交易双方历史合作项目流水证明' },
  { key: 'F476', label: '补贴支付-营销补贴协议' },
  { key: 'F477', label: '补贴支付-营销项目相关宣传材料' },
  { key: 'F478', label: '公司前台' },
  { key: 'F479', label: '【商户】斗拱平台综合支付服务协议（纸质合同版）' },
  {
    key: 'F480',
    label: '【商户】斗拱平台综合支付服务功能及价格确认表（纸质合同版）',
  },
  { key: 'F481', label: '【商户】斗拱平台代付服务协议（纸质合同版）' },
  {
    key: 'F482',
    label: '【商户】斗拱平台综合支付服务（代扣）补充协议（纸质合同版）',
  },
  { key: 'F483', label: '运营媒介(APP场景)-首页' },
  { key: 'F484', label: '运营媒介(APP场景)-商品明细页面' },
  { key: 'F485', label: '运营媒介(APP场景)-下单场景页面' },
  { key: 'F486', label: '运营媒介(APP场景)-支付页面' },
  { key: 'F487', label: '运营媒介(APP场景)-授权或开发证明材料' },
  { key: 'F488', label: '运营媒介(小程序场景)-首页' },
  { key: 'F489', label: '运营媒介(小程序场景)-商品明细页面' },
  { key: 'F490', label: '运营媒介(小程序场景)-下单场景页面' },
  { key: 'F491', label: '运营媒介(小程序场景)-支付页面' },
  { key: 'F492', label: '运营媒介(小程序场景)-授权或开发证明材料' },
  { key: 'F493', label: '运营媒介(公众号场景)-首页' },
  { key: 'F494', label: '运营媒介(公众号场景)-商品明细页面' },
  { key: 'F495', label: '运营媒介(公众号场景)-下单场景页面' },
  { key: 'F496', label: '运营媒介(公众号场景)-支付页面' },
  { key: 'F497', label: '运营媒介(公众号场景)-授权或开发证明材料' },
  { key: 'F498', label: '运营媒介(其他)-首页' },
  { key: 'F499', label: '运营媒介(其他)-商品明细页面' },
  { key: 'F500', label: '运营媒介(其他)-下单场景页面' },
  { key: 'F501', label: '运营媒介(其他)-支付页面' },
  { key: 'F502', label: '运营媒介(其他)-授权或开发证明材料' },
  {
    key: 'F503',
    label: '【商户】斗拱平台综合支付服务客户承诺书（纸质合同版）',
  },
];

// 证件类型
const cert_type_enum = [
  { key: '00', label: '身份证' },
  { key: '01', label: '护照' },
  { key: '02', label: '军官证' },
  { key: '03', label: '士兵证' },
  { key: '04', label: '回乡证' },
  { key: '05', label: '户口本' },
  { key: '06', label: '外国护照' },
  { key: '07', label: '其他' },
  { key: '08', label: '暂住证' },
  { key: '09', label: '警官证' },
  { key: '10', label: '文职干部证' },
  { key: '11', label: '港澳同胞回乡证' },
  { key: '99', label: '其他' },
];

// 法人证件正面枚举
const LEGAL_CERT_FRONT_MAP = {
  '00': { label: '法人身份证人像面', file_type: 'F02' },
  '01': { label: '法人护照正面', file_type: 'F30' },
  11: { label: '法人港澳台通行证正面', file_type: 'F31' },
  '07': { label: '法人证件正面', file_type: 'F32' },
};

// 机构申请单类型
const ORGANIZATION_APPLY_TYPE_ENUM = [
  { key: 'G03', label: '连锁机构准入' },
  { key: 'G02', label: '连锁机构基本信息变更' },
  { key: 'G04', label: '连锁机构业务权限变更' },
];

// 商户状态
const bank_status_enums = [
  { id: 0, key: '0', label: '关闭' },
  { id: 1, key: '1', label: '开通' },
];

// 企业类型//渠道商属性
const cust_type_enums = [
  { id: 0, key: '1', label: '企业' },
  { id: 1, key: '2', label: '个人' },
];
//层级
const level_enums = [
  { id: 1, key: '1', label: '顶级' },
  { id: 2, key: '2', label: '一级' },
  { id: 3, key: '3', label: '二级' },
];

// 是否开通小额双免
const floor_fee_busi_type_enums = [
  { id: 0, key: 'A01', label: '银行卡支付' },
  { id: 1, key: 'A02', label: '银行卡云闪付支付' },
  { id: 2, key: 'A03', label: '银行卡支付小额双免' },
  { id: 3, key: 'B01', label: '银联二维码支付' },
  { id: 4, key: 'B02', label: '银联二维码主扫' },
  { id: 5, key: 'B03', label: '银联二维码被扫' },
  { id: 6, key: 'B04', label: '银联二维码JS' },
  { id: 7, key: 'C01', label: '微信支付' },
  { id: 8, key: 'C02', label: '微信线下正扫支付' },
  { id: 9, key: 'C03', label: '微信线下反扫支付' },
  { id: 10, key: 'C04', label: '微信线下公众号支付' },
  { id: 11, key: 'C05', label: '微信线下小程序支付' },
  { id: 12, key: 'C06', label: '微信线上公众号支付' },
  { id: 13, key: 'C07', label: '微信线上小程序支付' },
  { id: 14, key: 'D01', label: '支付宝支付' },
  { id: 14, key: 'D02', label: '线下支付宝正扫支付' },
  { id: 14, key: 'D03', label: '线下支付宝反扫支付' },
  { id: 14, key: 'D04', label: '线下支付宝JS支付' },
  { id: 14, key: 'D50', label: '主扫花呗分期' },
  { id: 14, key: 'D51', label: '被扫花呗分期' },
];

// 是否开通小额双免
const is_open_small_flag_enums = [
  { id: 0, key: '0', label: '不开通双免' },
  { id: 1, key: '1', label: '开通双免' },
  { id: 2, key: '2', label: '仅免签' },
];
// 结算卡类型
const card_type_enums = [
  { id: 0, key: '0', label: '对公' },
  { id: 1, key: '1', label: '对私法人' },
  { id: 2, key: '2', label: '对私非法人' },
];
// 有联权限状态类型
const group_code_status_enums = [
  { id: 0, key: 'Y', label: '通过' },
  { id: 1, key: 'N', label: '拒绝' },
  { id: 2, key: 'P', label: '待配置' },
];

// 经营类型
const manage_info_busi_type_enums = [
  { id: 0, key: '1', label: '实体' },
  { id: 1, key: '2', label: '虚拟' },
];
// 经营类型
const settle_config_category_enums = [
  { id: 0, key: '0', label: '按订单结算' },
  { id: 1, key: '1', label: '按余额结算' },
];
// 手续费s收取类型
const fee_charge_type_enums = [
  { id: 0, key: '1', label: '实收' },
  { id: 1, key: '2', label: '后收' },
];
// 手续费收取方式
const out_fee_flag_enums = [
  { id: 0, key: '1', label: '外扣' },
  { id: 1, key: '2', label: '内扣' },
];
// 有效期
const validity_type_enums = [
  { id: 0, key: '1', label: '长期有效' },
  { id: 1, key: '0', label: '非长期有效' },
];
// 规则来源
const rule_origin_enums = [
  { id: 0, key: '01', label: '接口发起' },
  { id: 1, key: '02', label: '页面配置' },
];

// 状态
const y_or_n_status_enums = [
  { id: 0, key: 'Y', label: '是' },
  { id: 1, key: 'N', label: '否' },
];
//是否开通
const y_or_n_open_enums = [
  { id: 0, key: 'Y', label: '开通' },
  { id: 1, key: 'N', label: '关闭' },
];
// 结算方式
const y_or_n_settle_way_enums = [
  { id: 0, key: '0', label: '批次结算' },
  { id: 0, key: '1', label: '定时结算' },
];

// 是否优先到账
const y_or_n_priority_settle_flag_enums = [
  { id: 0, key: 'Y', label: '是' },
  { id: 0, key: 'N', label: '否' },
];

// 申请单变更状态
const apply_modify_type_enums = [
  { id: 0, key: '1', label: '新增' },
  { id: 1, key: '2', label: '修改' },
];
// 协议类型
const agreement_info_agreement_type = [
  { id: 0, key: '0', label: '电子' },
  { id: 1, key: '1', label: '纸质' },
  { id: 2, key: '2', label: '协议后补' },
];
// 签约人类型 0-法人 1-非法人
const agreement_info_sign_type = [
  { id: 0, key: '0', label: '法人' },
  { id: 1, key: '1', label: '非法人' },
];
// 申请单状态
const apply_status_enums = [
  { id: 0, key: '0', label: '待审核' },
  { id: 1, key: '1', label: '已完成' },
  { id: 2, key: '2', label: '已拒绝' },
  { id: 3, key: '9', label: '已撤销' },
];
// 申请单状态进行中
const NOT_ARCHIVED_APPLY_STATUS_ENUMS = [{ id: 0, key: '0', label: '待审核' }];
// 申请单状态已归档
const ARCHIVED_APPLY_STATUS_ENUMS = [
  { id: 1, key: '1', label: '已完成' },
  { id: 2, key: '2', label: '已拒绝' },
  { id: 3, key: '9', label: '已撤销' },
];
// 申请单类型
const apply_type_enums = [
  { id: 0, key: 'M01', label: '商户准入' },
  { id: 1, key: 'M02', label: '商户基本信息变更' },
  { id: 2, key: 'M03', label: '商户业务权限变更' },
  { id: 3, key: 'M04', label: '商户分账开通及变更' },
  { id: 4, key: 'M05', label: '商户终端申请' },
  { id: 5, key: 'M06', label: '商户风控协查' },
  { id: 6, key: 'M07', label: '终端采购' },
  { id: 7, key: 'M08', label: '终端领用' },
  { id: 8, key: 'C01', label: '渠道商准入' },
  { id: 9, key: 'C02', label: '渠道商基本信息变更' },
  { id: 10, key: 'C03', label: '渠道商业务权限变更' },
  { id: 11, key: 'M10', label: '银联活动报名' },
  { id: 12, key: 'M11', label: '银行卡分期' },
  { id: 13, key: 'M14', label: '商户准入资料后审' },
  { id: 14, key: 'M16', label: '商户加白名单' },
  { id: 15, key: 'M17', label: '理财POS卡bin加白' },
  { id: 7, key: 'M18', label: '支付宝加白申请' },
];
// 商户申请单类型
const mer_apply_type_enums = [
  { id: 0, key: 'M01', label: '商户准入' },
  { id: 1, key: 'M02', label: '商户基本信息变更' },
  { id: 2, key: 'M10', label: '银联活动报名' },
  { id: 3, key: 'M03', label: '商户业务权限变更' },
  { id: 4, key: 'M11', label: '银行卡分期' },
  { id: 5, key: 'M05', label: '商户终端申请' },
  { id: 6, key: 'M14', label: '商户准入资料后审' },
  { id: 7, key: 'M16', label: '商户加白名单' },
  { id: 8, key: 'M18', label: '支付宝加白申请' },
  { id: 9, key: 'M04', label: '商户分账开通及变更' },
];

// 交易类型
const trans_type_enums = [
  { id: 1, key: '0', label: '实时分账' },
  { id: 2, key: '1', label: '延时分账' },
  { id: 3, key: '2', label: '退款' },
];

// 代理商申请单类型
const agent_apply_type_enums = [
  { id: 0, key: 'C01', label: '代理商准入' },
  { id: 1, key: 'C02', label: '代理商基本信息变更' },
  { id: 2, key: 'C03', label: '代理商业务权限变更' },
];

// 交易外扣标记
const out_settle_flag_enums = [
  { id: 1, key: '1', label: '外扣' },
  { id: 2, key: '2', label: '内扣' },
];

// 资金模式
const capital_model_enums = [
  { id: 1, key: '00', label: '其他' },
  { id: 2, key: '01', label: '商户对平台及多用户' },
  { id: 3, key: '02', label: '商户对平台' },
  { id: 4, key: '03', label: '平台对商户及对用户' },
];
// 申请单来源
const apply_source_enums = [
  { key: '0', label: '控台' },
  { key: '1', label: '接口' },
  { key: '2', label: '小程序' },
  { key: '3', label: 'app' },
  { key: '4', label: '斗拱销售APP' },
  { key: '5', label: '斗拱商户APP' },
  { key: '6', label: '斗拱运营控台' },
  { key: '7', label: '斗拱服务商控台' },
  { key: '8', label: '斗拱商户控台' },
  { key: '9', label: 'SAAS' },
  { key: 'a', label: 'H5' },
  { key: 'b', label: '慧美云' },
  { key: 'c', label: '智慧管家' },
];
// 公司类型
const ent_type_enum = [
  { key: '1', label: '政府机构' },
  { key: '2', label: '国营企业' },
  { key: '3', label: '私营企业' },
  { key: '4', label: '外资企业' },
  { key: '5', label: '个体工商户' },
  { key: '7', label: '事业单位' },
];
// 业务配置状态
const busi_config_status_enums = [
  { id: 1, key: '4', label: '开通' },
  { id: 2, key: '5', label: '冻结' },
  { id: 3, key: '6', label: '关闭' },
];
// 商户性质
const nature_enums = [
  { id: 1, key: '1', label: '渠道商' },
  { id: 2, key: '2', label: '商户' },
  { id: 3, key: '3', label: '用户' },
];
// 申请单查询类型
const apply_query_type_enums = [
  { id: 0, key: '0', label: '申请单管理' },
  { id: 1, key: '1', label: '申请单审核' },
]; // 对账单类型
const busi_config_check_order_type_enums = [
  { id: 0, key: '2', label: '内部对账单' },
  { id: 1, key: '1', label: '外部对账单' },
];
// SPARDA结算信息手续费类型枚举
const fee_type_enums = [
  { id: 0, key: 'W', label: '工作日' },
  { id: 1, key: 'H', label: '节假日' },
  { id: 2, key: 'A', label: '通用' },
  { id: 3, key: 'D', label: '手续费垫资' },
];
// 渠道商类型
const channel_type_enums = [
  { id: 0, key: '0', label: '行业SaaS' },
  { id: 1, key: '1', label: '四方支付' },
  { id: 2, key: '2', label: '直销' },
  { id: 3, key: '3', label: '其他' },
  { id: 4, key: '4', label: '资源型' },
];
// 贴息模式
const fee_model_enums = [
  { id: 1, key: '1', label: '商户贴息' },
  { id: 2, key: '2', label: '用户付息' },
];
// 银联入网模式
const ent_way_enums = [
  { id: 1, key: '1', label: '自身商户入网银联' },
  { id: 2, key: '2', label: '挂靠或者共享' },
];
// 银行卡分期比较字段
const fq_bank_card_column_enums = [
  { id: 1, key: 'bank_code', label: '银行编号' },
  { id: 2, key: 'bank_name', label: '银行名称' },
  { id: 3, key: 'bank_acq_period', label: '银联收单分期（%）' },
  { id: 4, key: 'three_period_switch', label: '银联分期3期开关' },
  { id: 5, key: 'three_period', label: '银联分期3期（%）' },
  { id: 6, key: 'six_period_switch', label: '银联分期6期开关' },
  { id: 7, key: 'six_period', label: '银联分期6期（%）' },
  { id: 8, key: 'twelve_period_switch', label: '银联分期12期开关' },
  { id: 9, key: 'twelve_period', label: '银联分期12期（%）' },
  { id: 10, key: 'twentyfour_period_switch', label: '银联分期24期开关' },
  { id: 11, key: 'twentyfour_period', label: '银联分期24期（%）' },
];
// 终端设备-业务属性
export const device_busi_type_list = [
  { id: 1, key: '01', label: '云播报' },
  { id: 2, key: '02', label: '云打印' },
  { id: 3, key: '03', label: '云MIS' },
  { id: 4, key: '04', label: '云播报+云打印' },
  { id: 5, key: '05', label: '云播报+云MIS' },
  { id: 6, key: '06', label: '云打印+云MIS' },
  { id: 7, key: '07', label: '云播报+云打印+云MIS' },
];

const offline_apply_type_flag_enums = [
  { id: 1, key: '01', label: '四要素（卡号、户名、金额、调账标识）' },
  { id: 2, key: '02', label: '二要素（金额、调账标识）' },
];

//(0-审核通过即时生效；1-审核通过次日生效）
const startTypeEnums = [
  { id: 0, key: '0', label: '审核通过即时生效' },
  { id: 1, key: '1', label: '审核通过次日生效' },
];

const sceneEnums = [
  { id: 0, key: '00', label: '其他' },
  { id: 1, key: '01', label: '医疗美容' },
];

// 商户属性
const mer_info_enums = [
  { key: 'product_id', label: '产品编号', showType: '0' },
  { key: 'huifu_id', label: '商户ID', showType: '0' },
  { key: 'upper_huifu_id', label: '渠道商ID', showType: '0' },
  { key: 'license_info', label: '证照信息（企业）' },
  { key: 'legal_person_info', label: '法人信息（企业）' },
  { key: 'manage_info', label: '基本经营信息（企业）' },
  { key: 'contact_info', label: '联系人信息（企业）' },
  { key: 'indv_info', label: '个人基本信息（个人）' },
  { key: 'saler_id', label: '销售ID' },
  { key: 'delay_flag', label: '是否开通延迟入账', types: y_or_n_status_enums },
  {
    key: 'refund_mend_open_flag',
    label: '是否开通退款垫资',
    types: y_or_n_status_enums,
  },
  {
    key: 'forced_delay_flag',
    label: '商户开通强制延迟标记',
    types: y_or_n_status_enums,
  },
  {
    key: 'support_debit',
    label: '是否仅支持借记卡',
    types: y_or_n_status_enums,
  },
  {
    key: 'online_refund',
    label: '是否开通在线退货',
    types: y_or_n_status_enums,
  },
  {
    key: 'platform_refund',
    label: '是否支持平台退款',
    types: y_or_n_status_enums,
  },
  {
    key: 'pre_authorization',
    label: '是否开通预授权',
    types: y_or_n_status_enums,
  },
  {
    key: 'support_revoke',
    label: '是否支持撤销交易',
    types: y_or_n_status_enums,
  },
  {
    key: 'refund_to_do_surrogate',
    label: '是否开通退货失败转代发',
    types: y_or_n_status_enums,
  },
  { key: 'd0cash_config', label: 'D0取现配置信息' },
  { key: 'dmcash_config', label: 'D0取现配置信息' },
  { key: 't1cash_config', label: 'T1取现配置信息' },
  { key: 'd1cash_config', label: 'D1取现配置信息' },
  {
    key: 'bank_card_pay_flag',
    label: '银行卡支付标记',
    types: y_or_n_status_enums,
  },
  {
    key: 'union_pay_flag',
    label: '银联二维码支付标记',
    types: y_or_n_status_enums,
  },
  { key: 'ali_pay_flag', label: '支付宝支付标记', types: y_or_n_status_enums },
  { key: 'wx_pay_flag', label: '微信支付标记 ', types: y_or_n_status_enums },
  { key: 'card_info', label: '结算卡信息' },
  { key: 'settle_config', label: '结算信息配置' },
  { key: 'alipay_payment_conf', label: '支付宝支付业务配置' },
  { key: 'wechat_payment_conf', label: '微信支付业务配置' },
  { key: 'alipay_pay_config_list', label: '支付宝支付业务配置' },
  { key: 'wx_pay_config_list', label: '微信支付业务配置' },
  { key: 'unionpay_qrpayment_conf', label: '银联二维码支付业务配置' },
  { key: 'bankcard_payment_conf', label: '银行卡支付业务配置' },
  { key: 'acct_split_bunch_conf', label: '分账配置' },
  { key: 'busi_config', label: '日对账单和状态配置' },
  { key: 'device_config', label: '终端配置信息' },
  { key: 'agreement_info', label: '协议信息' },
  { key: 'file_list', label: '文件列表' },

  {
    key: 'allow_agentpay_flag',
    label: '是否开通代发业务',
    moduleName: '代发业务权限',
  },
  {
    key: 'agentpay_private_flag',
    label: '是否开通对私代发',
    moduleName: '代发业务权限',
  },
  { key: 'agent_cycle', label: '支持代发周期', moduleName: '代发业务权限' },
  {
    key: 'd0agentpay_config.fee_rate',
    label: 'D0代发费率',
    moduleName: '代发业务权限',
  },
  {
    key: 'd0agentpay_config.fix_amt',
    label: 'D0代发固定金额',
    moduleName: '代发业务权限',
  },
  {
    key: 'd1agentpay_config.fee_rate',
    label: 'D1代发费率',
    moduleName: '代发业务权限',
  },
  {
    key: 'd1agentpay_config.fix_amt',
    label: 'D1代发固定金额',
    moduleName: '代发业务权限',
  },
  {
    key: 't1agentpay_config.fee_rate',
    label: 'T1代发费率',
    moduleName: '代发业务权限',
  },
  {
    key: 't1agentpay_config.fix_amt',
    label: 'T1代发固定金额',
    moduleName: '代发业务权限',
  },
  {
    key: 'out_fee_flag',
    label: '代发手续费收取方式',
    moduleName: '代发业务权限',
    types: out_settle_flag_enums,
  },
  {
    key: 'fee_charge_type',
    label: '代发手续费收取类型',
    moduleName: '代发业务权限',
    types: fee_charge_type_enums,
  },
  {
    key: 'apply_limit_info.agent_pay_every_deal',
    label: '代发单笔额度(元)',
    moduleName: '代发业务权限',
  },
  {
    key: 'apply_limit_info.agent_pay_everyday',
    label: '代发单日额度(元)',
    moduleName: '代发业务权限',
  },
  {
    key: 'license_info.license_code',
    label: '营业执照号码',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.reg_name',
    label: '商户注册名称',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.license_validity_type',
    label: '证照有效期类型',
    moduleName: '营业执照',
    showType: '0',
  },
  {
    key: 'license_info.license_begin_date',
    label: '证照有效期起始日期',
    moduleName: '营业执照',
    showType: '0',
  },
  {
    key: 'license_info.license_end_date',
    label: '证照有效期结束日期',
    moduleName: '营业执照',
    showType: '0',
  },
  { key: 'license_info.license', label: '证照有效期', moduleName: '营业执照' },
  {
    key: 'license_info.reg_prov_id',
    label: '商户注册地址(省)',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_area_id',
    label: '商户注册地址(市)',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_district_id',
    label: '商户注册地址(区)',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_detail',
    label: '商户注册地址(详细信息)',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_',
    label: '商户地址',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'legal_person_info.legal_name',
    label: '法人姓名',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_type',
    label: '法人证件类型',
    types: cert_type_enum,
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_no',
    label: '法人证件号码',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_validity_type',
    label: '法人证件有效期类型',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_begin_date',
    label: '法人证件有效期起始日',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_end_date',
    label: '法人证件有效期到期日',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_date',
    label: '法人证件有效期到期日',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert',
    label: '法人证件有效期',
    moduleName: '法人信息',
  },
  {
    key: 'manage_info.busi_type',
    label: '经营类型',
    types: manage_info_busi_type_enums,
    moduleName: '经营信息',
  },
  {
    key: 'manage_info.ent_type',
    label: '公司类型',
    types: ent_type_enum,
    moduleName: '经营信息',
  },
  { key: 'manage_info.mcc', label: '所属行业(MCC)', moduleName: '经营信息' },
  { key: 'manage_info.short_name', label: '经营简称', moduleName: '经营信息' },
  { key: 'manage_info.en_name', label: '英文名称', moduleName: '经营信息' },
  {
    key: 'manage_info.receipt_name',
    label: '小票名称',
    moduleName: '经营信息',
  },
  {
    key: 'manage_info.service_phone',
    label: '客服电话',
    moduleName: '经营信息',
  },
  {
    key: 'manage_info.prov_id',
    label: '商户经营地址(省)',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.area_id',
    label: '商户经营地址(市)',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.district_id',
    label: '商户经营地址(区)',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.detail_addr',
    label: '商户经营地址(详细信息)',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.',
    label: '商户经营地址',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'contact_info.contact_name',
    label: '联系人姓名',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_mobile_no',
    label: '联系人手机号',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_email',
    label: '联系人电子邮箱',
    moduleName: '联系人信息',
  },
  { key: 'indv_info.name', label: '个人姓名', moduleName: '个人信息' },
  {
    key: 'indv_info.cert_type',
    label: '个人证件类型',
    types: cert_type_enum,
    moduleName: '基础信息',
  },
  { key: 'indv_info.cert_no', label: '个人证件号码', moduleName: '基础信息' },
  {
    key: 'indv_info.cert_validity_type',
    label: '个人证件有效期类型',
    moduleName: '基础信息',
  },
  {
    key: 'indv_info.cert_begin_date',
    label: '个人证件有效期起始日',
    moduleName: '基础信息',
  },
  {
    key: 'indv_info.cert_end_date',
    label: '个人证件有效期到期日',
    moduleName: '基础信息',
  },
  { key: 'indv_info.cert', label: '个人证件有效期', moduleName: '基础信息' },

  { key: 'indv_info.mobile_no', label: '手机号', moduleName: '基础信息' },
  { key: 'indv_info.email', label: '邮箱', moduleName: '基础信息' },
  {
    key: 'indv_info.prov_id',
    label: '商户地址(省)',
    moduleName: '基础信息',
    types: 'addr',
  },
  {
    key: 'indv_info.area_id',
    label: '商户地址(市)',
    moduleName: '基础信息',
    types: 'addr',
  },
  {
    key: 'indv_info.district_id',
    label: '商户地址(区)',
    moduleName: '基础信息',
    types: 'addr',
  },
  {
    key: 'indv_info.detail_addr',
    label: '商户地址(详细信息)',
    moduleName: '基础信息',
    types: 'addr',
  },
  {
    key: 'indv_info.',
    label: '商户地址',
    moduleName: '基础信息',
    types: 'addr',
  },
  {
    key: 'd0cash_config.open_flag',
    label: 'D0取现配置信息是否开通',
    types: y_or_n_status_enums,
    moduleName: 'D0取现配置',
  },
  {
    key: 'd0cash_config.rate_for_mula',
    label: '费率公式',
    moduleName: 'D0取现配置',
    showType: '0',
  },
  {
    key: 'd0cash_config.rate_for_mula_desc',
    label: '费率',
    moduleName: 'D0取现配置',
  },
  {
    key: 'd0cash_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: 'D0取现配置',
  },
  {
    key: 'd0cash_config.out_fee_flag',
    label: '是否开通结算手续费外扣',
    types: out_fee_flag_enums,
    moduleName: 'D0取现配置',
  },
  {
    key: 'd0cash_config.out_fee_huifu_id',
    label: '结算手续费外扣ID',
    moduleName: 'D0取现配置',
  },
  {
    key: 'd0cash_config.out_fee_acctid',
    label: '结算手续费外扣子账户号',
    moduleName: 'D0取现配置',
  },

  {
    key: 'dmcash_config.open_flag',
    label: 'DM实时取现是否开通',
    types: y_or_n_status_enums,
    moduleName: 'DM实时取现配置',
  },
  {
    key: 'dmcash_config.rate_for_mula',
    label: '费率公式',
    moduleName: 'DM实时取现配置',
    showType: '0',
  },
  {
    key: 'dmcash_config.rate_for_mula_desc',
    label: '费率',
    moduleName: 'DM实时取现配置',
  },
  {
    key: 'dmcash_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: 'DM实时取现配置',
  },
  {
    key: 'dmcash_config.out_fee_flag',
    label: '是否开通结算手续费外扣',
    types: out_fee_flag_enums,
    moduleName: 'DM实时取现配置',
  },
  {
    key: 'dmcash_config.out_fee_huifu_id',
    label: '结算手续费外扣ID',
    moduleName: 'DM实时取现配置',
  },
  {
    key: 'dmcash_config.out_fee_acctid',
    label: '结算手续费外扣子账户号',
    moduleName: 'DM实时取现配置',
  },
  {
    key: 't1cash_config.open_flag',
    label: 'T1取现配置信息是否开通',
    types: y_or_n_status_enums,
    moduleName: 'T1取现配置',
  },
  {
    key: 't1cash_config.rate_for_mula',
    label: '费率公式',
    moduleName: 'T1取现配置',
    showType: '0',
  },
  {
    key: 't1cash_config.rate_for_mula_desc',
    label: 'T1费率',
    moduleName: 'T1取现配置',
  },
  {
    key: 't1cash_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: 'T1取现配置',
  },
  {
    key: 't1cash_config.out_fee_flag',
    label: '否开通结算手续费外扣',
    types: out_fee_flag_enums,
    moduleName: 'T1取现配置',
  },
  {
    key: 't1cash_config.out_fee_huifu_id',
    label: '手续费外扣ID',
    moduleName: 'T1取现配置',
  },
  {
    key: 't1cash_config.out_fee_acctid',
    label: '手续费外扣子账户号',
    moduleName: 'T1取现配置',
  },
  {
    key: 'd1cash_config.open_flag',
    label: 'D1取现配置信息是否开通',
    types: y_or_n_status_enums,
    moduleName: 'D1取现配置',
  },
  {
    key: 'd1cash_config.rate_for_mula',
    label: '费率公式',
    moduleName: 'D1取现配置',
    showType: '0',
  },
  {
    key: 'd1cash_config.rate_for_mula_desc',
    label: '费率',
    moduleName: 'D1取现配置',
  },
  {
    key: 'd1cash_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: 'D1取现配置',
  },
  {
    key: 'd1cash_config.out_fee_flag',
    label: '是否开通结算手续费外扣',
    types: out_fee_flag_enums,
    moduleName: 'D1取现配置',
  },
  {
    key: 'd1cash_config.out_fee_huifu_id',
    label: '结算手续费外扣ID',
    moduleName: 'D1取现配置',
  },
  {
    key: 'd1cash_config.out_fee_acctid',
    label: '结算手续费外扣子账户号',
    moduleName: 'D1取现配置',
  },
  {
    key: 'card_info.card_type',
    label: '结算卡类型',
    types: card_type_enums,
    moduleName: '结算卡信息',
  },
  { key: 'card_info.mp', label: '银行卡绑定手机号', moduleName: '结算卡信息' },
  { key: 'card_info.card_name', label: '结算卡户名', moduleName: '结算卡信息' },
  { key: 'card_info.card_no', label: '结算卡号', moduleName: '结算卡信息' },
  {
    key: 'card_info.bank_code',
    label: '银行号',
    moduleName: '结算卡信息',
    showType: '0',
  },
  { key: 'card_info.bank_name', label: '银行名称', moduleName: '结算卡信息' },
  {
    key: 'card_info.branch_code',
    label: '支行联行号',
    moduleName: '结算卡信息',
  },
  { key: 'card_info.branch_name', label: '支行名称', moduleName: '结算卡信息' },
  {
    key: 'card_info.',
    label: '银行地区',
    moduleName: '结算卡信息',
    types: 'addr',
  },
  {
    key: 'card_info.prov_id',
    label: '银行所在省',
    moduleName: '结算卡信息',
    types: 'addr',
  },
  {
    key: 'card_info.area_id',
    label: '银行所在市',
    moduleName: '结算卡信息',
    types: 'addr',
  },
  {
    key: 'card_info.cert_type',
    label: '持卡人证件类型',
    types: cert_type_enum,
    moduleName: '结算卡信息',
  },
  {
    key: 'card_info.cert_no',
    label: '持卡人证件号码',
    moduleName: '结算卡信息',
  },
  {
    key: 'card_info.cert_validity_type',
    label: '持卡人证件有效期类型',
    moduleName: '结算卡信息',
  },
  {
    key: 'card_info.cert_begin_date',
    label: '持卡人证件有效期（起始）',
    moduleName: '结算卡信息',
  },
  {
    key: 'card_info.cert_end_date',
    label: '持卡人证件有效期（截止）',
    moduleName: '结算卡信息',
  },
  {
    key: 'card_info.cert',
    label: '持卡人证件有效期',
    moduleName: '结算卡信息',
  },
  {
    key: 'card_info.settle_config.open_flag',
    label: '结算配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '结算卡信息',
  },
  {
    key: 'settle_config.acct_id',
    label: '子账户号',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.open_flag',
    label: '结算支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '结算配置信息',
  },
  {
    key: 'ts_settle_config.open_flag',
    label: 'TS结算',
    types: y_or_n_open_enums,
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.settle_abstract',
    label: 'TS结算摘要',
    moduleName: '结算配置信息',
  },
  {
    key: 'ts_settle_config.out_settle_flag',
    label: 'TS结算手续费外扣标记',
    types: out_settle_flag_enums,
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.fee_charge_type',
    label: 'TS结算手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.out_settle_huifuid',
    label: 'TS结算手续费外扣ID',
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.out_settle_acctid',
    label: 'TS结算手续费外扣子账户',
    moduleName: 'TS结算配置',
  },

  {
    key: 'ts_settle_config.fee_type_a_settlement_list.min_fee_amt',
    label: '通用结算手续费最小值(元)',
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.fee_type_a_settlement_list.max_fee_amt',
    label: '通用结算手续费最大值(元)',
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.fee_type_a_settlement_list.constant_amt',
    label: '通用结算手续费固定金额(元)',
    moduleName: 'TS结算配置',
  },
  {
    key: 'ts_settle_config.fee_type_a_settlement_list.fixed_ratio',
    label: '通用结算手续费百分比(%)',
    moduleName: 'TS结算配置',
  },
  {
    key: 'settle_config.category',
    label: '结算方式',
    types: settle_config_category_enums,
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.fee_rate',
    label: '结算手续费费率',
    moduleName: '结算配置信息',
    showType: '0',
  },
  {
    key: 'settle_config.settle_cycle',
    label: '结算周期',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.token_no',
    label: 'token_no',
    moduleName: '结算配置信息',
    showType: '0',
  },
  {
    key: 'settle_config.settle_mer_level',
    label: '商户等级',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.settle_time',
    label: '结算时间',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.prior_settle_flag',
    label: '是否优先结算',
    types: y_or_n_status_enums,
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.settle_way',
    label: '结算方式',
    types: y_or_n_settle_way_enums,
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.min_amt',
    label: '起结金额(元)',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.remained_amt',
    label: '留存金额(元)',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.settle_batch_no',
    label: '结算批次',
    types: settle_batch_no_list_enums,
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.settle_abstract',
    label: '结算摘要',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.out_settle_flag',
    label: '手续费外扣标记',
    moduleName: '结算配置信息',
    types: out_settle_flag_enums,
  },
  {
    key: 'settle_config.out_settle_huifuid',
    label: '结算手续费外扣时的ID',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.out_settle_acctid',
    label: '结算手续费外扣时的子账户号',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.fee_type_a_settlement_list',
    label: '结算手续费配置，分为工作日，节假日，通用。',
    moduleName: '结算配置信息',
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.fee_type',
    label: '结算信息手续费类型',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.min_fee_amt',
    label: '节假日结算手续费最小值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
    showType: '0',
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.max_fee_amt',
    label: '节假日结算手续费最大值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
    showType: '0',
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.constant_amt',
    label: '节假日结算手续费固定金额',
    moduleName: '结算配置信息',
    types: fee_type_enums,
    showType: '0',
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.fixed_ratio',
    label: '节假日结算手续费百分比',
    moduleName: '结算配置信息',
    types: fee_type_enums,
    showType: '0',
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.H.min_fee_amt',
    label: '节假日结算手续费最小值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.H.max_fee_amt',
    label: '节假日结算手续费最大值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.H.constant_amt',
    label: '节假日结算手续费固定金额',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.H.fixed_ratio',
    label: '节假日结算手续费百分比',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.W.min_fee_amt',
    label: '工作日结算手续费最小值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.W.max_fee_amt',
    label: '工作日结算手续费最大值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.W.constant_amt',
    label: '工作日结算手续费固定金额',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.W.fixed_ratio',
    label: '工作日结算手续费百分比',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.A.min_fee_amt',
    label: '通用结算手续费最小值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.A.max_fee_amt',
    label: '通用结算手续费最大值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.A.constant_amt',
    label: '通用结算手续费固定金额(元)',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.A.fixed_ratio',
    label: '通用结算手续费百分比(%)',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.D.min_fee_amt',
    label: '手续费垫资结算手续费最小值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.D.max_fee_amt',
    label: '手续费垫资结算手续费最大值',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.D.constant_amt',
    label: '手续费垫资结算手续费固定金额',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'settle_config.fee_type_a_settlement_list.D.fixed_ratio',
    label: '手续费垫资结算手续费百分比',
    moduleName: '结算配置信息',
    types: fee_type_enums,
  },
  {
    key: 'alipay_payment_conf.open_flag',
    label: '支付宝支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_payment_conf.rate_for_mula',
    label: '费率公式',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_payment_conf.rate_for_mula_desc',
    label: '费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_payment_conf.out_fee_flag',
    label: '交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_payment_conf.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_payment_conf.out_fee_huifuid',
    label: '交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_payment_conf.out_fee_acctid',
    label: '交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_payment_conf.open_flag',
    label: '支付宝支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'wechat_payment_conf.rate_for_mula',
    label: '费率公式',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wechat_payment_conf.rate_for_mula_desc',
    label: '费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wechat_payment_conf.out_fee_flag',
    label: '交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wechat_payment_conf.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wechat_payment_conf.out_fee_huifuid',
    label: '交易手续费外扣ID',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wechat_payment_conf.out_fee_acctid',
    label: '交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.open_flag',
    label: '银联二维码线上支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.debit_rate_for_mula',
    label: '银联二维码线上借记卡费率公式',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.debit_rate_for_mula_desc',
    label: '银联二维码线上借记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.credit_rate_for_mula',
    label: '银联二维码线上贷记卡费率公式',
    moduleName: '银联支付业务配置',
    showType: '0',
  },
  {
    key: 'unionpay_qrpayment_online_conf.credit_rate_for_mula_desc',
    label: '银联二维码线上贷记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.open_flag',
    label: '银联二维码线下支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.debit_rate_for_mula',
    label: '银联二维码线下借记卡费率公式',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.debit_rate_for_mula_desc',
    label: '银联二维码线下借记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.credit_rate_for_mula',
    label: '银联二维码线下贷记卡费率公式',
    moduleName: '银联支付业务配置',
    showType: '0',
  },
  {
    key: 'unionpay_qrpayment_conf.credit_rate_for_mula_desc',
    label: '银联二维码线下贷记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.out_fee_flag',
    label: '银联二维码线下交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.fee_charge_type',
    label: '银联二维码线下交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.out_fee_huifuid',
    label: '银联二维码线下交易手续费外扣ID',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_conf.out_fee_acctid',
    label: '银联二维码线下交易手续费外扣子账户号',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.out_fee_flag',
    label: '银联二维码线上交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.fee_charge_type',
    label: '银联二维码线上交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.out_fee_huifuid',
    label: '银联二维码线上交易手续费外扣ID',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'unionpay_qrpayment_online_conf.out_fee_acctid',
    label: '银联二维码线上交易手续费外扣子账户号',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.open_flag',
    label: '支付宝支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.busi_type',
    label: 'ATU业务类型',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.fee_type',
    label: 'ATU费率类型',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.rate_for_mula',
    label: '费率公式',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.rate_for_mula_desc',
    label: '费率',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.out_fee_flag',
    label: '交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.out_fee_huifuid',
    label: '交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.out_fee_acctid',
    label: '交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
    showType: '0',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.01.open_flag',
    label: '线上支付宝正扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.01.rate_for_mula_desc',
    label: '线上支付宝正扫费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.01.out_fee_flag',
    label: '线上支付宝正扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.01.fee_charge_type',
    label: '线上支付宝正扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.01.out_fee_huifuid',
    label: '线上支付宝正扫交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.01.out_fee_acctid',
    label: '线上支付宝正扫交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.01.rate_for_mula_desc',
    label: '线上支付宝反扫费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.01.open_flag',
    label: '线上支付宝反扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.01.out_fee_flag',
    label: '线上支付宝反扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.01.fee_charge_type',
    label: '线上支付宝反扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.01.out_fee_huifuid',
    label: '线上支付宝反扫交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.01.out_fee_acctid',
    label: '线上支付宝反扫交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.01.open_flag',
    label: '线上支付宝JS交是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.01.rate_for_mula_desc',
    label: '线上支付宝JS费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.01.out_fee_flag',
    label: '线上支付宝JS交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.01.fee_charge_type',
    label: '线上支付宝JS交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.01.out_fee_huifuid',
    label: '线上支付宝JS交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.01.out_fee_acctid',
    label: '线上支付宝JS交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.02.open_flag',
    label: '线下支付宝正扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.02.rate_for_mula_desc',
    label: '线下支付宝正扫费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.02.out_fee_flag',
    label: '线下支付宝正扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.02.fee_charge_type',
    label: '线下支付宝正扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.02.out_fee_huifuid',
    label: '线下支付宝正扫交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_NATIVE.02.out_fee_acctid',
    label: '线下支付宝正扫交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.02.rate_for_mula_desc',
    label: '线下支付宝反扫费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.02.open_flag',
    label: '线下支付宝反扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.02.out_fee_flag',
    label: '线下支付宝反扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.02.fee_charge_type',
    label: '线下支付宝反扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.02.out_fee_huifuid',
    label: '线下支付宝反扫交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_MICROPAY.02.out_fee_acctid',
    label: '线下支付宝反扫交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.02.open_flag',
    label: '线下支付宝JS交是否开通',
    types: y_or_n_status_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.02.rate_for_mula_desc',
    label: '线下支付宝JS费率',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.02.out_fee_flag',
    label: '线下支付宝JS交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.02.fee_charge_type',
    label: '线下支付宝JS交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.02.out_fee_huifuid',
    label: '线下支付宝JS交易手续费外扣ID',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pay_config_list.A_JSAPI.02.out_fee_acctid',
    label: '线下支付宝JS交易手续费外扣子账户号',
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'alipay_pre_auth_flag',
    label: '支付宝预授权',
    types: y_or_n_open_enums,
    moduleName: '支付宝支付业务配置',
  },
  {
    key: 'wx_pay_config_list.open_flag',
    label: '微信支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.rate_for_mula',
    label: '费率公式',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.fee_type',
    label: 'ATU费率类型',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.busi_type',
    label: 'ATU业务类型',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.rate_for_mula_desc',
    label: '费率',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.out_fee_flag',
    label: '交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.out_fee_huifuid',
    label: '交易手续费外扣ID',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.out_fee_acctid',
    label: '交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
    showType: '0',
  },
  {
    key: 'wx_pay_config_list.T_MICROPAY.02.open_flag',
    label: '线下小程序是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MICROPAY.02.rate_for_mula_desc',
    label: '线下小程序费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MICROPAY.02.out_fee_flag',
    label: '线下小程序交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MICROPAY.02.fee_charge_type',
    label: '线下小程序交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MICROPAY.02.out_fee_huifuid',
    label: '线下小程序交易手续费外扣ID',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MICROPAY.02.out_fee_acctid',
    label: '线下小程序交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.02.open_flag',
    label: '线下公众号是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.02.rate_for_mula_desc',
    label: '线下公众号费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.02.out_fee_flag',
    label: '线下公众号交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.02.fee_charge_type',
    label: '线下公众号交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.02.out_fee_huifuid',
    label: '线下公众号交易手续费外扣ID',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.02.out_fee_acctid',
    label: '线下公众号交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.open_flag',
    label: '线上反扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.rate_for_mula_desc',
    label: '线上反扫费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.02.open_flag',
    label: '线下反扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.02.rate_for_mula_desc',
    label: '线下反扫费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.02.out_fee_flag',
    label: '线下反扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.02.fee_charge_type',
    label: '线下反扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.02.out_fee_huifuid',
    label: '线下反扫交易手续费外扣ID',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.02.out_fee_acctid',
    label: '线下反扫交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.01.open_flag',
    label: '线上公众号是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.01.rate_for_mula_desc',
    label: '线上公众号费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.01.out_fee_flag',
    label: '线上公众号交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.01.fee_charge_type',
    label: '线上公众号交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.01.out_fee_huifuid',
    label: '线上公众号交易手续费外扣ID',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_JSAPI.01.out_fee_acctid',
    label: '线上公众号交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.open_flag',
    label: '线上反扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.rate_for_mula_desc',
    label: '线上反扫费率',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.out_fee_flag',
    label: '线上反扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.fee_charge_type',
    label: '线上反扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.out_fee_huifuid',
    label: '线上反扫交易手续费外扣ID',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wx_pay_config_list.T_MINIAPP.01.out_fee_acctid',
    label: '线上反扫交易手续费外扣子账户号',
    moduleName: '微信支付业务配置',
  },
  {
    key: 'wechat_pay_pre_auth_flag',
    label: '是否开通微信预授权',
    types: y_or_n_status_enums,
    moduleName: '微信支付业务配置',
  },

  {
    key: 'union_pay_qr_config_list.U_NATIVE.open_flag',
    label: '正扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_NATIVE.debit_rate_for_mula_desc',
    label: '正扫借记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_NATIVE.credit_rate_for_mula_desc',
    label: '正扫贷记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_NATIVE.out_fee_flag',
    label: '正扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_NATIVE.fee_charge_type',
    label: '正扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_NATIVE.out_fee_huifuid',
    label: '正扫交易手续费外扣ID',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_NATIVE.out_fee_acctid',
    label: '正扫交易手续费外扣子账户号',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.open_flag',
    label: 'JS是否开通',
    types: y_or_n_status_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.debit_rate_for_mula_desc',
    label: 'JS借记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.credit_rate_for_mula_desc',
    label: 'JS贷记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.out_fee_flag',
    label: 'JS交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.fee_charge_type',
    label: 'JS交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.out_fee_huifuid',
    label: 'JS交易手续费外扣ID',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_JSAPI.out_fee_acctid',
    label: 'JS交易手续费外扣子账户号',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.open_flag',
    label: '反扫是否开通',
    types: y_or_n_status_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.debit_rate_for_mula_desc',
    label: '反扫借记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.credit_rate_for_mula_desc',
    label: '反扫贷记卡费率',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.out_fee_flag',
    label: '反扫交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.fee_charge_type',
    label: '反扫交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.out_fee_huifuid',
    label: '反扫交易手续费外扣ID',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'union_pay_qr_config_list.U_MICROPAY.out_fee_acctid',
    label: '反扫交易手续费外扣子账户号',
    moduleName: '银联支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.open_flag',
    label: '银行卡支付业务配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '银联支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.out_fee_huifu_id',
    label: '银行卡外扣ID',
    moduleName: '银行卡支付业务配置',
    showType: '0',
  },
  {
    key: 'bankcard_payment_conf.debit_rate_for_mula',
    label: '银行卡支付借记卡费率公式',
    moduleName: '银行卡支付业务配置',
    showType: '0',
  },
  {
    key: 'bankcard_payment_conf.debit_rate_for_mula_desc',
    label: '银行卡支付借记卡费率',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.credit_rate_for_mula',
    label: '银行卡支付贷记卡费率公式',
    moduleName: '银行卡支付业务配置',
    showType: '0',
  },
  {
    key: 'bankcard_payment_conf.credit_rate_for_mula_desc',
    label: '银行卡支付贷记卡费率',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.is_open_cloud_flag',
    label: '是否开通云闪付',
    types: y_or_n_status_enums,
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.cloud_debit_rate_for_mula',
    label: '云闪付支付借记卡费率公式',
    moduleName: '银行卡支付业务配置',
    showType: '0',
  },
  {
    key: 'bankcard_payment_conf.cloud_debit_rate_for_mula_desc',
    label: '云闪付支付借记卡费率',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.cloud_credit_rate_for_mula',
    label: '云闪付支付贷记卡费率公式',
    moduleName: '银行卡支付业务配置',
    showType: '0',
  },
  {
    key: 'bankcard_payment_conf.cloud_credi_rate_for_mula_desc',
    label: '云闪付支付贷记卡费率',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.is_open_small_flag',
    label: '是否开通小额双免',
    types: is_open_small_flag_enums,
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.small_fee_rate_for_mula',
    label: '小额双免费率公式',
    moduleName: '银行卡支付业务配置',
    showType: '0',
  },
  {
    key: 'bankcard_payment_conf.small_fee_rate_for_mula_desc',
    label: '小额双免费率',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.small_free_amt',
    label: '小额双免单笔限额(元)',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.out_fee_flag',
    label: '交易手续费外扣标记',
    types: out_fee_flag_enums,
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.out_fee_huifuid',
    label: '交易手续费外扣ID',
    moduleName: '银行卡支付业务配置',
  },
  {
    key: 'bankcard_payment_conf.out_fee_acctid',
    label: '交易手续费外扣子账户号',
    moduleName: '银行卡支付业务配置',
  },
  { key: 'union_reg_code', label: '现场注册号', moduleName: '银联优惠减免' },

  {
    key: 'file_list.file_type',
    label: '文件类型',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F01',
    label: '法人身份证正反面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F02',
    label: '法人身份证正面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F03',
    label: '法人身份证反面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F04',
    label: '股东身份证正反面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F05',
    label: '股东身份证正面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F06',
    label: '股东身份证反面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F07',
    label: '营业执照',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F08',
    label: '开户许可证',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F09',
    label: '合作协议照片',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F10',
    label: '工商局变更回执',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F11',
    label: '变更申请表',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F12',
    label: '对公账户材料',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F13',
    label: '银行卡正面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F14',
    label: '银行卡反面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F15',
    label: '授权委托书',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F16',
    label: '股东股权材料',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F17',
    label: '其他照片1',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F18',
    label: '其他照片2',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F19',
    label: '其他照片3',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F20',
    label: '其他照片4',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F21',
    label: '其他照片5',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F22',
    label: '店铺门头照图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F23',
    label: '其他照片7',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F24',
    label: '店铺内景图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  //0902 映射label F22，24，49，50 都是门头照片
  // {
  //   key: 'file_list.file_type.F49',
  //   label: '其他照片8',
  //   types: file_list_enum,
  //   moduleName: '文件类型',
  // },
  // {
  //   key: 'file_list.file_type.F50',
  //   label: '其他照片6',
  //   types: file_list_enum,
  //   moduleName: '文件类型',
  // },
  {
    key: 'file_list.file_type.F49',
    label: '店铺内景照片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F50',
    label: '店铺门头照图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F25',
    label: '其他照片9',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F26',
    label: '其他照片10',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F27',
    label: '联系人身份证正反面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F28',
    label: '联系人身份证正面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F29',
    label: '联系人身份证反面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F30',
    label: '法人护照人像面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F31',
    label: '法人港澳台通行证正面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F32',
    label: '法人其它证件照片',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F33',
    label: '联系人护照人像面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F34',
    label: '联系人港澳台通行证正面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F35',
    label: '联系人其它证件照片',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F36',
    label: '股东护照人像面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F37',
    label: '股东港澳台通行证正面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F38',
    label: '股东其它证件照片',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F39',
    label: '渠道商主体切换材料',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F40',
    label: '个人信息身份证人像面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F41',
    label: '个人信息身份证国徽面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F42',
    label: '个人信息护照正面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F43',
    label: '个人信息港澳台通行证正面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F44',
    label: '个人信息其他证据照片',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F45',
    label: '登记证书',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F46',
    label: '单位证明函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F47',
    label: '企业特殊资质图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F48',
    label: '营业执照授权函图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F51',
    label: '支付宝直连应用私钥',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F52',
    label: '支付宝直连appid的公钥证书路径',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F53',
    label: '微信直连应用私钥{ key: 请求证书}',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F54',
    label: '微信直连支付宝公钥{ key: 加密证书}',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F55',
    label: '结算人身份证正面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F56',
    label: '结算人身份证反面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F57',
    label: '组织机构代码证',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F58',
    label: '税务登记证书',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F60',
    label: '小程序截图截图一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F61',
    label: '小程序截图截图二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F62',
    label: '小程序截图截图三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F63',
    label: '小程序截图截图四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F64',
    label: '小程序截图截图五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F65',
    label: 'APP首页截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F66',
    label: 'APP尾页截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F67',
    label: 'APP应用内截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F68',
    label: 'APP支付页截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F69',
    label: '网站授权函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F70',
    label: '企业微信页面截图一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F71',
    label: '企业微信页面截图二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F72',
    label: '企业微信页面截图三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F73',
    label: '企业微信页面截图四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F74',
    label: '企业微信页面截图五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F75',
    label: '特殊资质图片一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F76',
    label: '特殊资质图片二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F77',
    label: '特殊资质图片三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F78',
    label: '特殊资质图片四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F79',
    label: '特殊资质图片五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F80',
    label: '优惠费率活动补充材料一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F81',
    label: '优惠费率活动补充材料二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F82',
    label: '优惠费率活动补充材料三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F83',
    label: '优惠费率活动补充材料四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F84',
    label: '优惠费率活动补充材料五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F85',
    label: '微信直连额外补充材料一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F86',
    label: '微信直连额外补充材料二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F87',
    label: '微信直连额外补充材料三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F88',
    label: '微信直连额外补充材料四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F89',
    label: '微信直连额外补充材料五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F90',
    label: '法人开户承诺函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F91',
    label: '法人开户意愿视频',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F95',
    label: '公众号页面截图一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F96',
    label: '公众号页面截图二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F97',
    label: '公众号页面截图三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F98',
    label: '公众号页面截图四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F99',
    label: '公众号页面截图五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F100',
    label: '持卡人护照人像面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F101',
    label: '持卡人港澳台通行证正面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F102',
    label: '持卡人其它证件照片',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F103',
    label: '持卡人身份证人像面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F104',
    label: '持卡人身份证国徽面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F105',
    label: '店铺收银台',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F106',
    label: '法人手持营业执照',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F107',
    label: '法人手持身份证',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F108',
    label: '门店真实经营地址（百度截图）',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F109',
    label: '商户机打小票照片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F110',
    label: 'ICP备案截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F111',
    label: '支付宝申诉成功截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F112',
    label: '微信申诉成功截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F113',
    label: '异常情况原因说明函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F114',
    label: '订单信息',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F115',
    label: '物流信息',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F116',
    label: '协议',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F117',
    label: '其他',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F118',
    label: '交易APP/小程序截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F119',
    label: '商户日常业务描述',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F120',
    label: '支付宝间联私钥',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F121',
    label: '支付宝间连公钥',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F123',
    label: '现场注册号1',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F125',
    label: '现场注册号2',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F124',
    label: '商户资料包',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F219',
    label: '补充说明文件',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F220',
    label: '医疗许可证',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F221',
    label: '出款方法人身份证（正面）',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F222',
    label: '出款方法人身份证（反面）',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F223',
    label: '出款方营业执照',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F224',
    label: '出款方银行卡正面照',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F225',
    label: '被分账方法人身份证（正面）',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F226',
    label: '被分账方法人身份证（反面）',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F227',
    label: '被分账方营业执照',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F228',
    label: '被分账方银行卡正面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F229',
    label: '经营场景照片-内景照',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F230',
    label: '经营场景照片-门头照',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F231',
    label: '经营场景照片-其他',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F232',
    label: '出款方与被分帐方场景合作协议',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F233',
    label: '特殊行业资质证明材料',
    types: file_list_enum,
    moduleName: '文件类型',
  },

  // 线上业务附件资料
  {
    label: '资质-《增值电信业务经营许可证》',
    key: 'file_list.file_type.F301',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-平台用户开户协议',
    key: 'file_list.file_type.F346',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-供应商协议',
    key: 'file_list.file_type.F353',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '凭证-发货记录/物流凭证',
    key: 'file_list.file_type.F364',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《拍卖经营批准证书》',
    key: 'file_list.file_type.F331',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-如包含艺术品交易:《艺术品收藏证书》',
    key: 'file_list.file_type.F312',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '凭证-实物商品交易记录/凭证',
    key: 'file_list.file_type.F363',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-与平台商家的合作协议',
    key: 'file_list.file_type.F338',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-若涉及在线视频课程需提供《信息网络传播视听节目许可证》',
    key: 'file_list.file_type.F311',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-平台与学校合作协议',
    key: 'file_list.file_type.F345',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-合作学校相应资质',
    key: 'file_list.file_type.F351',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-教师从业资格证书',
    key: 'file_list.file_type.F349',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '入驻商家如涉及“医疗相关”需补充医药平台相关类目',
    key: 'file_list.file_type.F359',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '入驻商家如涉及“直播娱乐”，需补充直播娱乐服务平台类目',
    key: 'file_list.file_type.F358',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '入驻商家如涉及“物流运输”，需补充物流运输平台类目',
    key: 'file_list.file_type.F360',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《食品经营许可证》（食品经营者在一个经营场所从事食品经营活动）',
    key: 'file_list.file_type.F330',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《食品生产许可证》（从事食品生产、食品销售、餐饮服务）',
    key: 'file_list.file_type.F329',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《预包装食品销售备案凭证》（仅销售预包装食品）',
    key: 'file_list.file_type.F319',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《营业执照》（营业执照范围涉及酒类或初级食用农产品相关）',
    key: 'file_list.file_type.F321',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-仓储照片',
    key: 'file_list.file_type.F318',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-采购协议',
    key: 'file_list.file_type.F357',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '其他-该类目包含母婴、生鲜、酒类等',
    key: 'file_list.file_type.F362',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《化妆品生产许可证》',
    key: 'file_list.file_type.F333',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《委托加工协议》',
    key: 'file_list.file_type.F327',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-化妆品备案截图',
    key: 'file_list.file_type.F315',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '其他-该类目包含玩具、鞋类、箱包、家电、3c等',
    key: 'file_list.file_type.F361',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《营业执照》经营范围内需含“贵金属销售”。',
    key: 'file_list.file_type.F320',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-品牌授权',
    key: 'file_list.file_type.F347',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-黄金珠宝正品鉴定资料',
    key: 'file_list.file_type.F350',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-游戏版号',
    key: 'file_list.file_type.F303',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-游戏版权方:《计算机软件著作权登记证书》',
    key: 'file_list.file_type.F302',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-代理方/运营方:游戏版权方的授权协议',
    key: 'file_list.file_type.F354',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《网络文化经营许可证》',
    key: 'file_list.file_type.F328',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《信息网络传播视听节目许可证》',
    key: 'file_list.file_type.F326',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-用户开户/注册协议',
    key: 'file_list.file_type.F339',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-艺术家本人签署的授权销售/入驻合作协议',
    key: 'file_list.file_type.F341',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-数字艺术品业务申明函',
    key: 'file_list.file_type.F344',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-艺术家从业资质、艺术家作品所有权证明',
    key: 'file_list.file_type.F340',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《互联网药品信息服务资格证书》',
    key: 'file_list.file_type.F334',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《药品生产许可证》',
    key: 'file_list.file_type.F324',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-相应合作协议',
    key: 'file_list.file_type.F342',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《药品经营许可证》',
    key: 'file_list.file_type.F325',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-医疗器械生产企业',
    key: 'file_list.file_type.F305',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《医疗器械生产许可证》',
    key: 'file_list.file_type.F322',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《医疗器械经营许可证》',
    key: 'file_list.file_type.F323',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-医疗器械网络交易服务第三方平台备案凭证（食药监局颁发）',
    key: 'file_list.file_type.F304',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-医疗机构主体-卫生健康部门的《设置医疗机构批准书》',
    key: 'file_list.file_type.F306',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-医疗机构主体-《医疗机构执业许可证》（范围均需含“互联网诊疗”或名称含“互联网医院”等相关内容）',
    key: 'file_list.file_type.F307',

    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-医疗服务平台-合作医院《医疗执业机构许可证》',
    key: 'file_list.file_type.F308',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-与医疗机构的合作协议',
    key: 'file_list.file_type.F337',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-陆路:《道路运输经营许可证》',
    key: 'file_list.file_type.F313',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-铁路:《铁路运输许可证》',
    key: 'file_list.file_type.F310',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-海运:《省级航运部门备案证明》',
    key: 'file_list.file_type.F316',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-空运:《公共航空运输企业经营许可证》',
    key: 'file_list.file_type.F314',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-危险品:《道路危险货物运输许可证》',
    key: 'file_list.file_type.F309',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-仓储地租赁地址、照片',
    key: 'file_list.file_type.F356',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-仓储地租赁合同',
    key: 'file_list.file_type.F355',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-合作协议',
    key: 'file_list.file_type.F352',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '资质-《快递业务经营许可证》',
    key: 'file_list.file_type.F332',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '代发纸质协议',
    key: 'file_list.file_type.F243',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-快递公司合作协议',
    key: 'file_list.file_type.F348',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '协议-租赁地地址、照片',
    key: 'file_list.file_type.F336',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    label: '其他材料',
    key: 'file_list.file_type.F367',
    types: file_list_enum,
    moduleName: '文件类型',
  },

  { key: 'file_list.file_id', label: '文件ID', showType: '0' },
  { key: 'file_list.file_name', label: '文件名称', showType: '0' },
  {
    key: 'acct_split_bunch_conf.open_flag',
    label: '分账配置是否开通',
    types: y_or_n_status_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.channel_type',
    label: '渠道类型',
    types: channel_type_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.acct_id',
    label: '账户号',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.acct_split_bunch_list',
    label: '分账明细',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.rule_origin',
    label: '分账规则来源',
    types: rule_origin_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.repeal_flag',
    label: '分账是否支持撤销交易',
    types: y_or_n_status_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.refund_flag',
    label: '分账是否支持退货交易',
    types: y_or_n_status_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.div_flag',
    label: '分账开关',
    types: y_or_n_status_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.scene',
    label: '分账场景',
    types: sceneEnums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.capital_model',
    label: '资金模式',
    types: capital_model_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.apply_ratio',
    label: '最大分账比例',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.no_fee_div_flag',
    types: y_or_n_status_enums,
    label: '是否净值分账',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.start_type',
    types: startTypeEnums,
    label: '生效类型',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.fee_rate',
    label: '分账比例',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.huifu_id',
    label: 'Id',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.acct_id',
    label: '账户号',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.fee_charge_type',
    label: '分账手续费收取方式',
    types: fee_charge_type_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.fee_formula_desc_rate',
    label: '分账手续费费率（%）',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.fee_formula_desc_fee',
    label: '分账手续费固定金额（元）',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.out_fee_flag',
    label: '分账手续费扣收类型',
    types: out_fee_flag_enums,
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.out_fee_huifuid',
    label: '分账手续费外扣商户号',
    moduleName: '分账配置',
  },
  {
    key: 'acct_split_bunch_conf.out_fee_acctid',
    label: '分账手续费外扣账户号',
    moduleName: '分账配置',
  },
  {
    key: 'busi_config.check_order_type',
    label: '对账单类型',
    types: busi_config_check_order_type_enums,
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.recon_send_flag',
    label: '是否开通日对账单与交易应答推送',
    types: y_or_n_status_enums,
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.send_type',
    label: '推送文件类型',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.recon_type',
    label: '交易对账单类型',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.sac_send_flag',
    label: '是否开通分账交易推送业务',
    types: y_or_n_status_enums,
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.recon_send_email',
    label: '日对账单推送邮箱',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.ftp_addr',
    label: '日对账单推送FTP地址',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.ftp_user',
    label: '访问FTP用户名',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.ftp_pwd',
    label: '访问FTP密码',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.recon_resp_addr',
    label: '交易应答返回地址',
    moduleName: '日对账单和状态配置',
  },
  {
    key: 'busi_config.status',
    label: '状态',
    types: busi_config_status_enums,
    moduleName: '商户状态',
  },
  {
    key: 'busi_config.upd_status_reason',
    label: '状态变更原因',
    moduleName: '商户状态',
  },
  {
    key: 'device_config.apply_name',
    label: '申请人',
    moduleName: '终端配置信息',
  },
  {
    key: 'device_config.apply_phone',
    label: '申请人电话',
    moduleName: '终端配置信息',
  },
  {
    key: 'device_config.apply_num',
    label: '申请数量',
    moduleName: '终端配置信息',
  },
  {
    key: 'device_config.apply_desc',
    label: '申请说明',
    moduleName: '终端配置信息',
  },
  {
    key: 'device_config.install_addr',
    label: '装机地址',
    moduleName: '终端配置信息',
  },
  {
    key: 'device_config.device_count',
    label: '已有终端数量',
    moduleName: '终端配置信息',
  },
  {
    key: 'mer_business_type_name',
    label: '商户业务类型',
    moduleName: '线上支付业务附件材料',
  },
  {
    key: 'apply_limit_info.online_pay_total_every_deal',
    label: '申请线上支付单笔总额度(元)',
    moduleName: '线上支付业务附件材料',
  },
  {
    key: 'apply_limit_info.online_pay_total_everyday',
    label: '申请线上支付单日总额度(元)',
    moduleName: '线上支付业务附件材料',
  },
  {
    key: 'apply_limit_info.offline_gateway_pay_every_deal',
    label: '商户预计提升线下网关支付交易额度-每笔',
    moduleName: '线上支付业务附件材料',
  },
  {
    key: 'apply_limit_info.offline_gateway_pay_everyday',
    label: '商户预计提升线下网关支付交易额度-每日',
    moduleName: '线上支付业务附件材料',
  },
  {
    key: 'agreement_info.agreement_type',
    label: '协议类型',
    types: agreement_info_agreement_type,
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.agreement_no',
    label: '协议号',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.agreement_model',
    label: '协议模板号',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.agreement_name',
    label: '协议模板名称',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.sign_date',
    label: '签约日期',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.signdate',
    label: '签约日期',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.agree_begin_date',
    label: '协议开始日期',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.agree_end_date',
    label: '协议结束日期',
    moduleName: '协议信息',
  },
  { key: 'agreement_info.agree', label: '协议日期', moduleName: '协议信息' },
  {
    key: 'agreement_info.sign_type',
    label: '签约类型',
    moduleName: '协议信息',
    types: agreement_info_sign_type,
  },
  {
    key: 'agreement_info.signatory_name',
    label: '代签约人姓名',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.signatory_phone',
    label: '代签约人手机号',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.signatory_card_no',
    label: '代签约人身份证号',
    moduleName: '协议信息',
  },
  {
    key: 'agreement_info.identity_front_file_id',
    label: '代签约人身份证人像面',
    moduleName: '协议信息',
    type: 'pic',
  },
  {
    key: 'agreement_info.identity_back_file_id',
    label: '代签约人身份证国徽面',
    moduleName: '协议信息',
    type: 'pic',
  },
  {
    key: 'agreement_info.auth_file_id',
    label: '法人授权书',
    moduleName: '协议信息',
    type: 'pic',
  },
  {
    key: 'online_pay_confile_type.',
    label: '网银支付费率配置',
    moduleName: '网银支付费率配置',
  },
];

// 商户属性-线上业务
const onlineInfoEnums = [
  { key: 'quick_pay_conf', label: '快捷支付' },
  { key: 'online_pay_conf', label: '网银支付' },
  { key: 'web_pay_config', label: '手机WAP支付' },
  { key: 'out_ord_fund_merge_config', label: '平台收款资金归集' },
  {
    key: 'quick_pay_conf.open_flag',
    label: '是否开通快捷支付',
    types: y_or_n_status_enums,
    moduleName: '快捷支付',
  },
  {
    key: 'quick_pay_conf.exempt_sms_open_flag',
    label: '是否开通快捷免短业务',
    types: y_or_n_status_enums,
    moduleName: '快捷支付',
  },
  {
    key: 'quick_pay_conf.exempt_sms_max_amt',
    label: '快捷免短信支付额度',
    moduleName: '快捷支付',
  },
  {
    key: 'quick_pay_conf.credit_string',
    label: '快捷支付贷记卡',
    moduleName: '快捷支付',
  },
  {
    key: 'quick_pay_conf.debit_string',
    label: '快捷支付借记卡',
    moduleName: '快捷支付',
  },

  {
    key: 'apply_limit_info.quick_pay_every_deal',
    label: '快捷支付单笔额度(元)',
    moduleName: '快捷支付',
  },
  {
    key: 'apply_limit_info.quick_pay_everyday',
    label: '快捷支付单日额度(元)',
    moduleName: '快捷支付',
  },
  {
    key: 'quick_pay_conf.out_fee_flag',
    label: '快捷手续费收取方式',
    moduleName: '快捷支付',
    types: out_settle_flag_enums,
  },
  {
    key: 'quick_pay_conf.payment_method',
    label: '快捷手续费收取类型',
    moduleName: '快捷支付',
    types: fee_charge_type_enums,
  },
  {
    key: 'online_pay_conf.open_flag',
    label: '是否开通网银支付',
    types: y_or_n_status_enums,
    moduleName: '网银支付',
  },
  {
    key: 'online_pay_conf.credit_string',
    label: '网银支付B2C贷记卡',
    moduleName: '网银支付',
  },
  {
    key: 'online_pay_conf.debit_string',
    label: '网银支付B2C借记卡',
    moduleName: '网银支付',
  },
  {
    key: 'online_pay_conf.b2b_string',
    label: '网银支付B2B',
    moduleName: '网银支付',
  },
  {
    key: 'apply_limit_info.online_pay_every_deal',
    label: '网银支付单笔额度(元)',
    moduleName: '网银支付',
  },
  {
    key: 'apply_limit_info.online_pay_everyday',
    label: '网银支付单日额度(元)',
    moduleName: '网银支付',
  },
  {
    key: 'online_pay_conf.out_fee_flag',
    label: '网银手续费收取方式',
    moduleName: '网银支付',
    types: out_settle_flag_enums,
  },
  {
    key: 'online_pay_conf.payment_method',
    label: '网银手续费收取类型',
    moduleName: '网银支付',
    types: fee_charge_type_enums,
  },
  {
    key: 'web_pay_config.open_flag',
    label: '是否开通手机WAP支付',
    types: y_or_n_status_enums,
    moduleName: '手机WAP支付',
  },
  {
    key: 'web_pay_config.credit_string',
    label: '手机WAP支付贷记卡',
    moduleName: '手机WAP支付',
  },
  {
    key: 'web_pay_config.debit_string',
    label: '手机WAP支付借记卡',
    moduleName: '手机WAP支付',
  },
  {
    key: 'apply_limit_info.web_pay_every_deal',
    label: '手机WAP支付单笔额度(元)',
    moduleName: '手机WAP支付',
  },
  {
    key: 'apply_limit_info.web_pay_everyday',
    label: '手机WAP支付单日额度(元)',
    moduleName: '手机WAP支付',
  },
  {
    key: 'web_pay_config.out_fee_flag',
    label: '手机WAP支付手续费收取方式',
    moduleName: '手机WAP支付',
    types: out_settle_flag_enums,
  },
  {
    key: 'web_pay_config.payment_method',
    label: '手机WAP支付手续费收取类型',
    moduleName: '手机WAP支付',
    types: fee_charge_type_enums,
  },
  { key: 'withhold_pay_conf', label: '代扣' },
  {
    key: 'withhold_pay_conf.open_flag',
    label: '是否开通代扣支付',
    types: y_or_n_status_enums,
    moduleName: '代扣',
  },
  {
    key: 'offline_gateway_pay_config.open_flag',
    label: '是否开通大额转账支付业务',
    types: y_or_n_status_enums,
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.apply_type',
    label: '调账标识申请类型',
    types: offline_apply_type_flag_enums,
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.fee_rate',
    label: '大额转账支付手续费率(%)',
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.fix_amt',
    label: '大额转账支付固定收取手续费(元)',
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.out_fee_flag',
    label: '交易手续费扣除方式',
    types: out_settle_flag_enums,
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.out_fee_huifuid',
    label: '外扣商户号',
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.out_fee_acctid',
    label: '外扣账户号',
    moduleName: '大额转账支付配置',
  },
  {
    key: 'offline_gateway_pay_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '大额转账支付配置',
  },
  {
    key: 'out_ord_fund_merge_config.open_flag',
    label: '是否开通全域资金管理',
    types: y_or_n_status_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.auto_enter_acct_flag',
    label: '是否自动入账',
    types: y_or_n_status_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.batch_auto_acct_flag',
    label: '是否开通批量入账',
    types: y_or_n_status_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.batch_no',
    label: '批量入账时间',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.fee_min_amt',
    label: '保底手续费(元)',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.fee_charge_type',
    label: '交易手续费收取类型',
    types: fee_charge_type_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.out_fee_flag',
    label: '是否开通手续费外扣',
    types: out_settle_flag_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.out_fee_huifuid',
    label: '手续费外扣ID',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_ord_fund_merge_config.out_fee_acctid',
    label: '手续费外扣子账户号',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.card_type',
    label: '账户类型',
    types: card_type_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.card_name',
    label: '账户名称',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.card_no',
    label: '账户卡号',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.bank_name',
    label: '开户行名称',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.branch_name',
    label: '支行名称',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.mp',
    label: '银行卡绑定手机号',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_card.open_licence_no',
    label: '开户许可证核准号',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_open_fees.fee_fix_amt',
    label: '电子户开户费(元)',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_open_fees.fee_charge_type',
    label: '开户费收取类型',
    types: fee_charge_type_enums,
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_open_fees.out_fee_huifuid',
    label: '外扣ID',
    moduleName: '全域资金管理',
  },
  {
    key: 'out_order_acct_open_fees.out_fee_acctid',
    label: '外扣子账户号',
    moduleName: '全域资金管理',
  },
];

// 渠道商属性
const channel_info_enums = [
  { key: 'product_id', label: '产品编号', showType: '0' },
  { key: 'huifu_id', label: '商户ID', showType: '0' },
  { key: 'upper_huifu_id', label: '渠道商ID', showType: '0' },
  { key: 'cust_type', label: '渠道商属性' },
  { key: 'channel_ent_info', label: '企业基本信息' },
  { key: 'channel_indv_info', label: '个人基本信息' },
  { key: 'card_info', label: '结算卡信息' },

  {
    key: 'manage_info.short_name',
    label: '渠道商简称',
    moduleName: '经营信息',
  },
  {
    key: 'manage_info.service_phone',
    label: '客服电话',
    moduleName: '经营信息',
  },
  {
    key: 'manage_info.',
    label: '经营地址',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.prov_id',
    label: '经营地址（省）',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.area_id',
    label: '经营地址（市）',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.district_id',
    label: '经营地址（区）',
    moduleName: '经营信息',
    types: 'addr',
  },
  {
    key: 'manage_info.detail_addr',
    label: '经营详细地址',
    moduleName: '经营信息',
    types: 'addr',
  },
  { key: 'license_info.reg_name', label: '注册名称', moduleName: '营业执照' },
  {
    key: 'license_info.reg_fund',
    label: '注册资本(元)',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.paid_in_fund',
    label: '实缴资本(元)',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.established_time',
    label: '成立时间',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.license',
    label: '营业执照有效期',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.license_code',
    label: '营业执照编号',
    moduleName: '营业执照',
  },
  {
    key: 'license_info.license_validity_type',
    label: '证照有效期类型',
    moduleName: '营业执照',
    showType: '0',
  },
  {
    key: 'license_info.license_begin_date',
    label: '营业执照有效期开始日期',
    moduleName: '营业执照',
    showType: '0',
  },
  {
    key: 'license_info.license_end_date',
    label: '营业执照有效期截止日期',
    moduleName: '营业执照',
    showType: '0',
  },
  {
    key: 'license_info.reg_',
    label: '注册地址',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_prov_id',
    label: '注册地址（省）',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_area_id',
    label: '注册地址（市）',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_district_id',
    label: '注册地址（区）',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'license_info.reg_detail',
    label: '注册详细地址',
    moduleName: '营业执照',
    types: 'addr',
  },
  {
    key: 'legal_person_info.legal_name',
    label: '法人姓名',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert',
    label: '法人证件有效期',
    moduleName: '法人信息',
    types: cert_type_enum,
  },
  {
    key: 'legal_person_info.legal_cert_type',
    label: '法人证件类型',
    moduleName: '法人信息',
    types: cert_type_enum,
  },
  {
    key: 'legal_person_info.legal_cert_no_mask',
    label: '法人证件号码掩码',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_no_cipher',
    label: '法人证件号码密文',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_validity_type',
    label: '法人证件有效期类型',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_begin_date',
    label: '法人证件有效期起始日',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_end_date',
    label: '法人证件有效期到期日',
    moduleName: '法人信息',
  },
  {
    key: 'legal_person_info.legal_cert_no',
    label: '法人证件号码',
    moduleName: '法人信息',
  },
  {
    key: 'contact_info.contact_name',
    label: '联系人姓名',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_mobile_no_mask',
    label: '联系人手机号掩码',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_mobile_no_cipher',
    label: '联系人手机号密文',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_email_mask',
    label: '联系人电子邮箱掩码',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_email_cipher',
    label: '联系人电子邮箱密文',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_mobile_no',
    label: '联系人手机号',
    moduleName: '联系人信息',
  },
  {
    key: 'contact_info.contact_email',
    label: '联系人电子邮箱',
    moduleName: '联系人信息',
  },

  { key: 'indv_info.name', label: '姓名', moduleName: '个人渠道商信息' },
  {
    key: 'indv_info.cert_type',
    label: '证件类型',
    moduleName: '个人渠道商信息',
    types: cert_type_enum,
  },
  {
    key: 'indv_info.cert_no_mask',
    label: '证件号掩码',
    moduleName: '个人渠道商信息',
  },
  {
    key: 'indv_info.cert_no_cipher',
    label: '证件号密文',
    moduleName: '个人渠道商信息',
  },
  {
    key: 'indv_info.cert_validity_type',
    label: '证件有效期类型',
    moduleName: '个人渠道商信息',
    showType: '0',
  },
  { key: 'indv_info.cert', label: '证件有效期', moduleName: '个人渠道商信息' },
  { key: 'indv_info.mobile_no', label: '手机号', moduleName: '个人渠道商信息' },
  { key: 'indv_info.email', label: '电子邮箱', moduleName: '个人渠道商信息' },
  {
    key: 'indv_info.',
    label: '地址',
    moduleName: '个人渠道商信息',
    types: 'addr',
  },
  {
    key: 'indv_info.prov_id',
    label: '地址（省）',
    moduleName: '个人渠道商信息',
    types: 'addr',
  },
  {
    key: 'indv_info.area_id',
    label: '地址（市）',
    moduleName: '个人渠道商信息',
    types: 'addr',
  },
  {
    key: 'indv_info.district_id',
    label: '地址（区）',
    moduleName: '个人渠道商信息',
    types: 'addr',
  },
  {
    key: 'indv_info.detail_addr',
    label: '地址（详细信息）',
    moduleName: '个人渠道商信息',
    types: 'addr',
  },

  {
    key: 'card_info.card_type',
    label: '账户类型',
    moduleName: '结算账户信息',
    types: card_type_enums,
  },
  {
    key: 'card_info.card_name',
    label: '银行账户名',
    moduleName: '结算账户信息',
  },
  { key: 'card_info.card_no', label: '银行账号', moduleName: '结算账户信息' },
  {
    key: 'card_info.',
    label: '银行所在地',
    moduleName: '结算账户信息',
    types: 'addr',
  },
  {
    key: 'card_info.prov_id',
    label: '银行所在地（省）',
    moduleName: '结算账户信息',
    types: 'addr',
  },
  {
    key: 'card_info.area_id',
    label: '银行所在地（市）',
    moduleName: '结算账户信息',
    types: 'addr',
  },
  {
    key: 'card_info.bank_code',
    label: '银行名称',
    moduleName: '结算账户信息',
    showType: '0',
  },
  { key: 'card_info.bank_name', label: '银行名称', moduleName: '结算账户信息' },
  {
    key: 'card_info.branch_name',
    label: '支行名称',
    moduleName: '结算账户信息',
  },
  { key: 'card_info.branch_code', label: '联行号', moduleName: '结算账户信息' },

  {
    key: 'file_list.file_type',
    label: '文件类型',
    types: file_list_enum,
    moduleName: '其他材料',
    showType: '0',
  },
  {
    key: 'file_list.file_id',
    label: '文件ID',
    moduleName: '其他材料',
    showType: '0',
  },
  {
    key: 'file_list.file_name',
    label: '文件名称',
    moduleName: '其他材料',
    showType: '0',
  },
  {
    key: 'file_list.file_type.F01',
    label: '法人身份证正反面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F02',
    label: '法人身份证正面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F03',
    label: '法人身份证反面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F04',
    label: '股东身份证正反面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F05',
    label: '股东身份证正面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F06',
    label: '股东身份证反面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F07',
    label: '营业执照',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F08',
    label: '开户许可证',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F09',
    label: '合作协议照片',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F10',
    label: '工商局变更回执',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F11',
    label: '变更申请表',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F12',
    label: '对公账户材料',
    types: file_list_enum,
    moduleName: '营业信息',
  },
  {
    key: 'file_list.file_type.F13',
    label: '银行卡正面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F14',
    label: '银行卡反面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F15',
    label: '授权委托书',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F16',
    label: '股东股权材料',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F17',
    label: '其他照片1',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F18',
    label: '其他照片2',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F19',
    label: '其他照片3',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F20',
    label: '其他照片4',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F21',
    label: '其他照片5',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F22',
    label: '店铺门头照图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F23',
    label: '其他照片7',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F24',
    label: '店铺内景图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F49',
    label: '其他照片8',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F50',
    label: '其他照片6',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F25',
    label: '其他照片9',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F26',
    label: '其他照片10',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F27',
    label: '联系人身份证正反面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F28',
    label: '联系人身份证正面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F29',
    label: '联系人身份证反面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F30',
    label: '法人护照人像面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F31',
    label: '法人港澳台通行证正面',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F32',
    label: '法人其它证件照片',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F33',
    label: '联系人护照人像面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F34',
    label: '联系人港澳台通行证正面',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F35',
    label: '联系人其它证件照片',
    types: file_list_enum,
    moduleName: '联系人信息',
  },
  {
    key: 'file_list.file_type.F36',
    label: '股东护照人像面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F37',
    label: '股东港澳台通行证正面',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F38',
    label: '股东其它证件照片',
    types: file_list_enum,
    moduleName: '股东信息',
  },
  {
    key: 'file_list.file_type.F39',
    label: '渠道商主体切换材料',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F40',
    label: '个人信息身份证人像面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F41',
    label: '个人信息身份证国徽面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F42',
    label: '个人信息护照正面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F43',
    label: '个人信息港澳台通行证正面',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F44',
    label: '个人信息其他证据照片',
    types: file_list_enum,
    moduleName: '基础信息',
  },
  {
    key: 'file_list.file_type.F45',
    label: '登记证书',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F46',
    label: '单位证明函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F47',
    label: '企业特殊资质图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F48',
    label: '营业执照授权函图片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F51',
    label: '支付宝直连应用私钥',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F52',
    label: '支付宝直连appid的公钥证书路径',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F53',
    label: '微信直连应用私钥{ key: 请求证书}',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F54',
    label: '微信直连支付宝公钥{ key: 加密证书}',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F55',
    label: '结算人身份证正面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F56',
    label: '结算人身份证反面',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F57',
    label: '组织机构代码证',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F58',
    label: '税务登记证书',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F60',
    label: '小程序截图截图一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F61',
    label: '小程序截图截图二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F62',
    label: '小程序截图截图三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F63',
    label: '小程序截图截图四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F64',
    label: '小程序截图截图五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F65',
    label: 'APP首页截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F66',
    label: 'APP尾页截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F67',
    label: 'APP应用内截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F68',
    label: 'APP支付页截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F69',
    label: '网站授权函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F70',
    label: '企业微信页面截图一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F71',
    label: '企业微信页面截图二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F72',
    label: '企业微信页面截图三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F73',
    label: '企业微信页面截图四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F74',
    label: '企业微信页面截图五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F75',
    label: '特殊资质图片一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F76',
    label: '特殊资质图片二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F77',
    label: '特殊资质图片三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F78',
    label: '特殊资质图片四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F79',
    label: '特殊资质图片五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F80',
    label: '优惠费率活动补充材料一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F81',
    label: '优惠费率活动补充材料二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F82',
    label: '优惠费率活动补充材料三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F83',
    label: '优惠费率活动补充材料四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F84',
    label: '优惠费率活动补充材料五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F85',
    label: '微信直连额外补充材料一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F86',
    label: '微信直连额外补充材料二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F87',
    label: '微信直连额外补充材料三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F88',
    label: '微信直连额外补充材料四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F89',
    label: '微信直连额外补充材料五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F90',
    label: '法人开户承诺函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F91',
    label: '法人开户意愿视频',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F95',
    label: '公众号页面截图一',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F96',
    label: '公众号页面截图二',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F97',
    label: '公众号页面截图三',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F98',
    label: '公众号页面截图四',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F99',
    label: '公众号页面截图五',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F100',
    label: '持卡人护照人像面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F101',
    label: '持卡人港澳台通行证正面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F102',
    label: '持卡人其它证件照片',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F103',
    label: '持卡人身份证人像面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F104',
    label: '持卡人身份证国徽面',
    types: file_list_enum,
    moduleName: '持卡人信息',
  },
  {
    key: 'file_list.file_type.F105',
    label: '店铺收银台',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F106',
    label: '法人手持营业执照',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F107',
    label: '法人手持身份证',
    types: file_list_enum,
    moduleName: '法人信息',
  },
  {
    key: 'file_list.file_type.F108',
    label: '门店真实经营地址（百度截图）',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F109',
    label: '商户机打小票照片',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F110',
    label: 'ICP备案截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F111',
    label: '支付宝申诉成功截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F112',
    label: '微信申诉成功截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F113',
    label: '异常情况原因说明函',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F114',
    label: '订单信息',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F115',
    label: '物流信息',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F116',
    label: '协议',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F117',
    label: '其他',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F118',
    label: '交易APP/小程序截图',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F119',
    label: '商户日常业务描述',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F120',
    label: '支付宝间联私钥',
    types: file_list_enum,
    moduleName: '文件类型',
  },
  {
    key: 'file_list.file_type.F121',
    label: '支付宝间连公钥',
    types: file_list_enum,
    moduleName: '文件类型',
  },
];

// 商户状态
const mer_status_enums = [
  { id: 4, key: '4', label: '正常' },
  { id: 5, key: '5', label: '冻结' },
  { id: 6, key: '6', label: '注销/关闭' },
];

// 新BFF商户状态
const new_mer_status_enums = [
  { id: 4, key: 'N', label: '正常' },
  { id: 5, key: 'F', label: '冻结' },
  { id: 6, key: 'C', label: '注销/关闭' },
];

// 支付渠道
const PAYMENT_CHANNEL_ENUMS = [
  { key: '01', label: '刷卡' },
  { key: '02', label: '银联二维码' },
  { key: '03', label: '银联统一支付' },
  { key: '04', label: '微信' },
  { key: '05', label: '支付宝' },
  { key: '06', label: '数字货币' },
  { key: '07', label: '网银' },
  { key: '08', label: '快捷' },
  { key: '09', label: '代发' },
  { key: '10', label: '代扣' },
  { key: '11', label: '手机WAP支付' },
  { key: '12', label: '转账' },
  { key: '13', label: '其它' },
];

//通道类型【交易相关】
export const trade_channel_type_list_enums = [
  { key: '010', label: '汇数间连' },
  { key: '000', label: '非签名合利宝' },
  { key: '100', label: '签名模式合利宝' },
  { key: '001', label: '工行数币' },
  { key: '002', label: '邮储数币' },
  { key: '003', label: '中行数币' },
  { key: '004', label: '建行数币' },
  { key: '005', label: '农行数币' },
  { key: '006', label: '交行数币' },
  { key: '007', label: '网商数币' },
  { key: '008', label: '微众数币' },
  { key: '009', label: '非签名随行付' },
];

//经营类型
export const operational_type_list = [
  { key: '01', label: '线下' },
  // { key: '02', label: '线上' },
  { key: '03', label: '非盈利类' },
  { key: '04', label: '缴费类' },
  { key: '05', label: '保险类' },
  { key: '06', label: '私立院校' },
  // { key: '07', label: '线下零售' },
  // { key: '08', label: '餐饮/食品' },
  // { key: '09', label: '票务/旅游' },
  // { key: '10', label: '教育/培训' },
  // { key: '11', label: '生活/咨询服务' },
  // { key: '12', label: '娱乐/健身服务' },
  // { key: '13', label: '医疗' },
  // { key: '14', label: '收藏/拍卖' },
  // { key: '15', label: '物流/快递' },
  // { key: '16', label: '公益' },
  // { key: '17', label: '通讯' },
  // { key: '18', label: '金融/保险' },
  // { key: '19', label: '网络虚拟服务' },
  // { key: '20', label: '生活缴费' },
  // { key: '21', label: '酒店' },
  // { key: '22', label: '家居' },
  // { key: '23', label: '电商团购' },
  // { key: '24', label: '彩票' },
  // { key: '25', label: '时尚' },
  // { key: '26', label: '公共事业缴费' },
  // { key: '27', label: '房地产' },
  // { key: '28', label: '交通运输服务类' },
  // { key: '29', label: '机械/电子' },
  // { key: '30', label: '软件' },
  // { key: '31', label: '装饰' },
  // { key: '32', label: '苗木/绿化' },
  // { key: '33', label: '母婴/玩具' },
  // { key: '34', label: '收藏/宠物' },
  // { key: '35', label: '书籍/音像/文具' },
  // { key: '36', label: '平台商' },
  // { key: '37', label: '数码' },
  // { key: '38', label: '数字娱乐' },
  // { key: '39', label: '境外' },
  // { key: '40', label: '预付卡' },
  // { key: '41', label: '直销' },
  // { key: '42', label: '众筹' },
  // { key: '99', label: '其他' }
];

// eslint-disable-next-line @fone/func-annotation
export const operational_type_list_idnv = [
  { key: '01', label: '线下' },
  // { key: '02', label: '线上' },
  // { key: '03', label: '非盈利类' },
  // { key: '04', label: '缴费类' },
  // { key: '05', label: '保险类' },
  // { key: '06', label: '私立院校' }
  // { key: '07', label: '线下零售' },
  // { key: '08', label: '餐饮/食品' },
  // { key: '09', label: '票务/旅游' },
  // { key: '10', label: '教育/培训' },
  // { key: '11', label: '生活/咨询服务' },
  // { key: '12', label: '娱乐/健身服务' },
  // { key: '13', label: '医疗' },
  // { key: '14', label: '收藏/拍卖' },
  // { key: '15', label: '物流/快递' },
  // { key: '16', label: '公益' },
  // { key: '17', label: '通讯' },
  // { key: '18', label: '金融/保险' },
  // { key: '19', label: '网络虚拟服务' },
  // { key: '20', label: '生活缴费' },
  // { key: '21', label: '酒店' },
  // { key: '22', label: '家居' },
  // { key: '23', label: '电商团购' },
  // { key: '24', label: '彩票' },
  // { key: '25', label: '时尚' },
  // { key: '26', label: '公共事业缴费' },
  // { key: '27', label: '房地产' },
  // { key: '28', label: '交通运输服务类' },
  // { key: '29', label: '机械/电子' },
  // { key: '30', label: '软件' },
  // { key: '31', label: '装饰' },
  // { key: '32', label: '苗木/绿化' },
  // { key: '33', label: '母婴/玩具' },
  // { key: '34', label: '收藏/宠物' },
  // { key: '35', label: '书籍/音像/文具' },
  // { key: '36', label: '平台商' },
  // { key: '37', label: '数码' },
  // { key: '38', label: '数字娱乐' },
  // { key: '39', label: '境外' },
  // { key: '40', label: '预付卡' },
  // { key: '41', label: '直销' },
  // { key: '42', label: '众筹' },
  // { key: '99', label: '其他' }
];

// eslint-disable-next-line @fone/func-annotation
const getEnumsForKey = (enums, key) => {
  const arr2 = enums.filter((item) => item.key === key);
  // eslint-disable-next-line @fone/if-annotation
  if (arr2.length === 0) {
    return key;
  }
  return arr2[0];
};

// eslint-disable-next-line @fone/func-annotation
const getEnumsKeyForId = (enums, id) => {
  const arr2 = enums.filter((item) => item.id === id);
  // eslint-disable-next-line @fone/if-annotation
  if (arr2.length === 0) {
    return id;
  }
  return arr2[0].key;
};
// eslint-disable-next-line @fone/func-annotation
const getEnumsItemsForId = (enums, id1, id2) => {
  const arr2 = enums.filter((item) => id1 <= item.id && item.id <= id2);
  // eslint-disable-next-line @fone/if-annotation
  if (arr2.length === 0) {
    return [];
  }
  return arr2;
};

// eslint-disable-next-line @fone/func-annotation
const getEnumsItemsForKey = (enums, key) => {
  const arr2 = enums.filter((item) => key === item.key);
  // eslint-disable-next-line @fone/if-annotation
  if (arr2.length === 0) {
    return [];
  }
  return arr2;
};
// eslint-disable-next-line @fone/func-annotation
const getEnumsLabelForKey = (enums, key) => {
  const arr2 = enums.filter((item) => item.key === key);
  // eslint-disable-next-line @fone/if-annotation
  if (arr2.length === 0) {
    return key;
  }
  return arr2[0].label;
};
/**
 * @description: 找到枚举值中对应的值
 * @param {arr} enums 枚举值数组
 * @param {string} key 对应的key
 * @param {string} value 对应的value
 * @return {string} 对应key的value值转换
 */
const getEnumsValueForKey = (enums, key, val) => {
  const currentItem = enums.filter((item) => item.key === key);
  if (currentItem[0]?.types) {
    return getEnumsLabelForKey(currentItem[0].types, val);
  }
  return val || '';
};

// eslint-disable-next-line @fone/func-annotation
const getEnumsModuleNameForKey = (enums, key) => {
  const arr2 = enums.filter((item) => item.key === key);
  // eslint-disable-next-line @fone/if-annotation
  if (arr2.length === 0) {
    return key;
  }
  return arr2[0].moduleName;
};

// SPIN定义的子账户类型
const SPIN_ACCT_TYPE_MAP = {
  '01': '基本户',
  '02': '现金户',
  '03': '延迟户',
  '04': '钱包户',
  '05': '充值户',
  '06': '微信预授权延迟户',
  '07': '锡商记账账户',
  '08': '支付补贴过渡户',
  '09': '营销户',
};

// 协议信息
const AGREEMENT_INFO_ENUMS = {
  AGREEMENT_TYPE: '0',
  AGREEMENT_MODEL_PROD: IDS.AGREEMENT_MODEL_PROD, // 生产环境模板号
  AGREEMENT_MODEL_DEV: IDS.AGREEMENT_MODEL_DEV, // 集成环境模板号
};

// 借贷记标识
const DC_TYPE_MAP = {
  '00': '借记',
  '01': '贷记',
  '02': 'B2B',
};
// 账务状态
const ACCT_STAT_ENUMS = [
  { label: '全部', key: '' },
  { label: '成功', key: 'S' },
  { label: '失败', key: 'F' },
  { label: '处理中', key: 'P' },
  { label: '初始化', key: 'I' },
];
// 商户白名单管理枚举值map
const MERCHANT_WHITE_LIST_MAP = {
  applyStatusMap: {
    0: '待审核',
    1: '已完成',
    2: '已拒绝',
    9: '已撤销',
  },
  applyTypeMap: {
    '': '全部',
    M16: '商户加白名单申请',
    M17: '理财POS卡bin加白申请',
    M18: '支付宝加白申请',
  },
};
// 商户使用场景
const MER_SCENE_MAP = [
  {
    value: '301',
    label: '入驻',
  },
  {
    value: '302',
    label: '业务变更',
  },
  {
    value: '303',
    label: '通途开票',
  },
  {
    value: '304',
    label: '资金归集授权',
  },
];

// 渠道商使用场景
const CHNL_SCENE_MAP = [
  {
    value: '201',
    label: '入驻',
  },
  {
    value: '202',
    label: '业务变更',
  },
  {
    value: '203',
    label: '总部分支开户',
  },
];

// 电子协议管理 涉及枚举map
const AGREEMENT_DEMO_MAP = {
  // 使用场景多级选择框数据
  usageSceneMap: [
    {
      value: '3',
      label: '商户',
      children: MER_SCENE_MAP,
    },
    {
      value: '2',
      label: '渠道商',
      children: CHNL_SCENE_MAP,
    },
  ],
  // 使用场景
  sceneCodeMap: {
    201: '渠道商-入驻',
    202: '渠道商-业务变更',
    203: '渠道商-总部分支开户',
    301: '商户-入驻',
    302: '商户-业务变更',
    303: '商户-通途开票',
    304: '商户-资金归集授权',
    306: '聚合入驻',
  },
  // 适用层级
  levelTypeMap: {
    1: '产品',
    2: '渠道商',
  },
  // 规则状态
  statusMap: {
    0: '停用',
    1: '启用',
  },
  // 合同主体
  chnlTypeMap: {
    11915: '测试',
    99998: '支付',
    '00002': '上海汇徕米信息科技有限公司',
    '00003': '上海汇涵信息科技服务有限公司',
  },
  // 合同状态
  signStatusMap: {
    2: '异常',
    3: '待签约 ',
    4: '签约中',
    5: '签约完成',
    6: '已失效',
    7: '已拒签',
    8: '签约失败',
  },
  // 协议签约方
  signModeMap: {
    jiafang: '甲方',
    yifang: '乙方',
    bingfang: '丙方',
    dingfang: '丁方',
  },
  // 协议签约方式
  signModeTypeMap: {
    A: '自动',
    M: '手动',
  },
};

//01-标准费率线上 02-标准费率线下 03-非盈利费率 04-缴费费率 05-保险费率 06-行业活动费率
//07-校园餐饮费率 08-中小幼费率   09-非在线教培
const fee_types_enums = [
  { key: '01', label: '标准费率线上' },
  { key: '02', label: '标准费率线下' },
  { key: '03', label: '非盈利费率' },
  { key: '04', label: '缴费费率' },
  { key: '05', label: '保险费率' },
  { key: '06', label: '行业活动费率' },
  { key: '07', label: '校园餐饮费率' },
  { key: '08', label: '中小幼费率' },
  { key: '09', label: '非在线教培' },
];
// 电子签约状态
const ELECTRONIC_SIGNING_STATUS = {
  0: {
    text: '无需协议',
    color: 'status_default',
  },
  2: {
    text: '创建合同异常（缺少模板）',
    color: 'status_error',
  },
  3: {
    text: '待签约',
    color: 'status_default',
  },
  4: {
    text: '签约中',
    color: 'status_default',
  },
  5: {
    text: '签约完成',
    color: 'status_success',
  },
  6: {
    text: '已失效',
    color: 'status_error',
  },
  7: {
    text: '已拒签',
    color: 'status_error',
  },
  8: {
    text: '签约失败',
    color: 'status_error',
  },
};

// 服务商控台商户类型
const MERCH_TYPE = [
  { label: '平台商户', value: '2' },
  { label: '商户', value: '1' },
  { label: '门店', value: '0' },
];
// 商户控台商户类型
const PLATFORM_MERCH_TYPE = [
  { label: '商户', value: '1' },
  { label: '门店', value: '0' },
];
// 微信消费者投诉-投诉状态枚举值
const COMPLAINT_STATE_LIST = [
  { label: '全部', value: 'ALL' },
  { label: '待处理', value: 'PENDING' },
  { label: '处理中', value: 'PROCESSING' },
  { label: '已处理完成', value: 'PROCESSED' },
];
// 当前投诉协商记录的操作类型，
const COMPLAINT_OPERATION_TYPE = {
  USER_CREATE_COMPLAINT: '用户提交投诉',
  USER_CONTINUE_COMPLAINT: '用户继续投诉',
  USER_RESPONSE: '用户留言',
  PLATFORM_RESPONSE: '平台留言',
  MERCHANT_RESPONSE: '商户留言',
  MERCHANT_CONFIRM_COMPLETE: '商户处理完成',
  COMPLAINT_PARTIAL_REFUNDED_SYSTEM_MESSAGE: '投诉单发起部分退款系统通知',
  USER_CREATE_COMPLAINT_SYSTEM_MESSAGE: '用户提交投诉系统通知',
  COMPLAINT_FULL_REFUNDED_SYSTEM_MESSAGE: '投诉单发起全额退款系统通知',
  USER_CONTINUE_COMPLAINT_SYSTEM_MESSAGE: '用户继续投诉系统通知',
  COMPLAINT_REFUND_RECEIVED_SYSTEM_MESSAGE: '投诉单退款到账系统通知',
  USER_REVOKE_COMPLAINT: '用户主动撤诉',
  USER_COMFIRM_COMPLAINT: '用户确认投诉解决',
  PLATFORM_HELP_APPLICATION: '平台催办',
  USER_APPLY_PLATFORM_HELP: '申请协助',
  MERCHANT_APPROVE_REFUND: '商户同意退款申请',
  MERCHANT_REFUSE_RERUND: '商户拒绝退款申请, 此时操作内容里展示拒绝原因',
  USER_SUBMIT_SATISFACTION: '用户提交满意度调查结果,此时操作内容里会展示满意度分数',
  SERVICE_ORDER_CANCEL: '用户取消服务订单',
  SERVICE_ORDER_COMPLETE: '用户完成服务订单',
};
// 微信行业类目-企业
const WX_INDUSTRY_CATEGORY_ENTERPRISE = [
  {
    key: '756',
    label: '提供网上交易场所或信息服务的业务、通讯业务、财经类业务及其他平台服务',
    pid: '1',
    feeType: '01',
  },
  {
    key: '796',
    label: '信贷还款/典当',
    pid: '1',
    feeType: '01',
  },
  {
    key: '797',
    label: '财经、众筹服务',
    pid: '1',
    feeType: '01',
  },
  {
    key: '758',
    label: '餐饮、零售、交通出行等实体业务',
    pid: '1',
    feeType: '02',
  },
  {
    key: '788',
    label: '民办高等教育、党费',
    pid: '1',
    feeType: '03',
  },
  {
    key: '760',
    label: '民生缴费、公共交通服务',
    pid: '1',
    feeType: '04',
  },
  {
    key: '757',
    label: '保险业务',
    pid: '1',
    feeType: '05',
  },
  {
    key: '759',
    label: '民办学历教育',
    pid: '1',
    feeType: '08',
  },
  {
    key: '771',
    label: '游戏、在线音视频等虚拟业务',
    pid: '1',
    feeType: '10',
  },
];
// 微信行业类目-个体户
const WX_INDUSTRY_CATEGORY_SELF = [
  {
    key: '761',
    label: '提供网上交易场所或信息服务的业务、通讯业务、财经类业务及其他平台服务',
    pid: '2',
    feeType: '01',
  },
  {
    key: '809',
    label: '线上虚拟充值业务',
    pid: '2',
    feeType: '01',
  },
  {
    key: '762',
    label: '餐饮、零售、交通出行等实体业务',
    pid: '2',
    feeType: '02',
  },
  {
    key: '786',
    label: '民生缴费、公共交通服务',
    pid: '2',
    feeType: '04',
  },
];
// 微信行业类目-事业单位
const WX_INDUSTRY_CATEGORY_GOV = [
  {
    key: '773',
    label: '提供网上交易场所或信息服务的业务、通讯业务、财经类业务及其他平台服务',
    pid: '3',
    feeType: '01',
  },
  {
    key: '763',
    label: '缴费类业务',
    pid: '3',
    feeType: '02',
  },
  {
    key: '765',
    label: '教育、医疗、公益及政府单位缴税/费',
    pid: '3',
    feeType: '03',
  },
  {
    key: '764',
    label: '民生缴费、公共交通服务',
    pid: '3',
    feeType: '04',
  },
];
// 微信行业类目-社会组织
const WX_INDUSTRY_CATEGORY_SOCIAL = [
  {
    key: '774',
    label: '提供网上交易场所或信息服务的业务、通讯业务、财经类业务及其他平台服务',
    pid: '4',
    feeType: '01',
  },
  {
    key: '766',
    label: '医疗、缴费等业务',
    pid: '4',
    feeType: '02',
  },
  {
    key: '769',
    label: '民办高等教育、公益服务',
    pid: '4',
    feeType: '03',
  },
  {
    key: '768',
    label: '民生缴费、公共交通服务',
    pid: '4',
    feeType: '04',
  },
  {
    key: '767',
    label: '民办学历教育',
    pid: '4',
    feeType: '08',
  },
];

// 微信行业类目-政府机关
const WX_INDUSTRY_CATEGORY_GOV_OFFICE = [
  {
    key: '794',
    label: '提供餐饮、交通出行等实体业务',
    pid: '6',
    feeType: '02',
  },
  {
    key: '793',
    label: '政府机关缴税/费',
    pid: '6',
    feeType: '03',
  },
];
// 微信行业类目-小微
const WX_INDUSTRY_CATEGORY_MICRO = [
  {
    key: '770',
    label: '餐饮、零售、交通出行等实体业务',
    pid: '5',
    feeType: '02',
  },
  {
    key: '775',
    label: '提供网上交易场所或信息服务的业务',
    pid: '5',
    feeType: '01',
  },
];
// 微信行业类目企业级连选择options
const WX_INDUSTRY_CATEGORY_OPTIONS = [
  {
    key: '1',
    label: '企业',
    children: WX_INDUSTRY_CATEGORY_ENTERPRISE,
  },
  {
    key: '2',
    label: '个体户',
    children: WX_INDUSTRY_CATEGORY_SELF,
  },
  {
    key: '3',
    label: '事业单位',
    children: WX_INDUSTRY_CATEGORY_GOV,
  },
  {
    key: '4',
    label: '社会组织',
    children: WX_INDUSTRY_CATEGORY_SOCIAL,
  },
  {
    key: '6',
    label: '政府机关',
    children: WX_INDUSTRY_CATEGORY_GOV_OFFICE,
  },
];
// 微信行业类目分类
const WX_INDUSTRY_GROUPS = [
  {
    key: '1',
    label: '线上',
    feeType: '01',
  },
  {
    key: '2',
    label: '线下',
    feeType: '02',
  },
  {
    key: '4',
    label: '非盈利',
    feeType: '03',
  },
  {
    key: '8',
    label: '缴费',
    feeType: '04',
  },
  {
    key: '16',
    label: '保险',
    feeType: '05',
  },
  {
    key: '32',
    label: '中小幼',
    feeType: '08',
  },
  {
    key: '64',
    label: '游戏',
    feeType: '10',
  },
];
// 微信行业类目枚举数据集合
const WX_INDUSTRY_CATEGORY_ENUMS = [
  ...WX_INDUSTRY_CATEGORY_ENTERPRISE,
  ...WX_INDUSTRY_CATEGORY_SELF,
  ...WX_INDUSTRY_CATEGORY_GOV,
  ...WX_INDUSTRY_CATEGORY_SOCIAL,
  ...WX_INDUSTRY_CATEGORY_MICRO,
  ...WX_INDUSTRY_CATEGORY_GOV_OFFICE,
];

// 交易汇总终端类型列表
const DEVICE_LIST = [
  { key: '01', label: '智能POS' },
  { key: '02', label: '扫码POS' },
  { key: '03', label: '云音箱' },
  { key: '04', label: '台牌' },
  { key: '05', label: '云打印' },
  { key: '06', label: '扫脸设备' },
  { key: '07', label: '收银机' },
  { key: '08', label: '收银助手' },
  { key: '09', label: '传统POS' },
  { key: '10', label: '一体音箱' },
  { key: '11', label: '虚拟终端' },
];

// 终端类型
const TERMINAL_TYPE = [
  {
    label: '全部',
    value: '',
  },
  {
    label: '智能POS',
    value: '01',
  },
  {
    label: '扫码POS',
    value: '02',
  },
  {
    label: '云音箱',
    value: '03',
  },
  {
    label: '台牌',
    value: '04',
  },
  {
    label: '云打印',
    value: '05',
  },
  {
    label: '扫脸设备',
    value: '06',
  },
  {
    label: '收银机',
    value: '07',
  },
  {
    label: '收银助手',
    value: '08',
  },
  {
    label: '传统POS',
    value: '09',
  },
  {
    label: '一体音箱',
    value: '10',
  },
  {
    label: '虚拟终端',
    value: '11',
  },
];

export const bank_mode_list = [
  { key: 'BFJ', label: '备付金模式' },
  { key: 'SNYH', label: '银行模式' },
];

export const fund_freeze_stat_list = [
  { key: 'FREEZE', label: '冻结' },
  { key: 'UNFREEZE', label: '解冻' },
];

// 交易方式
const MEANS_OF_TRANSACTION = [
  {
    label: '全部',
    value: '',
  },
  {
    label: '刷卡',
    value: '01',
  },
  {
    label: '银联二维码',
    value: '02',
  },
  {
    label: '银联统一支付',
    value: '03',
  },
  {
    label: '微信',
    value: '04',
  },
  {
    label: '支付宝',
    value: '05',
  },
  {
    label: '数字货币',
    value: '06',
  },
  {
    label: '网银',
    value: '07',
  },
  {
    label: '快捷',
    value: '08',
  },
  {
    label: '代发',
    value: '09',
  },
  {
    label: '代扣',
    value: '10',
  },
  {
    label: '手机网页支付',
    value: '11',
  },
  {
    label: '转账',
    value: '12',
  },
  {
    label: '全域资金管理',
    value: '21',
  },
  {
    label: '银行大额支付',
    value: '22',
  },
  {
    label: '分期支付',
    value: '23',
  },
];

//新 通道类型【交易相关】
export const trade_channel_type_list_enums_new = [
  { key: '01', label: '' },
  { key: '02', label: '数字货币' },
  { key: '03', label: '合利宝' },
  { key: '04', label: '随行付' },
];

export default {
  validity_type_enums,
  floor_fee_busi_type_enums,
  // 申请单状态
  apply_status_enums,
  NOT_ARCHIVED_APPLY_STATUS_ENUMS,
  ARCHIVED_APPLY_STATUS_ENUMS,
  // 申请单类型
  apply_type_enums,
  // 商户申请单类型
  mer_apply_type_enums,
  // 代理商申请单类型
  agent_apply_type_enums,
  // 申请单来源
  apply_source_enums,
  // 商户性质
  nature_enums,

  // 交易类型
  trans_type_enums,

  // 商户状态
  mer_status_enums,
  new_mer_status_enums,
  // 支付渠道
  PAYMENT_CHANNEL_ENUMS,

  orgStatus,

  signStatus,

  bank_list,

  // 申请单查询类型
  apply_query_type_enums,
  // 商户属性
  mer_info_enums,
  onlineInfoEnums,
  // 渠道商属性
  channel_info_enums,
  // 状态
  apply_modify_type_enums,
  // 渠道商属性/企业类型
  cust_type_enums,

  level_enums,
  // SPARDA结算信息手续费类型枚举
  fee_type_enums,
  // 渠道商类型
  channel_type_enums,
  // 账户类型
  card_type_enums,
  // 有联权限状态类型
  group_code_status_enums,

  y_or_n_status_enums,

  // 结算方式枚举值
  y_or_n_settle_way_enums,
  // 是否优先结算
  y_or_n_priority_settle_flag_enums,
  // 证件类型
  cert_type_enum,

  LEGAL_CERT_FRONT_MAP,

  ORGANIZATION_APPLY_TYPE_ENUM,

  file_list_enum,

  fq_bank_card_column_enums,

  fee_model_enums,

  ent_way_enums,

  getEnumsForKey,

  getEnumsKeyForId,

  getEnumsLabelForKey,
  getEnumsValueForKey,

  getEnumsItemsForId,

  getEnumsItemsForKey,

  getEnumsModuleNameForKey,

  unionpay_mchnt_type,

  settle_batch_no_list_enums,

  wechat_activity_type_list_enums,
  alipay_activity_type_list_enums,
  mer_type_list_enums,

  policy_status_list_enums,
  policy_profit_operator_list_enums,
  policy_profit_condition_channel_list_enums,
  policy_profit_condition_merchant_list_enums,
  policy_condition_type_list_enums,

  webhook_mode_type_list_enums,

  settle_stat_list_enums,
  express_stat_list_enums,
  policy_channel_id_list_enums,
  policy_type_name_enums,
  bank_status_enums,
  trade_channel_type_list_enums,
  operational_type_list,
  operational_type_list_idnv,
  device_busi_type_list,

  SPIN_ACCT_TYPE_MAP,

  AGREEMENT_INFO_ENUMS,

  DC_TYPE_MAP,
  ACCT_STAT_ENUMS,
  MERCHANT_WHITE_LIST_MAP,
  AGREEMENT_DEMO_MAP,
  aliPayDirectPayment,
  fee_types_enums,
  offline_apply_type_flag_enums,
  fee_charge_type_enums,
  out_settle_flag_enums,
  ELECTRONIC_SIGNING_STATUS,
  MERCH_TYPE,
  PLATFORM_MERCH_TYPE,
  COMPLAINT_STATE_LIST,
  COMPLAINT_OPERATION_TYPE,
  WX_INDUSTRY_CATEGORY_OPTIONS,
  WX_INDUSTRY_CATEGORY_ENUMS,
  WX_INDUSTRY_CATEGORY_MICRO,
  WX_INDUSTRY_GROUPS,
  bank_mode_list,
  DEVICE_LIST,
  fund_freeze_stat_list,
  MEANS_OF_TRANSACTION,
  TERMINAL_TYPE,
  trade_channel_type_list_enums_new,
};
