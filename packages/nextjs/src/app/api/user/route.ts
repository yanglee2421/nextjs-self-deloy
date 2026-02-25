import { createRouteHandler } from "@/shared/server/route";
import { db } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";
import { verifyJwtFromRequest } from "@/shared/server/jwt";
import { z } from "zod";

const getUsersSchema = z.object({
  pageIndex: z.int().min(0).default(0),
  pageSize: z.int().min(1).max(100).default(20),
  phone: z.string().min(1).max(11).optional(),
  nickname: z.string().min(1).max(50).optional(),
});

export const GET = createRouteHandler(async (request: Request) => {
  await verifyJwtFromRequest(request);

  const body = await request.json();
  const params = getUsersSchema.parse(body);

  const [{ count }] = await db
    .select({ count: sql.count() })
    .from(schema.userTable)
    .where(
      sql.and(
        params.phone ? sql.eq(schema.userTable.phone, params.phone) : undefined,
        params.nickname
          ? sql.eq(schema.userTable.nickname, params.nickname)
          : undefined,
      ),
    )
    .limit(1);

  const rows = await db
    .select()
    .from(schema.userTable)
    .where(
      sql.and(
        params.phone ? sql.eq(schema.userTable.phone, params.phone) : undefined,
        params.nickname
          ? sql.eq(schema.userTable.nickname, params.nickname)
          : undefined,
      ),
    )
    .offset(params.pageIndex * params.pageSize)
    .limit(params.pageSize);

  return { rows, total: count };
});
