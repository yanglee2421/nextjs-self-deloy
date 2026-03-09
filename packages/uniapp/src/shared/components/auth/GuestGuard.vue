<script lang="ts" setup>
import { useAuthUser } from "@/shared/hooks/auth";

const user = useAuthUser();
const router = useRouter();

watchEffect(() => {
  const userValue = toValue(user);
  if (!userValue) return;

  router.replaceAll({
    name: "home",
    animationType: "none",
    navType: "pushTab",
  });
});
</script>

<template>
  <slot></slot>
</template>

<style scoped></style>
