/**
 * 应用统一配置入口
 * 所有环境变量通过此模块导出，便于类型提示和集中管理
 */

const config = {
  appEnv: import.meta.env.VITE_APP_ENV || 'development',
  appTitle: import.meta.env.VITE_APP_TITLE || '宠物管理系统',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
  apiProxyTarget: import.meta.env.VITE_API_PROXY_TARGET || 'http://localhost:8080',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
}

export default config
