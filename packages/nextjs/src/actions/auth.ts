import * as sql from "drizzle-orm";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { signJwt } from "@/lib/jwt";
import { comparePassword, hashPassword } from "@/lib/hash";

export const login = async (phone: string, password: string) => {
  "use server";

  const [user] = await db
    .select()
    .from(schema.userTable)
    .where(sql.eq(schema.userTable.phone, phone))
    .limit(1);

  if (!user) {
    throw new Error("用户不存在", { cause: 401 });
  }

  if (user.password === null) {
    throw new Error("用户没有设置密码,不能使用密码登录", { cause: 401 });
  }

  await comparePassword(password, user.password);

  const token = signJwt({ user });
  const result = { message: "登录成功", user, token };

  return result;
};

export const register = async (phone: string, password: string) => {
  "use server";

  const [existingUser] = await db
    .select()
    .from(schema.userTable)
    .where(sql.eq(schema.userTable.phone, phone))
    .limit(1);

  if (existingUser) throw new Error("手机号已被注册");

  const hashedPassword = await hashPassword(password);

  const [user] = await db
    .insert(schema.userTable)
    .values({
      phone,
      password: hashedPassword,
    })
    .returning();

  const token = signJwt({ user });
  const result = { message: "注册成功", user, token };

  return result;
};
