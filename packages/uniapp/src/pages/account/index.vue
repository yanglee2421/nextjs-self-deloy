<script lang="ts" setup>
import AuthGuard from "@/shared/components/auth/AuthGuard.vue";

definePage({
  name: "account",
  layout: "tabbar",
  style: {
    navigationBarTitleText: "账户",
  },
});

const router = useRouter();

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
</script>

<template>
  <AuthGuard>
    <view class="p-4">
      <WdButton icon="qrcode" @click="handleScanQRCode">扫码</WdButton>
    </view>
  </AuthGuard>
</template>

<style scoped></style>
