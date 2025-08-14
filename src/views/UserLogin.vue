<template>
  <div class="login-page">
    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <div class="title">用户登录</div>
          <div class="subtitle">欢迎回来，请输入账号和密码</div>
        </div>
      </template>

      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        status-icon
        :rules="rules"
        label-position="top"
        class="login-form"
        size="large"
      >
        <el-form-item label="账户" prop="account">
          <el-input v-model="ruleForm.account" type="text" autocomplete="off">
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item label="密码" prop="PassWords">
          <el-input v-model="ruleForm.PassWords" type="password" show-password autocomplete="off">
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>

        <div class="login-tips">
          <el-form-item label-width="0">
            <el-button type="primary" class="submit-btn" round @click="submitForm(ruleFormRef)"
              >登录</el-button
            >
            <div class="links">
              <el-link type="primary" href="/register">注册-></el-link>
              <el-link @click="resetForm(ruleFormRef)">重置</el-link>
            </div>
          </el-form-item>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { userLogin } from '@/api/userapi'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const router = useRouter()
const ruleFormRef = ref(null)

const ruleForm = reactive({
  account: '',
  PassWords: '',
})

const rules = reactive({
  account: [
    { required: true, message: '请输入账号', trigger: 'blur' },
    { min: 4, message: '账号不能小于四位', trigger: 'blur' },
  ],
  PassWords: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, message: '密码不能小于八位', trigger: 'blur' },
  ],
})

const submitForm = (formEl) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (!valid) return
    try {
      const res = await userLogin({
        userAccount: ruleForm.account,
        userPassword: ruleForm.PassWords,
      })
      // 拦截器已返回 response.data，这里直接取业务 data 字段
      const data = res?.data
      if (!data) throw new Error(res?.description || res?.message || '登录失败')
      userStore.setUser(data)
      ElMessage.success('登录成功')
      router.push('/')
    } catch (e) {
      ElMessage.error(e?.message || '登录失败，请稍后重试')
    }
  })
}

const resetForm = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<style scoped>
/* 页面背景与居中 */
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #f0f9ff 100%);
}

/* 卡片样式 */
.login-card {
  width: 460px;
  border-radius: 16px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

/* 标题区样式 */
.card-header {
  text-align: center;
}
.card-header .title {
  font-size: 22px;
  font-weight: 700;
  color: #1f2937;
}
.card-header .subtitle {
  margin-top: 6px;
  font-size: 13px;
  color: #64748b;
}

/* 表单样式 */
.login-form {
  margin-top: 4px;
}
.login-tips {
  margin-top: 8px;
}
.login-tips :deep(.el-form-item__content) {
  display: block;
}
.submit-btn {
  width: 100%;
}
.links {
  margin-top: 10px;
  text-align: center;
}
.links :deep(.el-link) {
  margin: 0 8px;
}
</style>
