<script setup lang="ts">
defineOptions({
  virtualHost: true,
  styleIsolation: 'shared',
})
</script>

<template>
  <view
    uno-flex="~ col"
    uno-bg="transparent"
    class="fixed inset-0 z-36 size-screen items-center justify-center"
  >
    <WdLoading size="48" />
  </view>
</template>
