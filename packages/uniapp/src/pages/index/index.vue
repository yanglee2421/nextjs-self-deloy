<script setup lang="ts">
import AuthWrapper from "@/shared/components/auth/AuthWrapper.vue";

definePage({
  name: "home",
  layout: "tabbar",
  style: {
    navigationBarTitleText: "首页",
  },
});

const router = useRouter();
const {
  theme,
  toggleTheme,
  currentThemeColor,
  showThemeColorSheet,
  themeColorOptions,
  openThemeColorPicker,
  closeThemeColorPicker,
  selectThemeColor,
  setFollowSystem,
} = useManualTheme();

const isDark = computed({
  get() {
    return theme.value === "dark";
  },
  set() {
    toggleTheme();
  },
});

// 页面跳转方法
function navigateTo(name: string) {
  router.push({
    name,
  });
}

// 处理主题色选择
const handleThemeColorSelect = (option: any) => {
  selectThemeColor(option);
};
</script>

<template>
  <AuthWrapper>
    <view class="box-border py-3">
      <view
        class="rounded-3 mx-3 box-border bg-white p-4 text-center dark:bg-[var(--wot-dark-background2)]"
      >
        <text
          class="text-5 mb-.5 block text-left font-bold text-gray-800 dark:text-gray-200"
        >
          紫云电仓
        </text>
        <text
          class="text-30rpx mb-.5 block text-left leading-relaxed text-gray-600 dark:text-gray-300"
        >
          ⚡️
          这是一个电仓柜管理系统，主要用于管理和监控电仓柜的状态、交易记录和用户信息。
        </text>
        <text
          class="text-3 block text-left leading-relaxed text-gray-400 dark:text-gray-400"
        >
          &copy; 2026 紫云电仓团队
        </text>
      </view>
      <demo-block title="基础设置" transparent>
        <wd-cell-group border custom-class="rounded-2! overflow-hidden">
          <wd-cell title="暗黑模式">
            <wd-switch v-model="isDark" size="18px" />
          </wd-cell>
          <wd-cell title="跟随系统">
            <wd-button size="small" @click="setFollowSystem">
              跟随系统
            </wd-button>
          </wd-cell>
          <wd-cell title="选择主题色" is-link @click="openThemeColorPicker">
            <view class="flex items-center justify-end gap-2">
              <view
                class="h-4 w-4 rounded-full"
                :style="{ backgroundColor: currentThemeColor.primary }"
              />
              <text>{{ currentThemeColor.name }}</text>
            </view>
          </wd-cell>
        </wd-cell-group>
      </demo-block>
      <demo-block title="功能" transparent>
        <wd-cell-group custom-class="rounded-2! overflow-hidden border">
          <wd-cell title="🚦 换新" is-link @click="navigateTo('router')" />
          <wd-cell title="🌐 入库" is-link @click="navigateTo('request')" />
          <wd-cell title="🎨 归还" is-link @click="navigateTo('icon')" />
          <wd-cell title="🎨 领取" is-link @click="navigateTo('icon')" />
          <wd-cell title="🍍 管理" is-link @click="navigateTo('pinia')" />
          <wd-cell title="💬 盘点" is-link @click="navigateTo('feedback')" />
          <wd-cell
            title="🧠 充电柜管理"
            is-link
            @click="navigateTo('cabinet')"
          />
          <wd-cell
            title="🧩 组织管理"
            is-link
            @click="navigateTo('organization')"
          />
          <wd-cell title="📊 实时状态" is-link @click="navigateTo('echarts')" />
          <wd-cell title="📊 关于我们" is-link @click="navigateTo('about')" />
        </wd-cell-group>
      </demo-block>
      <demo-block title="工具链介绍" transparent>
        <wd-cell-group border custom-class="rounded-2! overflow-hidden">
          <wd-cell title="🧩 WotUI组件库" is-link />
          <wd-cell
            title="🧠 Agent Skills"
            is-link
            @click="navigateTo('skills')"
          />

          <wd-cell
            title="🚦 Router 路由管理"
            is-link
            @click="navigateTo('router')"
          />
          <wd-cell
            title="🌐 Alova 网络请求"
            is-link
            @click="navigateTo('request')"
          />
          <wd-cell title="🎨 Icon 图标" is-link @click="navigateTo('icon')" />
          <wd-cell
            title="✨ Unocss 原子化"
            is-link
            @click="navigateTo('styles')"
          />
          <wd-cell
            title="🍍 Pinia 持久化"
            is-link
            @click="navigateTo('pinia')"
          />
          <wd-cell
            title="💬 Fedback 反馈组件"
            is-link
            @click="navigateTo('feedback')"
          />
          <wd-cell
            title="🌱 CreateUni 脚手架"
            is-link
            @click="navigateTo('create-uni')"
          />
          <wd-cell
            title="🔄 CI/CD 持续集成"
            is-link
            @click="navigateTo('ci')"
          />
          <wd-cell
            title="🦾  uni-ku/root"
            is-link
            @click="navigateTo('root')"
          />
          <wd-cell
            title="📊 uni-echarts"
            is-link
            @click="navigateTo('echarts')"
          />
        </wd-cell-group>
      </demo-block>

      <!-- 主题色选择 ActionSheet -->
      <wd-action-sheet
        v-model="showThemeColorSheet"
        title="选择主题色"
        :close-on-click-action="true"
        @cancel="closeThemeColorPicker"
      >
        <view class="px-4 pb-4">
          <view
            v-for="option in themeColorOptions"
            :key="option.value"
            class="flex items-center justify-between border-b border-gray-100 py-3 last:border-b-0 dark:border-gray-700"
            @click="handleThemeColorSelect(option)"
          >
            <view class="flex items-center gap-3">
              <view
                class="h-6 w-6 rounded-full border-2 border-gray-200 dark:border-gray-600"
                :style="{ backgroundColor: option.primary }"
              />
              <text class="text-4 text-gray-800 dark:text-gray-200">
                {{ option.name }}
              </text>
            </view>
            <wd-icon
              v-if="currentThemeColor.value === option.value"
              name="check"
              :color="option.primary"
              size="20px"
            />
          </view>
        </view>
        <wd-gap :height="50" />
      </wd-action-sheet>
    </view>
  </AuthWrapper>
</template>
