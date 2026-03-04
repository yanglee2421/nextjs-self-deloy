import { Button } from "@/components/ui/button";
import { logoutAction, socketTestAction } from "@/shared/server/action";
import React from "react";
import { LogoutButton } from "./LogoutButton";

export default async function Home() {
  return (
    <React.Fragment>
      <form action={logoutAction}>
        <LogoutButton />
      </form>
      <form
        action={async () => {
          "use server";
          socketTestAction("你好世界");
        }}
      >
        <Button type="submit">Socket test</Button>
      </form>
    </React.Fragment>
  );
}
