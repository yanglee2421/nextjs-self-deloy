import { redirect } from "next/navigation";
import { DashboardLayout } from "@/components/layout/dashboard";
import { verifySessionFromCookie } from "@/shared/server/sesson";

export default async function AuthLayout(props: React.PropsWithChildren) {
  try {
    await verifySessionFromCookie();
  } catch {
    redirect("/login");
  }

  return <DashboardLayout>{props.children}</DashboardLayout>;
}
