<script lang='ts' setup>
defineOptions({
  virtualHost: true,
  styleIsolation: 'shared',
})

const store = useGlobalStore()
</script>

<template>
  <GuestGuard>
    <template #fallback>
      <LoadingScreen />
    </template>
    <view uno-p-6 uno-flex="~ col" uno-justify-center class="fixed inset-0 h-screen items-stretch bg-transparent">
      <view>
        <WdInput />
        <WdButton custom-class="!rounded" @click="store.user = {}">
          Login
        </WdButton>
      </view>
    </view>
  </GuestGuard>
</template>

<style scoped></style>
