<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>
    
    <div class="login-container">
      <div class="login-left">
        <div class="image-wrapper">
          <img src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=1000&fit=crop" alt="宠物" class="login-image" />
          <div class="image-overlay">
            <div class="overlay-content">
              <div class="brand-icon">🐾</div>
              <h1>宠物管家</h1>
              <p>用心呵护每一个小生命</p>
              <div class="features">
                <div class="feature-item">
                  <el-icon><Check /></el-icon>
                  <span>智能宠物档案管理</span>
                </div>
                <div class="feature-item">
                  <el-icon><Check /></el-icon>
                  <span>健康状态实时追踪</span>
                </div>
                <div class="feature-item">
                  <el-icon><Check /></el-icon>
                  <span>疫苗接种提醒服务</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="login-right">
        <div class="login-form-wrapper">
          <div class="login-header">
            <div class="welcome-icon">👋</div>
            <h2>欢迎回来</h2>
            <p>请登录您的账户继续使用</p>
          </div>

          <el-form
            ref="formRef"
            :model="form"
            :rules="rules"
            class="login-form"
            @submit.prevent="handleLogin"
          >
            <el-form-item prop="username">
              <el-input
                v-model="form.username"
                placeholder="请输入用户名"
                size="large"
                class="custom-input"
              >
                <template #prefix>
                  <el-icon class="input-icon"><User /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item prop="password">
              <el-input
                v-model="form.password"
                type="password"
                placeholder="请输入密码"
                size="large"
                class="custom-input"
                show-password
                @keyup.enter="handleLogin"
              >
                <template #prefix>
                  <el-icon class="input-icon"><Lock /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-form-item>
              <div class="form-options">
                <el-checkbox v-model="rememberMe">记住我</el-checkbox>
              </div>
            </el-form-item>

            <el-form-item>
              <el-button
                type="primary"
                size="large"
                class="login-btn"
                :loading="loading"
                @click="handleLogin"
              >
                <span v-if="!loading">登 录</span>
                <span v-else>登录中...</span>
              </el-button>
            </el-form-item>

            <div class="register-link">
              还没有账户？
              <router-link to="/register">立即注册</router-link>
            </div>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Lock, Check } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const formRef = ref(null)
const loading = ref(false)
const rememberMe = ref(false)

const form = reactive({
  username: '',
  password: ''
})

// 从 localStorage 读取记住的账号密码
const savedCredentials = JSON.parse(localStorage.getItem('rememberedCredentials') || 'null')
if (savedCredentials) {
  form.username = savedCredentials.username
  form.password = savedCredentials.password
  rememberMe.value = true
}

// 从 query 参数读取用户名（注册后跳转，优先级更高）
if (route.query.username) {
  form.username = route.query.username
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
}

async function handleLogin() {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    loading.value = true
    try {
      const success = await userStore.login(form)
      if (success) {
        // 处理记住密码
        if (rememberMe.value) {
          localStorage.setItem('rememberedCredentials', JSON.stringify({
            username: form.username,
            password: form.password
          }))
        } else {
          localStorage.removeItem('rememberedCredentials')
        }
        const redirect = route.query.redirect || '/dashboard'
        router.push(redirect)
      }
    } finally {
      loading.value = false
    }
  })
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-lg;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;

  .bg-shape {
    position: absolute;
    border-radius: 50%;
    opacity: 0.1;
    background: #fff;
  }

  .shape-1 {
    width: 600px;
    height: 600px;
    top: -200px;
    right: -100px;
    animation: float 20s infinite ease-in-out;
  }

  .shape-2 {
    width: 400px;
    height: 400px;
    bottom: -100px;
    left: -100px;
    animation: float 15s infinite ease-in-out reverse;
  }

  .shape-3 {
    width: 200px;
    height: 200px;
    top: 50%;
    left: 30%;
    animation: float 10s infinite ease-in-out;
  }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(20px, -20px) rotate(5deg); }
  50% { transform: translate(0, -40px) rotate(0deg); }
  75% { transform: translate(-20px, -20px) rotate(-5deg); }
}

.login-container {
  display: flex;
  width: 100%;
  max-width: 1100px;
  background: $bg-white;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-xl;
  overflow: hidden;
  position: relative;
  z-index: 1;
}

.login-left {
  flex: 1.2;
  display: none;

  @media (min-width: 900px) {
    display: block;
  }

  .image-wrapper {
    position: relative;
    height: 100%;

    .login-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: $spacing-2xl;

      .overlay-content {
        color: #fff;
        text-align: center;

        .brand-icon {
          font-size: 64px;
          margin-bottom: $spacing-md;
        }

        h1 {
          font-size: $font-size-3xl;
          font-weight: 700;
          margin-bottom: $spacing-sm;
        }

        p {
          font-size: $font-size-lg;
          opacity: 0.9;
          margin-bottom: $spacing-xl;
        }

        .features {
          text-align: left;
          display: inline-block;

          .feature-item {
            display: flex;
            align-items: center;
            gap: $spacing-sm;
            padding: $spacing-sm 0;
            font-size: $font-size-base;

            .el-icon {
              background: rgba(255, 255, 255, 0.2);
              padding: 4px;
              border-radius: 50%;
            }
          }
        }
      }
    }
  }
}

.login-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-2xl;

  @media (max-width: 900px) {
    padding: $spacing-lg;
  }
}

.login-form-wrapper {
  width: 100%;
  max-width: 380px;
}

.login-header {
  text-align: center;
  margin-bottom: $spacing-xl;

  .welcome-icon {
    font-size: 48px;
    margin-bottom: $spacing-md;
  }

  h2 {
    font-size: $font-size-2xl;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: $spacing-xs;
  }

  p {
    color: $text-secondary;
    font-size: $font-size-base;
  }
}

.login-form {
  .custom-input {
    :deep(.el-input__wrapper) {
      padding: 12px 16px;
      border-radius: $border-radius;
      background: $bg-light;
      border: 2px solid transparent;

      &:hover {
        border-color: $primary-light;
      }

      &.is-focus {
        border-color: $primary-color;
        background: $bg-white;
      }
    }

    .input-icon {
      font-size: 18px;
      color: $text-secondary;
    }
  }

  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  .login-btn {
    width: 100%;
    height: 52px;
    font-size: $font-size-md;
    font-weight: 600;
    border-radius: $border-radius;
    background: $gradient-primary;
    border: none;
    transition: $transition-base;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

.register-link {
  text-align: center;
  color: $text-secondary;
  font-size: $font-size-base;
  margin-top: $spacing-lg;

  a {
    color: $primary-color;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
}

.login-footer {
  margin-top: $spacing-xl;
  text-align: center;

  p {
    font-size: $font-size-xs;
    color: $text-secondary;

    a {
      color: $primary-color;
    }
  }
}
</style>
