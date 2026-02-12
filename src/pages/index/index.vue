<script setup lang="ts">
import * as Vue from "vue";
import AuthGuard from "@/components/AuthGuard.vue";
import LoadingScreen from "@/components/LoadingScreen.vue";
import { useGlobalStore } from "@/stores/global";
import { useQuery, useQueryClient } from "@tanstack/vue-query";

const globalStore = useGlobalStore();
const title = Vue.ref("Hello World");
const focused = Vue.ref(false);

const query = useQuery({
  queryKey: ["todos"],
  queryFn: async () => {
    const restult = await uni.request({
      url: "https://jsonplaceholder.typicode.com/todos/1",
    });

    return restult.data;
  },
});

const queryClient = useQueryClient();

const handleFocus = (value: boolean) => {
  focused.value = value;
};
</script>

<template>
  <AuthGuard>
    <template #fallback>
      <LoadingScreen />
    </template>
    <view class="h-full p-4 flex flex-col gap-3">
      <view class="flex justify-center">
        <image class="size-32" src="/static/logo.png" />
      </view>
      <view class="text-area">
        <text class="title">{{ title }}</text>
      </view>
      <button @click="globalStore.user = null" class="p-0 m-0 button">
        Logout
      </button>
      <button @click="query.refetch()" class="p-0 m-0 button" disabled>
        refetch
      </button>
      <view class="input-wrapper">
        <input
          type="text"
          :class="['search-bar', 'h-10', 'px-3', focused && 'focus']"
          @focus="handleFocus(true)"
          @blur="handleFocus(false)"
          placeholder="input something"
        />
        <view :class="['input-suffix', focused && 'focus']"></view>
      </view>
      <view>
        <text>{{ query.status }}</text>
        <text>{{ focused ? "focus" : "blur" }}</text>
      </view>
    </view>
  </AuthGuard>
</template>

<style scoped>
.button {
  display: flex;
  justify-content: center;
  align-items: center;

  padding: 5px 12px;
  margin: 0;
  border-width: 1px;
  border-color: transparent;
  border-style: solid;
  border-radius: var(--uni-border-radius-base);

  background-color: var(--uni-color-primary);

  outline-style: none;

  color: var(--uni-text-color-inverse);
  font-size: var(--uni-font-size-base);
  font-weight: 600;
}

.button:hover {
  background-color: #4f46e5;
}

.button:active {
  background-color: #4338ca;
}

.button[disabled] {
  background-color: #818cf8;
  opacity: var(--uni-opacity-disabled);

  color: var(--uni-text-color-disable);
}
.input-wrapper {
  position: relative;

  border-color: #c8c7cc;
  border-width: 1px;
  border-style: solid;
  border-bottom-color: var(--uni-text-color-disable);
  border-radius: var(--uni-border-radius-base);

  background-color: var(--uni-bg-color);

  outline: none;
}
.search-bar {
  border: 0;

  color: var(--uni-text-color);
}

.search-bar::placeholder {
  color: var(--uni-text-color-placeholder);
}
.input-suffix {
  position: absolute;
  left: -1px;
  right: -1px;
  bottom: -1px;

  height: var(--uni-border-radius-base);
  border: 0;
  border-bottom-style: solid;
  border-bottom-color: var(--uni-color-primary);
  border-width: var(--height);
  border-bottom-left-radius: var(--uni-border-radius-base);
  border-bottom-right-radius: var(--uni-border-radius-base);

  transform: scaleX(0);
  transition: transform 0.2s;
  clip-path: inset(calc(100% - var(--uni-border-radius-base) / 2) 0px 0px);
}

.input-suffix.focus {
  transform: scaleX(1);
}
</style>
