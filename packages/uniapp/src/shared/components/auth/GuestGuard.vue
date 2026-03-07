<script lang="ts" setup>
import { useAuthStore } from "@/shared/hooks/useAuthStore";
import { httpClient } from "@/shared/httpClient";
import { useWatcher } from "alova/client";
import { storeToRefs } from "pinia";

const { refreshToken } = storeToRefs(useAuthStore());
const { data, error, loading } = useWatcher(
  () => {
    return httpClient.Post("/auth/whoami");
  },
  [refreshToken],
  {
    immediate: true,
    middleware: (_, next) => {
      const authToken = unref(refreshToken);

      if (!authToken) {
        return;
      }

      return next();
    },
  },
);

const showFallback = computed(() => {
  if (!refreshToken.value) {
    return false;
  }

  if (loading.value) {
    return false;
  }

  if (error.value) {
    return true;
  }

  return !data.value;
});
</script>

<template>
  <slot v-if="loading" name="pending" />
  <slot v-else-if="showFallback" name="fallback" :error="error" />
  <slot :data="data" />
</template>

<style scoped></style>
