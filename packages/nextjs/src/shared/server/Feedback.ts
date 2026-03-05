import { DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";

type ReadListOptions = {
  pageIndex: number;
  pageSize: number;
  feedbackStatus?: "pending" | "replied" | "resolved";
};

export class FeedbackService {
  #database: DB;

  constructor(database: DB) {
    this.#database = database;
  }

  create() {}
  read(id: number) {
    return this.#database
      .select()
      .from(schema.userFeedbackTable)
      .where(sql.eq(schema.userFeedbackTable.id, id))
      .limit(1);
  }
  update() {}
  delete(id: number) {
    return this.#database
      .delete(schema.userFeedbackTable)
      .where(sql.eq(schema.userFeedbackTable.id, id));
  }

  async readList(options: ReadListOptions) {
    const { pageIndex, pageSize, feedbackStatus } = options;

    const rows = await this.#database
      .select()
      .from(schema.userFeedbackTable)
      .where(
        feedbackStatus
          ? sql.eq(schema.userFeedbackTable.status, feedbackStatus)
          : undefined,
      )
      .offset(pageIndex * pageSize)
      .limit(pageSize);

    const [{ total }] = await this.#database
      .select({ total: sql.count() })
      .from(schema.userFeedbackTable)
      .where(
        feedbackStatus
          ? sql.eq(schema.userFeedbackTable.status, feedbackStatus)
          : undefined,
      )
      .limit(1);

    return { rows, total };
  }
}
