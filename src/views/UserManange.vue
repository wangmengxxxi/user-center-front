<template>
  <div class="user-mamange">
    <div class="management-header">
      <h2>用户管理</h2>
      <p>管理员功能 - 用户信息管理</p>
    </div>
    <div class="none-logion" v-if="!userStore.isLogin">
      <el-col :sm="12" :lg="6" :xl="4">
        <el-result icon="error" title="错误" sub-title="未登录，请先登录！">
          <template #extra>
            <el-button type="primary" @click="router.push('/login')">登录</el-button>
          </template>
        </el-result>
      </el-col>
    </div>
    <div
      class="permission-denied"
      v-else-if="
        userStore.isLogin && (userStore.user?.userRole === 0 || userStore.user?.userRole === '0')
      "
    >
      <div class="pd-card">
        <el-result
          icon="warning"
          title="权限不足"
          sub-title="当前账号为普通用户，无法访问“用户管理”功能"
        >
          <template #extra>
            <el-button type="warning" plain @click="router.push('/')">我知道了</el-button>
          </template>
        </el-result>
      </div>
    </div>

    <el-card
      v-if="
        userStore.isLogin && (userStore.user?.userRole === 1 || userStore.user?.userRole === '1')
      "
    >
      <div class="serch-container">
        <div class="mamnge-body">
          <div class="serch">
            <el-input
              class="search-input"
              v-model="name"
              style="width: 240px"
              placeholder="搜索用户名"
              clearable
            />
            <el-button class="search-btn" type="primary" :icon="Search" @click="onSearch"
              >查询</el-button
            >
            <el-button type="info" @click="onReset">重置</el-button>
          </div>
          <div class="loading"></div>
          <div class="showdata">
            <el-table :data="tableData" style="width: 100%" row-key="id">
              <el-table-column prop="id" label="ID" width="80" align="center" />

              <el-table-column
                prop="userName"
                label="用户名"
                min-width="140"
                show-overflow-tooltip
              />
              <el-table-column
                prop="userAccount"
                label="账号"
                min-width="140"
                show-overflow-tooltip
              />

              <el-table-column prop="avatarurl" label="头像" width="100" align="center">
                <template #default="{ row }">
                  <el-avatar :size="40" :src="row.avatarurl" />
                </template>
              </el-table-column>

              <el-table-column prop="gender" label="性别" width="100" align="center">
                <template #default="{ row }">
                  <el-tag :type="row.gender === 0 ? 'info' : 'warning'">
                    {{ row.gender === 0 ? '男性' : '女性' }}
                  </el-tag>
                </template>
              </el-table-column>

              <el-table-column prop="phone" label="手机号" min-width="140" show-overflow-tooltip />
              <el-table-column prop="email" label="邮箱" min-width="180" show-overflow-tooltip />

              <el-table-column prop="userStatus" label="状态" width="100" align="center">
                <template #default="{ row }">
                  <el-tag :type="row.userStatus === 0 ? 'success' : 'danger'">
                    {{ row.userStatus === 0 ? '正常' : '禁用' }}
                  </el-tag>
                </template>
              </el-table-column>

              <el-table-column prop="userRole" label="角色" width="120" align="center">
                <template #default="{ row }">
                  <el-tag :type="row.userRole === 1 ? 'warning' : 'info'">
                    {{ row.userRole === 1 ? '管理员' : '普通用户' }}
                  </el-tag>
                </template>
              </el-table-column>

              <el-table-column prop="createTime" label="创建时间" min-width="180">
                <template #default="{ row }">
                  {{ formatDate(row.createTime) }}
                </template>
              </el-table-column>

              <el-table-column prop="updateTime" label="更新时间" min-width="180">
                <template #default="{ row }">
                  {{ formatDate(row.updateTime) }}
                </template>
              </el-table-column>

              <el-table-column prop="isdelete" label="已删除" width="100" align="center">
                <template #default="{ row }">
                  <el-tag :type="row.isdelete ? 'danger' : 'success'">
                    {{ row.isdelete ? '是' : '否' }}
                  </el-tag>
                </template>
              </el-table-column>

              <el-table-column label="操作" width="160" fixed="right" align="center">
                <template #default="{ row, $index }">
                  <el-button size="small" type="danger" @click="handleDelete(row, $index)"
                    >删除</el-button
                  >
                </template>
              </el-table-column>
            </el-table>

            <div class="table-footer">
              <el-pagination
                background
                layout="total, sizes, prev, pager, next, jumper"
                :total="total"
                :page-size="pageSize"
                :current-page="currentPage"
                :page-sizes="[5, 10, 20, 50]"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
              />
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>
<script setup>
import { Search } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/userStore'
import { deleteUser, searchUsers } from '@/api/userapi'

import router from '@/router'
const name = ref('')
const userStore = useUserStore()
const tableData = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

function handleDelete(row, index) {
  ElMessageBox.confirm(`确认删除用户 “${row.userName ?? row.userAccount}” 吗？`, '提示', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
    .then(async () => {
      tableData.value.splice(index, 1)
      const res = await deleteUser(row.id)
      if (!res.data) {
        ElMessage.error('删除失败，请联系管理员')
      }

      ElMessage.success('已删除')
    })
    .catch(() => {})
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

async function fetchUsers() {
  const res = await searchUsers({
    username: name.value,
    pageNum: currentPage.value,
    pageSize: pageSize.value,
  })
  // 假设后端返回 { data: [...], total: 123 }
  tableData.value = res.data.data || []
  total.value = res.data.total ?? tableData.value.length
}

function handleSizeChange(size) {
  pageSize.value = size
  currentPage.value = 1
  fetchUsers()
}

function handleCurrentChange(page) {
  currentPage.value = page
  fetchUsers()
}

async function onSearch() {
  currentPage.value = 1
  await fetchUsers()
}
async function onReset() {
  name.value = ''
  currentPage.value = 1
  pageSize.value = 10
  await fetchUsers()
}

onMounted(fetchUsers)
</script>

<style scoped>
.search-input {
  margin-right: 12px;
}
/* .search-btn {
  margin-right: 12px;
} */
.none-logion {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  padding: 24px;
  box-sizing: border-box;
  text-align: center;
  background: linear-gradient(135deg, #f5f7ff 0%, #f1f5f9 50%, #eef2ff 100%);
}

.none-logion > .el-col {
  width: 100%;
  max-width: 520px;
  padding: 28px 24px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 16px;
  box-shadow:
    0 10px 30px rgba(2, 6, 23, 0.08),
    0 1px 0 rgba(2, 6, 23, 0.04);
  backdrop-filter: saturate(180%) blur(12px);
  animation: fadeUp 0.35s ease-out;
}

.none-logion :deep(.el-result) {
  width: 100%;
  margin: 0;
  padding: 0;
}

.none-logion :deep(.el-result__icon svg) {
  width: 72px;
  height: 72px;
  color: var(--el-color-primary);
}

.none-logion :deep(.el-result__title) {
  margin-top: 8px;
  font-size: 18px;
  color: #0f172a;
}

.none-logion :deep(.el-result__subtitle) {
  margin-top: 6px;
  color: #64748b;
}

.none-logion :deep(.el-result__extra) {
  margin-top: 14px;
}

.none-logion :deep(.el-result__extra .el-button) {
  border-radius: 8px;
  padding: 10px 16px;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.table-footer {
  display: flex;
  justify-content: flex-end;
  padding: 12px 0;
}

/* 权限不足样式：霓虹边框卡片 + 渐变背景，与 none-logion 完全不同风格 */
.permission-denied {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 120px);
  padding: 24px;
  background: radial-gradient(1200px 500px at 50% -20%, #e0f2fe 10%, #f8fafc 40%, #ffffff 70%);
}

.permission-denied .pd-card {
  position: relative;
  width: 100%;
  max-width: 680px;
  padding: 28px 24px;
  border-radius: 18px;
  background: #ffffff;
  overflow: hidden;
}

.permission-denied .pd-card::before {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 20px;
  background: conic-gradient(
    from 180deg at 50% 50%,
    #a78bfa,
    #60a5fa,
    #34d399,
    #fbbf24,
    #f472b6,
    #a78bfa
  );
  filter: blur(10px) saturate(120%);
  z-index: 0;
  animation: rotateHue 6s linear infinite;
}

.permission-denied .pd-card::after {
  content: '';
  position: absolute;
  inset: 1.5px;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9));
  z-index: 1;
}

.permission-denied :deep(.el-result) {
  position: relative;
  z-index: 2;
}

.permission-denied :deep(.el-result__icon svg) {
  width: 64px;
  height: 64px;
  color: #f59e0b;
}

.permission-denied :deep(.el-result__title) {
  margin-top: 6px;
  font-size: 20px;
  color: #0f172a;
}

.permission-denied :deep(.el-result__subtitle) {
  margin-top: 6px;
  color: #475569;
}

.permission-denied :deep(.el-result__extra .el-button) {
  border-radius: 999px;
  padding: 10px 18px;
}

@keyframes rotateHue {
  0% {
    filter: hue-rotate(0deg);
  }
  100% {
    filter: hue-rotate(360deg);
  }
}
</style>
