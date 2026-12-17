import * as SQLite from 'expo-sqlite';
import type { SqlDriver } from './driver';
import { migrate } from './schema';

export const DB_NAME = 'lunaria.db';

let opened: Promise<SqlDriver> | null = null;

function wrap(db: SQLite.SQLiteDatabase): SqlDriver {
  return {
    exec: (sql) => db.execAsync(sql),
    run: async (sql, params = []) => {
      await db.runAsync(sql, params);
    },
    all: (sql, params = []) => db.getAllAsync(sql, params),
    transaction: (task) => db.withTransactionAsync(task),
  };
}

/** Apre (una volta sola) il database dell'app e applica le migrazioni. */
export function openDb(): Promise<SqlDriver> {
  opened ??= (async () => {
    const db = wrap(await SQLite.openDatabaseAsync(DB_NAME));
    await db.exec('PRAGMA journal_mode = WAL;');
    await migrate(db);
    return db;
  })();
  return opened;
}
