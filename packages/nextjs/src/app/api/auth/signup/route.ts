import { z } from "zod";
import * as sql from "drizzle-orm";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { hashPassword } from "@/lib/hash";
import { signJwt } from "@/lib/jwt";
import { calculateErrorMessage } from "@/utils/error";

const signupSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = async (request: Request) => {
  try {
    const requestBody = await request.json();
    const { phone, password } = signupSchema.parse(requestBody);

    const [existingUser] = await db
      .select()
      .from(schema.userTable)
      .where(sql.eq(schema.userTable.phone, phone))
      .limit(1);

    if (existingUser) {
      throw new Error("手机号已被注册");
    }

    const hashedPassword = await hashPassword(password);

    const result = await db
      .insert(schema.userTable)
      .values({
        phone,
        password: hashedPassword,
      })
      .returning();

    const token = signJwt({ user: result[0] });

    return Response.json(
      { message: "注册成功", result, token },
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    return Response.json(
      { error: calculateErrorMessage(error) },
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
