<template>
  <div class="page-loading">
    <el-icon class="loading-icon"><Loading /></el-icon>
    <p>加载中...</p>
  </div>
</template>

<script setup>
import { Loading } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.page-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: $text-secondary;

  .loading-icon {
    font-size: 48px;
    color: $primary-color;
    animation: rotate 1s linear infinite;
    margin-bottom: $spacing-md;
  }

  p {
    font-size: $font-size-base;
  }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
