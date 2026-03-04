import { type DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";

type ReadListPayload = {
  pageIndex: number;
  pageSize: number;
  cabinetId: number;
  socketCode: string;
  status: "available" | "in_use" | "fault" | "maintenance" | "";
};

export class SocketService {
  #db: DB;

  constructor(db: DB) {
    this.#db = db;
  }

  create() {}
  read(id: number) {
    return this.#db
      .select()
      .from(schema.chargingSocketTable)
      .where(sql.eq(schema.chargingSocketTable.id, id))
      .limit(1);
  }
  update(id: number) {}
  delete(id: number) {
    return this.#db
      .delete(schema.chargingSocketTable)
      .where(sql.eq(schema.chargingSocketTable.id, id))
      .returning();
  }
  async readList(payload: ReadListPayload) {
    const rows = await this.#db
      .select()
      .from(schema.chargingSocketTable)
      .where(
        sql.and(
          sql.eq(schema.chargingSocketTable.cabinet_id, payload.cabinetId),
          payload.status
            ? sql.eq(schema.chargingSocketTable.status, payload.status)
            : void 0,
          sql.ilike(
            schema.chargingSocketTable.socket_code,
            `%${payload.socketCode}%`,
          ),
        ),
      )
      .offset(payload.pageIndex * payload.pageSize)
      .limit(payload.pageSize);

    const [{ total }] = await this.#db
      .select({ total: sql.count() })
      .from(schema.chargingSocketTable)
      .where(
        sql.and(
          sql.eq(schema.chargingSocketTable.cabinet_id, payload.cabinetId),
          payload.status
            ? sql.eq(schema.chargingSocketTable.status, payload.status)
            : void 0,
          sql.ilike(
            schema.chargingSocketTable.socket_code,
            `%${payload.socketCode}%`,
          ),
        ),
      )
      .limit(1);

    return { rows, total };
  }
}
