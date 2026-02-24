<script lang='ts' setup>
defineOptions({
  virtualHost: false,
  styleIsolation: 'shared',
})

const formValues = reactive({
  phone: '',
  password: '',
})

const formRef = ref(null)

const store = useGlobalStore()
const {
  theme,
  toggleTheme,

} = useManualTheme()

const isDark = computed({
  get() {
    return theme.value === 'dark'
  },
  set() {
    toggleTheme()
  },
})

async function handleSubmit() {

}
</script>

<template>
  <GuestGuard>
    <template #fallback>
      <LoadingScreen />
    </template>
    <view uno-p-6 uno-flex="~ col" uno-justify-center class="fixed inset-0 h-screen items-stretch bg-transparent">
      <WdForm :model="formValues">
        <WdCell title="手机号" vertical>
          <WdInput v-model="formValues.phone" />
        </WdCell>
        <WdCell title="密码" vertical>
          <WdInput v-model="formValues.password" clearable show-password />
        </WdCell>
        <WdCell vertical>
          <WdButton custom-class="!block" @click="handleSubmit">
            登录
          </WdButton>
        </WdCell>
        <WdCell vertical>
          <WdSwitch v-model="isDark" size="18px" />
        </WdCell>
      </WdForm>
      <WdRow>
        <WdCol>
          <WdCard>
            <WdText text="还没有账号？" />
          </WdCard>
        </WdCol>
      </WdRow>
    </view>
  </GuestGuard>
</template>

<style scoped></style>
