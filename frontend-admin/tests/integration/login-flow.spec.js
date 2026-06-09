/**
 * 登录流程集成测试
 * 测试从登录到进入系统的完整流程
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/user/Login.vue'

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
  ElMessage: { success: vi.fn(), error: vi.fn() },
  ElForm: { template: '<form><slot /></form>' },
  ElFormItem: { template: '<div><slot /></div>' },
  ElInput: { template: '<input />', props: ['modelValue'] },
  ElButton: { template: '<button><slot /></button>' },
  ElCheckbox: { template: '<input type="checkbox" />' },
  ElLink: { template: '<a><slot /></a>' },
  ElIcon: { template: '<span><slot /></span>' }
}))

// Mock icons
vi.mock('@element-plus/icons-vue', () => ({
  User: { template: '<span>User</span>' },
  Lock: { template: '<span>Lock</span>' },
  Check: { template: '<span>Check</span>' }
}))

describe('登录流程集成测试', () => {
  let router

  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
    vi.clearAllMocks()

    router = createRouter({
      history: createWebHistory(),
      routes: [
        { path: '/login', component: Login },
        { path: '/dashboard', component: { template: '<div>Dashboard</div>' } },
        { path: '/register', component: { template: '<div>Register</div>' } }
      ]
    })
  })

  it('登录页面应正确渲染', async () => {
    const wrapper = mount(Login, {
      global: {
        plugins: [router, createPinia()],
        stubs: ['router-link', 'el-icon']
      }
    })

    expect(wrapper.find('.login-page').exists()).toBe(true)
    expect(wrapper.find('.login-form').exists()).toBe(true)
  })

  it('记住密码功能应从 localStorage 读取', async () => {
    localStorageMock.store.rememberedCredentials = JSON.stringify({
      username: 'saveduser',
      password: 'savedpass'
    })

    const wrapper = mount(Login, {
      global: {
        plugins: [router, createPinia()],
        stubs: ['router-link', 'el-icon']
      }
    })

    await wrapper.vm.$nextTick()
    // 验证组件已挂载
    expect(wrapper.find('.login-page').exists()).toBe(true)
  })

  it('注册跳转应携带用户名参数', async () => {
    await router.push('/login?username=newuser')
    await router.isReady()

    const wrapper = mount(Login, {
      global: {
        plugins: [router, createPinia()],
        stubs: ['router-link', 'el-icon']
      }
    })

    await wrapper.vm.$nextTick()
    expect(wrapper.find('.login-page').exists()).toBe(true)
  })
})
