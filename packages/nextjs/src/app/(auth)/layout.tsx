import { DashboardLayout } from "@/components/layout/dashboard";
import { RouteHelper } from "@/shared/server";
import { NavigateHelper } from "@/shared/server/navigate";

const { cookieSessionService } = RouteHelper.instance;

export default async function AuthLayout(props: React.PropsWithChildren) {
  try {
    await cookieSessionService.verifySession(true);
  } catch {
    NavigateHelper.navigateToLogin();
  }

  return <DashboardLayout>{props.children}</DashboardLayout>;
}
