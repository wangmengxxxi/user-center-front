import { createRouter, createWebHistory } from 'vue-router'
import HomeViews from '@/views/HomeViews.vue'
import UserLogin from '@/views/UserLogin.vue'
import UserRegister from '@/views/UserRegister.vue'
import UserManange from '@/views/UserManange.vue'
import PersonalInfo from '@/views/PersonalInfo.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeViews,
      meta: {
        title: '主页'
      }
    },
    {
      path: '/login',
      name: 'login',
      component: UserLogin,
      meta: {
        title: '用户登录'
      }
    },
    {
      path: '/register',
      name: 'register',
      component: UserRegister,
      meta: {
        title: '用户注册'
      }
    },
    {
      path: '/user',
      name: 'user',
      component: UserManange,
      meta: {
        title: '用户管理'
      }
    },
    {
      path: '/center',
      name: 'center',
      component: PersonalInfo,
      meta: {
        title: '个人中心'
      }
    }
  ],
})

export default router
