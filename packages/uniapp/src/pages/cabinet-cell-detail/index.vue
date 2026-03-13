<script setup lang="ts">
definePage({
  name: "cabinet-cell-detail",
  layout: "default",
  style: {
    navigationBarTitleText: "充电仓",
    navigationStyle: "custom",
  },
});

const router = useRouter();

const handleBack = () => {
  router.back();
};

const handleCardClick = () => {
  router.push({ name: "socket" });
};
</script>

<template>
  <view>
    <wd-navbar
      fixed
      placeholder
      safe-area-inset-top
      title="充电仓详情"
      left-arrow
      @click-left="handleBack"
    />
    <!-- 头部介绍 -->
    <view class="m-3 mb-0">
      <view
        class="rounded-3 bg-white px-5 py-8 text-center dark:bg-[var(--wot-dark-background2)]"
      >
        <view class="text-10 mb-3"> 🔌 </view>
        <view
          class="text-6 mb-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]"
        >
          仓室详情
        </view>
        <view
          class="text-3.5 mb-2 leading-relaxed text-gray-600 dark:text-[var(--wot-dark-color2)]"
        >
          实时监控当前仓室各插座运行状态与电池信息
        </view>
        <view class="text-3 text-gray-500 dark:text-[var(--wot-dark-color2)]">
          🔌 插座: 12 &nbsp;|&nbsp; ⚡ 当前负载: 45A
        </view>
      </view>
    </view>
    <demo-block transparent title="插座列表">
      <view class="px-.5">
        <view class="grid grid-cols-2 gap-2">
          <view
            v-for="item in 12"
            :key="item"
            class="overflow-hidden rounded border border-solid border-green-500 bg-green-100"
            @click="handleCardClick"
          >
            <view class="p-1.5 pb-1">
              <view class="relative">
                <view
                  class="absolute top-0 left-0 box-border grid size-5 place-items-center rounded-full border border-solid border-green-500"
                >
                  <text class="text-3 text-green-500">{{ item }}</text>
                </view>
                <view
                  class="absolute top-0 right-0 flex items-end justify-center rounded-xl bg-green-500 px-1"
                >
                  <text class="text-3 text-white">60V</text>
                  <text class="text-2 text-white">50Ah</text>
                </view>
                <view class="grid h-10 place-items-center">
                  <view
                    class="relative size-7 rounded-full border-3 border-solid border-green-500"
                  >
                    <view
                      class="absolute inset-0 z-0 animate-ping rounded-full bg-green-500"
                    >
                    </view>
                    <view
                      class="absolute inset-0 z-1 grid place-items-center rounded-full bg-green-100"
                    >
                      <text class="text-2.5 text-green-500">99%</text>
                    </view>
                  </view>
                </view>
                <view class="flex items-center justify-center">
                  <text class="text-2.5 text-green-500">8903049916</text>
                </view>
              </view>
            </view>
            <view class="flex items-center justify-center bg-green-500 p-0.5">
              <text class="text-xs text-white">电池可用</text>
            </view>
          </view>
        </view>
      </view>
    </demo-block>
  </view>
</template>
