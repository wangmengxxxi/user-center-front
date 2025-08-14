import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
//注册element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//pinia持久化
import { createPersistedState } from 'pinia-plugin-persistedstate'
// import { useUserStore } from '@/stores/userStore'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const pinia = createPinia()
pinia.use(createPersistedState())
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(pinia)
app.use(router)
app.use(ElementPlus)
// 应用启动时拉取一次服务端会话，以与后端登录态对齐
// const userStore = useUserStore(pinia)
// userStore.fetchCurrentUser().catch(() => {})
app.mount('#app')
