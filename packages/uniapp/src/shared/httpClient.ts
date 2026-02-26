import AdapterUniapp from '@alova/adapter-uniapp'
import { createAlova } from 'alova'
import router from '@/router'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import { calculateIsClamped } from './math'

export const httpClient = createAlova({
  baseURL: 'http://localhost:3000/api',
  timeout: 1000 * 60,
  // requestAdapter:adapterFetch(),
  // statesHook: vueHook,
  ...AdapterUniapp(),
  beforeRequest: (method) => {
    const token = useAuthStore().token

    if (token) {
      method.config.headers.Authorization = `Bearer ${token}`
    }
  },
  responded: {
    onError: async (error, method) => {
      console.error('responded.onError', error, method)

      throw error
    },
    onSuccess: async (response) => {
      console.log('responded.onSuccess', response)

      const isStatusValid = calculateIsClamped(response.statusCode, 200, 299)

      if (isStatusValid) {
        return response
      }

      const isUnauthorized = response.statusCode === 401

      if (isUnauthorized) {
        try {
          await refreshToken()
        }
        catch {
          await logout()
        }
      }

      const responseError = Reflect.get(new Object(response), 'data')
      const responseErrorMessage = responseError?.error || response.errMsg || `请求失败，状态码：${response.statusCode}`

      throw new Error(responseErrorMessage)
    },
  },
})

export async function refreshToken() {
  const token = await httpClient.Post('/auth/refresh-token')
  useAuthStore().setToken(`${token}`)
}

export async function logout() {
  useAuthStore().setToken('')
  await router.replaceAll({ name: 'login', animationType: 'none' })
}
