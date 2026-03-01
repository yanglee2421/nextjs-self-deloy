import { DashboardLayout } from "@/components/layout/dashboard";
import { RouteHelper } from "@/shared/server";
import { NavigateHelper } from "@/shared/server/navigate";

const { sessionHelper } = RouteHelper.instance;

export default async function AuthLayout(props: React.PropsWithChildren) {
  try {
    await sessionHelper.verifySession(true);
  } catch {
    NavigateHelper.navigateToLogin();
  }

  return <DashboardLayout>{props.children}</DashboardLayout>;
}
