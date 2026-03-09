import { useAuthStore } from "@/shared/hooks/auth";
import AdapterUniapp from "@alova/adapter-uniapp";
import { createAlova } from "alova";

const resolveToken = (token: string) => `Bearer ${token}`;

export const httpClient = createAlova({
  baseURL: "http://localhost:3000/api",
  timeout: 1000 * 60,
  // requestAdapter:adapterFetch(),
  // statesHook: vueHook,
  ...AdapterUniapp(),
  beforeRequest: (method) => {
    const token = useAuthStore().accessToken;
    if (!token) return;

    const authorizationHeader = method.config.headers.Authorization;
    if (authorizationHeader) return;

    method.config.headers.Authorization = resolveToken(token);
  },
  responded: {
    onError: async (error, method) => {
      console.error("responded.onError", error, method);

      throw error;
    },
    onSuccess: async (response, method) => {
      console.log("responded.onSuccess", response);

      const statusCode = response.statusCode;
      const msg = response.data?.error;
      const isUnauthorized = statusCode === 401;
      const isTokenExpired = msg === "ACCESS_TOKEN_EXPIRED";
      const isUsedAccessToken = Object.is(
        method.config.headers?.Authorization,
        resolveToken(useAuthStore().accessToken),
      );
      const needToRefreshToken =
        isUnauthorized && isTokenExpired && isUsedAccessToken;

      console.log(needToRefreshToken);
      if (needToRefreshToken) {
        const refreshToken = useAuthStore().refreshToken;
        const data = await httpClient
          .Post(
            "/auth/refresh",
            {},
            {
              headers: {
                Authorization: resolveToken(refreshToken),
              },
              transform(data) {
                return Reflect.get(new Object(data), "data") as {
                  accessToken: string;
                  refreshToken: string;
                };
              },
            },
          )
          .send();

        useAuthStore().setAccessToken(data.accessToken);
        useAuthStore().setRefreshToken(data.refreshToken);

        return httpClient.Request({
          url: method.url,
          ...method.config,
          headers: {
            ...method.config.headers,
            Authorization: resolveToken(data.accessToken),
          },
        });
      }

      if (statusCode > 299 || statusCode < 200) {
        return Promise.reject(new Error(msg || "请求失败"));
      }

      return response;
    },
  },
});
