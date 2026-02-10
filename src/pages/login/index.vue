<script setup lang="ts">
import GuestGuard from "@/components/GuestGuard.vue";
import LoadingScreen from "@/components/LoadingScreen.vue";
import { useGlobalStore } from "@/stores/global";

const globalStore = useGlobalStore();
</script>

<template>
  <GuestGuard>
    <template #fallback>
      <LoadingScreen />
    </template>
    <view
      class="fixed inset-0 w-screen h-screen flex flex-col items-center justify-center"
    >
      <text>Login Page</text>
      <button
        @click="globalStore.user = {}"
        class="bg-gradient-btn font-medium text-lg rounded-xl text-ghostwhite overflow-hidden border-none tracking-wider"
      >
        <text>Login</text>
      </button>
    </view>
  </GuestGuard>
</template>

<style scoped>
.bg-gradient-btn {
  background: linear-gradient(to right, #8e2de2, #4a00e0);
}
</style>
