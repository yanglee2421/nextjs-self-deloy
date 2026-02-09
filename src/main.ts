import { createSSRApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";

export const createApp = () => {
  const pinia = createPinia();
  const app = createSSRApp(App);

  app.use(pinia);

  return { app };
};
