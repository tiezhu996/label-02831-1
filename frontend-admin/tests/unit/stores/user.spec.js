/**
 * 用户状态管理 Store 单元测试
 * 测试用户登录、注册、退出等核心功能
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '@/stores/user'

// Mock localStorage
const localStorageMock = {
  store: {},
  getItem: vi.fn((key) => localStorageMock.store[key] || null),
  setItem: vi.fn((key, value) => { localStorageMock.store[key] = value }),
  removeItem: vi.fn((key) => { delete localStorageMock.store[key] }),
  clear: vi.fn(() => { localStorageMock.store = {} })
}
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

// Mock Element Plus
vi.mock('element-plus', () => ({
  ElMessage: { success: vi.fn(), error: vi.fn() }
}))

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('初始状态应为未登录', () => {
    const store = useUserStore()
    expect(store.isLoggedIn).toBe(false)
    expect(store.token).toBe('')
    expect(store.userInfo).toBeNull()
  })

  it('登录成功后应更新状态', async () => {
    const store = useUserStore()
    const credentials = { username: 'testuser', password: '123456' }
    
    const result = await store.login(credentials)
    
    expect(result).toBe(true)
    expect(store.isLoggedIn).toBe(true)
    expect(store.username).toBe('testuser')
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  it('退出登录应清除状态', async () => {
    const store = useUserStore()
    await store.login({ username: 'testuser', password: '123456' })
    
    store.logout()
    
    expect(store.isLoggedIn).toBe(false)
    expect(store.token).toBe('')
    expect(store.userInfo).toBeNull()
    expect(localStorageMock.removeItem).toHaveBeenCalledWith('token')
    expect(localStorageMock.removeItem).toHaveBeenCalledWith('userInfo')
  })

  it('注册成功应返回 true', async () => {
    const store = useUserStore()
    const userData = {
      username: 'newuser',
      email: 'test@example.com',
      phone: '13800138000',
      password: '123456'
    }
    
    const result = await store.register(userData)
    
    expect(result).toBe(true)
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'registeredUser',
      expect.any(String)
    )
  })

  it('更新用户信息应同步到 localStorage', async () => {
    const store = useUserStore()
    await store.login({ username: 'testuser', password: '123456' })
    
    await store.updateProfile({ phone: '13900139000' }, false)
    
    expect(store.userInfo.phone).toBe('13900139000')
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'userInfo',
      expect.stringContaining('13900139000')
    )
  })
})
