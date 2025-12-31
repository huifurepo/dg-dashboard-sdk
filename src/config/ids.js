// 协议信息生产模板号
const AGREEMENT_MODEL_PROD = 'test111';

// 协议信息集成模板号
const AGREEMENT_MODEL_DEV = 'test222';

// 配置中的服务商id 才展示统一定制化系统菜单
const CUSTOMIZE_CHANNEL_HF_ID = process.env.VUE_APP_CONSOLE_PRINT === 'production' ? 'test11' : 'test22';

// HMASSDK盐值，测试与生产使用同一个
const UPDATESALT = 'H1AxxxxxxxxxxxxxnT';

export default {
  AGREEMENT_MODEL_PROD,
  AGREEMENT_MODEL_DEV,
  CUSTOMIZE_CHANNEL_HF_ID,
  UPDATESALT,
};
