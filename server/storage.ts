import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { builds, Build, InsertBuild } from '@shared/schema';
import { eq } from 'drizzle-orm';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data.db');
const sqlite = new Database(dbPath);
const db = drizzle(sqlite);

// Create tables if not exist
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS builds (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brick_count INTEGER NOT NULL DEFAULT 0,
    data TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export interface IStorage {
  getBuilds(): Build[];
  getBuild(id: number): Build | undefined;
  createBuild(build: InsertBuild): Build;
  deleteBuild(id: number): void;
}

export const storage: IStorage = {
  getBuilds(): Build[] {
    return db.select().from(builds).all();
  },

  getBuild(id: number): Build | undefined {
    return db.select().from(builds).where(eq(builds.id, id)).get();
  },

  createBuild(build: InsertBuild): Build {
    return db.insert(builds).values(build).returning().get();
  },

  deleteBuild(id: number): void {
    db.delete(builds).where(eq(builds.id, id)).run();
  },
};
