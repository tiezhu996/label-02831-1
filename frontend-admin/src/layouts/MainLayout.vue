<template>
  <el-container class="main-layout">
    <!-- 侧边栏 -->
    <el-aside :width="isCollapse ? '80px' : '260px'" class="sidebar">
      <div class="logo">
        <div class="logo-icon">
          <span>🐾</span>
        </div>
        <transition name="fade">
          <span v-show="!isCollapse" class="logo-text">宠物管家</span>
        </transition>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :collapse-transition="false"
        router
        class="sidebar-menu"
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <template #title>首页概览</template>
        </el-menu-item>
        
        <el-sub-menu index="pets">
          <template #title>
            <el-icon><PriceTag /></el-icon>
            <span>宠物管理</span>
          </template>
          <el-menu-item index="/pets">
            <el-icon><List /></el-icon>
            <template #title>宠物列表</template>
          </el-menu-item>
        </el-sub-menu>
        
        <el-menu-item index="/profile">
          <el-icon><User /></el-icon>
          <template #title>个人中心</template>
        </el-menu-item>
      </el-menu>

      <div class="sidebar-footer">
        <div class="version-info" v-show="!isCollapse">
          <span>v1.0.0</span>
        </div>
      </div>
    </el-aside>

    <el-container class="main-container" :class="{ collapsed: isCollapse }">
      <!-- 顶部导航 -->
      <el-header class="header">
        <div class="header-left">
          <el-button 
            class="collapse-btn" 
            :icon="isCollapse ? Expand : Fold"
            circle
            @click="toggleCollapse"
          />
          <el-breadcrumb separator="/" class="breadcrumb">
            <el-breadcrumb-item :to="{ path: '/' }">
              <el-icon><HomeFilled /></el-icon>
            </el-breadcrumb-item>
            <el-breadcrumb-item v-if="currentRoute">{{ currentRoute }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        
        <div class="header-right">
          <el-dropdown @command="handleCommand" trigger="click">
            <div class="user-info">
              <span class="username">{{ userStore.username }}</span>
              <el-icon class="arrow"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">
                  <el-icon><SwitchButton /></el-icon>退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { Fold, Expand } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const isCollapse = ref(false)

const activeMenu = computed(() => route.path)
const currentRoute = computed(() => route.meta.title)

function toggleCollapse() {
  isCollapse.value = !isCollapse.value
}

function handleCommand(command) {
  userStore.logout()
  router.push('/login')
}
</script>

<style lang="scss" scoped>
.main-layout {
  min-height: 100vh;
  background: $bg-color;
}

.sidebar {
  background: linear-gradient(180deg, #1E1E2D 0%, #1A1A27 100%);
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
  position: fixed !important;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 200;
  flex: none !important;

  .logo {
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 $spacing-md;
    gap: $spacing-md;

    .logo-icon {
      width: 44px;
      height: 44px;
      background: $gradient-primary;
      border-radius: $border-radius;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      flex-shrink: 0;
    }

    .logo-text {
      font-size: $font-size-xl;
      font-weight: 700;
      color: #fff;
      white-space: nowrap;
      background: linear-gradient(90deg, #fff, #a5b4fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .sidebar-menu {
    flex: 1;
    background: transparent;
    border: none;
    padding: $spacing-sm;

    :deep(.el-menu-item),
    :deep(.el-sub-menu__title) {
      color: rgba(255, 255, 255, 0.7);
      border-radius: $border-radius-small;
      margin: 4px 0;
      height: 48px;
      line-height: 48px;
      transition: $transition-base;

      &:hover {
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
      }

      .el-icon {
        font-size: 20px;
      }
    }

    :deep(.el-menu-item.is-active) {
      background: $gradient-primary;
      color: #fff;
      font-weight: 600;
    }

    :deep(.el-sub-menu.is-opened > .el-sub-menu__title) {
      color: #fff;
    }

    :deep(.el-menu--inline) {
      background: rgba(0, 0, 0, 0.2);
      border-radius: $border-radius-small;
    }

    &:not(.el-menu--collapse) {
      width: 100%;
    }

    // 收起状态下居中对齐
    &.el-menu--collapse {
      :deep(.el-menu-item),
      :deep(.el-sub-menu__title) {
        padding: 0 !important;
        display: flex !important;
        justify-content: center;
        align-items: center;
      }
      :deep(.el-sub-menu__icon-arrow) {
        display: none;
      }
    }
  }

  .sidebar-footer {
    padding: $spacing-md $spacing-lg;
    border-top: 1px solid rgba(255, 255, 255, 0.1);

    .version-info {
      color: rgba(255, 255, 255, 0.4);
      font-size: $font-size-xs;
      text-align: center;
    }
  }
}

.main-container {
  background: $bg-color;
  margin-left: 260px;
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex: 1;
  min-width: 0;

  &.collapsed {
    margin-left: 80px;
  }
}

.header {
  background: $bg-white;
  box-shadow: $shadow-sm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $spacing-lg;
  height: 72px;
  position: sticky;
  top: 0;
  z-index: 100;

  .header-left {
    display: flex;
    align-items: center;
    gap: $spacing-md;

    .collapse-btn {
      border: none;
      background: $bg-light;
      
      &:hover {
        background: $bg-dark;
      }
    }

    .breadcrumb {
      :deep(.el-breadcrumb__inner) {
        color: $text-secondary;
        font-weight: 500;
      }
    }
  }

  .header-right {
    .user-info {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      cursor: pointer;
      padding: $spacing-sm $spacing-md;
      border-radius: $border-radius;
      transition: $transition-base;
      background: $bg-light;

      &:hover {
        background: $bg-dark;
      }

      .username {
        font-weight: 600;
        color: $text-primary;
        font-size: $font-size-base;
      }

      .arrow {
        color: $text-secondary;
        margin-left: $spacing-xs;
      }
    }
  }
}

.main-content {
  padding: $spacing-lg;
  background: $bg-color;
  min-height: calc(100vh - 72px);
}

// 页面切换动画
.page-enter-active,
.page-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
:deep(.el-menu-item .el-menu-tooltip__trigger) {
  padding-left: 14px!important;
}
:deep(.el-sub-menu__icon-arrow) {
  font-size: 14px!important;
}
</style>
