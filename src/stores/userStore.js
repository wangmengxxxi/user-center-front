// 通过 sessionStorage 存储用户信息，并设置持久化
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCurrentUser } from '@/api/userapi'
import { useCounterStore } from './counter'

// 使用组合式 API，支持嵌套其他 store
export const useUserStore = defineStore(
  'user',
  () => {
    // 用户信息
    const user = ref(null)
    const isLogin = ref(false)
    // 嵌套 counter store 示例
    const counterStore = useCounterStore()

    /**
     * 获取当前用户信息，并存储到 user 变量
     */
    async function fetchCurrentUser() {
      try {
        const res = await getCurrentUser()
        // res.data 为后端返回的用户信息
        user.value = res.data || null
        //如果登录成功，isLogin设置为true，否则置为false
        if (user.value != null) {
          isLogin.value = true
        } else {
          isLogin.value = false
        }
      } catch (error) {
        user.value = null
        isLogin.value = false
        throw error
      }
    }

    function setUser(data) {
      user.value = data || null
      isLogin.value = !!data
    }

    function logout() {
      user.value = null
      isLogin.value = false
    }

    return {
      user,
      isLogin,
      fetchCurrentUser,
      setUser,
      logout,
      // 暴露嵌套的 counter store
      counterStore,
    }
  },
  {
    persist: {
      storage: localStorage,
    },
  },
)
