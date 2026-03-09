<script lang="ts" setup>
import GuestGuard from "./GuestGuard.vue";
import LoadingWrapper from "./LoadingWrapper.vue";
</script>

<template>
  <LoadingWrapper>
    <GuestGuard>
      <slot></slot>
    </GuestGuard>
  </LoadingWrapper>
</template>

<style scoped></style>
