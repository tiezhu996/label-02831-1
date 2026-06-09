<template>
  <div class="pet-list-page">
    <!-- 搜索和筛选 -->
    <div class="search-section">
      <div class="search-bar">
        <el-input
          v-model="searchForm.keyword"
          placeholder="搜索宠物名称、品种..."
          size="large"
          clearable
          class="search-input"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        
        <el-select v-model="searchForm.species" placeholder="全部种类" size="large" clearable class="filter-select">
          <el-option label="猫咪" value="猫" />
          <el-option label="狗狗" value="狗" />
          <el-option label="其他" value="其他" />
        </el-select>

        <el-button type="primary" size="large" :icon="Search" :loading="petStore.loading" @click="handleSearch">搜索</el-button>
        <el-button size="large" :icon="Refresh" :disabled="petStore.loading" @click="handleReset">重置</el-button>
      </div>

      <el-button type="primary" size="large" :icon="Plus" class="add-btn" @click="$router.push('/pets/add')">
        添加宠物
      </el-button>
    </div>

    <!-- 宠物卡片列表 -->
    <div v-loading="petStore.loading" class="pet-grid-wrapper">
      <div class="pet-grid">
      <div v-for="pet in petStore.petList" :key="pet.id" class="pet-card">
        <div class="card-image" @click="$router.push(`/pets/${pet.id}`)">
          <img :src="getAvatar(pet)" :alt="pet.name" />
          <div class="health-badge" :class="getHealthClass(pet.healthStatus)">
            {{ pet.healthStatus }}
          </div>
        </div>
        <div class="card-content">
          <div class="card-header">
            <h3>{{ pet.name }}</h3>
            <el-tag v-if="pet.vaccinated" type="success" size="small" effect="dark">已接种</el-tag>
          </div>
          <p class="card-breed">{{ pet.species }} · {{ pet.breed }}</p>
          <div class="card-meta">
            <span><el-icon><Calendar /></el-icon> {{ pet.age }}岁</span>
            <span><el-icon><Male v-if="pet.gender === '公'" /><Female v-else /></el-icon> {{ pet.gender }}</span>
            <span><el-icon><ScaleToOriginal /></el-icon> {{ pet.weight }}kg</span>
          </div>
          <p class="card-desc">{{ pet.description }}</p>
          <div class="card-actions">
            <el-button text @click="$router.push(`/pets/${pet.id}`)">
              <el-icon><View /></el-icon> 查看
            </el-button>
            <el-button text @click="$router.push(`/pets/${pet.id}/edit`)">
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button text type="danger" @click="handleDelete(pet)">
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </div>
        </div>
      </div>
    </div>
    </div>

    <!-- 空状态 -->
    <el-empty v-if="!petStore.loading && petStore.petList.length === 0" description="暂无宠物数据" :image-size="200">
    </el-empty>

    <!-- 分页 -->
    <div v-if="petStore.total > 0" class="pagination-wrapper">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[8, 24, 32]"
        :total="petStore.total"
        layout="total, sizes, prev, pager, next"
        @size-change="handleSearch"
        @current-change="handleSearch"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { usePetStore } from '@/stores/pet'
import { ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, View, Edit, Delete, Calendar, Male, Female, ScaleToOriginal } from '@element-plus/icons-vue'

const petStore = usePetStore()
const currentPage = ref(1)
const pageSize = ref(8)
const searchForm = reactive({ keyword: '', species: '' })

// 默认宠物头像 - 使用 data URI 占位图
const DEFAULT_AVATAR = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect fill="#f5f5f5" width="300" height="300"/><text x="150" y="150" font-family="Arial" font-size="36" fill="#999" text-anchor="middle" dominant-baseline="middle">暂无头像</text></svg>')

onMounted(() => { handleSearch() })

function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false
  // 排除后端默认图片
  if (url.includes('photo-1543466835-00a7907e9de1')) return false
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')
}

function getAvatar(pet) {
  return isValidUrl(pet.avatar) ? pet.avatar : DEFAULT_AVATAR
}

function getHealthClass(status) {
  if (status === '健康') return 'healthy'
  if (status === '治疗中') return 'danger'
  return 'warning'
}

function handleSearch() {
  petStore.fetchPetList({ ...searchForm, page: currentPage.value, size: pageSize.value })
}

function handleReset() {
  searchForm.keyword = ''
  searchForm.species = ''
  currentPage.value = 1
  handleSearch()
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定要删除宠物"${row.name}"吗？此操作不可恢复`, '删除确认', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'warning',
    confirmButtonClass: 'el-button--danger'
  }).then(() => { petStore.deletePet(row.id) }).catch(() => {})
}
</script>

<style lang="scss" scoped>
.pet-list-page {
  animation: fadeIn 0.5s ease-out;
}

.search-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  padding: $spacing-lg;
  background: $bg-white;
  border-radius: $border-radius-large;
  box-shadow: $shadow-sm;

  .search-bar {
    display: flex;
    gap: $spacing-sm;
    flex-wrap: wrap;
    flex: 1;

    .search-input {
      width: 280px;

      :deep(.el-input__wrapper) {
        border-radius: $border-radius;
      }
    }

    .filter-select {
      width: 140px;
    }
  }

  .add-btn {
    background: $gradient-primary;
    border: none;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: $shadow-md;
    }
  }
}

.pet-grid-wrapper {
  // 不限制高度，让页面整体滚动
}

.pet-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-lg;

  @media (max-width: 1400px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 1000px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 600px) { grid-template-columns: 1fr; }

  .pet-card {
    background: $bg-white;
    border-radius: $border-radius-large;
    overflow: hidden;
    box-shadow: $shadow-sm;
    border: 1px solid $border-light;
    transition: $transition-base;
    display: flex;
    flex-direction: column;

    &:hover {
      transform: translateY(-4px);
      box-shadow: $shadow-lg;
    }

    .card-image {
      position: relative;
      height: 180px;
      overflow: hidden;
      cursor: pointer;
      flex-shrink: 0;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: $transition-slow;
      }

      &:hover img {
        transform: scale(1.1);
      }

      .health-badge {
        position: absolute;
        top: $spacing-sm;
        right: $spacing-sm;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: $font-size-xs;
        font-weight: 600;
        color: #fff;

        &.healthy { background: $success-color; }
        &.warning { background: $warning-color; }
        &.danger { background: $danger-color; }
      }
    }

    .card-content {
      padding: $spacing-sm $spacing-md;
      display: flex;
      flex-direction: column;
      flex: 1;

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: $spacing-xs;

        h3 {
          font-size: $font-size-lg;
          font-weight: 700;
          color: $text-primary;
        }
      }

      .card-breed {
        font-size: $font-size-sm;
        color: $text-secondary;
        margin-bottom: $spacing-sm;
      }

      .card-meta {
        display: flex;
        gap: $spacing-md;
        margin-bottom: $spacing-sm;

        span {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: $font-size-sm;
          color: $text-secondary;

          .el-icon {
            color: $primary-color;
          }
        }
      }

      .card-desc {
        font-size: $font-size-sm;
        color: $text-secondary;
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
        min-height: 20px;
      }

      .card-actions {
        display: flex;
        justify-content: space-around;
        padding-top: $spacing-xs;
        margin-top: $spacing-sm;
        padding-top: $spacing-sm;
        border-top: 1px solid $border-light;

        .el-button {
          color: $text-secondary;
          
          &:hover {
            color: $primary-color;
          }

          &.el-button--danger:hover {
            color: $danger-color;
          }
        }
      }
    }
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: $spacing-xl;
  padding: $spacing-lg;
  background: $bg-white;
  border-radius: $border-radius-large;
  box-shadow: $shadow-sm;

  :deep(.el-pagination) {
    .el-pager li.is-active {
      color: #fff;
    }
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
