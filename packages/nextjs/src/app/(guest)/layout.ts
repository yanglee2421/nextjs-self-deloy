import React from "react";
import { sessionHelper } from "@/shared/server/session";
import { navigateHelper } from "@/shared/server/navigate";

export default async function GuestLayout(props: React.PropsWithChildren) {
  try {
    await sessionHelper.verifySession(true);
  } catch (error) {
    console.error(error);

    return props.children;
  }

  navigateHelper.navigateToHome();
}
