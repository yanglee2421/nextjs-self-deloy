<script lang="ts" setup>
import { useWhoami } from "@/shared/hooks/auth";
import { useAuthStore } from "@/shared/hooks/useAuthStore";
import LoadingScreen from "./LoadingScreen.vue";

const { loading } = useWhoami();
const { refreshToken } = storeToRefs(useAuthStore());

const showLoading = computed(() => {
  const loadingValue = toValue(loading);
  const refreshTokenValue = toValue(refreshToken);

  if (!refreshTokenValue) return false;

  return loadingValue;
});
</script>

<template>
  <LoadingScreen v-if="showLoading" />
  <slot v-else></slot>
</template>

<style scoped></style>
