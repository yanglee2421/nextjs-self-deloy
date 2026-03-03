import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { relations } from "./relations";
import * as schema from "./schema";

export type DB = ReturnType<typeof createDB>;

export const createDB = (connectionString: string) => {
  const pool = new Pool({ connectionString });
  const db = drizzle({ client: pool, schema, relations });

  return db;
};
