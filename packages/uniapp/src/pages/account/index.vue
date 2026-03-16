<script lang="ts" setup>
import AuthWrapper from "@/shared/components/auth/AuthWrapper.vue";
import { useAuthStore } from "@/shared/hooks/useAuthStore";

definePage({
  name: "account",
  layout: "tabbar",
  style: {
    navigationBarTitleText: "账户",
    navigationStyle: "custom",
  },
});

const router = useRouter();
const { setRefreshToken, setAccessToken } = useAuthStore();

const handleScanQRCode = () => {
  uni.scanCode({
    success: (res) => {
      console.log(res);
    },
    fail: (err) => {
      console.error(err);
    },
  });
};

const handleLogout = () => {
  setAccessToken("");
  setRefreshToken("");
};
</script>

<template>
  <AuthWrapper>
    <view class="box-border">
      <WdNavbar title="登录" safe-area-inset-top />
      <view class="flex flex-col gap-3 border p-4">
        <WdButton icon="qrcode" @click="handleScanQRCode" size="large"
          >扫码</WdButton
        >
        <WdButton @click="handleLogout" size="large" type="error" icon="logout"
          >退出账户</WdButton
        >
      </view>
    </view>
  </AuthWrapper>
</template>

<style scoped></style>
