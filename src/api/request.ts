import { un } from '@uni-helper/uni-network'

export const request = un.create({
  timeout: 1000 * 60,
})

request.interceptors.request.use((config) => {
  return config
})

request.interceptors.response.use((response) => {
  return response
}, (error) => {
  return Promise.reject(error)
})
