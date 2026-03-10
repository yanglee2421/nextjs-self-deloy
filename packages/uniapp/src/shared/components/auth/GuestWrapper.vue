<script lang="ts" setup>
import { useAuthStore } from "@/shared/hooks/useAuthStore";
import GuestGuard from "./GuestGuard.vue";
import LoadingWrapper from "./LoadingWrapper.vue";
import { useAuthUser, useWhoami } from "@/shared/hooks/auth";

defineOptions({
  virtualHost: true,
  addGlobalClass: true,
  styleIsolation: "shared",
});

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
    <GuestGuard :user="user">
      <slot></slot>
    </GuestGuard>
  </LoadingWrapper>
</template>

<style scoped></style>
