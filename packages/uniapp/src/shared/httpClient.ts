import { useAuthStore } from "@/shared/hooks/auth";
import AdapterUniapp from "@alova/adapter-uniapp";
import { createAlova } from "alova";

export const httpClient = createAlova({
  baseURL: "http://localhost:3000/api",
  timeout: 1000 * 60,
  // requestAdapter:adapterFetch(),
  // statesHook: vueHook,
  ...AdapterUniapp(),
  beforeRequest: (method) => {
    const token = useAuthStore().accessToken;

    if (!token) {
      return;
    }

    const authorizationHeader = method.config.headers.Authorization;

    if (authorizationHeader) {
      return;
    }

    method.config.headers.Authorization = `Bearer ${token}`;
  },
  responded: {
    onError: async (error, method) => {
      console.error("responded.onError", error, method);

      throw error;
    },
    onSuccess: async (response) => {
      console.log("responded.onSuccess", response);
      return response;
    },
  },
});
