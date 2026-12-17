import initSqlJs, { type Database } from 'sql.js';
import { parseBackup, serialize } from '../domain/backup';
import { DEFAULT_SETTINGS, EMPTY_STATE, type AppState } from '../domain/types';
import type { SqlDriver } from './driver';
import { loadState, saveState } from './repository';
import { migrate, MIGRATIONS } from './schema';

async function rawDb(): Promise<SqlDriver> {
  const SQL = await initSqlJs();
  const db: Database = new SQL.Database();
  const driver: SqlDriver = {
    exec: async (sql) => {
      db.exec(sql);
    },
    run: async (sql, params = []) => {
      db.run(sql, params);
    },
    all: async <T,>(sql: string, params: (string | number | null)[] = []) => {
      const stmt = db.prepare(sql);
      stmt.bind(params);
      const rows: T[] = [];
      while (stmt.step()) rows.push(stmt.getAsObject() as T);
      stmt.free();
      return rows;
    },
    transaction: async (task) => {
      db.exec('BEGIN');
      try {
        await task();
        db.exec('COMMIT');
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      }
    },
  };
  return driver;
}

async function memoryDb(): Promise<SqlDriver> {
  const driver = await rawDb();
  await migrate(driver);
  return driver;
}

/** Un db fermo alla versione `n` dello schema, come su un telefono non ancora aggiornato. */
async function memoryDbAt(n: number): Promise<SqlDriver> {
  const driver = await rawDb();
  for (let v = 0; v < n; v++) await driver.exec(MIGRATIONS[v]);
  await driver.exec(`PRAGMA user_version = ${n}`);
  return driver;
}

const sample: AppState = {
  cycles: [
    { start: '2026-11-07', end: '2026-11-11' },
    { start: '2026-12-05', end: null },
  ],
  days: [
    { date: '2026-12-06', mood: 'stanca', intimacy: false },
    { date: '2026-12-11', mood: null, intimacy: true },
    { date: '2026-12-17', mood: 'piccante', intimacy: true },
  ],
  votes: [
    { tipId: 'cocc-03', date: '2026-12-06', vote: 1 },
    { tipId: 'picc-01', date: '2026-12-17', vote: -1 },
  ],
  settings: { ...DEFAULT_SETTINGS, onboarded: true, notificationHour: 21, discreet: true },
  notes: {
    food: 'il sushi',
    flowers: 'le peonie',
    cheer: 'una passeggiata al mare',
    supplies: 'tisane, cioccolato fondente',
    dates: [{ label: 'Il suo compleanno', date: '03-14' }],
  },
};

describe('database ed export JSON', () => {
  test('migrazioni idempotenti', async () => {
    const db = await memoryDb();
    await migrate(db);
    const [{ user_version }] = await db.all<{ user_version: number }>('PRAGMA user_version');
    expect(user_version).toBe(MIGRATIONS.length);
  });

  test('db vuoto: stato vuoto con le impostazioni di default', async () => {
    expect(await loadState(await memoryDb())).toEqual(EMPTY_STATE);
  });

  test('salva e rilegge lo stesso stato', async () => {
    const db = await memoryDb();
    await saveState(db, sample);
    expect(await loadState(db)).toEqual(sample);
  });

  test('round-trip export → import su un db nuovo: stato identico', async () => {
    const a = await memoryDb();
    await saveState(a, sample);
    const json = serialize(await loadState(a));
    const b = await memoryDb();
    await saveState(b, parseBackup(json));
    expect(await loadState(b)).toEqual(await loadState(a));
    expect(serialize(await loadState(b), new Date(0))).toBe(serialize(await loadState(a), new Date(0)));
  });

  test('salvataggi contemporanei: nessuno si perde, vince l’ultimo', async () => {
    const db = await memoryDb();
    const withMood = { ...sample, days: [...sample.days, { date: '2026-12-20', mood: 'stanca' as const, intimacy: false }] };
    const results = await Promise.allSettled([saveState(db, sample), saveState(db, withMood), saveState(db, withMood)]);
    expect(results.map((r) => r.status)).toEqual(['fulfilled', 'fulfilled', 'fulfilled']);
    expect(await loadState(db)).toEqual(withMood);
  });

  test('un salvataggio fallito non blocca i successivi', async () => {
    const db = await memoryDb();
    const broken: SqlDriver = { ...db, transaction: async () => Promise.reject(new Error('disco pieno')) };
    await expect(saveState(broken, sample)).rejects.toThrow('disco pieno');
    await saveState(db, sample);
    expect(await loadState(db)).toEqual(sample);
  });

  test('migrazione additiva: un db della versione 1 tiene i suoi dati', async () => {
    const db = await memoryDbAt(1);
    await db.run('INSERT INTO cycles (start, end) VALUES (?, ?)', ['2026-11-07', '2026-11-11']);
    await db.run('INSERT INTO days (date, mood, intimacy) VALUES (?, ?, ?)', ['2026-11-08', 'stanca', 0]);
    await migrate(db);
    const s = await loadState(db);
    expect(s.cycles).toEqual([{ start: '2026-11-07', end: '2026-11-11' }]);
    expect(s.days).toEqual([{ date: '2026-11-08', mood: 'stanca', intimacy: false }]);
    expect(s.notes).toEqual(EMPTY_STATE.notes);
  });
});
