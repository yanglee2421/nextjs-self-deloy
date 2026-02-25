<script lang='ts' setup>
const { token } = storeToRefs(useAuthStore())
</script>

<template>
  <slot v-if="!token" />
  <slot v-else name="fallback" />
</template>

<style scoped></style>
