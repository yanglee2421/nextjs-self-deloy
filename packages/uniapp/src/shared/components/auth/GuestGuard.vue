<script lang="ts" setup>
import { useAuthStore, useAuthUser, useWhoami } from "@/shared/hooks/auth";
import LoadingScreen from "./LoadingScreen.vue";

const user = useAuthUser();
const router = useRouter();
const { loading } = useWhoami();
const { refreshToken } = storeToRefs(useAuthStore());

const showLoading = computed(() => {
  const loadingValue = toValue(loading);
  const refreshTokenValue = toValue(refreshToken);

  if (!refreshTokenValue) return false;

  return loadingValue;
});

watchEffect(() => {
  const userValue = toValue(user);

  console.log(userValue);

  if (!userValue) return;

  router.replaceAll({
    name: "home",
    animationType: "none",
    navType: "pushTab",
  });
});
</script>

<template>
  <LoadingScreen v-if="showLoading" />
  <slot v-else></slot>
</template>

<style scoped></style>
