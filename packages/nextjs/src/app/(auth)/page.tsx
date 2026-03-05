import * as schema from "@/db/schema";
import { ServiceContainer } from "@/shared/server";
import { logoutAction } from "@/shared/server/action";
import * as sql from "drizzle-orm";
import React from "react";
import { Dashboard } from "./Dashboard";
import { LogoutButton } from "./LogoutButton";

export default async function Home() {
  const database = ServiceContainer.instance.db;

  const [{ userCount }] = await database
    .select({
      userCount: sql.count(),
    })
    .from(schema.userTable)
    .limit(1);

  const [{ feedbackCount }] = await database
    .select({
      feedbackCount: sql.count(),
    })
    .from(schema.userFeedbackTable)
    .limit(1);

  const [{ orderCount }] = await database
    .select({
      orderCount: sql.count(),
    })
    .from(schema.orderTable)
    .limit(1);

  const [{ paymentRecordCount }] = await database
    .select({
      paymentRecordCount: sql.count(),
    })
    .from(schema.paymentRecordTable)
    .limit(1);

  const [{ cabinetCount }] = await database
    .select({
      cabinetCount: sql.count(),
    })
    .from(schema.cabinetTable)
    .limit(1);

  return (
    <React.Fragment>
      <form action={logoutAction}>
        <LogoutButton />
      </form>
      <Dashboard
        {...{
          userCount,
          feedbackCount,
          orderCount,
          paymentRecordCount,
          cabinetCount,
        }}
      />
    </React.Fragment>
  );
}
