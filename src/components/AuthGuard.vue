<script lang="ts" setup>
import { useGlobalStore } from "@/stores/global";
import * as Vue from "vue";

const globalStore = useGlobalStore();
const user = globalStore.user;

Vue.watchPostEffect(() => {
  const user = globalStore.user;

  if (user) return;

  uni.navigateTo({
    url: "/pages/login/index",
  });
});
</script>

<template>
  <slot v-if="user"></slot>
  <slot v-else name="fallback"></slot>
</template>
