import { defineStore } from "pinia";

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
