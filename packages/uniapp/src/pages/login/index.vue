<script lang='ts' setup>
import GuestGuard from '@/shared/components/auth/GuestGuard.vue'
import LoadingScreen from '@/shared/components/auth/LoadingScreen.vue'
import NavigateToHome from '@/shared/components/auth/NavigateToHome.vue'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import { httpClient } from '@/shared/httpClient'
import bgImg from '@/static/6_22.jpg'

definePage({
  name: 'login',
  layout: 'default',
  style: {
    navigationBarTitleText: '登录',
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
  phone: '18872082421',
  password: 'test123456',
})

const router = useRouter()
const { setToken, setUser } = useAuthStore()
const toast = useToast()

const request = useRequest(() => {
  return httpClient.Post('/auth/login', formValues, {
    transform(data) {
      return Reflect.get(new Object(data), 'data') as LoginResponse
    },

  })
}, { immediate: false })

request.onError((error) => {
  toast.error(error.error.message || '登录失败')
})

async function handleSubmit() {
  const formInstance = form.value

  if (!formInstance) {
    return
  }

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

async function handleSignup() {
  await router.replaceAll({ name: 'signup', animationType: 'none' })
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
    <view class="box-border h-screen flex flex-col justify-center gap-10 p-4" :style="{ backgroundImage: `url(${bgImg})`, backgroundSize: 'cover' }">
      <wd-navbar title="登录" safe-area-inset-top fixed />
      <WdCard>
        <template #title>
          <view class="flex flex-col gap-2.5 -mb-4">
            <text class="text-left text-5 text-gray-800 font-bold dark:text-gray-200">
              紫云充电
            </text>
            <text class="block text-left text-3 text-gray-400 leading-relaxed dark:text-gray-400">
              👏这是一段描述文本，介绍紫云充电的功能和特点，吸引用户登录体验。
            </text>
          </view>
        </template>
        <WdForm ref="form" :model="formValues">
          <WdInput
            v-model="formValues.phone" placeholder="请输入手机号" size="large" inputmode="tel" type="tel" prop="phone" :rules="[
              { required: true, message: '请输入手机号' },
            ]"
            prefix-icon="phone"
            suffix-icon="enter"
          />
          <WdInput
            v-model="formValues.password" placeholder="请输入密码" show-password size="large" prop="password" type="safe-password" :rules="[
              { required: true, message: '请输入密码' },
            ]"
            prefix-icon="lock-on"
          />
        </WdForm>
        <template #footer>
          <view>
            <WdButton type="primary" block :loading="request.loading.value" @click="handleSubmit">
              登录
            </WdButton>
            <WdDivider custom-class="text-3 text-gray-400 leading-relaxed dark:text-gray-400">
              没有账号？
            </WdDivider>
            <WdButton type="text" block @click="handleSignup">
              注册
            </WdButton>
          </view>
        </template>
      </WdCard>
    </view>
  </GuestGuard>
</template>

<style scoped></style>
