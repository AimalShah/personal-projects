import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const userTable = pgTable("user", {
  id: text("id").primaryKey(),
  username: text("username").notNull().unique(),
  password_hash: text("password_hash").notNull(),
  profileImage: text("profileImage").default(
    "https://utfs.io/f/6859e04f-4056-49ee-a439-2c3b249f6e74-1zbfv.png",
  ),
});

export const sessionTable = pgTable("session", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => userTable.id),
  expiresAt: timestamp("expires_at", {
    withTimezone: true,
    mode: "date",
  }).notNull(),
});

export const categoryTable = pgTable("category", {
  id: text("id").primaryKey(),
  categoryName: text("categoryName").notNull().unique(),
});

export const projectTable = pgTable("project", {
  id: text("id").primaryKey(),
  Title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("url").notNull(),
  imageKey : text("imageKey").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull(),
});

