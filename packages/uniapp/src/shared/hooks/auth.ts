import { httpClient } from "@/shared/httpClient";
import { useWatcher, useRetriableRequest } from "alova/client";
import { defineStore, storeToRefs } from "pinia";
import { setCache } from "alova";

interface LoginResponse {
  message: string;
  user: {};
  accessToken: string;
  refreshToken: string;
}

export const useAuthStore = defineStore("auth", () => {
  const accessToken = ref<string>("");
  const refreshToken = ref<string>("");

  const setAccessToken = (newToken: string) => {
    accessToken.value = newToken;
  };

  const setRefreshToken = (newToken: string) => {
    refreshToken.value = newToken;
  };

  return {
    accessToken,
    refreshToken,
    setAccessToken,
    setRefreshToken,
  };
});

const createMeAlovaInstance = () => {
  return httpClient.Post(
    "/auth/whoami",
    {},
    {
      enableCache: true,
      cacheFor: Infinity,
    },
  );
};

export const useWhoami = () => {
  const { refreshToken } = storeToRefs(useAuthStore());

  return useRetriableRequest(createMeAlovaInstance, {
    immediate: true,
    middleware: (_, next) => {
      const authToken = toValue(refreshToken);
      if (!authToken) return;

      return next();
    },
    retry: (error) => {
      return !Object.is(Reflect.get(Object(error), "statusCode"), 401);
    },
  });
};

export const useAuthUser = () => {
  const { refreshToken } = storeToRefs(useAuthStore());
  const { data } = useWhoami();

  return computed(() => {
    const refreshTokenValue = toValue(refreshToken);
    const dataValue = toValue(data);

    if (!refreshTokenValue) {
      return null;
    }

    return dataValue;
  });
};

export const useLogin = (formValues: { phone: string; password: string }) => {
  const { setAccessToken, setRefreshToken } = useAuthStore();
  const toast = useToast();

  const request = useRequest(
    () => {
      return httpClient.Post("/auth/login", formValues, {
        transform(data) {
          return Reflect.get(new Object(data), "data") as LoginResponse;
        },
      });
    },
    { immediate: false },
  );

  request.onError((error) => {
    toast.error(error.error.message || "登录失败");
  });

  request.onSuccess(() => {
    toast.success("登录成功");
  });

  const handleLogin = async () => {
    const data = await request.send();
    await setCache(createMeAlovaInstance(), data);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
  };

  return {
    request,
    handleLogin,
  };
};

export const useSignup = (formValues: { phone: string; password: string }) => {
  const { setAccessToken, setRefreshToken } = useAuthStore();
  const toast = useToast();

  const request = useRequest(
    () => {
      return httpClient.Post<LoginResponse>("/auth/signup", formValues, {
        transform(data) {
          return Reflect.get(new Object(data), "data") as LoginResponse;
        },
      });
    },
    { immediate: false },
  );

  request.onError((error) => {
    toast.error(error.error.message || "登录失败");
  });

  request.onSuccess(() => {
    toast.success("登录成功");
  });

  const handleSignup = async () => {
    const data = await request.send();
    await setCache(createMeAlovaInstance(), data);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
  };

  return {
    request,
    handleSignup,
  };
};
