<script setup lang="ts">
defineOptions({
  virtualHost: true,
  styleIsolation: 'shared',
})
</script>

<template>
  <WdConfigProvider theme="dark">
    <slot />
  </WdConfigProvider>
</template>
