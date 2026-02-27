import React from "react";
import { redirect } from "next/navigation";
import { sessionHelper } from "@/shared/server/session";

export default async function GuestLayout(props: React.PropsWithChildren) {
  try {
    await sessionHelper.verifySession();
  } catch {
    return props.children;
  }

  redirect("/");
}
