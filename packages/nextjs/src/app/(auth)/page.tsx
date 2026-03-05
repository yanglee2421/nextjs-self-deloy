import { logoutAction } from "@/shared/server/action";
import React from "react";
import { LogoutButton } from "./LogoutButton";

export default async function Home() {
  return (
    <React.Fragment>
      <form action={logoutAction}>
        <LogoutButton />
      </form>
    </React.Fragment>
  );
}
