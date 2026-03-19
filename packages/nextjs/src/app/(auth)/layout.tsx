import { DashboardLayout } from "@/components/layout/dashboard";
import { NavigateService } from "@/shared/factories/services/navigate";
import { atFirstOrThrow } from "@/shared/functions/array";
import { serviceContainer } from "@/shared/instances/service";
import React from "react";

const { session, user: userService } = serviceContainer;

export default async function AuthLayout(props: React.PropsWithChildren) {
  let userId;

  try {
    ({ user_id: userId } = await session.cookieVerifySession(true));
  } catch {
    NavigateService.navigateToLogin();
  }

  const users = await userService.read(userId);
  const user = atFirstOrThrow(users, NavigateService.navigateToLogin);

  return <DashboardLayout user={user}>{props.children}</DashboardLayout>;
}
