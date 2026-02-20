<script lang="ts" setup>
defineOptions({
  virtualHost: true,
  styleIsolation: 'shared',
})

const globalStore = useGlobalStore()
const user = globalStore.user

watchPostEffect(() => {
  const user = globalStore.user

  if (!user)
    return

  uni.navigateTo({
    url: '/pages/index',
  })
})
</script>

<template>
  <slot v-if="user" name="fallback" />
  <slot v-else />
</template>
