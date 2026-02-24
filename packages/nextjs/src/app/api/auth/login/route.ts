import { z } from "zod";
import * as sql from "drizzle-orm";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { calculateErrorMessage } from "@/utils/error";
import { signJwt } from "@/lib/jwt";
import { comparePassword } from "@/lib/hash";

const loginSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = async (request: Request) => {
  try {
    const requestBody = await request.json();
    const { phone, password } = loginSchema.parse(requestBody);

    const [user] = await db
      .select()
      .from(schema.userTable)
      .where(sql.eq(schema.userTable.phone, phone))
      .limit(1);

    if (!user) {
      throw new Error("用户不存在");
    }

    if (user.password === null) {
      throw new Error("用户没有设置密码,不能使用密码登录");
    }

    await comparePassword(password, user.password);

    const token = signJwt({ user });

    return Response.json(
      { message: "登录成功", user, token },
      {
        status: 200,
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
