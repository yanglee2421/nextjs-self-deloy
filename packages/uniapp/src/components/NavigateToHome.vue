<script lang='ts' setup>
const router = useRouter()
const { token } = storeToRefs(useAuthStore())

watchPostEffect(() => {
  if (!token.value) {
    return
  }

  router.replaceAll({
    name: 'home',
    animationType: 'none',
    navType: 'pushTab',
  })
})
</script>

<template>
  <view class="h-screen flex flex-col items-center justify-center">
    <WdText text="加载中..." />
  </view>
</template>

<style scoped></style>
