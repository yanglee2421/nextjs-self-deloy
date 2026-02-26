<script lang='ts' setup>
import GuestGuard from '@/shared/components/auth/GuestGuard.vue'
import LoadingScreen from '@/shared/components/auth/LoadingScreen.vue'
import NavigateToHome from '@/shared/components/auth/NavigateToHome.vue'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import { httpClient } from '@/shared/httpClient'

definePage({
  name: 'signup',
  layout: 'default',
  style: {
    navigationBarTitleText: '注册',
    navigationStyle: 'custom',
  },
})

interface FormInstance {
  validate: () => Promise<{ valid: boolean, errors: Record<string, string[]> }>
}

interface LoginResponse {
  message: string
  user: {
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
  token: string
}

const form = ref<FormInstance | null>(null)

const formValues = reactive({
  phone: '',
  password: '',
})

const router = useRouter()
const { setToken, setUser } = useAuthStore()

const request = useRequest(() => {
  return httpClient.Post<LoginResponse>('/auth/signup', formValues)
}, { immediate: false })

async function handleSubmit() {
  const formInstance = form.value
  if (!formInstance)
    return

  const { valid } = await formInstance.validate()

  if (!valid) {
    return
  }

  const response = await request.send()

  if (response) {
    setToken(response.token)
    setUser(response.user)
  }
}

async function handleLogin() {
  await router.replaceAll({ name: 'login', animationType: 'none' })
}
</script>

<template>
  <GuestGuard>
    <template #pending>
      <LoadingScreen />
    </template>
    <template #fallback>
      <NavigateToHome />
    </template>
    <wd-navbar title="注册" safe-area-inset-top fixed />
    <view class="box-border h-screen flex flex-col justify-center gap-10 p-4">
      <WdCard>
        <template #title>
          <view class="flex flex-col gap-2.5 -mb-4">
            <text class="text-left text-5 text-gray-800 font-bold dark:text-gray-200">
              注册账号
            </text>
            <text class="block text-left text-3 text-gray-400 leading-relaxed dark:text-gray-400">
              👏这是一段描述文本，介绍武铁紫云充电的功能和特点，吸引用户注册体验。
            </text>
          </view>
        </template>
        <WdForm ref="form" :model="formValues">
          <WdInput
            v-model="formValues.phone" placeholder="请输入手机号" size="large" inputmode="tel" prop="phone" :rules="[
              { required: true, message: '请输入手机号' },
            ]"
            prefix-icon="phone"
            suffix-icon="enter"
          />
          <WdInput
            v-model="formValues.password" placeholder="请输入密码" show-password size="large" prop="password" :rules="[
              { required: true, message: '请输入密码' },
            ]"
            prefix-icon="lock-on"
          />
        </WdForm>
        <template #footer>
          <view>
            <WdButton type="primary" block :loading="request.loading.value" @click="handleSubmit">
              注册
            </WdButton>
            <WdDivider custom-class="text-3 text-gray-400 leading-relaxed dark:text-gray-400">
              已有账号？
            </WdDivider>
            <WdButton type="text" block @click="handleLogin">
              登录
            </WdButton>
          </view>
        </template>
      </WdCard>
    </view>
  </GuestGuard>
</template>

<style scoped></style>
