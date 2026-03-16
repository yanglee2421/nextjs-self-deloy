<script lang="ts" setup>
import { WHOAMI_DATA, WHOAMI_LOADING } from "@/shared/instances/symbol";
import AuthGuard from "./AuthGuard.vue";
import LoadingWrapper from "./LoadingWrapper.vue";

const hasUser = inject(WHOAMI_DATA);
const loading = inject(WHOAMI_LOADING);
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
  <LoadingWrapper :loading="!!loading">
    <AuthGuard :should-pass="!!hasUser">
      <slot></slot>
    </AuthGuard>
  </LoadingWrapper>
</template>

<style scoped></style>
