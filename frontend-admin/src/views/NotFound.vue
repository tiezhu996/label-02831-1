<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <div class="error-illustration">
        <div class="error-code">404</div>
        <div class="pet-icon">🐾</div>
      </div>
      <h1>页面走丢了</h1>
      <p>抱歉，您访问的页面不存在，可能已被移除或链接错误</p>
      <div class="action-buttons">
        <el-button type="primary" size="large" round @click="$router.push('/')">
          <el-icon><HomeFilled /></el-icon>
          返回首页
        </el-button>
        <el-button size="large" round @click="$router.back()">
          <el-icon><Back /></el-icon>
          返回上页
        </el-button>
      </div>
      <div class="pet-image">
        <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=200&fit=crop" alt="Pet" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { HomeFilled, Back } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.not-found-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  padding: $spacing-lg;
}

.not-found-content {
  text-align: center;
  max-width: 500px;

  .error-illustration {
    position: relative;
    margin-bottom: $spacing-xl;

    .error-code {
      font-size: 160px;
      font-weight: 900;
      background: $gradient-primary;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      line-height: 1;
      opacity: 0.9;
    }

    .pet-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 60px;
      animation: bounce 2s infinite;
    }
  }

  h1 {
    font-size: $font-size-2xl;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: $spacing-sm;
  }

  p {
    font-size: $font-size-md;
    color: $text-secondary;
    margin-bottom: $spacing-xl;
    line-height: 1.6;
  }

  .action-buttons {
    display: flex;
    justify-content: center;
    gap: $spacing-md;
    margin-bottom: $spacing-xl;

    .el-button--primary {
      background: $gradient-primary;
      border: none;
    }
  }

  .pet-image {
    img {
      width: 200px;
      height: 140px;
      border-radius: $border-radius-large;
      object-fit: cover;
      box-shadow: $shadow-lg;
      opacity: 0.8;
    }
  }
}

@keyframes bounce {
  0%, 100% { transform: translate(-50%, -50%); }
  50% { transform: translate(-50%, -60%); }
}
</style>
