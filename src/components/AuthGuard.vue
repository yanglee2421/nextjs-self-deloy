<script lang="ts" setup>
import * as Vue from 'vue'
import { useGlobalStore } from '@/stores/global'

const globalStore = useGlobalStore()
const user = globalStore.user

Vue.watchPostEffect(() => {
  const user = globalStore.user

  if (user)
    return

  uni.navigateTo({
    url: '/pages/login/index',
  })
})
</script>

<template>
  <slot v-if="user" />
  <slot v-else name="fallback" />
</template>
