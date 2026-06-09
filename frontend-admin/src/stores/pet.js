/**
 * 宠物状态管理 Store
 * 
 * 功能说明：
 * - 管理宠物列表数据的获取、添加、更新、删除
 * - 使用 localStorage 进行数据持久化存储
 * - 支持分页、搜索、筛选功能
 * - 预留 API 接口，可快速对接后端服务
 * 
 * 数据流程：
 * 1. 首次访问时从 localStorage 读取数据，若无则初始化默认数据
 * 2. 所有 CRUD 操作同步更新 localStorage
 * 3. API 请求失败时自动降级使用本地数据
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { petApi } from '@/api/pet'
import { ElMessage } from 'element-plus'

/** localStorage 存储键名 */
const STORAGE_KEY = 'pet_list_data'

/**
 * 默认宠物数据
 * 首次访问系统时初始化到 localStorage
 */
const defaultPets = [
  {
    id: 1,
    name: '小白',
    species: '猫',
    breed: '英国短毛猫',
    age: 2,
    gender: '公',
    weight: 4.5,
    color: '白色',
    avatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop',
    description: '性格温顺，喜欢被抚摸',
    healthStatus: '健康',
    vaccinated: true,
    createTime: '2024-01-15'
  },
  {
    id: 2,
    name: '旺财',
    species: '狗',
    breed: '金毛寻回犬',
    age: 3,
    gender: '公',
    weight: 28,
    color: '金色',
    avatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop',
    description: '活泼好动，喜欢户外运动',
    healthStatus: '健康',
    vaccinated: true,
    createTime: '2024-02-20'
  },
  {
    id: 3,
    name: '咪咪',
    species: '猫',
    breed: '布偶猫',
    age: 1,
    gender: '母',
    weight: 3.2,
    color: '蓝白',
    avatar: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=300&h=300&fit=crop',
    description: '安静乖巧，适合家养',
    healthStatus: '健康',
    vaccinated: true,
    createTime: '2024-03-10'
  },
  {
    id: 4,
    name: '豆豆',
    species: '狗',
    breed: '柯基犬',
    age: 2,
    gender: '公',
    weight: 12,
    color: '黄白',
    avatar: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=300&fit=crop',
    description: '腿短但跑得快，非常可爱',
    healthStatus: '健康',
    vaccinated: false,
    createTime: '2024-04-05'
  },
  {
    id: 5,
    name: '花花',
    species: '猫',
    breed: '美国短毛猫',
    age: 4,
    gender: '母',
    weight: 5,
    color: '虎斑',
    avatar: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=300&h=300&fit=crop',
    description: '独立性强，不粘人',
    healthStatus: '需要检查',
    vaccinated: true,
    createTime: '2024-05-18'
  },
  {
    id: 6,
    name: '大黄',
    species: '狗',
    breed: '拉布拉多',
    age: 5,
    gender: '公',
    weight: 30,
    color: '黄色',
    avatar: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=300&h=300&fit=crop',
    description: '忠诚可靠，是最好的伙伴',
    healthStatus: '健康',
    vaccinated: true,
    createTime: '2024-06-01'
  },
  {
    id: 7,
    name: '球球',
    species: '猫',
    breed: '加菲猫',
    age: 3,
    gender: '公',
    weight: 6,
    color: '橘色',
    avatar: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=300&h=300&fit=crop',
    description: '圆滚滚的很可爱，爱睡觉',
    healthStatus: '治疗中',
    vaccinated: true,
    createTime: '2024-06-15'
  },
  {
    id: 8,
    name: '雪球',
    species: '狗',
    breed: '萨摩耶',
    age: 2,
    gender: '母',
    weight: 22,
    color: '白色',
    avatar: 'https://images.unsplash.com/photo-1529429617124-95b109e86bb8?w=300&h=300&fit=crop',
    description: '微笑天使，性格温和',
    healthStatus: '健康',
    vaccinated: true,
    createTime: '2024-07-01'
  }
]

/**
 * 从 localStorage 获取宠物数据
 * 首次访问时自动初始化默认数据
 * @returns {Array} 宠物数据数组
 */
function getStoredPets() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
    // 首次访问，初始化默认数据到本地存储
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPets))
    return [...defaultPets]
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPets))
    return [...defaultPets]
  }
}

/**
 * 保存宠物数据到 localStorage
 * @param {Array} pets - 宠物数据数组
 */
function savePets(pets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pets))
}

/**
 * 宠物 Store 定义
 * 使用 Pinia 组合式 API 风格
 */
export const usePetStore = defineStore('pet', () => {
  /** 当前页宠物列表 */
  const petList = ref([])
  /** 当前查看/编辑的宠物详情 */
  const currentPet = ref(null)
  /** 加载状态 */
  const loading = ref(false)
  /** 数据总数（用于分页） */
  const total = ref(0)

  /**
   * 获取宠物列表
   * 支持关键词搜索、种类筛选、分页
   * @param {Object} params - 查询参数
   * @param {string} params.keyword - 搜索关键词
   * @param {string} params.species - 宠物种类
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  async function fetchPetList(params = {}) {
    loading.value = true
    try {
      const res = await petApi.getList(params)
      if (res.code === 200 || res.success) {
        petList.value = res.data?.list || res.data || []
        total.value = res.data?.total || petList.value.length
      }
    } catch {
      // 模拟加载延迟
      await new Promise(resolve => setTimeout(resolve, 300))
      // 使用本地存储数据
      let allPets = getStoredPets()
      let filtered = [...allPets]
      if (params.keyword) {
        filtered = filtered.filter(p => 
          p.name.includes(params.keyword) || 
          p.species.includes(params.keyword) ||
          p.breed.includes(params.keyword)
        )
      }
      if (params.species) {
        filtered = filtered.filter(p => p.species === params.species)
      }
      // 分页处理
      total.value = filtered.length
      const page = params.page || 1
      const size = params.size || 10
      const start = (page - 1) * size
      const end = start + size
      petList.value = filtered.slice(start, end)
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取宠物详情
   * @param {number|string} id - 宠物 ID
   * @returns {Object|null} 宠物详情对象
   */
  async function fetchPetDetail(id) {
    loading.value = true
    try {
      const res = await petApi.getDetail(id)
      if (res.code === 200 || res.success) {
        currentPet.value = res.data
        return res.data
      }
    } catch {
      const allPets = getStoredPets()
      const pet = allPets.find(p => p.id === Number(id))
      currentPet.value = pet || null
      return pet
    } finally {
      loading.value = false
    }
  }

  /**
   * 添加新宠物
   * @param {Object} data - 宠物信息
   * @returns {boolean} 是否添加成功
   */
  async function addPet(data) {
    loading.value = true
    try {
      const res = await petApi.add(data)
      if (res.code === 200 || res.success) {
        ElMessage.success('添加成功')
        return true
      } else {
        ElMessage.error(res.message || '添加失败')
        return false
      }
    } catch {
      const allPets = getStoredPets()
      const newPet = {
        ...data,
        id: Date.now(),
        createTime: new Date().toISOString().split('T')[0]
      }
      allPets.unshift(newPet)
      savePets(allPets)
      ElMessage.success('添加成功')
      return true
    } finally {
      loading.value = false
    }
  }

  /**
   * 更新宠物信息
   * @param {number|string} id - 宠物 ID
   * @param {Object} data - 更新的数据
   * @returns {boolean} 是否更新成功
   */
  async function updatePet(id, data) {
    loading.value = true
    try {
      const res = await petApi.update(id, data)
      if (res.code === 200 || res.success) {
        ElMessage.success('更新成功')
        return true
      } else {
        ElMessage.error(res.message || '更新失败')
        return false
      }
    } catch {
      const allPets = getStoredPets()
      const index = allPets.findIndex(p => p.id === Number(id))
      if (index !== -1) {
        allPets[index] = { ...allPets[index], ...data }
        savePets(allPets)
      }
      ElMessage.success('更新成功')
      return true
    } finally {
      loading.value = false
    }
  }

  /**
   * 删除宠物
   * @param {number|string} id - 宠物 ID
   * @returns {boolean} 是否删除成功
   */
  async function deletePet(id) {
    loading.value = true
    try {
      const res = await petApi.delete(id)
      if (res.code === 200 || res.success) {
        ElMessage.success('删除成功')
        await fetchPetList()
        return true
      } else {
        ElMessage.error(res.message || '删除失败')
        return false
      }
    } catch {
      const allPets = getStoredPets()
      const filtered = allPets.filter(p => p.id !== Number(id))
      savePets(filtered)
      petList.value = petList.value.filter(p => p.id !== Number(id))
      total.value = petList.value.length
      ElMessage.success('删除成功')
      return true
    } finally {
      loading.value = false
    }
  }

  return {
    petList,
    currentPet,
    loading,
    total,
    fetchPetList,
    fetchPetDetail,
    addPet,
    updatePet,
    deletePet
  }
})
