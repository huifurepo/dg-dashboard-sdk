import { queryPageSellerList } from '@/api/invoice/quotaInvoice.js';
const allData = {};

// 字典数据
async function getDicData(dic, { key = '', params = {} } = {}) {
  // 参数key
  const dataKey = key;
  if (allData[dataKey] && allData[dataKey].length > 0) {
    return allData[dataKey];
  }
  const { data } = await dic(params);
  if (data) {
    const { result_list } = data;
    const list = result_list.map(function (item) {
      return {
        value: item.seller_id,
        label: item.seller_name,
      };
    });
    const all = { value: '', label: '全部' };
    list.unshift(all);
    allData[dataKey] = list;
    return allData[dataKey];
  } else {
    return [];
  }
}

// 销方分页查询
const getPageSellerList = async function (key, params) {
  return await getDicData(queryPageSellerList, { key, params });
};

// 将数字转换成金额显示
function toMoney(num) {
  if (num) {
    if (isNaN(num)) {
      return '';
    }
    num = typeof num === 'string' ? parseFloat(num) : num; //判断是否是字符串如果是字符串转成数字
    num = num.toFixed(2); //保留两位
    num = parseFloat(num); //转成数字
    num = num.toLocaleString(); //转成金额显示模式
    //判断是否有小数
    if (num.indexOf('.') === -1) {
      num = num + '.00';
    } else {
      num = num.split('.')[1].length < 2 ? num + '0' : num;
    }
    return num; //返回的是具有千分位格式并保留2位小数的字符串
  } else {
    return '';
  }
}

// 下载
async function downloadFile(downloadUrl, fileName = '') {
  if (downloadUrl) {
    try {
      const response = await fetch(downloadUrl);
      const urlName = response.url.split('/').pop();
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      let name = fileName ? fileName : urlName;
      link.download = decodeURIComponent(name); // 手动指定文件名
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log('download error: ', error);
      return 'fail';
    }
  }
}

const all_income_type = [
  { value: '', label: '全部' },
  { value: 'PAY_FEE', label: '手续费' },
  { value: 'ACCESS_FEE', label: '接入费' },
  { value: 'DEVS_SELL_FEE', label: '机具销售' },
  { value: 'SERV_FEE', label: '服务费' },
  { value: 'SOFT_SELL_INCOME', label: '软件销售' },
  { value: 'PROPERTY_RELATED', label: '房租物业相关' },
  { value: 'GROUP_RES_SHARE', label: '集团资源共享' },
  { value: 'OTHER_INCOME', label: '其他' },
];

const view_income_type = [
  { value: 'PAY_FEE', label: '手续费' },
  { value: 'ACCESS_FEE', label: '接入费' },
  { value: 'DEVS_SELL_FEE', label: '机具销售' },
  { value: 'SERV_FEE', label: '服务费' },
  { value: 'SOFT_SELL_INCOME', label: '软件销售' },
  { value: 'PROPERTY_RELATED', label: '房租物业相关' },
  { value: 'GROUP_RES_SHARE', label: '集团资源共享' },
  { value: 'OTHER_INCOME', label: '其他' },
];

// 判断按钮权限
function showBtn(list, name) {
  if (list && list.length > 0 && name) {
    const target = list.find((item) => item.permission === name);
    return !!target;
  } else {
    return false;
  }
}

export { getPageSellerList, toMoney, downloadFile, all_income_type, view_income_type, showBtn };
