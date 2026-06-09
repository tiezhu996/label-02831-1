/**
 * 用户状态管理 Store
 * 
 * 功能说明：
 * - 管理用户登录状态和认证信息
 * - 处理用户注册、登录、退出、信息更新
 * - 使用 localStorage 持久化存储 token 和用户信息
 * - 支持"记住密码"功能的数据关联
 * 
 * 存储的 localStorage 键：
 * - token: 用户认证令牌
 * - userInfo: 用户详细信息（JSON）
 * - registeredUser: 注册时的用户信息（用于登录时回填）
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userApi } from '@/api/user'
import { ElMessage } from 'element-plus'

/**
 * 用户 Store 定义
 * 使用 Pinia 组合式 API 风格
 */
export const useUserStore = defineStore('user', () => {
  // ==================== 状态定义 ====================
  
  /** 用户认证令牌，从 localStorage 初始化 */
  const token = ref(localStorage.getItem('token') || '')
  /** 用户信息对象，从 localStorage 初始化 */
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || 'null'))

  // ==================== 计算属性 ====================
  
  /** 是否已登录 */
  const isLoggedIn = computed(() => !!token.value)
  /** 当前用户名 */
  const username = computed(() => userInfo.value?.username || '')

  // ==================== 方法定义 ====================

  /**
   * 用户登录
   * 登录成功后保存 token 和用户信息到 localStorage
   * 如果是注册用户，会使用注册时填写的邮箱和手机号
   * 
   * @param {Object} credentials - 登录凭据
   * @param {string} credentials.username - 用户名
   * @param {string} credentials.password - 密码
   * @returns {boolean} 是否登录成功
   */
  async function login(credentials) {
    // 获取注册时保存的用户信息
    const registeredUser = JSON.parse(localStorage.getItem('registeredUser') || 'null')
    const isRegisteredUser = registeredUser && registeredUser.username === credentials.username
    
    try {
      const res = await userApi.login(credentials)
      if (res.code === 200 || res.success) {
        token.value = res.data?.token || 'mock-token-' + Date.now()
        userInfo.value = res.data?.user || { 
          id: 1, 
          username: credentials.username,
          email: isRegisteredUser ? registeredUser.email : credentials.username + '@example.com',
          phone: isRegisteredUser ? registeredUser.phone : '13856668888',
          avatar: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=200&h=200&fit=crop',
          createTime: new Date().toISOString(),
          updateTime: new Date().toISOString()
        }
        localStorage.setItem('token', token.value)
        localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
        ElMessage.success('登录成功')
        return true
      } else {
        ElMessage.error(res.message || '登录失败')
        return false
      }
    } catch (error) {
      // Mock 登录成功（开发阶段）
      if (credentials.username && credentials.password) {
        token.value = 'mock-token-' + Date.now()
        userInfo.value = {
          id: 1,
          username: credentials.username,
          email: isRegisteredUser ? registeredUser.email : credentials.username + '@example.com',
          phone: isRegisteredUser ? registeredUser.phone : '13856668888',
          avatar: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=200&h=200&fit=crop',
          createTime: new Date().toISOString(),
          updateTime: new Date().toISOString()
        }
        localStorage.setItem('token', token.value)
        localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
        ElMessage.success('登录成功')
        return true
      }
      ElMessage.error('登录失败，请检查用户名和密码')
      return false
    }
  }

  /**
   * 用户注册
   * 注册成功后保存用户信息到 localStorage，供登录时使用
   * 
   * @param {Object} userData - 注册信息
   * @param {string} userData.username - 用户名
   * @param {string} userData.email - 邮箱
   * @param {string} userData.phone - 手机号
   * @param {string} userData.password - 密码
   * @returns {boolean} 是否注册成功
   */
  async function register(userData) {
    try {
      const res = await userApi.register(userData)
      if (res.code === 200 || res.success) {
        // 保存注册信息到 localStorage，登录时使用
        localStorage.setItem('registeredUser', JSON.stringify({
          username: userData.username,
          email: userData.email,
          phone: userData.phone
        }))
        ElMessage.success('注册成功，请登录')
        return true
      } else {
        ElMessage.error(res.message || '注册失败')
        return false
      }
    } catch (error) {
      // Mock 注册成功（开发阶段）
      localStorage.setItem('registeredUser', JSON.stringify({
        username: userData.username,
        email: userData.email,
        phone: userData.phone
      }))
      ElMessage.success('注册成功，请登录')
      return true
    }
  }

  /**
   * 退出登录
   * 清除 token 和用户信息，同时清除 localStorage 中的数据
   */
  function logout() {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    ElMessage.success('已退出登录')
  }

  /**
   * 更新用户信息
   * 更新成功后同步到 localStorage，并自动更新 updateTime
   * 
   * @param {Object} data - 要更新的用户信息
   * @param {boolean} showMessage - 是否显示成功提示，默认 true
   * @returns {boolean} 是否更新成功
   */
  async function updateProfile(data, showMessage = true) {
    try {
      const res = await userApi.updateProfile(data)
      if (res.code === 200 || res.success) {
        userInfo.value = { ...userInfo.value, ...data, updateTime: new Date().toISOString() }
        localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
        if (showMessage) ElMessage.success('更新成功')
        return true
      } else {
        ElMessage.error(res.message || '更新失败')
        return false
      }
    } catch (error) {
      // Mock 更新成功（开发阶段）
      userInfo.value = { ...userInfo.value, ...data, updateTime: new Date().toISOString() }
      localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
      if (showMessage) ElMessage.success('更新成功')
      return true
    }
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    username,
    login,
    register,
    logout,
    updateProfile
  }
})
