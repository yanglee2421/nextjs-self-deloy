import { type DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";

type ReadOrderListPayload = {
  pageIndex: number;
  pageSize: number;
  startDate?: string;
  endDate?: string;
  orderStatus?: "pending" | "in_progress" | "completed" | "cancelled" | "";
};

export class OrderService {
  #db: DB;

  constructor(db: DB) {
    this.#db = db;
  }

  create() {}
  read(id: number) {
    return this.#db
      .select()
      .from(schema.orderTable)
      .where(sql.eq(schema.orderTable.id, id));
  }
  update() {}
  delete(id: number) {
    return this.#db
      .delete(schema.orderTable)
      .where(sql.eq(schema.orderTable.id, id));
  }

  async readList(payload: ReadOrderListPayload) {
    const rows = await this.#db
      .select()
      .from(schema.orderTable)
      .where(
        sql.and(
          payload.startDate
            ? sql.gte(schema.orderTable.start_time, payload.startDate)
            : void 0,
          payload.endDate
            ? sql.lte(schema.orderTable.end_time, payload.endDate)
            : void 0,
          payload.orderStatus
            ? sql.eq(schema.orderTable.order_status, payload.orderStatus)
            : void 0,
        ),
      )
      .offset(payload.pageIndex * payload.pageSize)
      .limit(payload.pageSize);

    const [{ total }] = await this.#db
      .select({ total: sql.count() })
      .from(schema.orderTable)
      .where(
        sql.and(
          payload.startDate
            ? sql.gte(schema.orderTable.start_time, payload.startDate)
            : void 0,
          payload.endDate
            ? sql.lte(schema.orderTable.end_time, payload.endDate)
            : void 0,
          payload.orderStatus
            ? sql.eq(schema.orderTable.order_status, payload.orderStatus)
            : void 0,
        ),
      );

    return { rows, total };
  }
}
