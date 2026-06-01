import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

export const builds = sqliteTable('builds', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  brickCount: integer('brick_count').notNull().default(0),
  data: text('data').notNull(), // JSON
  createdAt: text('created_at').notNull().default(new Date().toISOString()),
});

export const insertBuildSchema = createInsertSchema(builds).omit({ id: true, createdAt: true });
export type InsertBuild = z.infer<typeof insertBuildSchema>;
export type Build = typeof builds.$inferSelect;
