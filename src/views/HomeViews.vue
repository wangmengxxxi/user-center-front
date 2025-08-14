<template>
  <div class="home-container">
    <!-- 顶部横幅区域 -->
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          <el-icon class="hero-icon"><UserFilled /></el-icon>
          用户中心
        </h1>
        <p class="hero-subtitle">构建现代化、智能化的用户管理平台</p>
        <p class="hero-description">
          一站式用户生命周期管理解决方案，提供安全、便捷、高效的用户服务体验
        </p>
      </div>
    </div>

    <!-- 核心功能介绍 -->
    <div class="features-section">
      <h2 class="section-title">核心功能亮点</h2>
      <div class="features-grid">
        <el-card class="feature-card" shadow="hover">
          <div class="feature-icon">
            <el-icon><Lock /></el-icon>
          </div>
          <h3>安全认证</h3>
          <p>采用JWT令牌机制，多层加密保护，确保用户数据安全</p>
        </el-card>

        <el-card class="feature-card" shadow="hover">
          <div class="feature-icon">
            <el-icon><User /></el-icon>
          </div>
          <h3>用户管理</h3>
          <p>完整的用户生命周期管理，支持批量操作和权限控制</p>
        </el-card>

        <el-card class="feature-card" shadow="hover">
          <div class="feature-icon">
            <el-icon><Setting /></el-icon>
          </div>
          <h3>个人中心</h3>
          <p>个性化配置中心，支持头像上传、信息修改、偏好设置</p>
        </el-card>

        <el-card class="feature-card" shadow="hover">
          <div class="feature-icon">
            <el-icon><DataAnalysis /></el-icon>
          </div>
          <h3>数据统计</h3>
          <p>实时用户行为分析，多维度数据统计报表，助力精准决策</p>
        </el-card>
      </div>
    </div>

    <!-- 技术特色 -->
    <div class="tech-section">
      <h2 class="section-title">技术架构优势</h2>
      <div class="tech-features">
        <div class="tech-item">
          <el-icon class="tech-icon"><Lightning /></el-icon>
          <div class="tech-content">
            <h4>高性能响应</h4>
            <p>基于Vue3 + Vite构建，极致的开发体验和运行时性能</p>
          </div>
        </div>
        <div class="tech-item">
          <el-icon class="tech-icon"><Connection /></el-icon>
          <div class="tech-content">
            <h4>组件化设计</h4>
            <p>Element Plus组件库，优雅的UI设计，一致的用户体验</p>
          </div>
        </div>
        <div class="tech-item">
          <el-icon class="tech-icon"><ScaleToOriginal /></el-icon>
          <div class="tech-content">
            <h4>响应式布局</h4>
            <p>完美适配各种设备，移动端、平板、PC端无缝切换</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 快速开始 -->
    <div class="cta-section">
      <el-card class="cta-card" shadow="always">
        <h2>开始您的用户管理之旅</h2>
        <p>立即体验现代化的用户管理解决方案</p>
        <div class="cta-buttons">
          <el-button type="primary" size="large" @click="goToLogin">
            <el-icon><Right /></el-icon>
            立即登录
          </el-button>
          <el-button size="large" @click="goToRegister"> 免费注册 </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  UserFilled,
  Lock,
  User,
  Setting,
  DataAnalysis,
  Lightning,
  Connection,
  ScaleToOriginal,
  Right,
} from '@element-plus/icons-vue'

const router = useRouter()

// 跳转到登录页
const goToLogin = () => {
  router.push('/login')
}

// 跳转到注册页
const goToRegister = () => {
  router.push('/register')
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 0;
}

/* 顶部横幅样式 */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.hero-icon {
  font-size: 3rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
  margin-bottom: 1rem;
  font-weight: 300;
}

.hero-description {
  font-size: 1.1rem;
  opacity: 0.8;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* 功能介绍区域 */
.features-section {
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 3rem;
  font-weight: 600;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.feature-card {
  text-align: center;
  padding: 2.5rem;
  border-radius: 15px;
  transition: all 0.3s ease;
  background: white;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 3rem;
  color: #667eea;
  margin-bottom: 1.5rem;
}

.feature-card h3 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 600;
}

.feature-card p {
  color: #7f8c8d;
  line-height: 1.6;
  font-size: 1rem;
}

/* 技术特色区域 */
.tech-section {
  background: white;
  padding: 80px 20px;
}

.tech-features {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.tech-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.tech-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.tech-icon {
  font-size: 2.5rem;
  color: #667eea;
  flex-shrink: 0;
}

.tech-content h4 {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.tech-content p {
  color: #7f8c8d;
  line-height: 1.5;
  margin: 0;
}

/* 行动号召区域 */
.cta-section {
  padding: 80px 20px;
  max-width: 800px;
  margin: 0 auto;
}

.cta-card {
  text-align: center;
  padding: 3rem;
  border-radius: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.cta-card h2 {
  font-size: 2.2rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.cta-card p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
    flex-direction: column;
    gap: 0.5rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .tech-features {
    grid-template-columns: 1fr;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 60px 20px;
  }

  .features-section,
  .tech-section,
  .cta-section {
    padding: 60px 20px;
  }

  .section-title {
    font-size: 2rem;
  }
}
</style>
