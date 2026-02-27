import { redirect } from "next/navigation";
import { DashboardLayout } from "@/components/layout/dashboard";
import { sessionHelper } from "@/shared/server/session";

export default async function AuthLayout(props: React.PropsWithChildren) {
  try {
    await sessionHelper.verifySession();
  } catch {
    redirect("/login");
  }

  return <DashboardLayout>{props.children}</DashboardLayout>;
}
