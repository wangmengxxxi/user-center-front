import request from '@/request/request'

/**
 * 用户注册
 * @param {Object} data 用户注册信息 { userAccount, userPassword, checkPassword }
 * @returns Promise
 */
export function userRegister(data) {
  return request({
    url: '/user/register',
    method: 'post',
    data,
  })
}

/**
 * 用户登录
 * @param {Object} data 用户登录信息 { userAccount, userPassword }
 * @returns Promise
 */
export function userLogin(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data,
  })
}

/**
 * 查询用户（管理员权限）
 * @param {String} username 用户名，可选
 * @param {Number} pageNum 页码，默认1
 * @param {Number} pageSize 每页数量，默认10
 * @returns Promise
 */
export function searchUsers(params) {
  return request({
    url: '/user/search',
    method: 'get',
    params,
  })
}

/**
 * 获取当前用户信息
 * @returns Promise
 */
export function getCurrentUser() {
  return request({
    url: '/user/current',
    method: 'get',
  })
}

/**
 * 用户注销（管理员权限）
 * @returns Promise
 */
export function logout() {
  return request({
    url: '/user/logout',
    method: 'post',
  })
}

/**
 * 删除用户（管理员权限）
 * @param {Number} id 用户ID
 * @returns Promise
 */
export function deleteUser(id) {
  return request({
    url: '/user/delete',
    method: 'get',
    params: { id },
  })
}

/**
 * 修改个人信息（与后端 /user/change 对应）
 * @param {Object} data { id, userName, avatarurl, gender, phone, email, ... }
 * @returns Promise
 */
export function updateUser(data) {
  return request({
    url: '/user/change',
    method: 'post',
    data,
  })
}
