import { defineStore } from "pinia";
import * as Vue from "vue";

type User = {};

export const useGlobalStore = defineStore("global", () => {
  const mode = Vue.ref("system");
  const user = Vue.ref<User | null>(null);

  return { mode, user };
});
