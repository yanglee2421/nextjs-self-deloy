import * as sql from "drizzle-orm";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { Hash } from "@/shared/server/hash";

export class AuthService {
  #hash: Hash;

  constructor(hash: Hash) {
    this.#hash = hash;
  }

  async login(phone: string, password: string) {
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

    const isCompared = await this.#hash.comparePassword(
      password,
      user.password,
    );

    if (!isCompared) {
      throw new Error("手机号或密码错误", { cause: 422 });
    }

    return user;
  }

  async register(phone: string, password: string) {
    const [existingUser] = await db
      .select({ id: schema.userTable.id, phone: schema.userTable.phone })
      .from(schema.userTable)
      .where(sql.eq(schema.userTable.phone, phone))
      .limit(1);

    if (existingUser) throw new Error("手机号已被注册", { cause: 422 });

    const hashedPassword = await this.#hash.hashPassword(password);

    const result = await db
      .insert(schema.userTable)
      .values({
        phone,
        password: hashedPassword,
      })
      .returning({
        id: schema.userTable.id,
        phone: schema.userTable.phone,
        balance: schema.userTable.balance,
        create_time: schema.userTable.create_time,
        real_name: schema.userTable.real_name,
        status: schema.userTable.status,
        update_time: schema.userTable.update_time,
        nickname: schema.userTable.nickname,
      });

    return result;
  }
}

export { AuthService as AuthHelper };
