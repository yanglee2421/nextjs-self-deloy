import { relations } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";

export type UserInfo = typeof userInfoTable.$inferSelect;
export type ChargingCabinet = typeof chargingCabinetTable.$inferSelect;
export type ChargingSocket = typeof chargingSocketTable.$inferSelect;

const { pgTable, integer, varchar, decimal, timestamp, pgEnum, boolean } = p;

export const userInfoTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  phone: varchar({ length: 20 }).notNull().unique(),
  password: varchar({ length: 64 }),
  nickname: varchar({ length: 50 }),
  real_name: varchar({ length: 50 }),
  balance: decimal({ precision: 10, scale: 2 }).notNull().default("0.00"),
  status: boolean().notNull().default(true),
  create_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  update_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),
});

const chargingStatusEnum = pgEnum("charging_status", [
  "available",
  "maintenance",
  "fault",
]);

export const chargingCabinetTable = pgTable("charging_cabinets", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  cabinet_code: varchar("cabinet_code", { length: 30 }).notNull().unique(),
  province: varchar("province", { length: 20 }),
  city: varchar("city", { length: 20 }),
  district: varchar("district", { length: 20 }),
  detail_address: varchar("detail_address", { length: 255 }),
  longitude: decimal("longitude", { precision: 10, scale: 6 }),
  latitude: decimal("latitude", { precision: 10, scale: 6 }),
  status: chargingStatusEnum().notNull().default("available"),
  create_time: timestamp("create_time", {
    withTimezone: true,
    mode: "string",
  })
    .notNull()
    .defaultNow(),
  update_time: timestamp("update_time", {
    withTimezone: true,
    mode: "string",
  })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),
});

const socketTypeEnum = pgEnum("socket_type", ["fast", "slow", "compatible"]);
const socketStatusEnum = pgEnum("socket_status", [
  "available",
  "in_use",
  "fault",
  "maintenance",
]);

export const chargingSocketTable = pgTable("charging_sockets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  socket_code: varchar({ length: 30 }).notNull().unique(),
  cabinet_id: integer()
    .notNull()
    .references(() => chargingCabinetTable.id),
  socket_type: socketTypeEnum().notNull().default("slow"),
  rated_voltage: p.decimal({ precision: 5, scale: 1 }).notNull(),
  rated_current: p.decimal({ precision: 5, scale: 1 }).notNull(),
  rated_power: p.decimal({ precision: 5, scale: 1 }).notNull(),
  status: socketStatusEnum().notNull().default("available"),
  last_used_time: timestamp({ withTimezone: true, mode: "string" }),
  fault_note: p.varchar({ length: 255 }),
  create_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  update_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),
});

const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);

const orderStatusEnum = p.pgEnum("order_status", [
  "pending",
  "in_progress",
  "completed",
  "cancelled",
]);

export const chargingOrderTable = pgTable("charging_orders", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  user_id: integer()
    .notNull()
    .references(() => userInfoTable.id),
  socket_id: integer()
    .notNull()
    .references(() => chargingSocketTable.id),
  cabinet_id: integer(),
  order_status: orderStatusEnum().notNull().default("pending"),
  start_time: timestamp({ withTimezone: true, mode: "string" }),
  end_time: timestamp({ withTimezone: true, mode: "string" }),
  total_kwh: decimal({ precision: 10, scale: 2 }).default("0.00"),
  total_amount: decimal({ precision: 10, scale: 2 }).default("0.00"),
  paid_amount: decimal({ precision: 10, scale: 2 }).default("0.00"),
  payment_status: paymentStatusEnum().notNull().default("pending"),
  create_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  update_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),
});

export const chargingCabinetRelations = relations(chargingCabinetTable, (r) => {
  return {
    rows: r.many(chargingCabinetTable),
  };
});
