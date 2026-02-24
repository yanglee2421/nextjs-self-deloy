import { relations } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";

export type UserInfo = typeof userTable.$inferSelect;
export type ChargingCabinet = typeof chargingCabinetTable.$inferSelect;
export type ChargingSocket = typeof chargingSocketTable.$inferSelect;

const { pgTable, integer, varchar, decimal, timestamp, pgEnum, boolean } = p;
const socketTypeEnum = pgEnum("socket_type", ["fast", "slow", "compatible"]);
const socketStatusEnum = pgEnum("socket_status", [
  "available",
  "in_use",
  "fault",
  "maintenance",
]);
const chargingStatusEnum = pgEnum("charging_status", [
  "available",
  "maintenance",
  "fault",
]);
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
const paymentTypeEnum = p.pgEnum("payment_type", [
  "charge_balance",
  "wechat_pay",
  "ali_pay",
]);
const deviceMaintenanceTypeEnum = p.pgEnum("device_maintenance_type", [
  "fault_report",
  "routine_maintenance",
  "fault_repair",
]);
const deviceMaintenanceStatusEnum = p.pgEnum("device_maintenance_status", [
  "pending",
  "in_progress",
  "completed",
]);
const userFeedbackEnum = p.pgEnum("user_feedback_status", [
  "pending",
  "replied",
  "resolved",
]);

export const userTable = pgTable("users", {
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

export const chargingOrderTable = pgTable("charging_orders", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  user_id: integer()
    .notNull()
    .references(() => userTable.id),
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

export const socketRunningRecordTable = pgTable("socket_running_records", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  socket_id: integer()
    .notNull()
    .references(() => chargingSocketTable.id),
  order_id: integer().references(() => chargingOrderTable.id),
  real_voltage: decimal({ precision: 5, scale: 1 }),
  real_current: decimal({ precision: 5, scale: 1 }),
  real_power: decimal({ precision: 5, scale: 1 }),
  current_kwh: decimal({ precision: 10, scale: 2 }),
  record_time: timestamp({ withTimezone: true, mode: "string" }),
  temperature: decimal({ precision: 4, scale: 1 }),
});

export const paymentRecordTable = pgTable("payment_records", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  order_id: integer()
    .notNull()
    .references(() => chargingOrderTable.id),
  user_id: integer(),
  payment_amount: decimal({ precision: 10, scale: 2 }),
  payment_type: paymentTypeEnum().notNull().default("charge_balance"),
  payment_status: paymentStatusEnum().notNull().default("pending"),
  transaction_id: varchar({ length: 64 }),
  create_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
});

export const deviceMaintenanceTable = pgTable("device_maintenance", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  socket_id: p
    .integer()
    .notNull()
    .references(() => chargingSocketTable.id),
  cabinet_id: integer(),
  type: deviceMaintenanceTypeEnum().notNull().default("fault_report"),
  content: p.varchar({ length: 500 }),
  handler_id: integer().references(() => userTable.id),
  status: deviceMaintenanceStatusEnum().notNull().default("pending"),
  handle_time: timestamp({ withTimezone: true, mode: "string" }),
  create_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
});

export const userFeedbackTable = pgTable("user_feedback", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  user_id: integer().references(() => userTable.id),
  cabinet_id: integer(),
  socket_id: integer(),
  order_id: integer(),
  content: p.varchar({ length: 1000 }),
  status: userFeedbackEnum().notNull().default("pending"),
  reply_content: p.varchar({ length: 1000 }),
  create_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
});

export const userRelations = relations(userTable, (r) => {
  return {
    orders: r.many(chargingOrderTable),
    feedbacks: r.many(userFeedbackTable),
  };
});

export const chargingCabinetRelations = relations(chargingCabinetTable, (r) => {
  return {
    sockets: r.many(chargingSocketTable),
  };
});

export const chargingSocketRelations = relations(chargingSocketTable, (r) => {
  return {
    cabinet: r.one(chargingCabinetTable, {
      fields: [chargingSocketTable.cabinet_id],
      references: [chargingCabinetTable.id],
    }),
  };
});
