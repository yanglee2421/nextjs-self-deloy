<script lang="ts" setup>
import GuestWrapper from "@/shared/components/auth/GuestWrapper.vue";
import { useSignup } from "@/shared/hooks/auth";

definePage({
  name: "signup",
  layout: "default",
  style: {
    navigationBarTitleText: "注册",
    navigationStyle: "custom",
  },
});

interface FormInstance {
  validate: () => Promise<{ valid: boolean; errors: Record<string, string[]> }>;
}

const form = ref<FormInstance | null>(null);

const formValues = reactive({
  phone: "",
  password: "",
  confirmPassword: "",
});

const router = useRouter();
const { request, handleSignup } = useSignup(formValues);

const handleSubmit = async () => {
  const formInstance = form.value;
  if (!formInstance) return;

  const { valid } = await formInstance.validate();
  if (!valid) return;

  await handleSignup();
};

const handleLogin = async () => {
  await router.replaceAll({ name: "login", animationType: "none" });
};
</script>

<template>
  <GuestWrapper>
    <wd-navbar title="注册" safe-area-inset-top fixed />
    <view class="box-border flex h-screen flex-col justify-center gap-10 p-4">
      <WdCard>
        <template #title>
          <view class="-mb-4 flex flex-col gap-2.5">
            <text
              class="text-5 text-left font-bold text-gray-800 dark:text-gray-200"
            >
              注册账号
            </text>
            <text
              class="text-3 block text-left leading-relaxed text-gray-400 dark:text-gray-400"
            >
              👏这是一段描述文本，介绍武铁紫云充电的功能和特点，吸引用户注册体验。
            </text>
          </view>
        </template>
        <WdForm ref="form" :model="formValues">
          <WdInput
            v-model="formValues.phone"
            placeholder="请输入手机号"
            size="large"
            inputmode="tel"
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
            :rules="[{ required: true, message: '请输入密码' }]"
            prefix-icon="lock-on"
          />
          <WdInput
            v-model="formValues.confirmPassword"
            placeholder="请确认密码"
            show-password
            size="large"
            prop="confirmPassword"
            :rules="[
              { required: true, message: '请确认密码' },
              {
                required: true,
                validator: (value) => value === formValues.password,
                message: '两次输入的密码不一致',
              },
            ]"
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
              注册
            </WdButton>
            <WdDivider
              custom-class="text-3 text-gray-400 leading-relaxed dark:text-gray-400"
            >
              已有账号？
            </WdDivider>
            <WdButton type="text" block @click="handleLogin"> 登录 </WdButton>
          </view>
        </template>
      </WdCard>
    </view>
  </GuestWrapper>
</template>

<style scoped></style>
