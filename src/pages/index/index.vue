<script setup lang="ts">
import * as Vue from "vue";
import AuthGuard from "@/components/AuthGuard.vue";
import LoadingScreen from "@/components/LoadingScreen.vue";
import { useGlobalStore } from "@/stores/global";
import { useQuery, useQueryClient } from "@tanstack/vue-query";

const globalStore = useGlobalStore();
const title = Vue.ref("Hello World");

const query = useQuery({
  queryKey: ["todos"],
  queryFn: async () => {
    console.log("queryFn");
    const restult = await uni.request({
      url: "https://jsonplaceholder.typicode.com/todos/1",
    });

    console.log("queryFn");

    return restult.data;
  },
});

const queryClient = useQueryClient();
</script>

<template>
  <AuthGuard>
    <template #fallback>
      <LoadingScreen />
    </template>
    <view class="h-full p-4">
      <view class="flex justify-center">
        <image class="logo" src="/static/logo.png" />
      </view>
      <view class="text-area">
        <text class="title">{{ title }}</text>
      </view>
      <button @click="globalStore.user = null" class="p-0 m-0">Logout</button>
      <button @click="query.refetch()" class="p-0 m-0">refetch</button>
      <view>
        <text>{{ query.status }}</text>
      </view>
    </view>
  </AuthGuard>
</template>

<style></style>
