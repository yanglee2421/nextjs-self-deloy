import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString =
  "postgresql://postgres:test123456@localhost:5432/postgres";

const pool = new Pool({ connectionString });
export const db = drizzle({ client: pool, schema });
