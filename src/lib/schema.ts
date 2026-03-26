import { int, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const skills = sqliteTable("skills", {
  id: int("id").primaryKey({ autoIncrement: true }),
  category: text("category").notNull().default("maintenance"),
  label: text("label").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  order: int("order").notNull().default(0),
});

export const services = sqliteTable("services", {
  id: int("id").primaryKey({ autoIncrement: true }),
  zone: text("zone").notNull(),
  label: text("label").notNull(),
  price: int("price").notNull(),
  description: text("description").notNull(),
});

export const reviews = sqliteTable("reviews", {
  id: int("id").primaryKey({ autoIncrement: true }),
  author: text("author").notNull(),
  rating: int("rating").notNull(),
  content: text("content").notNull(),
  createdAt: int("createdAt", { mode: "timestamp" }).notNull(),
  approved: int("approved", { mode: "boolean" }).notNull().default(false),
});