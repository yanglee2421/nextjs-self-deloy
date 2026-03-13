<script lang="ts" setup>
import { useAuthUser, useWhoami } from "@/shared/hooks/auth";
import { useAuthStore } from "@/shared/hooks/useAuthStore";
import GuestGuard from "./GuestGuard.vue";
import LoadingWrapper from "./LoadingWrapper.vue";

const { loading, data } = useWhoami();
const { refreshToken } = storeToRefs(useAuthStore());
const user = useAuthUser(data);

const showLoading = computed(() => {
  const loadingValue = toValue(loading);
  const refreshTokenValue = toValue(refreshToken);

  if (!refreshTokenValue) return false;

  return loadingValue;
});

const shouldPass = computed(() => {
  const userValue = unref(user);

  return !userValue;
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
    <GuestGuard :shouldPass="shouldPass">
      <slot></slot>
    </GuestGuard>
  </LoadingWrapper>
</template>

<style scoped></style>
