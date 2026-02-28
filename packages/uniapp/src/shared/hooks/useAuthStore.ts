import { defineStore } from 'pinia'

interface User {
  id: number
  phone: string
  password: string | null
  nickname: string | null
  real_name: string | null
  balance: string
  status: boolean
  create_time: string
  update_time: string
}

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string>('')
  const refreshToken = ref<string>('')
  const user = ref<User | null>(null)

  function setAccessToken(newToken: string) {
    accessToken.value = newToken
  }

  function setRefreshToken(newToken: string) {
    refreshToken.value = newToken
  }

  function setUser(newUser: User | null) {
    user.value = newUser
  }

  return {
    accessToken,
    refreshToken,
    user,
    setAccessToken,
    setRefreshToken,
    setUser,
  }
})
