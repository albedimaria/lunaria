import initSqlJs, { type Database } from 'sql.js';
import { eraseAll } from '../domain/actions';
import { parseBackup, serialize } from '../domain/backup';
import { DEFAULT_SETTINGS, EMPTY_PROFILE, EMPTY_STATE, type AppState } from '../domain/types';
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
  done: [{ tipId: 'cocc-03', date: '2026-12-06' }],
  settings: { ...DEFAULT_SETTINGS, onboarded: true, notificationHour: 21, discreet: true },
  notes: {
    food: 'il sushi',
    flowers: 'le peonie',
    cheer: 'una passeggiata al mare',
    supplies: 'tisane, cioccolato fondente',
    dates: [{ label: 'Il suo compleanno', date: '03-14' }],
    tips: [{ id: 'mio-1', text: 'Portala a ballare.', band: 3, added: '2026-12-10' }],
    gifts: [{ text: 'un corso di ceramica', added: '2026-12-01', given: true }],
    moon: { nuova: '', crescente: '', piena: 'dorme poco', calante: '' },
    profile: { ...EMPTY_PROFILE, comfort: 'una coperta e una serie', closeness: 'compagnia', updated: '2026-12-20' },
  },
  bookmarks: ['pillola', 'crampi'],
  quiz: [{ date: '2026-12-20', questionId: 'q-01', choice: 2 }],
};

describe('database ed export JSON', () => {
  test('migrazioni idempotenti', async () => {
    const db = await memoryDb();
    await migrate(db);
    const [{ user_version }] = await db.all<{ user_version: number }>('PRAGMA user_version');
    expect(user_version).toBe(MIGRATIONS.length);
  });

  test('una lettura durante un salvataggio aspetta che finisca', async () => {
    const db = await memoryDb();
    const saving = saveState(db, sample);
    // senza attesa la lettura cadrebbe fra la cancellazione e la riscrittura
    expect((await loadState(db)).cycles).toEqual(sample.cycles);
    await saving;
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

  test('segnali: si salvano, e un giorno con soli segnali resta', async () => {
    const db = await memoryDb();
    const withSignals: AppState = {
      ...sample,
      days: [
        { date: '2026-12-06', mood: 'stanca', intimacy: false, signals: ['dolori', 'sonno'] },
        { date: '2026-12-07', mood: null, intimacy: false, signals: ['gonfiore'] },
      ],
    };
    await saveState(db, withSignals);
    expect(await loadState(db)).toEqual(withSignals);
    const rows = await db.all<{ date: string; signals: string | null }>('SELECT date, signals FROM days ORDER BY date');
    expect(rows).toEqual([
      { date: '2026-12-06', signals: '["dolori","sonno"]' },
      { date: '2026-12-07', signals: '["gonfiore"]' },
    ]);
    // senza segnali la colonna resta vuota
    await saveState(db, sample);
    const empty = await db.all<{ signals: string | null }>('SELECT signals FROM days');
    expect(empty.every((r) => r.signals === null)).toBe(true);
  });

  test('segnali rovinati o sconosciuti nel database non fermano il caricamento', async () => {
    const db = await memoryDb();
    await db.run('INSERT INTO days (date, mood, intimacy, signals) VALUES (?, ?, ?, ?)', ['2026-12-06', 'stanca', 0, '{non json']);
    await db.run('INSERT INTO days (date, mood, intimacy, signals) VALUES (?, ?, ?, ?)', ['2026-12-07', null, 1, '["dolori","altro"]']);
    expect((await loadState(db)).days).toEqual([
      { date: '2026-12-06', mood: 'stanca', intimacy: false },
      { date: '2026-12-07', mood: null, intimacy: true, signals: ['dolori'] },
    ]);
  });

  test('dalla versione 2 alla 3: i giorni già segnati restano, senza segnali', async () => {
    const db = await memoryDbAt(2);
    await db.run('INSERT INTO days (date, mood, intimacy) VALUES (?, ?, ?)', ['2026-12-06', 'stanca', 1]);
    await migrate(db);
    expect((await loadState(db)).days).toEqual([{ date: '2026-12-06', mood: 'stanca', intimacy: true }]);
    await saveState(db, { ...EMPTY_STATE, days: [{ date: '2026-12-06', mood: 'stanca', intimacy: true, signals: ['testa'] }] });
    expect((await loadState(db)).days[0].signals).toEqual(['testa']);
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

  test('dalla versione 4 alla 5: resta tutto, i dati nuovi partono vuoti', async () => {
    const db = await memoryDbAt(4);
    await db.run('INSERT INTO cycles (start, end) VALUES (?, ?)', ['2026-12-05', null]);
    await db.run('INSERT INTO days (date, mood, intimacy, signals) VALUES (?, ?, ?, ?)', ['2026-12-06', 'stanca', 1, '["dolori","sonno"]']);
    await db.run('INSERT INTO votes (tip_id, date, vote) VALUES (?, ?, ?)', ['cocc-03', '2026-12-06', 1]);
    await db.run('INSERT INTO done (tip_id, date) VALUES (?, ?)', ['cocc-03', '2026-12-06']);
    await db.run('INSERT INTO notes (key, value) VALUES (?, ?)', ['food', '"il sushi"']);
    await db.run('INSERT INTO settings (key, value) VALUES (?, ?)', ['onboarded', 'true']);
    await migrate(db);
    const s = await loadState(db);
    expect(s).toEqual({
      ...EMPTY_STATE,
      cycles: [{ start: '2026-12-05', end: null }],
      days: [{ date: '2026-12-06', mood: 'stanca', intimacy: true, signals: ['dolori', 'sonno'] }],
      votes: [{ tipId: 'cocc-03', date: '2026-12-06', vote: 1 }],
      done: [{ tipId: 'cocc-03', date: '2026-12-06' }],
      settings: { ...DEFAULT_SETTINGS, onboarded: true },
      notes: { ...EMPTY_STATE.notes, food: 'il sushi' },
    });
    await saveState(db, { ...s, bookmarks: ['pillola'] });
    expect((await loadState(db)).bookmarks).toEqual(['pillola']);
  });

  test('dopo la cancellazione restano solo lingua e blocco con l’impronta', async () => {
    const db = await memoryDb();
    await saveState(db, { ...sample, settings: { ...sample.settings, language: 'es', biometric: true } });
    await saveState(db, eraseAll(await loadState(db)));
    expect(await loadState(db)).toEqual({ ...EMPTY_STATE, settings: { ...DEFAULT_SETTINGS, language: 'es', biometric: true } });
  });
});
