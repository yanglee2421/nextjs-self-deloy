import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

export const db = drizzle(
  "postgresql://postgres:test123456@localhost:5432/postgres",
  { schema },
);
