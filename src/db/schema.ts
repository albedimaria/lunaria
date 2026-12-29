import type { SqlDriver } from './driver';

/** Migrazioni in ordine: l'indice + 1 è la `user_version` raggiunta. */
export const MIGRATIONS: readonly string[] = [
  `CREATE TABLE IF NOT EXISTS cycles (
     start TEXT PRIMARY KEY NOT NULL,
     end TEXT
   );
   CREATE TABLE IF NOT EXISTS days (
     date TEXT PRIMARY KEY NOT NULL,
     mood TEXT,
     intimacy INTEGER NOT NULL DEFAULT 0
   );
   CREATE TABLE IF NOT EXISTS votes (
     tip_id TEXT NOT NULL,
     date TEXT NOT NULL,
     vote INTEGER NOT NULL,
     PRIMARY KEY (tip_id, date)
   );
   CREATE TABLE IF NOT EXISTS settings (
     key TEXT PRIMARY KEY NOT NULL,
     value TEXT NOT NULL
   );`,
  // v2: note su di lei, una riga per campo (valore JSON)
  `CREATE TABLE IF NOT EXISTS notes (
     key TEXT PRIMARY KEY NOT NULL,
     value TEXT NOT NULL
   );`,
  // v3: segnali osservati nel giorno, come array JSON; NULL se non ce ne sono
  `ALTER TABLE days ADD COLUMN signals TEXT;`,
  // v4: i consigli seguiti; quelli dell'utente e le idee regalo stanno in `notes`
  `CREATE TABLE IF NOT EXISTS done (
     tip_id TEXT NOT NULL,
     date TEXT NOT NULL,
     PRIMARY KEY (tip_id, date)
   );`,
  // v5: segnalibri della biblioteca e risposte al quiz; «La sua scheda» sta in `notes`
  `CREATE TABLE IF NOT EXISTS bookmarks (
     article_id TEXT PRIMARY KEY NOT NULL,
     position INTEGER NOT NULL
   );
   CREATE TABLE IF NOT EXISTS quiz (
     date TEXT PRIMARY KEY NOT NULL,
     question_id TEXT NOT NULL,
     choice INTEGER NOT NULL
   );`,
];

export async function migrate(db: SqlDriver): Promise<void> {
  const [{ user_version }] = await db.all<{ user_version: number }>('PRAGMA user_version');
  for (let v = user_version; v < MIGRATIONS.length; v++) {
    await db.transaction(async () => {
      await db.exec(MIGRATIONS[v]);
      await db.exec(`PRAGMA user_version = ${v + 1}`);
    });
  }
}
