<script lang='ts' setup>
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import LoadingScreen from './LoadingScreen.vue'

const router = useRouter()
const { token } = storeToRefs(useAuthStore())

watchPostEffect(() => {
  if (token.value) {
    return
  }

  router.replaceAll({
    name: 'login',
    animationType: 'none',
  })
})
</script>

<template>
  <LoadingScreen />
</template>

<style scoped></style>
