<script lang='ts' setup>
const router = useRouter()
const { token } = storeToRefs(useAuthStore())

watchPostEffect(() => {
  if (token.value) {
    return
  }

  router.push({
    name: 'login',
  })
})
</script>

<template>
  <view class="h-screen flex flex-col items-center justify-center">
    <WdText>加载中...</WdText>
  </view>
</template>

<style scoped></style>
