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
  const token = ref<string>('')
  const user = ref<User | null>(null)

  function setToken(newToken: string) {
    token.value = newToken
  }

  function setUser(newUser: User | null) {
    user.value = newUser
  }

  return {
    token,
    user,
    setToken,
    setUser,
  }
})
