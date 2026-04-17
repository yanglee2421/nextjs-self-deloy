import type { DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";

type ReadPaymentRecordOptions = {
  pageIndex: number;
  pageSize: number;
  paymentStatus?: "pending" | "paid" | "failed" | "refunded";
};

export class PaymentRecordService {
  #database: DB;

  constructor(database: DB) {
    this.#database = database;
  }

  create() {}
  read() {}
  update() {}
  delete() {}

  async readList(options: ReadPaymentRecordOptions) {
    const { pageIndex, pageSize } = options;
    const offset = pageIndex * pageSize;

    const result = await this.#database
      .select()
      .from(schema.paymentRecordTable)
      .where(
        sql.and(
          options.paymentStatus
            ? sql.eq(
                schema.paymentRecordTable.payment_status,
                options.paymentStatus,
              )
            : void 0,
        ),
      )
      .offset(offset)
      .limit(pageSize);

    const [{ total }] = await this.#database
      .select({ total: sql.count() })
      .from(schema.paymentRecordTable)
      .where(
        sql.and(
          options.paymentStatus
            ? sql.eq(
                schema.paymentRecordTable.payment_status,
                options.paymentStatus,
              )
            : void 0,
        ),
      );

    return { rows: result, total };
  }
}
