import React from "react";
import { RouteHelper } from "@/shared/server";
import { NavigateHelper } from "@/shared/server/navigate";

const { sessionHelper } = RouteHelper.instance;

export default async function GuestLayout(props: React.PropsWithChildren) {
  try {
    await sessionHelper.verifySession(true);
  } catch (error) {
    console.error(error);

    return props.children;
  }

  NavigateHelper.navigateToHome();
}
