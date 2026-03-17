<script setup lang="ts">
import type { EChartsOption } from "echarts";
import { LineChart } from "echarts/charts";
import {
  DatasetComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from "echarts/components";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";

definePage({
  name: "socket",
  layout: "default",
  style: {
    navigationBarTitleText: "充电插座",
    navigationStyle: "custom",
  },
});

echarts.use([
  GridComponent,
  LegendComponent,
  TooltipComponent,
  DatasetComponent,
  LineChart,
  CanvasRenderer,
]);

const router = useRouter();

const option = ref<EChartsOption>({
  tooltip: {
    trigger: "axis",
  },
  legend: {
    data: ["电压", "功率"],
    itemGap: 20,
    bottom: 0,
  },
  grid: {
    top: 0,
    bottom: 42,
    outerBounds: {},
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      name: "电压",
      type: "line",
      stack: "Total",
      data: [120, 132, 101, 134, 90, 230, 210],
      smooth: true,
      itemStyle: {
        color: "#5470c6",
      },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: "rgba(84, 112, 198, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(84, 112, 198, 0.1)",
            },
          ],
        },
      },
    },
    {
      name: "功率",
      type: "line",
      stack: "Total",
      data: [220, 182, 191, 234, 290, 330, 310],
      smooth: true,
      itemStyle: {
        color: "#91cc75",
      },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: "rgba(145, 204, 117, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(145, 204, 117, 0.1)",
            },
          ],
        },
      },
    },
  ],
});

const dataList = reactive([
  {
    name: "赵云",
    school: "武汉市阳逻妇幼保健学院",
    major: "计算机科学与技术专业",
  },
  {
    name: "孔明",
    school: "武汉市阳逻卧龙学院",
    major: "计算机科学与技术专业",
  },
  {
    name: "刘备",
    school: "武汉市阳逻编织学院",
    major: "计算机科学与技术专业",
  },
]);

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
    <view class="flex flex-col gap-3 p-3">
      <view class="rounded-3 bg-white px-5 py-8 text-center dark:bg-[var(--wot-dark-background2)]">
        <view class="text-10 mb-3"> 🔌 </view>
        <view class="text-6 mb-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]">
          插座详情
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
      <view class="rounded-3 bg-white text-center dark:bg-[var(--wot-dark-background2)]">
        <view class="text-4 p-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]">
          实时状态
        </view>
        <uni-echarts :option="option" custom-class="h-240px" />
      </view>
      <view
        class="overflow-hidden rounded border-0 border-r border-solid border-[var(--wot-table-border-color,_#ececec)]"
      >
        <wd-table :data="dataList" :height="400">
          <wd-table-col prop="name" label="姓名" width="100"></wd-table-col>
          <wd-table-col prop="school" label="求学之所" width="200"></wd-table-col>
          <wd-table-col prop="major" label="专业" width="200"></wd-table-col>
        </wd-table>
      </view>
    </view>
  </view>
</template>
