import * as sql from "drizzle-orm";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { signJwt } from "@/shared/server/jwt";
import { comparePassword, hashPassword } from "@/shared/server/hash";

export const login = async (phone: string, password: string) => {
  const [user] = await db
    .select()
    .from(schema.userTable)
    .where(sql.eq(schema.userTable.phone, phone))
    .limit(1);

  if (!user) {
    throw new Error("用户不存在", { cause: 401 });
  }

  if (!user.password) {
    throw new Error("用户没有设置密码,不能使用密码登录", { cause: 422 });
  }

  const isCompared = await comparePassword(password, user.password);

  if (!isCompared) {
    throw new Error("手机号或密码错误", { cause: 422 });
  }

  const token = signJwt({ user });
  const result = { user, token };

  return result;
};

export const register = async (phone: string, password: string) => {
  const [existingUser] = await db
    .select()
    .from(schema.userTable)
    .where(sql.eq(schema.userTable.phone, phone))
    .limit(1);

  if (existingUser) throw new Error("手机号已被注册", { cause: 422 });

  const hashedPassword = await hashPassword(password);

  const [user] = await db
    .insert(schema.userTable)
    .values({
      phone,
      password: hashedPassword,
    })
    .returning();

  const token = signJwt({ user });
  const result = { user, token };

  return result;
};
