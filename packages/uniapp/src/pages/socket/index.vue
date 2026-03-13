<script setup lang="ts">
definePage({
  name: "socket",
  layout: "default",
  style: {
    navigationBarTitleText: "充电插座",
    navigationStyle: "custom",
  },
});

const router = useRouter();

const handleBack = () => {
  router.back();
};
</script>

<template>
  <view>
    <wd-navbar
      fixed
      placeholder
      safe-area-inset-top
      title="插座信息"
      left-arrow
      @click-left="handleBack"
    />
  </view>
</template>
