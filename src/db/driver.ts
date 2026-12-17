/** L'essenziale di SQLite che serve al repository: expo-sqlite in app, sql.js nei test. */
export type SqlValue = string | number | null;

export interface SqlDriver {
  exec(sql: string): Promise<void>;
  run(sql: string, params?: SqlValue[]): Promise<void>;
  all<T>(sql: string, params?: SqlValue[]): Promise<T[]>;
  transaction(task: () => Promise<void>): Promise<void>;
}
