import { AppAuthContext } from "@/components/context/app-auth";
import type { UserView } from "@/db/schema";
import { NavigateService } from "@/shared/factories/services/navigate";
import { atFirstOrThrow } from "@/shared/functions/array";
import { serviceContainer } from "@/shared/instances/service";
import React from "react";
import { DashboardLayout } from "./Dashboard";

const { session, user: userService } = serviceContainer;

const formatUser = (user: UserView) => {
  return {
    name: user.nickname || `#${user.id}`,
    email: user.phone,
    avatar: "",
  };
};

export default async function AuthLayout(props: React.PropsWithChildren) {
  let userId;

  try {
    ({ user_id: userId } = await session.cookieVerifySession(true));
  } catch {
    NavigateService.navigateToLogin();
  }

  const users = await userService.read(userId);
  const user = atFirstOrThrow(users, NavigateService.navigateToLogin);
  const formattedUser = formatUser(user);

  return (
    <AppAuthContext
      value={{
        user: formattedUser,
        //  { name: user.nickname || `#${user.id}`, phone: user.phone },
      }}
    >
      <DashboardLayout>{props.children}</DashboardLayout>
    </AppAuthContext>
  );
}
