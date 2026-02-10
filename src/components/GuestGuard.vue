<script lang="ts" setup>
import { useGlobalStore } from "@/stores/global";
import * as Vue from "vue";

const globalStore = useGlobalStore();
const user = globalStore.user;

Vue.watchPostEffect(() => {
  const user = globalStore.user;

  if (!user) return;

  uni.navigateTo({
    url: "/pages/index/index",
  });
});
</script>

<template>
  <slot v-if="user" name="fallback"></slot>
  <slot v-else></slot>
</template>
