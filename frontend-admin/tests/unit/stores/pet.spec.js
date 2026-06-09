/**
 * 宠物状态管理 Store 单元测试
 * 测试宠物 CRUD 操作和数据持久化
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePetStore } from '@/stores/pet'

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
  ElMessage: { success: vi.fn(), error: vi.fn(), warning: vi.fn() }
}))

describe('Pet Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('首次加载应初始化 Mock 数据', async () => {
    const store = usePetStore()
    
    await store.fetchPetList({})
    
    expect(store.petList.length).toBeGreaterThan(0)
    expect(store.total).toBeGreaterThan(0)
  })

  it('添加宠物应更新列表', async () => {
    const store = usePetStore()
    await store.fetchPetList({})
    const initialCount = store.total
    
    const newPet = {
      name: '测试宠物',
      species: '猫',
      breed: '英短',
      age: 2,
      gender: '公',
      weight: 5,
      healthStatus: '健康'
    }
    
    await store.addPet(newPet)
    await store.fetchPetList({})
    
    expect(store.total).toBe(initialCount + 1)
  })

  it('删除宠物应从列表移除', async () => {
    const store = usePetStore()
    await store.fetchPetList({})
    const initialCount = store.total
    const petToDelete = store.petList[0]
    
    await store.deletePet(petToDelete.id)
    await store.fetchPetList({})
    
    expect(store.total).toBe(initialCount - 1)
    expect(store.petList.find(p => p.id === petToDelete.id)).toBeUndefined()
  })

  it('更新宠物信息应生效', async () => {
    const store = usePetStore()
    await store.fetchPetList({})
    const petToUpdate = store.petList[0]
    
    await store.updatePet(petToUpdate.id, { name: '新名字' })
    await store.fetchPetList({})
    
    const updatedPet = store.petList.find(p => p.id === petToUpdate.id)
    expect(updatedPet.name).toBe('新名字')
  })

  it('分页应正确工作', async () => {
    const store = usePetStore()
    
    await store.fetchPetList({ page: 1, size: 2 })
    
    expect(store.petList.length).toBeLessThanOrEqual(2)
  })

  it('搜索应过滤结果', async () => {
    const store = usePetStore()
    
    await store.fetchPetList({ keyword: '小白' })
    
    store.petList.forEach(pet => {
      const matchesKeyword = pet.name.includes('小白') || pet.breed.includes('小白')
      expect(matchesKeyword || store.petList.length === 0).toBe(true)
    })
  })

  it('按种类筛选应生效', async () => {
    const store = usePetStore()
    
    await store.fetchPetList({ species: '猫' })
    
    store.petList.forEach(pet => {
      expect(pet.species).toBe('猫')
    })
  })
})
