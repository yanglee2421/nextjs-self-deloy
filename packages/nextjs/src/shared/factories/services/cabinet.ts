import type { DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";

type CreateCabinetPayload = {
  cabinet_code: string;
};

export type ReadListPayload = {
  pageIndex: number;
  pageSize: number;
  status: "available" | "fault" | "maintenance" | "";
  cabinet_code: string;
};

export class CabinetService {
  #db: DB;

  constructor(db: DB) {
    this.#db = db;
  }

  create(payload: CreateCabinetPayload) {
    return this.#db
      .insert(schema.cabinetTable)
      .values({
        cabinet_code: payload.cabinet_code,
        owner_subject_id: 1,
      })
      .returning();
  }
  read(id: number) {
    return this.#db
      .select()
      .from(schema.cabinetTable)
      .where(sql.eq(schema.cabinetTable.id, id))
      .limit(1);
  }
  update(id: number) {
    return this.#db
      .update(schema.cabinetTable)
      .set({})
      .where(sql.eq(schema.cabinetTable.id, id))
      .returning();
  }
  delete(id: number) {
    return this.#db
      .delete(schema.cabinetTable)
      .where(sql.eq(schema.cabinetTable.id, id))
      .returning();
  }
  async readList(payload: ReadListPayload) {
    const rows = await this.#db
      .select()
      .from(schema.cabinetTable)
      .where(
        sql.and(
          payload.status
            ? sql.eq(schema.cabinetTable.status, payload.status)
            : void 0,
          payload.cabinet_code
            ? sql.ilike(
                schema.cabinetTable.cabinet_code,
                `%${payload.cabinet_code}%`,
              )
            : void 0,
        ),
      )
      .offset(payload.pageIndex * payload.pageSize)
      .limit(payload.pageSize);

    const [{ total }] = await this.#db
      .select({ total: sql.count() })
      .from(schema.cabinetTable)
      .where(
        sql.and(
          payload.status
            ? sql.eq(schema.cabinetTable.status, payload.status)
            : void 0,
          payload.cabinet_code
            ? sql.ilike(
                schema.cabinetTable.cabinet_code,
                `%${payload.cabinet_code}%`,
              )
            : void 0,
        ),
      )
      .limit(1);

    return { rows, total };
  }
}
