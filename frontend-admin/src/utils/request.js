/**
 * Axios 请求封装模块
 * 
 * 功能说明：
 * - 统一配置 API 请求的基础路径、超时时间、请求头
 * - 请求拦截器：自动添加 Authorization token
 * - 响应拦截器：统一处理响应数据和错误
 * - 开发阶段 API 失败时静默处理，由 Store 层使用本地数据
 * 
 * 使用方式：
 * import request from '@/utils/request'
 * request.get('/api/path')
 * request.post('/api/path', data)
 */
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

/**
 * 创建 Axios 实例
 * baseURL: 由构建时注入的环境变量 VITE_API_BASE_URL 决定
 *          - 开发环境（.env.development）：/api，由 Vite dev server 代理转发
 *          - 生产环境（.env.production）：/api，由 nginx 反向代理转发
 * timeout: 请求超时时间（毫秒）
 */
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

/**
 * 请求拦截器
 * 在请求发送前自动添加 Authorization 头
 */
request.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    
    // 如果用户已登录，添加 token 到请求头
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    
    return config
  },
  (error) => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

/**
 * 响应拦截器
 * 统一处理响应数据格式和业务错误
 */
request.interceptors.response.use(
  (response) => {
    const res = response.data
    
    // 根据后端返回的状态码判断请求是否成功
    if (res.code === 200 || res.success === true) {
      return res
    }
    
    // 处理业务错误，显示错误提示
    ElMessage.error(res.message || '请求失败')
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  (error) => {
    // 开发阶段：API 请求失败时静默处理
    // Store 层会捕获错误并使用本地 Mock 数据
    console.warn('API 请求失败，将使用本地 Mock 数据:', error.config?.url)
    return Promise.reject(error)
  }
)

export default request
