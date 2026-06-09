<template>
  <div class="pet-detail-page">
    <div class="page-header">
      <el-button :icon="ArrowLeft" round @click="$router.back()">返回列表</el-button>
      <div class="header-actions">
        <el-button type="primary" :icon="Edit" round @click="$router.push(`/pets/${pet?.id}/edit`)">编辑信息</el-button>
        <el-button type="danger" :icon="Delete" round @click="handleDelete">删除宠物</el-button>
      </div>
    </div>

    <div v-if="pet" class="detail-content">
      <el-row :gutter="24">
        <!-- 宠物头像卡片 -->
        <el-col :xs="24" :md="8">
          <div class="profile-card">
            <div class="profile-cover">
              <img :src="getAvatar(pet)" :alt="pet.name" />
            </div>
            <div class="profile-info">
              <div class="profile-avatar">
                <img :src="getAvatar(pet)" :alt="pet.name" />
                <div class="status-dot" :class="pet.healthStatus === '健康' ? 'healthy' : 'warning'"></div>
              </div>
              <h2>{{ pet.name }}</h2>
              <p class="breed">{{ pet.species }} · {{ pet.breed }}</p>
              <div class="profile-tags">
                <el-tag :type="pet.healthStatus === '健康' ? 'success' : 'warning'" effect="dark" round>
                  {{ pet.healthStatus }}
                </el-tag>
                <el-tag :type="pet.vaccinated ? 'success' : 'info'" effect="plain" round>
                  {{ pet.vaccinated ? '已接种疫苗' : '未接种疫苗' }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-col>

        <!-- 详细信息 -->
        <el-col :xs="24" :md="16">
          <div class="info-card">
            <div class="card-header">
              <el-icon><InfoFilled /></el-icon>
              <span>基本信息</span>
            </div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-icon"><el-icon><PriceTag /></el-icon></div>
                <div class="info-content">
                  <span class="label">种类</span>
                  <span class="value">{{ pet.species || '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><Brush /></el-icon></div>
                <div class="info-content">
                  <span class="label">品种</span>
                  <span class="value">{{ pet.breed || '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><Calendar /></el-icon></div>
                <div class="info-content">
                  <span class="label">年龄</span>
                  <span class="value">{{ pet.age != null ? pet.age + ' 岁' : '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><Male /></el-icon></div>
                <div class="info-content">
                  <span class="label">性别</span>
                  <span class="value">{{ pet.gender || '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><ScaleToOriginal /></el-icon></div>
                <div class="info-content">
                  <span class="label">体重</span>
                  <span class="value">{{ pet.weight != null ? pet.weight + ' kg' : '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><Brush /></el-icon></div>
                <div class="info-content">
                  <span class="label">毛色</span>
                  <span class="value">{{ pet.color || '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><FirstAidKit /></el-icon></div>
                <div class="info-content">
                  <span class="label">健康状态</span>
                  <span class="value">{{ pet.healthStatus || '未知' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><CircleCheck /></el-icon></div>
                <div class="info-content">
                  <span class="label">疫苗接种</span>
                  <span class="value">{{ pet.vaccinated ? '已接种' : '未接种' }}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon"><el-icon><Clock /></el-icon></div>
                <div class="info-content">
                  <span class="label">添加时间</span>
                  <span class="value">{{ pet.createTime || '未知' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="desc-card" v-if="pet.description">
            <div class="card-header">
              <el-icon><Document /></el-icon>
              <span>宠物描述</span>
            </div>
            <p class="description">{{ pet.description }}</p>
          </div>

        </el-col>
      </el-row>
    </div>

    <el-empty v-else-if="!petStore.loading" description="宠物信息不存在" :image-size="200">
      <el-button type="primary" @click="$router.push('/pets')">返回列表</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/stores/pet'
import { ElMessageBox } from 'element-plus'
import { ArrowLeft, Edit, Delete, InfoFilled, Calendar, Male, ScaleToOriginal, Brush, Clock, Document, PriceTag, FirstAidKit, CircleCheck } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const petStore = usePetStore()
const pet = ref(null)

// 默认宠物头像 - 使用 data URI 占位图
const DEFAULT_AVATAR = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect fill="#f5f5f5" width="300" height="300"/><text x="150" y="150" font-family="Arial" font-size="36" fill="#999" text-anchor="middle" dominant-baseline="middle">暂无头像</text></svg>')

onMounted(async () => {
  pet.value = await petStore.fetchPetDetail(route.params.id)
})

function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false
  // 排除后端默认图片
  if (url.includes('photo-1543466835-00a7907e9de1')) return false
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')
}

function getAvatar(petData) {
  return isValidUrl(petData?.avatar) ? petData.avatar : DEFAULT_AVATAR
}

function handleDelete() {
  ElMessageBox.confirm(`确定要删除宠物"${pet.value?.name}"吗？此操作不可恢复`, '删除确认', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    const success = await petStore.deletePet(pet.value.id)
    if (success) router.push('/pets')
  }).catch(() => {})
}
</script>

<style lang="scss" scoped>
.pet-detail-page {
  animation: fadeIn 0.5s ease-out;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-lg;

  .header-actions {
    display: flex;
    gap: $spacing-sm;
  }
}

.profile-card {
  background: $bg-white;
  border-radius: $border-radius-xl;
  overflow: hidden;
  box-shadow: $shadow-md;
  margin-bottom: $spacing-lg;

  .profile-cover {
    height: 160px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(2px);
      transform: scale(1.1);
    }
  }

  .profile-info {
    text-align: center;
    padding: 0 $spacing-lg $spacing-xl;
    margin-top: -60px;
    position: relative;

    .profile-avatar {
      position: relative;
      display: inline-block;

      img {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        border: 4px solid $bg-white;
        box-shadow: $shadow-lg;
        object-fit: cover;
      }

      .status-dot {
        position: absolute;
        bottom: 8px;
        right: 8px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 3px solid $bg-white;

        &.healthy { background: $success-color; }
        &.warning { background: $warning-color; }
      }
    }

    h2 {
      font-size: $font-size-2xl;
      font-weight: 700;
      color: $text-primary;
      margin: $spacing-md 0 $spacing-xs;
    }

    .breed {
      color: $text-secondary;
      font-size: $font-size-md;
      margin-bottom: $spacing-md;
    }

    .profile-tags {
      display: flex;
      justify-content: center;
      gap: $spacing-sm;
      flex-wrap: wrap;
    }
  }
}

.info-card, .desc-card {
  background: $bg-white;
  border-radius: $border-radius-large;
  box-shadow: $shadow-sm;
  margin-bottom: $spacing-lg;
  overflow: hidden;

  .card-header {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    padding: $spacing-md $spacing-lg;
    background: $bg-light;
    border-bottom: 1px solid $border-light;
    font-weight: 600;
    color: $text-primary;

    .el-icon {
      color: $primary-color;
      font-size: 18px;
    }
  }
}

.info-card {
  .info-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: $spacing-md;
    padding: $spacing-lg;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-md;
      background: $bg-light;
      border-radius: $border-radius;

      .info-icon {
        width: 44px;
        height: 44px;
        background: $gradient-primary;
        border-radius: $border-radius-small;
        display: flex;
        align-items: center;
        justify-content: center;

        .el-icon {
          font-size: 20px;
          color: #fff;
        }
      }

      .info-content {
        .label {
          display: block;
          font-size: $font-size-sm;
          color: $text-secondary;
          margin-bottom: 2px;
        }

        .value {
          font-size: $font-size-md;
          font-weight: 600;
          color: $text-primary;
        }
      }
    }
  }
}

.desc-card {
  .description {
    padding: $spacing-lg;
    color: $text-regular;
    line-height: 1.8;
    font-size: $font-size-base;
  }
}


@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
