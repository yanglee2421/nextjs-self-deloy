<script setup lang="ts">
definePage({
  name: "cabinet-cell",
  layout: "default",
  style: {
    navigationBarTitleText: "充电仓",
    navigationStyle: "custom",
  },
});

// 模拟仓室列表数据
const cells = ref([
  {
    id: 1,
    title: "#01 智能仓",
    desc: "大功率快充专区",
    status: "normal",
    sockets: [
      { id: 1, status: "idle", label: "空闲" },
      { id: 2, status: "charging", label: "充电中" },
      { id: 3, status: "idle", label: "空闲" },
      { id: 4, status: "fault", label: "故障" },
      { id: 5, status: "idle", label: "空闲" },
      { id: 6, status: "charging", label: "充电中" },
    ],
  },
  {
    id: 2,
    title: "#02 标准仓",
    desc: "普通设备充电区",
    status: "normal",
    sockets: [
      { id: 1, status: "idle", label: "空闲" },
      { id: 2, status: "idle", label: "空闲" },
      { id: 3, status: "disabled", label: "禁用" },
      { id: 4, status: "idle", label: "空闲" },
    ],
  },
  {
    id: 3,
    title: "#03 临时仓",
    desc: "临时应急充电",
    status: "warning",
    sockets: [
      { id: 1, status: "charging", label: "充电中" },
      { id: 2, status: "charging", label: "充电中" },
    ],
  },
  {
    id: 4,
    title: "#04 备用仓",
    desc: "备用设备存放",
    status: "offline",
    sockets: [
      { id: 1, status: "offline", label: "离线" },
      { id: 2, status: "offline", label: "离线" },
      { id: 3, status: "offline", label: "离线" },
    ],
  },
]);

const router = useRouter();

const handleBack = () => {
  router.back();
};

const handleCardClick = () => {
  router.push({ name: "cabinet-cell-detail" });
};
</script>

<template>
  <view>
    <wd-navbar
      fixed
      placeholder
      safe-area-inset-top
      title="充电仓"
      left-arrow
      @click-left="handleBack"
    />
    <!-- 头部介绍 -->
    <view class="m-3 mb-0">
      <view
        class="rounded-3 bg-white px-5 py-8 text-center dark:bg-[var(--wot-dark-background2)]"
      >
        <view class="text-10 mb-3"> 🔋 </view>
        <view
          class="text-6 mb-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]"
        >
          充电仓监控
        </view>
        <view
          class="text-3.5 mb-2 leading-relaxed text-gray-600 dark:text-[var(--wot-dark-color2)]"
        >
          实时查看各仓位状态及设备详情
        </view>
        <view class="text-3 text-gray-500 dark:text-[var(--wot-dark-color2)]">
          📊 总仓位: 12 &nbsp;|&nbsp; ✅ 可用: 8
        </view>
      </view>
    </view>
    <demo-block title="电仓列表" transparent>
      <view class="flex flex-col gap-3">
        <view
          v-for="cell in cells"
          :key="cell.id"
          class="rounded-2 bg-white p-4 dark:bg-[var(--wot-dark-background2)]"
          @click="handleCardClick"
        >
          <view class="mb-3 flex items-center justify-between">
            <view class="flex flex-col">
              <view
                class="text-4 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]"
              >
                {{ cell.title }}
              </view>
              <view
                class="text-3 mt-1 text-gray-500 dark:text-[var(--wot-dark-color2)]"
              >
                {{ cell.desc }}
              </view>
            </view>
            <view
              class="text-2.5 h-6 rounded px-2 font-mono leading-6"
              :class="
                cell.status === 'normal'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                  : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
              "
            >
              {{ cell.sockets.length }}口
            </view>
          </view>
          <view class="grid grid-cols-3 gap-2">
            <view
              v-for="socket in cell.sockets"
              :key="socket.id"
              class="text-3 rounded p-2 text-center font-medium"
              :class="{
                'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300':
                  socket.status === 'idle',
                'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300':
                  socket.status === 'charging',
                'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300':
                  socket.status === 'fault',
                'bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500':
                  socket.status === 'offline' || socket.status === 'disabled',
              }"
            >
              {{ socket.label }}
            </view>
          </view>
        </view>
      </view>
    </demo-block>
  </view>
</template>
