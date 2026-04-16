import { GuestLayout } from "@/components/layout/guest";
import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "登录 - 紫云电仓",
  description:
    "紫云电仓是一个锂电池充电管理系统，提供充电柜的监控、管理和数据分析功能。",
};

export default function LoginPage() {
  return (
    <GuestLayout>
      <div className="flex h-full flex-col items-center justify-center">
        <LoginForm />
      </div>
    </GuestLayout>
  );
}
