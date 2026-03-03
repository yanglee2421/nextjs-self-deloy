import { type DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";
import { Hash } from "./hash";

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

  async getUsers(params: GetUsersParams) {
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
      .where(
        sql.and(
          phone ? sql.ilike(schema.userTable.phone, `%${phone}%`) : undefined,
        ),
      )
      .offset(pageIndex * pageSize)
      .limit(pageSize);

    const records = await this.#db
      .select({ count: sql.count() })
      .from(schema.userTable)
      .where(
        sql.and(
          phone ? sql.ilike(schema.userTable.phone, `%${phone}%`) : undefined,
        ),
      )
      .limit(1);

    const total = records.at(0)?.count || 0;

    return { rows, total };
  }

  async getUserById(id: number) {
    const [user] = await this.#db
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

    if (!user) {
      throw new Error(`User #${id} not found`, { cause: 404 });
    }

    return user;
  }

  async createUser(params: CreateUserParams) {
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

    const rows = await this.#db
      .insert(schema.userTable)
      .values({
        phone: params.phone,
        password,
        real_name: params.real_name,
        nickname: params.nickname,
        status: params.status,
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

  async deleteUser(id: number) {
    const rows = await this.#db
      .delete(schema.userTable)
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

    return rows;
  }

  async updateUser(id: number, params: UpdateUserParams) {
    const rows = await this.#db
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

    return rows;
  }
}

export { UserService as UserHelper };
