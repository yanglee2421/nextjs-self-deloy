import { httpClient } from "@/shared/httpClient";
import { setCache } from "alova";
import { useRetriableRequest } from "alova/client";
import { storeToRefs } from "pinia";
import { useAuthStore } from "./useAuthStore";

interface LoginResponse {
  message: string;
  user: {};
  accessToken: string;
  refreshToken: string;
}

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
      const canRetry = !Object.is(
        Reflect.get(Object(error), "statusCode"),
        401,
      );

      return canRetry;
    },
  });
};

export const useAuthUser = (data: Ref<unknown | null>) => {
  const { refreshToken } = storeToRefs(useAuthStore());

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
