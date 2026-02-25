import React from "react";
import { LogoutButton } from "./LogoutButton";
import { logoutAction } from "@/shared/server/action";

export default async function Home() {
  return (
    <React.Fragment>
      <form action={logoutAction}>
        <LogoutButton />
      </form>
    </React.Fragment>
  );
}
