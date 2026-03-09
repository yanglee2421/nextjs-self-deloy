<script lang="ts" setup>
import GuestWrapper from "@/shared/components/auth/GuestWrapper.vue";
import { useLogin } from "@/shared/hooks/auth";
import bgImg from "@/static/6_22.jpg";

definePage({
  name: "login",
  layout: "default",
  style: {
    navigationBarTitleText: "登录",
    navigationStyle: "custom",
  },
});

interface FormInstance {
  validate: () => Promise<{ valid: boolean; errors: Record<string, string[]> }>;
}

const form = ref<FormInstance | null>(null);

const formValues = reactive({
  phone: "18872082421",
  password: "test123456",
});

const router = useRouter();
const { handleLogin, request } = useLogin(formValues);

const handleSubmit = async () => {
  const formInstance = form.value;
  if (!formInstance) return;

  const { valid } = await formInstance.validate();
  if (!valid) return;

  handleLogin();
};

const handleSignup = async () => {
  await router.replaceAll({ name: "signup", animationType: "none" });
};
</script>

<template>
  <GuestWrapper>
    <view
      class="box-border flex h-screen flex-col justify-center gap-10 p-4"
      :style="{ backgroundImage: `url(${bgImg})`, backgroundSize: 'cover' }"
    >
      <wd-navbar title="登录" safe-area-inset-top fixed />
      <WdCard>
        <template #title>
          <view class="-mb-4 flex flex-col gap-2.5">
            <text
              class="text-5 text-left font-bold text-gray-800 dark:text-gray-200"
            >
              紫云充电
            </text>
            <text
              class="text-3 block text-left leading-relaxed text-gray-400 dark:text-gray-400"
            >
              👏这是一段描述文本，介绍紫云充电的功能和特点，吸引用户登录体验。
            </text>
          </view>
        </template>
        <WdForm ref="form" :model="formValues">
          <WdInput
            v-model="formValues.phone"
            placeholder="请输入手机号"
            size="large"
            inputmode="tel"
            type="tel"
            prop="phone"
            :rules="[{ required: true, message: '请输入手机号' }]"
            prefix-icon="phone"
            suffix-icon="enter"
          />
          <WdInput
            v-model="formValues.password"
            placeholder="请输入密码"
            show-password
            size="large"
            prop="password"
            type="safe-password"
            :rules="[{ required: true, message: '请输入密码' }]"
            prefix-icon="lock-on"
          />
        </WdForm>
        <template #footer>
          <view>
            <WdButton
              type="primary"
              block
              :loading="request.loading.value"
              @click="handleSubmit"
            >
              登录
            </WdButton>
            <WdDivider
              custom-class="text-3 text-gray-400 leading-relaxed dark:text-gray-400"
            >
              没有账号？
            </WdDivider>
            <WdButton type="text" block @click="handleSignup"> 注册 </WdButton>
          </view>
        </template>
      </WdCard>
    </view>
  </GuestWrapper>
</template>

<style scoped></style>
