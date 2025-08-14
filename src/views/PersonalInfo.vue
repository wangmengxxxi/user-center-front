<template>
  <div class="profile-page">
    <div class="none-login" v-if="!userStore.isLogin">
      <Nonelogin />
    </div>
    <el-card class="profile-card" v-else>
      <div class="header">
        <div class="user-meta">
          <el-avatar :size="72" :src="user?.avatarurl" class="avatar" />
          <div class="texts">
            <div class="name">{{ user?.userName || user?.userAccount || '未命名用户' }}</div>
            <div class="sub">{{ user?.email || '-' }}</div>
          </div>
        </div>
        <el-button type="primary" @click="openEdit">修改信息</el-button>
      </div>

      <el-descriptions :column="2" border class="desc">
        <el-descriptions-item label="用户ID">{{ user?.id ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="账号">{{ user?.userAccount ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="性别">
          <el-tag :type="user?.gender === 0 ? 'info' : 'warning'">
            {{ user?.gender === 0 ? '男性' : user?.gender === 1 ? '女性' : '未知' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="手机号">{{ user?.phone ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ user?.email ?? '-' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="user?.userStatus === 0 ? 'success' : 'danger'">
            {{ user?.userStatus === 0 ? '正常' : '禁用' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="角色">
          <el-tag :type="user?.userRole === 1 ? 'warning' : 'info'">
            {{ user?.userRole === 1 ? '管理员' : '普通用户' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{
          formatDate(user?.createTime)
        }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{
          formatDate(user?.updateTime)
        }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-drawer v-model="editVisible" title="修改个人信息" :with-header="true" size="420px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="88px">
        <el-form-item label="头像">
          <el-avatar :size="64" :src="form.avatarurl" />
        </el-form-item>
        <el-form-item label="用户名" prop="userName">
          <el-input v-model="form.userName" maxlength="20" show-word-limit />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="form.gender">
            <el-radio :label="0">男性</el-radio>
            <el-radio :label="1">女性</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="drawer-footer">
          <el-button @click="editVisible = false">取消</el-button>
          <el-button type="primary" :loading="saving" @click="onSubmit">保存</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/userStore'
import { updateUser } from '@/api/userapi'
import Nonelogin from '@/views/compoent/Nonelogin.vue'

const userStore = useUserStore()

const user = computed(() => userStore.user)

const editVisible = ref(false)
const saving = ref(false)
const formRef = ref()
const form = ref({
  userName: '',
  avatarurl: '',
  gender: null,
  phone: '',
  email: '',
})

const rules = {
  userName: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' },
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  phone: [{ pattern: /^1\d{10}$/g, message: '请输入正确的手机号', trigger: 'blur' }],
  email: [{ type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }],
}

function openEdit() {
  const u = user.value || {}
  form.value = {
    id: u.id ?? '',
    userName: u.userName ?? '',
    avatarurl: u.avatarurl ?? '',
    gender: u.gender ?? 0,
    phone: u.phone ?? '',
    email: u.email ?? '',
  }
  editVisible.value = true
}

function formatDate(value) {
  if (!value) return ''
  const date = typeof value === 'string' || typeof value === 'number' ? new Date(value) : value
  if (Number.isNaN(date.getTime?.() ?? NaN)) return ''
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const hh = String(date.getHours()).padStart(2, '0')
  const mi = String(date.getMinutes()).padStart(2, '0')
  const ss = String(date.getSeconds()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`
}

async function onSubmit() {
  try {
    await formRef.value?.validate()
    saving.value = true
    // 将前端字段映射为后端需要的命名与类型
    const payload = {
      id: form.value.id,
      username: form.value.userName,
      avatarUrl: form.value.avatarurl,
      gender: String(form.value.gender),
      phone: form.value.phone,
      email: form.value.email,
    }
    const res = await updateUser(payload)
    if (!res?.data) throw new Error('更新失败')
    ElMessage.success('更新成功')
    // 同步到本地用户信息
    userStore.setUser({ ...user.value, ...form.value, updateTime: new Date().toISOString() })
    editVisible.value = false
  } catch (e) {
    if (e) {
      // 已由拦截器或表单提示
    }
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.profile-page {
  padding: 16px;
}

.profile-card {
  max-width: 960px;
  margin: 0 auto;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.08);
}

.texts .name {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
}

.texts .sub {
  margin-top: 4px;
  color: #64748b;
}

.desc {
  margin-top: 16px;
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* 未登录提示容器：全屏居中 + 柔和渐变背景 */
.none-login {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #f6f8ff 0%, #f2f5f9 50%, #eef2ff 100%);
}
</style>
