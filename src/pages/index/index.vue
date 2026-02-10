<script setup lang="ts">
import { ref } from "vue";
import AuthGuard from "@/components/AuthGuard.vue";
import LoadingScreen from "@/components/LoadingScreen.vue";
import { useGlobalStore } from "@/stores/global";

const globalStore = useGlobalStore();
const title = ref("Hello");
</script>

<template>
  <AuthGuard>
    <template #fallback>
      <LoadingScreen />
    </template>
    <view class="content">
      <image class="logo" src="/static/logo.png" />
      <view class="text-area">
        <text class="title">{{ title }}</text>
      </view>
      <button @click="globalStore.user = null">Logout</button>
    </view>
  </AuthGuard>
</template>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
