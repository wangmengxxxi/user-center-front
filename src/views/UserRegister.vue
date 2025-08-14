<template>
  <div class="register-page">
    <el-card class="register-card">
      <template #header>
        <div class="card-header">
          <div class="title">用户注册</div>
          <div class="subtitle">欢迎注册，请输入账号和密码</div>
        </div>
      </template>

      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        status-icon
        :rules="rules"
        label-position="top"
        class="register-form"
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

        <el-form-item label="确认密码" prop="checkPassword">
          <el-input
            v-model="ruleForm.checkPassword"
            type="password"
            show-password
            autocomplete="off"
          >
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>

        <div class="register-tips">
          <el-form-item label-width="0">
            <el-button type="primary" class="submit-btn" round @click="submitForm(ruleFormRef)"
              >注册</el-button
            >
            <div class="links">
              <el-link type="primary" href="/login">已有账号？登录-></el-link>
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
import { userRegister } from '@/api/userapi'

const router = useRouter()
const ruleFormRef = ref(null)

const ruleForm = reactive({
  account: '',
  PassWords: '',
  checkPassword: '',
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
  checkPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { min: 8, message: '密码不能小于八位', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('请确认密码'))
        } else if (value !== ruleForm.PassWords) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'change',
    },
  ],
})

const submitForm = (formEl) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (!valid) return
    try {
      const res = await userRegister({
        userAccount: ruleForm.account,
        userPassword: ruleForm.PassWords,
        checkPassword: ruleForm.checkPassword,
      })
      const ok = res && (res.code === 0 || res.code === 200)
      if (!ok) throw new Error(res?.description || res?.message || '注册失败')
      ElMessage.success('注册成功，请登录')
      router.push('/login')
    } catch (e) {
      ElMessage.error(e?.message || '注册失败，请稍后重试')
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
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #f0f9ff 100%);
}

/* 卡片样式 */
.register-card {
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
.register-form {
  margin-top: 4px;
}
.register-tips {
  margin-top: 8px;
}
.register-tips :deep(.el-form-item__content) {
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
