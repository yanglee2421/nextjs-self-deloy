import { DashboardLayout } from "@/components/layout/dashboard";
import { sessionHelper } from "@/shared/server/session";
import { navigateHelper } from "@/shared/server/navigate";

export default async function AuthLayout(props: React.PropsWithChildren) {
  try {
    await sessionHelper.verifySession(true);
  } catch {
    navigateHelper.navigateToLogin();
  }

  return <DashboardLayout>{props.children}</DashboardLayout>;
}
