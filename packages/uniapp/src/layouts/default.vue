<script setup lang="ts">
defineOptions({
  virtualHost: true,
  styleIsolation: 'shared',
})

const { themeVars, theme } = useManualTheme()
</script>

<template>
  <WdConfigProvider :theme-vars="themeVars" :theme="theme" :custom-class="`page-wraper ${theme}`">
    <slot />
    <WdNotify />
    <WdMessageBox />
    <WdToast />
    <GlobalLoading />
    <GlobalMessage />
    <GlobalToast />
    <!-- #ifdef MP-WEIXIN -->
    <PrivacyPopup />
    <!-- #endif -->
  </WdConfigProvider>
</template>
