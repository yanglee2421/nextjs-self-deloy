import * as schema from "@/db/schema";
import { serviceContainer } from "@/shared/instances/service";
import * as sql from "drizzle-orm";
import React from "react";
import { Dashboard } from "./Dashboard";

export default async function Home() {
  const database = serviceContainer.db;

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
