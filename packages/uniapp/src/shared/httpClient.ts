import AdapterUniapp from "@alova/adapter-uniapp";
import { createAlova } from "alova";
import { useAuthStore } from "./hooks/useAuthStore";

const resolveToken = (token: string) => `Bearer ${token}`;
const clamp = (num: number, min: number, max: number) => {
  return Math.min(Math.max(num, min), max);
};
const isClamped = (num: number, min: number, max: number) => {
  return Object.is(num, clamp(num, min, max));
};

class RetryCounter {
  #retryCount = 0;
  #maxRetryCount = 3;

  constructor(maxRetryCount: number) {
    this.#maxRetryCount = maxRetryCount;
  }

  canRetry() {
    return this.#retryCount < this.#maxRetryCount;
  }
  increment() {
    this.#retryCount++;
  }
  reset() {
    this.#retryCount = 0;
  }
}

const retryCounter = new RetryCounter(1);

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
      console.log("responded.onSuccess", response, method);
      const statusCode = response.statusCode;
      const msg = Reflect.get(response, "data")?.error;
      const usedToken = method.config.headers?.Authorization;
      const { accessToken, refreshToken, setAccessToken, setRefreshToken } =
        useAuthStore();
      const bearerToken = resolveToken(accessToken);
      const bearerRefreshToken = resolveToken(refreshToken);
      Reflect.set(response, "message", msg || response.errMsg);

      if (isClamped(statusCode, 200, 299)) {
        return response;
      }

      if (statusCode !== 401) {
        return Promise.reject(response);
      }

      if (msg !== "ACCESS_TOKEN_EXPIRED") {
        return Promise.reject(response);
      }

      if (Object.is(usedToken, bearerRefreshToken)) {
        setAccessToken("");
        setRefreshToken("");

        return Promise.reject(response);
      }

      if (!Object.is(usedToken, bearerToken)) {
        return Promise.reject(response);
      }

      if (!retryCounter.canRetry()) {
        retryCounter.reset();
        return Promise.reject(response);
      }

      retryCounter.increment();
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

      setAccessToken(data.accessToken);
      setRefreshToken(data.refreshToken);

      return httpClient
        .Request({
          url: method.url,
          method: method.type,
          ...method.config,
          headers: {
            ...method.config.headers,
            Authorization: resolveToken(data.accessToken),
          },
        })
        .then((res) => {
          retryCounter.reset();

          return res;
        });
    },
  },
});
