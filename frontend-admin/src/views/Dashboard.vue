<template>
  <div class="dashboard-page">
    <div class="welcome-section">
      <div class="welcome-content">
        <h1>欢迎回来，{{ userStore.username }} 👋</h1>
        <p>今天也要好好照顾你的小伙伴们哦~</p>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card" v-for="(stat, index) in statList" :key="index" :style="{ '--delay': index * 0.1 + 's' }">
        <div class="stat-icon" :style="{ background: stat.gradient }">
          <el-icon><component :is="stat.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>

    <el-row :gutter="24" class="content-row">
      <!-- 最近添加的宠物 -->
      <el-col :xs="24" :lg="16">
        <div class="section-card recent-pets">
          <div class="card-header">
            <div class="header-title">
              <el-icon><PriceTag /></el-icon>
              <span>我的宠物</span>
            </div>
            <el-button type="primary" link @click="$router.push('/pets')">
              查看全部 <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>

          <div v-if="recentPets.length" class="pet-grid">
            <div v-for="pet in recentPets" :key="pet.id" class="pet-card" @click="$router.push(`/pets/${pet.id}`)">
              <div class="pet-avatar">
                <img :src="getAvatar(pet)" :alt="pet.name" />
                <div class="pet-status" :class="pet.healthStatus === '健康' ? 'healthy' : 'warning'"></div>
              </div>
              <div class="pet-info">
                <h4>{{ pet.name }}</h4>
                <p>{{ pet.species }} · {{ pet.breed }}</p>
                <div class="pet-tags">
                  <el-tag size="small" :type="pet.healthStatus === '健康' ? 'success' : 'warning'">
                    {{ pet.healthStatus }}
                  </el-tag>
                  <el-tag size="small" type="info">{{ pet.age }}岁</el-tag>
                </div>
              </div>
            </div>
          </div>
          <el-empty v-else description="暂无宠物，快去添加吧~" :image-size="120" />
        </div>
      </el-col>

      <!-- 右侧栏 -->
      <el-col :xs="24" :lg="8">
        <!-- 新增宠物列表 -->
        <div class="section-card new-pets">
          <div class="card-header">
            <div class="header-title">
              <el-icon><PriceTag /></el-icon>
              <span>新增宠物</span>
            </div>
            <el-button type="primary" link @click="$router.push('/pets/add')">
              添加 <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>

          <div v-if="newPets.length" class="new-pet-list">
            <div v-for="pet in newPets" :key="pet.id" class="new-pet-item" @click="$router.push(`/pets/${pet.id}`)">
              <div class="pet-avatar">
                <img :src="getAvatar(pet)" :alt="pet.name" />
              </div>
              <div class="pet-info">
                <h4>{{ pet.name }}</h4>
                <p>{{ pet.species }} · {{ pet.breed }}</p>
              </div>
              <div class="pet-time">{{ pet.createTime }}</div>
            </div>
          </div>
          <el-empty v-else description="暂无新增宠物" :image-size="80" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { usePetStore } from '@/stores/pet'
import { PriceTag, ArrowRight } from '@element-plus/icons-vue'

const userStore = useUserStore()
const petStore = usePetStore()

const recentPets = ref([])
const newPets = ref([])

// 默认宠物头像 - 使用 data URI 占位图
const DEFAULT_AVATAR = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect fill="#f5f5f5" width="300" height="300"/><text x="150" y="150" font-family="Arial" font-size="36" fill="#999" text-anchor="middle" dominant-baseline="middle">暂无头像</text></svg>')

function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false
  // 排除后端默认图片
  if (url.includes('photo-1543466835-00a7907e9de1')) return false
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')
}

function getAvatar(pet) {
  return isValidUrl(pet.avatar) ? pet.avatar : DEFAULT_AVATAR
}

const statList = computed(() => [
  { icon: 'PriceTag', label: '宠物总数', value: petStore.petList.length, gradient: 'linear-gradient(135deg, #6366F1, #8B5CF6)' },
  { icon: 'CircleCheck', label: '健康宠物', value: petStore.petList.filter(p => p.healthStatus === '健康').length, gradient: 'linear-gradient(135deg, #10B981, #34D399)' },
  { icon: 'Warning', label: '需检查', value: petStore.petList.filter(p => p.healthStatus === '需要检查').length, gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)' },
  { icon: 'FirstAidKit', label: '治疗中', value: petStore.petList.filter(p => p.healthStatus === '治疗中').length, gradient: 'linear-gradient(135deg, #EF4444, #F87171)' }
])

onMounted(async () => {
  await petStore.fetchPetList()
  recentPets.value = petStore.petList.slice(0, 4)
  // 按创建时间排序，取最新的5条
  newPets.value = [...petStore.petList].sort((a, b) => 
    new Date(b.createTime) - new Date(a.createTime)
  ).slice(0, 5)
})
</script>

<style lang="scss" scoped>
.dashboard-page {
  animation: fadeIn 0.5s ease-out;
}

.welcome-section {
  background: $gradient-primary;
  border-radius: $border-radius-xl;
  padding: $spacing-xl $spacing-2xl;
  margin-bottom: $spacing-lg;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
  }

  .welcome-content {
    color: #fff;
    position: relative;
    z-index: 1;

    h1 {
      font-size: $font-size-2xl;
      font-weight: 700;
      margin-bottom: $spacing-xs;
    }

    p {
      font-size: $font-size-md;
      opacity: 0.9;
    }
  }
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-md;
  margin-bottom: $spacing-lg;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  .stat-card {
    background: $bg-white;
    border-radius: $border-radius-large;
    padding: $spacing-lg;
    display: flex;
    align-items: center;
    gap: $spacing-md;
    box-shadow: $shadow-sm;
    border: 1px solid $border-light;
    transition: $transition-base;
    animation: fadeIn 0.5s ease-out backwards;
    animation-delay: var(--delay);

    &:hover {
      transform: translateY(-4px);
      box-shadow: $shadow-lg;
    }

    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: $border-radius;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      .el-icon {
        font-size: 24px;
        color: #fff;
      }
    }

    .stat-info {
      flex: 1;

      .stat-value {
        font-size: $font-size-2xl;
        font-weight: 700;
        color: $text-primary;
      }

      .stat-label {
        font-size: $font-size-sm;
        color: $text-secondary;
        margin-top: 2px;
      }
    }
  }
}

.content-row {
  .el-col {
    display: flex;
    flex-direction: column;
  }
}

.section-card {
  background: $bg-white;
  border-radius: $border-radius-large;
  box-shadow: $shadow-sm;
  border: 1px solid $border-light;
  margin-bottom: $spacing-lg;
  overflow: hidden;
  height: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-md $spacing-lg;
    border-bottom: 1px solid $border-light;
    background: $bg-light;

    .header-title {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      font-weight: 600;
      color: $text-primary;

      .el-icon {
        color: $primary-color;
      }
    }
  }
}

.recent-pets {
  .pet-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-md;
    padding: $spacing-lg;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }

    .pet-card {
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-md;
      border-radius: $border-radius;
      background: $bg-light;
      cursor: pointer;
      transition: $transition-base;

      &:hover {
        background: $bg-dark;
        transform: translateX(4px);
      }

      .pet-avatar {
        position: relative;
        flex-shrink: 0;

        img {
          width: 64px;
          height: 64px;
          border-radius: $border-radius;
          object-fit: cover;
        }

        .pet-status {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid $bg-white;

          &.healthy { background: $success-color; }
          &.warning { background: $warning-color; }
        }
      }

      .pet-info {
        flex: 1;
        min-width: 0;

        h4 {
          font-size: $font-size-md;
          font-weight: 600;
          color: $text-primary;
          margin-bottom: 2px;
        }

        p {
          font-size: $font-size-sm;
          color: $text-secondary;
          margin-bottom: $spacing-xs;
        }

        .pet-tags {
          display: flex;
          gap: $spacing-xs;
        }
      }
    }
  }
}

.new-pets {
  .new-pet-list {
    padding: $spacing-md;

    .new-pet-item {
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-sm;
      border-radius: $border-radius-small;
      cursor: pointer;
      transition: $transition-base;

      &:hover {
        background: $bg-light;
      }

      .pet-avatar {
        flex-shrink: 0;

        img {
          width: 40px;
          height: 40px;
          border-radius: $border-radius-small;
          object-fit: cover;
        }
      }

      .pet-info {
        flex: 1;
        min-width: 0;

        h4 {
          font-size: $font-size-base;
          font-weight: 600;
          color: $text-primary;
          margin-bottom: 2px;
        }

        p {
          font-size: $font-size-sm;
          color: $text-secondary;
        }
      }

      .pet-time {
        font-size: $font-size-xs;
        color: $text-secondary;
        flex-shrink: 0;
      }
    }
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
