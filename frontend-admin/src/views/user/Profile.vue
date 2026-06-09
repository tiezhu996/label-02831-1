<template>
  <div class="profile-page">
    <el-row :gutter="24">
      <!-- 用户信息卡片 -->
      <el-col :xs="24" :md="8">
        <div class="profile-card">
          <div class="profile-cover"></div>
          <div class="profile-content">
            <div class="avatar-wrapper">
              <el-avatar :size="100" :src="defaultAvatar" />
            </div>
            <h3>{{ userStore.userInfo?.username }}</h3>
            
            <div class="user-stats">
              <div class="stat-item">
                <span class="stat-value">{{ petCount }}</span>
                <span class="stat-label">宠物数量</span>
              </div>
            </div>
          </div>
          
          <div class="profile-info">
            <div class="info-item">
              <el-icon><Message /></el-icon>
              <span>{{ userStore.userInfo?.email || '未设置邮箱' }}</span>
            </div>
            <div class="info-item">
              <el-icon><Phone /></el-icon>
              <span>{{ userStore.userInfo?.phone || '未设置手机' }}</span>
            </div>
            <div class="info-item">
              <el-icon><Calendar /></el-icon>
              <span>更新于 {{ formatDate(userStore.userInfo?.updateTime) }}</span>
            </div>
          </div>
        </div>
      </el-col>

      <!-- 编辑表单 -->
      <el-col :xs="24" :md="16">
        <div class="edit-card">
          <div class="card-header">
            <el-icon><Edit /></el-icon>
            <span>编辑资料</span>
          </div>

          <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="profile-form">
            <el-row :gutter="24">
              <el-col :xs="24" :md="12">
                <el-form-item label="用户名" prop="username">
                  <el-input v-model="form.username" placeholder="请输入用户名" size="large" disabled />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :md="12">
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="form.email" placeholder="请输入邮箱" size="large" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-form-item label="手机号" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入手机号" size="large" />
            </el-form-item>

            <el-form-item>
              <el-button type="primary" size="large" :loading="loading" @click="handleSubmit">
                保存修改
              </el-button>
              <el-button size="large" @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </div>

        <!-- 修改密码 -->
        <div class="password-card">
          <div class="card-header">
            <el-icon><Lock /></el-icon>
            <span>修改密码</span>
          </div>

          <el-form ref="pwdFormRef" :model="pwdForm" :rules="pwdRules" label-position="top">
            <el-row :gutter="24">
              <el-col :xs="24" :md="8">
                <el-form-item label="当前密码" prop="oldPassword">
                  <el-input v-model="pwdForm.oldPassword" type="password" placeholder="请输入当前密码" size="large" show-password />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :md="8">
                <el-form-item label="新密码" prop="newPassword">
                  <el-input v-model="pwdForm.newPassword" type="password" placeholder="请输入新密码" size="large" show-password />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :md="8">
                <el-form-item label="确认密码" prop="confirmPassword">
                  <el-input v-model="pwdForm.confirmPassword" type="password" placeholder="请确认新密码" size="large" show-password />
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item>
              <el-button type="primary" size="large" :loading="pwdLoading" @click="handleChangePassword">
                修改密码
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { usePetStore } from '@/stores/pet'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Message, Phone, Calendar, Edit, Lock, InfoFilled } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const petStore = usePetStore()
const formRef = ref(null)
const pwdFormRef = ref(null)
const loading = ref(false)
const pwdLoading = ref(false)

// 默认头像
const defaultAvatar = 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=100&h=100&fit=crop'

// 模拟当前密码（实际项目中应该从后端验证）
const CURRENT_PASSWORD = '123456'

const form = reactive({ username: '', email: '', phone: '' })
const pwdForm = reactive({ oldPassword: '', newPassword: '', confirmPassword: '' })

const petCount = computed(() => petStore.petList.length)
const daysSinceJoin = computed(() => {
  if (!userStore.userInfo?.createTime) return 0
  const diff = Date.now() - new Date(userStore.userInfo.createTime).getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24)) || 1
})

const rules = {
  email: [{ type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }],
  phone: [{ pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }]
}

// 验证旧密码是否正确
const validateOldPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请输入当前密码'))
  } else if (value !== CURRENT_PASSWORD) {
    callback(new Error('当前密码不正确'))
  } else {
    callback()
  }
}

// 验证新密码不能与旧密码相同
const validateNewPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请输入新密码'))
  } else if (value.length < 6) {
    callback(new Error('密码至少6个字符'))
  } else if (value === pwdForm.oldPassword) {
    callback(new Error('新密码不能与旧密码相同'))
  } else {
    // 如果确认密码已填写，触发确认密码的重新验证
    if (pwdForm.confirmPassword) {
      pwdFormRef.value?.validateField('confirmPassword')
    }
    callback()
  }
}

// 验证确认密码
const validateConfirmPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请确认新密码'))
  } else if (value !== pwdForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const pwdRules = {
  oldPassword: [{ validator: validateOldPassword, trigger: 'blur' }],
  newPassword: [{ validator: validateNewPassword, trigger: 'blur' }],
  confirmPassword: [{ validator: validateConfirmPassword, trigger: 'blur' }]
}

onMounted(async () => {
  await petStore.fetchPetList()
  if (userStore.userInfo) {
    form.username = userStore.userInfo.username || ''
    form.email = userStore.userInfo.email || ''
    form.phone = userStore.userInfo.phone || ''
  }
})

function formatDate(date) {
  if (!date) return '暂无'
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hour = String(d.getHours()).padStart(2, '0')
  const minute = String(d.getMinutes()).padStart(2, '0')
  const second = String(d.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await userStore.updateProfile({ email: form.email, phone: form.phone })
    } finally {
      loading.value = false
    }
  })
}

function resetForm() {
  if (userStore.userInfo) {
    form.username = userStore.userInfo.username || ''
    form.email = userStore.userInfo.email || ''
    form.phone = userStore.userInfo.phone || ''
  }
}

async function handleChangePassword() {
  if (!pwdFormRef.value) return
  await pwdFormRef.value.validate(async (valid) => {
    if (!valid) return
    pwdLoading.value = true
    try {
      // 模拟修改密码成功
      ElMessageBox.alert('密码修改成功，请重新登录', '提示', {
        confirmButtonText: '确定',
        type: 'success',
        callback: () => {
          // 退出登录并跳转到登录页
          userStore.logout()
          router.push('/login')
        }
      })
    } finally {
      pwdLoading.value = false
    }
  })
}
</script>

<style lang="scss" scoped>
.profile-page {
  animation: fadeIn 0.5s ease-out;
}

.profile-card {
  background: $bg-white;
  border-radius: $border-radius-xl;
  overflow: hidden;
  box-shadow: $shadow-md;
  margin-bottom: $spacing-lg;

  .profile-cover {
    height: 100px;
    background: $gradient-primary;
  }

  .profile-content {
    text-align: center;
    padding: 0 $spacing-lg $spacing-lg;
    margin-top: -50px;

    .avatar-wrapper {
      position: relative;
      display: inline-block;

      .el-avatar {
        border: 4px solid $bg-white;
        box-shadow: $shadow-lg;
      }
    }

    h3 {
      font-size: $font-size-xl;
      font-weight: 700;
      color: $text-primary;
      margin: $spacing-md 0 $spacing-xs;
    }

    .user-role {
      color: $text-secondary;
      font-size: $font-size-sm;
      margin-bottom: $spacing-md;
    }

    .user-stats {
      display: flex;
      justify-content: center;
      gap: $spacing-xl;
      padding: $spacing-md 0;
      border-top: 1px solid $border-light;
      border-bottom: 1px solid $border-light;

      .stat-item {
        text-align: center;

        .stat-value {
          display: block;
          font-size: $font-size-2xl;
          font-weight: 700;
          color: $primary-color;
        }

        .stat-label {
          font-size: $font-size-sm;
          color: $text-secondary;
        }
      }
    }
  }

  .profile-info {
    padding: $spacing-md $spacing-lg;

    .info-item {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      padding: $spacing-sm 0;
      color: $text-regular;
      font-size: $font-size-base;

      .el-icon {
        color: $primary-color;
        font-size: 18px;
      }
    }
  }
}

.edit-card, .password-card {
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

  .el-form {
    padding: $spacing-lg;
  }

  :deep(.el-form-item__label) {
    font-weight: 600;
  }
}


@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
