import "abortcontroller-polyfill/dist/abortcontroller-polyfill-only";
import { createSSRApp } from "vue";
import { createPinia } from "pinia";
import {
  VueQueryPlugin,
  QueryClient,
  onlineManager,
  focusManager,
} from "@tanstack/vue-query";
import App from "./App.vue";
import "./uni.css";
import "@/static/style.css";

export const createApp = () => {
  const pinia = createPinia();
  const app = createSSRApp(App);

  onlineManager.setEventListener((setOnline) => {
    const listener = (res: UniApp.OnNetworkStatusChangeSuccess) => {
      setOnline(res.isConnected);
    };

    uni.onNetworkStatusChange(listener);

    return () => {
      uni.offNetworkStatusChange(listener);
    };
  });

  focusManager.setEventListener((setFocused) => {
    const handleAppShow = () => {
      setFocused(true);
    };

    const handleAppHide = () => {
      setFocused(false);
    };

    uni.onAppShow(handleAppShow);
    uni.onAppHide(handleAppHide);

    return () => {
      uni.offAppShow(handleAppShow);
      uni.offAppHide(handleAppHide);
    };
  });

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60,
        gcTime: 1000 * 60 * 2,

        refetchOnMount: true,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,

        retry: 1,
        retryDelay(attemptIndex) {
          return Math.min(1000 * 2 ** attemptIndex, 1000 * 8);
        },
      },
    },
  });

  app.use(pinia);
  app.use(VueQueryPlugin, { queryClient });

  return { app };
};
