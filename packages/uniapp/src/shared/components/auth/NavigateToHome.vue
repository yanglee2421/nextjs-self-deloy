<script lang="ts" setup>
import { useAuthStore } from "@/shared/hooks/useAuthStore";
import { storeToRefs } from "pinia";
import LoadingScreen from "./LoadingScreen.vue";

const router = useRouter();
const { refreshToken } = storeToRefs(useAuthStore());

watchPostEffect(() => {
  if (!refreshToken.value) {
    return;
  }

  router.replaceAll({
    name: "home",
    animationType: "none",
    navType: "pushTab",
  });
});
</script>

<template>
  <LoadingScreen />
</template>

<style scoped></style>
