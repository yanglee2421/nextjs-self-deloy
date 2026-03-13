<script lang="ts" setup>
import NavigateToHome from "./NavigateToHome.vue";

const props = defineProps<{
  shouldPass: boolean;
}>();

console.log("props.shouldPass", props.shouldPass);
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
  <NavigateToHome v-else :should-pass="shouldPass" />
</template>

<style scoped></style>
