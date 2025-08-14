<template>
  <div class="common-layout">
    <el-container>
      <el-header style="height: auto; padding: 0">
        <!-- <BasicalHeader /> -->
        <HeadMeun />
      </el-header>
      <el-main><router-view /></el-main>
      <el-divider />
      <!-- 底部的文字居中 -->
      <el-footer class="text-center">@dddwmx</el-footer>
    </el-container>
  </div>
</template>

<script setup>
import HeadMeun from './component/HeadMeun.vue'

// import BasicalHeader from './component/BasicalHeader.vue'
</script>

<style scoped>
.text-center {
  text-align: center;
}
/* 让 footer 始终在页面最底部 */
.common-layout,
.common-layout :deep(.el-container) {
  min-height: 100vh;
}

.common-layout :deep(.el-container) {
  display: flex;
  flex-direction: column;
}

.common-layout :deep(.el-main) {
  flex: 1 1 auto;
}
</style>
