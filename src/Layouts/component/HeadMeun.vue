<template>
  <div class="head-meun">
    <div class="head-left">
      <el-icon><User /></el-icon>
      <span class="header-title">用户中心</span>
    </div>

    <nav class="head-center">
      <el-menu
        :default-active="activeIndex"
        class="el-menu-demo"
        mode="horizontal"
        @select="handleSelect"
        :border="false"
      >
        <el-menu-item index="home">主页</el-menu-item>
        <el-menu-item index="login">用户登录</el-menu-item>
        <el-menu-item index="register">用户注册</el-menu-item>
        <el-menu-item index="user">用户管理</el-menu-item>
        <el-menu-item index="center">个人中心</el-menu-item>
      </el-menu>
    </nav>

    <div class="header-right" v-if="!userStore.isLogin">
      <el-button type="primary" @click="handleLogin">{{ userLoginname }}</el-button>
    </div>
    <div class="demo-type" v-else>
      <el-dropdown trigger="click" @command="handleDropdownCommand">
        <span class="el-dropdown-link">
          <el-avatar class="avatar">
            <UserFilled />
          </el-avatar>
          <el-icon class="el-icon--right">
            <ArrowDown />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="center">个人中心</el-dropdown-item>
            <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { User } from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { logout as apiLogout } from '@/api/userapi'
import { ElMessage } from 'element-plus'
const router = useRouter()
const userStore = useUserStore()

const userLoginname = computed(() => {
  const name = userStore?.user?.userName
  return userStore.isLogin && name ? name : '登录'
})

function handleLogin() {
  if (userStore.isLogin) {
    router.push('/center')
    return
  }
  router.push('/login')
}

function handleSelect(index) {
  switch (index) {
    case 'home':
      router.push('/')
      break
    case 'login':
      router.push('/login')
      break
    case 'register':
      router.push('/register')
      break
    case 'user':
      router.push('/user')
      break
    case 'center':
      router.push('/center')
      break
    default:
      break
  }
}

const handleDropdownCommand = async (command) => {
  switch (command) {
    case 'center':
      router.push('/center')
      break
    case 'logout':
      try {
        await apiLogout()
      } catch {
        // 忽略后端异常，确保本地退出
      }
      userStore.logout()
      ElMessage.success('已退出登录')
      router.push('/login')
      break
    default:
      break
  }
}
</script>
<style scoped>
.head-meun {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  box-sizing: border-box;
  border-bottom: 1px solid #ebeef5;
}

.head-left {
  flex: 1;
  display: flex;
  align-items: center;
}

.head-center {
  flex: 2;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.header-right {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

/* 修正 el-menu 的默认行为 */
.el-menu-demo {
  display: flex !important;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  width: 100%;
  border-bottom: none !important;
}

.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
.demo-type {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}
.el-dropdown-link .avatar {
  margin-right: 4px;
}
</style>
