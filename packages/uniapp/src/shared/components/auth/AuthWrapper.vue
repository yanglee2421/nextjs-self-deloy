<script lang="ts" setup>
import { useAuthUser, useWhoami } from "@/shared/hooks/auth";
import AuthGuard from "./AuthGuard.vue";
import LoadingWrapper from "./LoadingWrapper.vue";
import { useAuthStore } from "@/shared/hooks/useAuthStore";

const { loading, data } = useWhoami();
const { refreshToken } = storeToRefs(useAuthStore());
const user = useAuthUser(data);

const showLoading = computed(() => {
  const loadingValue = toValue(loading);
  const refreshTokenValue = toValue(refreshToken);

  if (!refreshTokenValue) return false;

  return loadingValue;
});
</script>

<script lang="ts">
export default {
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared",
  },
};
</script>

<template>
  <LoadingWrapper :loading="showLoading">
    <AuthGuard :user="user">
      <slot></slot>
    </AuthGuard>
  </LoadingWrapper>
</template>

<style scoped></style>
