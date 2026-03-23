import { defineConfig } from "drizzle-kit";

const url =
  "postgresql://dev:-postgresql2026@pgm-bp18b9078f65495bno.pg.rds.aliyuncs.com:5432/postgres";
// const url = "postgresql://postgres:test123456@localhost:5432/postgres"

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url,
  },
});
