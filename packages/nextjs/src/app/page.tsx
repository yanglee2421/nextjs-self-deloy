import React from "react";
import { db } from "../db";
import * as schema from "../db/schema";
import { revalidatePath } from "next/cache";
import { DashboardLayout } from "@/components/DashboardLayout";
import { cookies } from "next/headers";
import { decodeJwt } from "@/lib/jwt";

export default async function Home() {
  const cookie = await cookies();
  const token = cookie.get("token")?.value;
  let user = null;

  if (token) {
    user = decodeJwt(token);
  }

  return (
    <DashboardLayout>
      <div>{JSON.stringify(user)}</div>
    </DashboardLayout>
  );
}
