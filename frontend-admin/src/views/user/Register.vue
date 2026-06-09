<template>
  <div class="register-page">
    <div class="register-bg">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
    </div>
    
    <div class="register-container">
      <div class="register-left">
        <div class="image-wrapper">
          <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=1000&fit=crop" alt="宠物" class="register-image" />
          <div class="image-overlay">
            <div class="overlay-content">
              <div class="brand-icon">🐾</div>
              <h1>宠物管家</h1>
              <p>加入我们，开启宠物管理之旅</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="register-right">
        <div class="register-form-wrapper">
          <div class="register-header">
            <div class="welcome-icon">✨</div>
            <h2>创建账户</h2>
            <p>填写以下信息完成注册</p>
          </div>

          <el-form ref="formRef" :model="form" :rules="rules" class="register-form" label-position="top">
            <el-row :gutter="16">
              <el-col :span="12">
                <el-form-item prop="username" label="用户名">
                  <el-input v-model="form.username" placeholder="请输入用户名" size="large">
                    <template #prefix><el-icon><User /></el-icon></template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="phone" label="手机号">
                  <el-input v-model="form.phone" placeholder="请输入手机号" size="large">
                    <template #prefix><el-icon><Phone /></el-icon></template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-form-item prop="email" label="邮箱">
              <el-input v-model="form.email" placeholder="请输入邮箱" size="large">
                <template #prefix><el-icon><Message /></el-icon></template>
              </el-input>
            </el-form-item>

            <el-row :gutter="16">
              <el-col :span="12">
                <el-form-item prop="password" label="密码">
                  <el-input v-model="form.password" type="password" placeholder="请输入密码" size="large" show-password>
                    <template #prefix><el-icon><Lock /></el-icon></template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="confirmPassword" label="确认密码">
                  <el-input v-model="form.confirmPassword" type="password" placeholder="请确认密码" size="large" show-password>
                    <template #prefix><el-icon><Lock /></el-icon></template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-form-item>
              <el-button type="primary" size="large" class="register-btn" :loading="loading" @click="handleRegister">
                {{ loading ? '注册中...' : '立即注册' }}
              </el-button>
            </el-form-item>

            <div class="login-link">
              已有账户？<router-link to="/login">立即登录</router-link>
            </div>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Lock, Message, Phone } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

async function handleRegister() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      const success = await userStore.register(form)
      if (success) {
        // 跳转登录页并回填用户名
        router.push({ path: '/login', query: { username: form.username } })
      }
    } finally {
      loading.value = false
    }
  })
}
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-lg;
  position: relative;
  overflow: hidden;
}

.register-bg {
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
    width: 500px;
    height: 500px;
    top: -150px;
    right: -100px;
    animation: float 20s infinite ease-in-out;
  }

  .shape-2 {
    width: 300px;
    height: 300px;
    bottom: -100px;
    left: -50px;
    animation: float 15s infinite ease-in-out reverse;
  }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(20px, -30px); }
}

.register-container {
  display: flex;
  width: 100%;
  max-width: 1000px;
  background: $bg-white;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-xl;
  overflow: hidden;
  position: relative;
  z-index: 1;
}

.register-left {
  flex: 1;
  display: none;

  @media (min-width: 900px) {
    display: block;
  }

  .image-wrapper {
    position: relative;
    height: 100%;

    .register-image {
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

      .overlay-content {
        color: #fff;
        text-align: center;
        padding: $spacing-xl;

        .brand-icon {
          font-size: 56px;
          margin-bottom: $spacing-md;
        }

        h1 {
          font-size: $font-size-3xl;
          font-weight: 700;
          margin-bottom: $spacing-sm;
        }

        p {
          font-size: $font-size-md;
          opacity: 0.9;
        }
      }
    }
  }
}

.register-right {
  flex: 1.2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-2xl;

  @media (max-width: 900px) {
    padding: $spacing-lg;
  }
}

.register-form-wrapper {
  width: 100%;
  max-width: 420px;
}

.register-header {
  text-align: center;
  margin-bottom: $spacing-lg;

  .welcome-icon {
    font-size: 40px;
    margin-bottom: $spacing-sm;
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

.register-form {
  :deep(.el-form-item__label) {
    font-weight: 600;
    color: $text-primary;
  }

  :deep(.el-input__wrapper) {
    border-radius: $border-radius;
    padding: 8px 12px;
  }

  .el-checkbox {
    a {
      color: $primary-color;
      font-weight: 500;
    }
  }

  .register-btn {
    width: 100%;
    height: 48px;
    font-size: $font-size-md;
    font-weight: 600;
    border-radius: $border-radius;
    background: $gradient-primary;
    border: none;
    transition: $transition-base;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);
    }
  }
}

.login-link {
  text-align: center;
  color: $text-secondary;
  font-size: $font-size-base;
  margin-top: $spacing-md;

  a {
    color: $primary-color;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
