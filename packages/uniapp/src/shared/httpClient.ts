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
    const token = useAuthStore().accessToken

    if (!token) {
      return
    }

    const authorizationHeader = method.config.headers.Authorization

    if (authorizationHeader) {
      return
    }

    method.config.headers.Authorization = `Bearer ${token}`
  },
  responded: {
    onError: async (error, method) => {
      console.error('responded.onError', error, method)

      throw error
    },
    onSuccess: async (response, method) => {
      console.log('responded.onSuccess', response)
      const status = response.statusCode
      const message = response.data?.message
      const authorizationHeader = method.config.headers?.Authorization
      const isStatusValid = calculateIsClamped(response.statusCode, 200, 299)
      const isUnauthorized = status === 401

      if (isStatusValid) {
        return response
      }

      if (isUnauthorized) {
        await refreshToken()
      }

      const responseError = Reflect.get(new Object(response), 'data')
      const responseErrorMessage = responseError?.error || response.errMsg || `请求失败，状态码：${response.statusCode}`

      throw new Error(responseErrorMessage)
    },
  },
})

export async function refreshToken() {
  const response = await httpClient.Post<{
    accessToken: string
    refreshToken: string
  }>('/auth/refresh')
  const { accessToken, refreshToken } = response

  useAuthStore().setAccessToken(`${accessToken}`)
  useAuthStore().setRefreshToken(`${refreshToken}`)
}

export async function logout() {
  useAuthStore().setAccessToken('')
  useAuthStore().setRefreshToken('')
  await router.replaceAll({ name: 'login', animationType: 'none' })
}
