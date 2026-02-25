<script lang='ts' setup>
const { token } = storeToRefs(useAuthStore())

watchPostEffect(() => {
  if (!token.value) {
    return
  }
  uni.switchTab({
    url: '/pages/index/index',
  })
})
</script>

<template>
  <view class="h-screen flex flex-col items-center justify-center">
    <WdText>加载中...</WdText>
  </view>
</template>

<style scoped></style>
