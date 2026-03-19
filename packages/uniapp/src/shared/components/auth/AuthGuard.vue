<script lang="ts" setup>
import NavigateToLogin from "./NavigateToLogin.vue";

const props = defineProps<{
  shouldPass: boolean;
}>();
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
  <slot v-if="shouldPass"></slot>
  <NavigateToLogin v-else :shouldPass="shouldPass" />
</template>

<style scoped></style>
