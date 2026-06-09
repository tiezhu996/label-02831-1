<template>
  <div class="pet-form-page">
    <div class="page-header">
      <el-button :icon="ArrowLeft" round @click="$router.back()">返回</el-button>
    </div>

    <div class="form-container">
      <div class="form-header">
        <h2>{{ isEdit ? '编辑宠物信息' : '添加新宠物' }}</h2>
        <p>{{ isEdit ? '修改宠物的基本信息' : '填写宠物的基本信息，开始记录它的成长' }}</p>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="pet-form">
        <div class="form-section">
          <div class="section-title">
            <el-icon><Picture /></el-icon>
            <span>宠物头像</span>
          </div>
          
          <div class="avatar-upload-section">
            <div class="avatar-preview" v-if="avatarPreview">
              <img :src="avatarPreview" alt="宠物头像" />
              <div class="avatar-actions">
                <el-button type="danger" circle size="small" :icon="Delete" @click="removeAvatar" />
              </div>
            </div>
            <div class="avatar-placeholder" v-else @click="triggerUpload">
              <el-icon><Plus /></el-icon>
              <span>上传头像</span>
            </div>
            <input
              ref="fileInputRef"
              type="file"
              accept="image/*"
              style="display: none"
              @change="handleFileChange"
            />
            <div class="upload-tips">
              <p>支持 JPG、PNG、GIF 格式</p>
              <p>建议尺寸 300x300 像素</p>
            </div>
          </div>
        </div>

        <div class="form-section">
          <div class="section-title">
            <el-icon><InfoFilled /></el-icon>
            <span>基本信息</span>
          </div>
          
          <el-row :gutter="24">
            <el-col :xs="24" :md="12">
              <el-form-item label="宠物名称" prop="name">
                <el-input v-model="form.name" placeholder="给它起个可爱的名字" size="large" />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="12">
              <el-form-item label="种类" prop="species">
                <el-select v-model="form.species" placeholder="选择宠物种类" size="large" style="width: 100%">
                  <el-option label="猫咪" value="猫" />
                  <el-option label="狗狗" value="狗" />
                  <el-option label="其他" value="其他" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="24">
            <el-col :xs="24" :md="12">
              <el-form-item label="品种" prop="breed">
                <el-input v-model="form.breed" placeholder="如：英国短毛猫、金毛寻回犬" size="large" />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="12">
              <el-form-item label="毛色" prop="color">
                <el-input v-model="form.color" placeholder="如：白色、金色、虎斑" size="large" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="24">
            <el-col :xs="24" :md="8">
              <el-form-item label="年龄（岁）" prop="age">
                <el-input-number v-model="form.age" :min="0" :max="30" size="large" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="8">
              <el-form-item label="性别" prop="gender">
                <el-radio-group v-model="form.gender" size="large">
                  <el-radio-button label="公">♂ 公</el-radio-button>
                  <el-radio-button label="母">♀ 母</el-radio-button>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="8">
              <el-form-item label="体重（kg）" prop="weight">
                <el-input-number v-model="form.weight" :min="0" :max="200" :precision="1" size="large" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <div class="form-section">
          <div class="section-title">
            <el-icon><FirstAidKit /></el-icon>
            <span>健康状态</span>
          </div>

          <el-row :gutter="24">
            <el-col :xs="24" :md="12">
              <el-form-item label="健康状态" prop="healthStatus">
                <el-select v-model="form.healthStatus" placeholder="选择健康状态" size="large" style="width: 100%">
                  <el-option label="健康" value="健康" />
                  <el-option label="需要检查" value="需要检查" />
                  <el-option label="治疗中" value="治疗中" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="12">
              <el-form-item label="疫苗接种" prop="vaccinated">
                <div class="vaccine-switch">
                  <el-switch v-model="form.vaccinated" size="large" active-text="已接种" inactive-text="未接种" />
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <div class="form-section">
          <div class="section-title">
            <el-icon><Document /></el-icon>
            <span>宠物描述</span>
          </div>

          <el-form-item label="描述信息" prop="description">
            <el-input
              v-model="form.description"
              type="textarea"
              :rows="4"
              placeholder="描述一下它的性格、喜好、特点..."
              maxlength="500"
              show-word-limit
            />
          </el-form-item>
        </div>

        <div class="form-actions">
          <el-button size="large" round @click="$router.back()">取消</el-button>
          <el-button type="primary" size="large" round :loading="loading" @click="handleSubmit">
            {{ isEdit ? '保存修改' : '添加宠物' }}
          </el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/stores/pet'
import { ElMessage } from 'element-plus'
import { ArrowLeft, InfoFilled, FirstAidKit, Picture, Document, Plus, Delete } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const petStore = usePetStore()

const formRef = ref(null)
const fileInputRef = ref(null)
const loading = ref(false)
const avatarPreview = ref('')
const isEdit = computed(() => !!route.params.id)

// 默认宠物头像
const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=300&fit=crop'

const form = reactive({
  name: '',
  species: '',
  breed: '',
  age: 1,
  gender: '公',
  weight: 5,
  color: '',
  healthStatus: '健康',
  vaccinated: false,
  avatar: '',
  description: ''
})

const rules = {
  name: [{ required: true, message: '请输入宠物名称', trigger: 'blur' }],
  species: [{ required: true, message: '请选择种类', trigger: 'change' }],
  breed: [{ required: true, message: '请输入品种', trigger: 'blur' }],
  age: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }]
}

onMounted(async () => {
  if (isEdit.value) {
    const pet = await petStore.fetchPetDetail(route.params.id)
    if (pet) {
      Object.assign(form, pet)
      // 如果有头像且不是默认头像，显示预览
      if (pet.avatar && pet.avatar !== DEFAULT_AVATAR) {
        avatarPreview.value = pet.avatar
      }
    }
  }
})

// 触发文件选择
function triggerUpload() {
  fileInputRef.value?.click()
}

// 处理文件选择
function handleFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return

  // 验证文件类型
  if (!file.type.startsWith('image/')) {
    ElMessage.error('请选择图片文件')
    return
  }

  // 验证文件大小（最大 5MB）
  if (file.size > 5 * 1024 * 1024) {
    ElMessage.error('图片大小不能超过 5MB')
    return
  }

  // 读取文件并预览
  const reader = new FileReader()
  reader.onload = (e) => {
    avatarPreview.value = e.target.result
    form.avatar = e.target.result // 存储 base64 数据
  }
  reader.readAsDataURL(file)

  // 清空 input，允许重复选择同一文件
  event.target.value = ''
}

// 删除头像
function removeAvatar() {
  avatarPreview.value = ''
  form.avatar = ''
  ElMessage.success('头像已删除')
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      // 如果没有上传头像，使用默认头像
      const submitData = {
        ...form,
        avatar: form.avatar || DEFAULT_AVATAR
      }
      
      const success = isEdit.value
        ? await petStore.updatePet(route.params.id, submitData)
        : await petStore.addPet(submitData)
      if (success) router.push('/pets')
    } finally {
      loading.value = false
    }
  })
}
</script>

<style lang="scss" scoped>
.pet-form-page {
  animation: fadeIn 0.5s ease-out;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: $spacing-lg;
}

.form-container {
  background: $bg-white;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-md;
  overflow: hidden;
}

.form-header {
  text-align: center;
  padding: $spacing-lg;
  background: $gradient-primary;
  color: #fff;

  h2 {
    font-size: $font-size-xl;
    font-weight: 700;
    margin-bottom: $spacing-xs;
  }

  p {
    opacity: 0.9;
    font-size: $font-size-sm;
  }
}

.pet-form {
  padding: $spacing-xl;

  .form-section {
    margin-bottom: $spacing-xl;

    .section-title {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      font-size: $font-size-md;
      font-weight: 600;
      color: $text-primary;
      margin-bottom: $spacing-lg;
      padding-bottom: $spacing-sm;
      border-bottom: 2px solid $border-light;

      .el-icon {
        color: $primary-color;
        font-size: 20px;
      }
    }
  }

  :deep(.el-form-item__label) {
    font-weight: 600;
    color: $text-primary;
  }

  :deep(.el-input__wrapper),
  :deep(.el-textarea__inner) {
    border-radius: $border-radius;
  }

  .vaccine-switch {
    height: 40px;
    display: flex;
    align-items: center;
  }
}

.avatar-upload-section {
  display: flex;
  align-items: flex-start;
  gap: $spacing-lg;

  .avatar-preview {
    position: relative;
    width: 150px;
    height: 150px;
    border-radius: $border-radius-large;
    overflow: hidden;
    box-shadow: $shadow-md;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .avatar-actions {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: $transition-base;
    }

    &:hover .avatar-actions {
      opacity: 1;
    }
  }

  .avatar-placeholder {
    width: 150px;
    height: 150px;
    border: 2px dashed $border-color;
    border-radius: $border-radius-large;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: $spacing-sm;
    cursor: pointer;
    transition: $transition-base;
    background: $bg-light;

    .el-icon {
      font-size: 32px;
      color: $text-secondary;
    }

    span {
      font-size: $font-size-sm;
      color: $text-secondary;
    }

    &:hover {
      border-color: $primary-color;
      background: rgba($primary-color, 0.05);

      .el-icon, span {
        color: $primary-color;
      }
    }
  }

  .upload-tips {
    flex: 1;
    padding: $spacing-md;
    background: $bg-light;
    border-radius: $border-radius;

    p {
      font-size: $font-size-sm;
      color: $text-secondary;
      margin-bottom: $spacing-xs;
      display: flex;
      align-items: center;
      gap: $spacing-xs;

      &::before {
        content: '•';
        color: $primary-color;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: $spacing-md;
  padding: $spacing-lg;
  border-top: 1px solid $border-light;
  background: $bg-light;
  margin: 0 (-$spacing-xl) (-$spacing-xl);

  .el-button {
    min-width: 140px;
  }

  .el-button--primary {
    background: $gradient-primary;
    border: none;
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
