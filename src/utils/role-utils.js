import { MessageBox } from 'element-ui';

// eslint-disable-next-line @fone/func-annotation
export function getRoles(menu_lists) {
  var roles = [];
  menu_lists.forEach((menu) => {
    var menu_obj = { permission: '', id: '' };
    menu_obj.permission = menu.permission;
    menu_obj.id = menu.id;
    roles.push(menu_obj);
    if (menu.sub) {
      const temp_arr = getRoles(menu.sub);
      temp_arr.forEach((temp) => {
        roles.push(temp);
      });
    }
  });
  return roles;
}

/**
 * 组装权限，生成树状结构
 *
 * @param {Object} menu_lists
 */
export function getRoleTree(menu_lists) {
  var roles = [];
  menu_lists.forEach((menu) => {
    var role_tree = { permission: '', id: '', label: '' };
    role_tree.permission = menu.permission;
    role_tree.id = menu.id;
    role_tree.label = menu.name;
    if (menu.sub) {
      const tempArr = getRoleTree(menu.sub);
      role_tree.children = tempArr;
    }
    roles.push(role_tree);
  });
  return roles;
}

/**
 * 权限校验
 * @param {role_tree} 权限树
 * @param {permission} 权限标识
 */
export const validRole = (role_tree, permission) => {
  //遍历权限树
  if (role_tree !== undefined && role_tree !== null && role_tree.length > 0) {
    for (let i = 0, k = role_tree.length; i < k; i++) {
      const role = role_tree[i];
      if (permission === role.permission) {
        return true;
      }
      if (role.children !== undefined && role.children !== null) {
        if (validRole(role.children, permission)) {
          return true;
        }
      }
    }
  }
  return false;
};

/**
 * 申请添加白名单提示
 * @param {String} code 状态码
 * @return {void}
 */
export const openMessageBox = (code = '500058') => {
  const message = {
    500058: '很抱歉，该商户证件号准入次数超限，您可申请添加商户白名单。',
    500059: '很抱歉，该商户结算卡号准入次数超限，您可申请添加商户白名单。',
  };
  return MessageBox.confirm(message[code], '提示', {
    confirmButtonText: '添加白名单',
    cancelButtonText: '取消',
    type: 'warning',
  });
};
