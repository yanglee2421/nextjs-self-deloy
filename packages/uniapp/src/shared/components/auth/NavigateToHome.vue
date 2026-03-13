<script setup lang="ts">
const props = defineProps<{
  shouldPass: boolean;
}>();

const router = useRouter();

const handleRedirect = async () => {
  await router.replaceAll({
    name: "home",
    animationType: "none",
    navType: "pushTab",
  });
};

watchEffect(() => {
  const shouldPass = props.shouldPass;

  if (shouldPass) return;

  handleRedirect();
});
</script>
<script lang="ts">
export default {
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared",
  },
};
</script>

<template>
  <view>
    <wd-navbar title="跳转到登录页" fixed placeholder safe-area-inset-top />
    <!-- 头部介绍 -->
    <view class="m-3">
      <view
        class="rounded-3 bg-white px-5 py-8 text-center dark:bg-[var(--wot-dark-background2)]"
      >
        <view class="text-10 mb-3"> 🙄 </view>
        <view
          class="text-6 mb-2 font-bold text-gray-800 dark:text-[var(--wot-dark-color)]"
        >
          已登录
        </view>
        <view
          class="text-3.5 mb-2 leading-relaxed text-gray-600 dark:text-[var(--wot-dark-color2)]"
        >
          系统检测到登录已成功
        </view>
        <view class="text-3 text-gray-500 dark:text-[var(--wot-dark-color2)]">
          🚧 但也许是自动跳转出了些问题，请通过下方的按钮前往首页
        </view>
      </view>
    </view>

    <view class="mx-3">
      <view
        class="rounded-3 bg-white p-3 shadow-sm dark:bg-[var(--wot-dark-background2)]"
      >
        <wd-button
          icon="home"
          size="large"
          block
          custom-class="ss !rounded"
          @click="handleRedirect"
          >前往首页</wd-button
        >
      </view>
    </view>

    <!-- 注意事项 -->
    <demo-block title="注意事项" transparent>
      <view class="space-y-3">
        <view
          class="rounded-2 border border-red-200 bg-red-50 p-4 dark:bg-red-900/20"
        >
          <view class="text-3.5 mb-2 font-bold text-red-700 dark:text-red-300">
            ⚠️ 版本号限制
          </view>
          <view class="text-3 leading-relaxed text-red-600 dark:text-red-200">
            支付宝和钉钉小程序不支持上传的版本号小于或等于现有版本号。建议测试环境开启
            autoincrement 字段，生产环境手动指定版本号。
          </view>
        </view>

        <view
          class="rounded-2 border border-blue-200 bg-blue-50 p-4 dark:bg-blue-900/20"
        >
          <view
            class="text-3.5 mb-2 font-bold text-blue-700 dark:text-blue-300"
          >
            💡 最佳实践
          </view>
          <view
            class="text-3 space-y-1 leading-relaxed text-blue-600 dark:text-blue-200"
          >
            <view>• 测试环境：开启版本号自增，频繁调试更方便</view>
            <view>• 生产环境：手动指定版本号，便于版本管理</view>
            <view>• 密钥安全：不要将私钥文件提交到代码仓库</view>
            <view>• CI/CD：结合打包命令，实现自动化部署</view>
          </view>
        </view>

        <view
          class="rounded-2 border border-green-200 bg-green-50 p-4 dark:bg-green-900/20"
        >
          <view
            class="text-3.5 mb-2 font-bold text-green-700 dark:text-green-300"
          >
            🔒 安全建议
          </view>
          <view
            class="text-3 space-y-1 leading-relaxed text-green-600 dark:text-green-200"
          >
            <view>• 使用环境变量存储敏感信息</view>
            <view>• 将配置文件添加到 .gitignore</view>
            <view>• 定期更换密钥和 Token</view>
            <view>• 限制 CI 机器人权限范围</view>
          </view>
        </view>
      </view>
    </demo-block>
  </view>
</template>
