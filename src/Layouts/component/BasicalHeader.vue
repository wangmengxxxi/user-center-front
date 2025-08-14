<template>
  <header class="header-container">
    <!-- 左侧：用户中心 -->
    <div class="header-left">
      <el-icon><User /></el-icon>
      <span class="header-title">用户中心</span>
    </div>

    <!-- 中间：菜单栏 -->
    <nav class="header-center">
      <el-menu mode="horizontal" class="menu-bar" :ellipsis="false" @select="handleMenuSelect">
        <el-menu-item index="home">主页</el-menu-item>
        <el-menu-item index="login">用户登录</el-menu-item>
        <el-menu-item index="register">用户注册</el-menu-item>
        <el-menu-item index="user">用户管理</el-menu-item>
        <el-menu-item index="center">个人中心</el-menu-item>
      </el-menu>
    </nav>

    <!-- 右侧：登录按钮 -->
    <div class="header-right">
      <el-button type="primary" @click="handleLogin">{{ userLoginname }}</el-button>
    </div>
  </header>
</template>

<script setup>
import { User } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'

const router = useRouter()
let userLoginname = ref('登录')
const userStore = useUserStore()

function handleLogin() {
  if (userStore.isLogin) {
    userLoginname.value = userStore.userLoginname
  } else {
    router.push('/login')
  }
}

function handleMenuSelect(index) {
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
</script>

<style scoped>
.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 40px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* 左侧图标与文字 */
.header-left {
  display: flex;
  align-items: center;
}

.header-title {
  font-size: 18px;
  margin-left: 8px;
  font-weight: 500;
  color: #333;
}

/* 中间菜单栏 */
.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.menu-bar {
  border-bottom: none;
}

/* 右侧按钮 */
.header-right {
  display: flex;
  align-items: center;
}
</style>
