import type { DB } from "@/db";
import * as schema from "@/db/schema";
import type { Hash } from "@/shared/factories/services/hash";
import * as sql from "drizzle-orm";

type GetUsersParams = {
  pageIndex: number;
  pageSize: number;
  phone?: string;
};

type CreateUserParams = {
  phone: string;
  password?: string;
  real_name?: string;
  nickname?: string;
  status?: boolean;
};

type UpdateUserParams = {
  phone?: string;
  real_name?: string;
  nickname?: string;
  status?: boolean;
};

export class UserService {
  #hash: Hash;
  #db: DB;

  constructor(hash: Hash, db: DB) {
    this.#db = db;
    this.#hash = hash;
  }

  async readList(params: GetUsersParams) {
    const { pageIndex, pageSize, phone } = params;

    const rows = await this.#db
      .select({
        id: schema.userTable.id,
        phone: schema.userTable.phone,
        balance: schema.userTable.balance,
        create_time: schema.userTable.create_time,
        real_name: schema.userTable.real_name,
        status: schema.userTable.status,
        update_time: schema.userTable.update_time,
        nickname: schema.userTable.nickname,
      })
      .from(schema.userTable)
      .where(sql.and(phone ? sql.ilike(schema.userTable.phone, `%${phone}%`) : undefined))
      .offset(pageIndex * pageSize)
      .limit(pageSize);

    const records = await this.#db
      .select({ count: sql.count() })
      .from(schema.userTable)
      .where(sql.and(phone ? sql.ilike(schema.userTable.phone, `%${phone}%`) : undefined))
      .limit(1);

    const total = records.at(0)?.count || 0;

    return { rows, total };
  }

  read(id: number) {
    return this.#db
      .select({
        id: schema.userTable.id,
        phone: schema.userTable.phone,
        balance: schema.userTable.balance,
        create_time: schema.userTable.create_time,
        real_name: schema.userTable.real_name,
        status: schema.userTable.status,
        update_time: schema.userTable.update_time,
        nickname: schema.userTable.nickname,
      })
      .from(schema.userTable)
      .where(sql.eq(schema.userTable.id, id))
      .limit(1);
  }

  async create(params: CreateUserParams) {
    const [existingUser] = await this.#db
      .select({ id: schema.userTable.id })
      .from(schema.userTable)
      .where(sql.eq(schema.userTable.phone, params.phone))
      .limit(1);

    if (existingUser) {
      throw new Error(`手机号 ${params.phone} 已被注册`, { cause: 422 });
    }

    let password;

    if (params.password) {
      password = await this.#hash.hashPassword(params.password);
    }

    const [{ id: subject_id }] = await this.#db
      .insert(schema.ownerSubjectTable)
      .values({
        type: "user",
      })
      .returning();

    const rows = await this.#db
      .insert(schema.userTable)
      .values({
        phone: params.phone,
        password,
        real_name: params.real_name,
        nickname: params.nickname,
        status: params.status,
        subject_id,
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

    return rows;
  }

  delete(id: number) {
    return this.#db.delete(schema.userTable).where(sql.eq(schema.userTable.id, id)).returning({
      id: schema.userTable.id,
      phone: schema.userTable.phone,
      balance: schema.userTable.balance,
      create_time: schema.userTable.create_time,
      real_name: schema.userTable.real_name,
      status: schema.userTable.status,
      update_time: schema.userTable.update_time,
      nickname: schema.userTable.nickname,
    });
  }

  update(id: number, params: UpdateUserParams) {
    return this.#db
      .update(schema.userTable)
      .set({
        phone: params.phone,
        real_name: params.real_name,
        nickname: params.nickname,
        status: params.status,
      })
      .where(sql.eq(schema.userTable.id, id))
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
  }
}

export { UserService as UserHelper };
