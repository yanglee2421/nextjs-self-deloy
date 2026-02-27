import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySession } from "@/shared/server/sesson";

export default async function GuestLayout(props: React.PropsWithChildren) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("sessionId")?.value;

  try {
    await verifySession(sessionId);
  } catch {
    return props.children;
  }

  redirect("/");
}
