<template>
  <div class="none-logion">
    <div class="card">
      <el-result icon="error" title="错误" sub-title="未登录，请先登录！">
        <template #extra>
          <el-button type="primary" @click="router.push('/login')">登录</el-button>
        </template>
      </el-result>
    </div>
  </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
// 设定组件名为多词，满足 lint 规则
defineOptions({ name: 'NoneLoginNotice' })

const router = useRouter()
</script>

<style scoped>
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

.card {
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

:deep(.el-result) {
  width: 100%;
  margin: 0;
  padding: 0;
}

:deep(.el-result__icon svg) {
  width: 72px;
  height: 72px;
  color: var(--el-color-primary);
}

:deep(.el-result__title) {
  margin-top: 8px;
  font-size: 18px;
  color: #0f172a;
}

:deep(.el-result__subtitle) {
  margin-top: 6px;
  color: #64748b;
}

:deep(.el-result__extra) {
  margin-top: 14px;
}

:deep(.el-result__extra .el-button) {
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
</style>
