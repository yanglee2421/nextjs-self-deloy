import { getJwtFromCookie, verifyJwt } from "@/shared/server/jwt";
import { redirect } from "next/navigation";
import React from "react";

export default async function GuestLayout(props: React.PropsWithChildren) {
  let jwt: null | string = null;

  try {
    jwt = await getJwtFromCookie();
    await verifyJwt(jwt);
  } catch (error) {
    console.error(error);

    return props.children;
  }

  // Redirect function can not be catched
  redirect("/");
}
