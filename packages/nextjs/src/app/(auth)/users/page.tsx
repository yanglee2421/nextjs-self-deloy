import type { Metadata } from "next";
import { UserPage } from "./UserPage";

export const metadata: Metadata = {
  title: "用户管理 - 紫云充电",
  description: "管理系统中的用户信息",
};

export default async function Page() {
  return (
    <div className="space-y-6">
      <UserPage />
    </div>
  );
}
