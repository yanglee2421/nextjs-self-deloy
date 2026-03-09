<script lang="ts" setup>
import { useAuthUser } from "@/shared/hooks/auth";

const router = useRouter();
const user = useAuthUser();

watchEffect(() => {
  const userValue = toValue(user);
  if (userValue) return;

  router.replaceAll({
    name: "login",
    animationType: "none",
  });
});
</script>

<template>
  <slot></slot>
</template>

<style scoped></style>
