<script lang="ts" setup>
definePage({
  name: "cabinet",
  layout: "tabbar",
  style: {
    navigationBarTitleText: "充电柜",
    navigationStyle: "custom",
  },
});

// 特性列表
const features = ref([
  {
    icon: "�",
    title: "一楼大厅 01号柜",
    desc: "公共手机充电专柜 - 前台管理",
  },
  {
    icon: "📱",
    title: "二楼会议室 02号柜",
    desc: "平板电脑专用充电柜 - 行政部",
  },
  {
    icon: "💻",
    title: "三楼办公区 03号柜",
    desc: "笔记本电脑充电柜 - IT部",
  },
  {
    icon: "⚡",
    title: "四楼休息区 04号柜",
    desc: "共享充电宝机柜 - 后勤部",
  },
  {
    icon: "⌚",
    title: "五楼健身房 05号柜",
    desc: "智能手环/手表充电 - 健身房前台",
  },
  {
    icon: "🛵",
    title: "负一楼车库 06号柜",
    desc: "电动车电池充电柜 - 物业处",
  },
]);

const router = useRouter();

const handleCabinetClick = () => {
  router.push({ name: "cabinet-cell" });
};
</script>

<template>
  <view>
    <wd-navbar title="充电柜" fixed placeholder safe-area-inset-top />
    <!-- 头部介绍 -->
    <view class="m-3 mb-0">
      <view
        class="rounded-3 bg-white px-5 py-8 text-center dark:bg-[var(--wot-dark-background2)]"
      >
        <view class="text-10 mb-3"> ⚡ </view>
        <view
          class="text-6 mb-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]"
        >
          充电柜管理中心
        </view>
        <view
          class="text-3.5 mb-2 leading-relaxed text-gray-600 dark:text-[var(--wot-dark-color2)]"
        >
          统一管理各区域充电设施，实时监控设备运行状态与异常告警
        </view>
        <view class="text-3 text-gray-500 dark:text-[var(--wot-dark-color2)]">
          📊 在线设备：6 台 &nbsp;|&nbsp; ✅ 运行正常
        </view>
      </view>
    </view>
    <!-- 核心特性 -->
    <demo-block title="充电柜" transparent>
      <view class="grid grid-cols-2 gap-3">
        <view
          v-for="feature in features"
          :key="feature.title"
          class="rounded-2 bg-white p-4 text-center dark:bg-[var(--wot-dark-background2)]"
          @click="handleCabinetClick"
        >
          <view class="text-6 mb-2">
            {{ feature.icon }}
          </view>
          <view
            class="text-3.5 mb-1 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]"
          >
            {{ feature.title }}
          </view>
          <view
            class="text-3 leading-snug text-gray-600 dark:text-[var(--wot-dark-color2)]"
          >
            {{ feature.desc }}
          </view>
        </view>
      </view>
    </demo-block>
  </view>
</template>

<style scoped></style>
