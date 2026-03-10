<script lang="ts" setup>
import LoadingScreen from "./LoadingScreen.vue";

const props = defineProps<{
  loading: boolean;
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
  <LoadingScreen v-if="props.loading" />
  <slot v-else></slot>
</template>

<style scoped></style>
