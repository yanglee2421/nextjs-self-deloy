<script setup lang="ts">
defineOptions({
  virtualHost: true,
  styleIsolation: 'shared',
})
</script>

<template>
  <WdConfigProvider theme="dark">
    <AuthGuard>
      <template #fallback>
        <LoadingScreen />
      </template>
      <slot />
    </AuthGuard>
  </WdConfigProvider>
</template>
