<script lang="ts" setup>
import AuthWrapper from "@/shared/components/auth/AuthWrapper.vue";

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
  <AuthWrapper>
    <view class="p-4">
      <WdButton icon="qrcode" @click="handleScanQRCode">扫码</WdButton>
    </view>
  </AuthWrapper>
</template>

<style scoped></style>
