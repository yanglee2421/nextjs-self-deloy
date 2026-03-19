import { NavigateHelper } from "@/shared/factories/services/navigate";
import { serviceContainer } from "@/shared/instances/service";
import React from "react";

const { session } = serviceContainer;

export default async function GuestLayout(props: React.PropsWithChildren) {
  try {
    await session.cookieVerifySession(true);
  } catch (error) {
    console.error(error);

    return props.children;
  }

  NavigateHelper.navigateToHome();
}
