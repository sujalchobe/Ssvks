import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** Direct-UPI payment acknowledgements created by the checkout drawer. */
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull().unique(),
  mode: varchar("mode", { length: 12 }).notNull(), // full | advance
  planKey: varchar("plan_key", { length: 32 }),
  description: varchar("description", { length: 200 }).notNull(),
  amount: integer("amount").notNull(), // INR, GST-inclusive
  name: varchar("name", { length: 120 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 16 }).notNull(),
  utr: varchar("utr", { length: 16 }),
  status: varchar("status", { length: 32 }).notNull().default("awaiting_verification"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/** "Start a Project" briefs. */
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 16 }),
  service: varchar("service", { length: 80 }).notNull(),
  tier: varchar("tier", { length: 40 }).notNull(),
  brief: text("brief").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/** Careers & talent-network applications. */
export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull().unique(),
  roleId: varchar("role_id", { length: 40 }).notNull(),
  roleTitle: varchar("role_title", { length: 120 }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 16 }).notNull(),
  portfolio: varchar("portfolio", { length: 300 }),
  note: text("note").notNull(),
  status: varchar("status", { length: 32 }).notNull().default("received"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type Application = typeof applications.$inferSelect;
