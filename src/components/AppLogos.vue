<template>
  <view uno-inline-flex uno-cursor-default uno-text-2xl uno-font-300>
    <view
      uno-flex
      uno-flex-col
      uno-items-center
      uno-hover-class="drop-shadow-md drop-shadow-color-green5"
    >
      <image uno-inline-block uno-h-18 uno-w-18 src="/static/logo.svg" />
      <text uno-mt--2 uno-text-green5>
        uni-helper
      </text>
    </view>
    <view
      uno-text="3xl gray4"
      uno-m="x-4 y-auto"
      uno-i-carbon-add
      uno-transform
      uno-transition-all-500
      uno-hover:rotate-135
    />
    <view uno-flex uno-flex-col uno-hover-class="drop-shadow-md drop-shadow-color-purple5">
      <image uno-inline-block uno-h-18 uno-w-18 src="/static/vite.png" />
      <text uno-mt--2 uno-text-purple5>
        Vite
      </text>
    </view>
  </view>
</template>
