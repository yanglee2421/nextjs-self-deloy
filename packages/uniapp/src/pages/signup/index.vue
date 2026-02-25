<script lang='ts' setup>
import NavigateToHome from '@/components/NavigateToHome.vue'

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
  phone: '',
  password: '',
})

const toast = useToast()
const { setToken, setUser } = useAuthStore()

const request = useRequest(() => {
  return alovaInstance.Post<LoginResponse>('http://localhost:3000/api/auth/login', formValues, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${useAuthStore().token}`,
    },
  })
}, {
  immediate: false,

})

request.onError((error) => {
  console.log(error)

  toast.error(error.error.message)
})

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
</script>

<template>
  <GuestGuard>
    <template #fallback>
      <NavigateToHome />
    </template>

    <view class="h-screen flex flex-col justify-center gap-10 p-4">
      <WdCard>
        <template #title>
          <view class="title">
            <view>2020-02-03服务到期</view>
            <view class="title-tip">
              <wd-icon name="warning" size="14px" custom-style="vertical-align: bottom" />
              您可以去电脑上使用该服务
            </view>
          </view>
        </template>
        <WdForm ref="form" :model="formValues">
          <WdInput
            v-model="formValues.phone" label="用户名" placeholder="请输入用户名" prop="phone" :rules="[
              { required: true, message: '请输入用户名' },
            ]"
          />
          <WdInput
            v-model="formValues.password" label="密码" placeholder="请输入密码" show-password prop="password" :rules="[
              { required: true, message: '请输入密码' },
            ]"
          />
        </WdForm>
        <template #footer>
          <view>
            <WdButton type="primary" block :loading="request.loading.value" @click="handleSubmit">
              登录
            </WdButton>
          </view>
        </template>
      </WdCard>
    </view>
  </GuestGuard>
</template>

<style scoped></style>
