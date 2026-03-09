<script lang="ts" setup>
import AuthGuard from "./AuthGuard.vue";
import LoadingWrapper from "./LoadingWrapper.vue";
</script>

<template>
  <LoadingWrapper>
    <AuthGuard>
      <slot></slot>
    </AuthGuard>
  </LoadingWrapper>
</template>

<style scoped></style>
