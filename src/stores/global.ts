import { defineStore } from "pinia";
import * as Vue from "vue";

export const useGlobalStore = defineStore("global", () => {
  const mode = Vue.ref("system");

  return { mode };
});
