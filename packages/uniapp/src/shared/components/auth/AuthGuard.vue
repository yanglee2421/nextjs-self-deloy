<script lang='ts' setup>
import { useWatcher } from 'alova/client'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import { httpClient } from '@/shared/httpClient'

const { refreshToken } = storeToRefs(useAuthStore())
const { data, error, loading } = useWatcher(() => {
  return httpClient.Post('/auth/whoami')
}, [token], {
  immediate: true,
  middleware: (_, next) => {
    const authToken = unref(refreshToken)

    if (!authToken) {
      return
    }

    return next()
  },
})

const showFallback = computed(() => {
  if (!token.value) {
    return true
  }

  if (loading.value) {
    return false
  }

  if (error.value) {
    return true
  }

  return !data.value
})
</script>

<template>
  <slot v-if="loading" name="pending" />
  <slot v-else-if="showFallback" name="fallback" :error="error" />
  <slot :data="data" />
</template>

<style scoped></style>
