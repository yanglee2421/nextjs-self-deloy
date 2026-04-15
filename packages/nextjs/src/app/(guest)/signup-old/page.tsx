import { GuestLayout } from "@/components/layout/guest";
import { SignupForm } from "./SignupForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "注册 - 紫云充电",
  description:
    "紫云充电是一个充电桩管理系统，提供充电桩的监控、管理和数据分析功能。",
};

export default function SignupPage() {
  return (
    <GuestLayout>
      <div className="flex h-full flex-col items-center justify-center">
        <SignupForm />
      </div>
    </GuestLayout>
  );
}
