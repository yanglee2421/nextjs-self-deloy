<script lang="ts" setup>
definePage({
  name: 'organization',
  layout: 'default',
  style: {
    navigationBarTitleText: '组织',
    navigationStyle: 'custom',
  },
})

const router = useRouter()

const handleClickNavLeft = () => {
  router.back()
}
</script>

<template>
  <view>
    <wd-navbar
      title="组织"
      safe-area-inset-top
      placeholder
      fixed
      left-arrow
      @click-left="handleClickNavLeft"
    />
    <view class="flex flex-col pt-4">
      <view
        class="rounded-3 mx-3 box-border bg-white p-4 text-center dark:bg-[var(--wot-dark-background2)]"
      >
        <view class="flex justify-start">
          <wd-avatar text="紫" size="large" shape="square" />
        </view>
        <text class="text-5 mb-.5 block text-left font-bold text-gray-800 dark:text-gray-200">
          紫云充电
        </text>
        <text
          class="text-30rpx mb-.5 block text-left leading-relaxed text-gray-600 dark:text-gray-300"
        >
          ⚡️ 这是一个充电柜管理系统，主要用于管理和监控充电柜的状态、交易记录和用户信息。
        </text>
        <text class="text-3 block text-left leading-relaxed text-gray-400 dark:text-gray-400">
          &copy; 2026 紫云充电团队
        </text>
      </view>
      <wd-card v-if="false">
        <template #title>
          <view>
            <wd-avatar text="紫" size="large" shape="square" />
            <view class="pt-2">
              <text>组织名称</text>
            </view>
          </view>
        </template>
        <wd-text
          text="这是一个充电柜管理系统，主要用于管理和监控充电柜的状态、交易记录和用户信息。"
        />
        <template #footer>
          <view class="flex flex-row justify-start">
            <wd-button size="small">评价</wd-button>
          </view>
        </template>
      </wd-card>
      <view class="px-4">
        <view class="grid grid-cols-2 gap-2">
          <view
            v-for="item in 12"
            :key="item"
            class="overflow-hidden rounded border border-solid border-green-500 bg-green-100"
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
                  <text class="text-2.5 scale-90 text-white">50Ah</text>
                </view>
                <view class="grid h-10 place-items-center">
                  <view class="relative size-7 rounded-full border-3 border-solid border-green-500">
                    <view class="absolute inset-0 z-0 animate-ping rounded-full bg-green-500">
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
    </view>
  </view>
</template>

<style scoped></style>
