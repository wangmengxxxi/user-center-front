//创建请求实例，构建请求拦截器和响应拦截器
import axios from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 5000,
  withCredentials: true,
})

//请求拦截器
service.interceptors.request.use((config) => {
  return config
})

//响应拦截器
service.interceptors.response.use((response) => {
  const res = response.data
  const success = res && (res.code === 0 || res.code === 200)
  if (!success) {
    const msg = res?.description || res?.message || '请求失败'
    ElMessage.error(msg)
    return Promise.reject(new Error(msg))
  }
  return res
})

export default service
