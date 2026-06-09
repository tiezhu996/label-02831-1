import request from '@/utils/request'

// 用户相关 API
// 注意：URL 路径暂时保留为空置状态，待后端接口确定后补充
export const userApi = {
  // 用户登录
  login(data) {
    return request.post('/user/login', data)
  },

  // 用户注册
  register(data) {
    return request.post('/user/register', data)
  },

  // 获取用户信息
  getProfile() {
    return request.get('/user/profile')
  },

  // 更新用户信息
  updateProfile(data) {
    return request.put('/user/profile', data)
  },

  // 修改密码
  changePassword(data) {
    return request.put('/user/password', data)
  },

  // 退出登录
  logout() {
    return request.post('/user/logout')
  }
}
