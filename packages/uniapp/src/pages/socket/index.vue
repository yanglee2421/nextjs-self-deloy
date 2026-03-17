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
    startTime: "2024-05-20 14:30",
    status: "充电中",
    duration: "45分钟",
    power: "2.1kWh",
  },
  {
    startTime: "2024-05-20 09:15",
    status: "已完成",
    duration: "1小时20分",
    power: "5.8kWh",
  },
  {
    startTime: "2024-05-19 18:40",
    status: "已完成",
    duration: "3小时10分",
    power: "12.5kWh",
  },
  {
    startTime: "2024-05-19 10:20",
    status: "异常中断",
    duration: "5分钟",
    power: "0.1kWh",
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
    <!-- 头部描述 -->
    <view class="flex flex-col gap-3 p-3">
      <view class="rounded-3 bg-white px-5 py-8 text-center dark:bg-[var(--wot-dark-background2)]">
        <view class="text-10 mb-3"> ⚡ </view>
        <view class="text-6 mb-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]">
          充电接口详情
        </view>
        <view
          class="text-3.5 mb-2 leading-relaxed text-gray-600 dark:text-[var(--wot-dark-color2)]"
        >
          实时监控充电终端运行状态与详细充电进程
        </view>
        <view class="text-3 text-gray-500 dark:text-[var(--wot-dark-color2)]">
          🔌 接口编号: A01 &nbsp;|&nbsp; ⚡ 实时功率: 7.2kW
        </view>
      </view>
      <!-- 图表 -->
      <view class="rounded-3 bg-white text-center dark:bg-[var(--wot-dark-background2)]">
        <view class="text-4 p-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]">
          实时状态
        </view>
        <uni-echarts :option="option" custom-class="h-240px" />
      </view>
      <!-- 表格 -->
      <view
        class="rounded-3 overflow-hidden border-0 border-r border-solid border-[var(--wot-table-border-color,_#ececec)]"
      >
        <wd-table :data="dataList" :height="400">
          <wd-table-col prop="startTime" label="开始时间" width="140"></wd-table-col>
          <wd-table-col prop="status" label="状态" width="100"></wd-table-col>
          <wd-table-col prop="duration" label="充电时长" width="120"></wd-table-col>
          <wd-table-col prop="power" label="充电电量" width="100"></wd-table-col>
        </wd-table>
      </view>
    </view>
  </view>
</template>
