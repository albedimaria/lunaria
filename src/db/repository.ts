import { normalize } from '../domain/backup';
import { DEFAULT_SETTINGS, EMPTY_NOTES, type AppState, type Mood, type Notes, type Settings } from '../domain/types';
import type { SqlDriver } from './driver';

interface CycleRow { start: string; end: string | null }
interface DayRow { date: string; mood: string | null; intimacy: number }
interface VoteRow { tip_id: string; date: string; vote: number }
interface SettingRow { key: string; value: string }

export async function loadState(db: SqlDriver): Promise<AppState> {
  const cycles = await db.all<CycleRow>('SELECT start, end FROM cycles ORDER BY start');
  const days = await db.all<DayRow>('SELECT date, mood, intimacy FROM days ORDER BY date');
  const votes = await db.all<VoteRow>('SELECT tip_id, date, vote FROM votes ORDER BY date, tip_id');
  const settingRows = await db.all<SettingRow>('SELECT key, value FROM settings');
  const noteRows = await db.all<SettingRow>('SELECT key, value FROM notes');
  const notes: Notes = { ...EMPTY_NOTES };
  for (const row of noteRows) {
    if (row.key in EMPTY_NOTES) (notes as unknown as Record<string, unknown>)[row.key] = JSON.parse(row.value);
  }
  const settings: Settings = { ...DEFAULT_SETTINGS };
  for (const row of settingRows) {
    if (row.key in DEFAULT_SETTINGS) {
      (settings as unknown as Record<string, unknown>)[row.key] = JSON.parse(row.value);
    }
  }
  return normalize({
    cycles: cycles.map((c) => ({ start: c.start, end: c.end })),
    days: days.map((d) => ({ date: d.date, mood: d.mood as Mood | null, intimacy: d.intimacy === 1 })),
    votes: votes.map((v) => ({ tipId: v.tip_id, date: v.date, vote: v.vote === 1 ? 1 : -1 })),
    settings,
    notes,
  });
}

let queue: Promise<unknown> = Promise.resolve();

/**
 * Salva lo stato, un salvataggio per volta. La connessione è una sola: due transazioni
 * sovrapposte si annullerebbero a vicenda (due tocchi ravvicinati, l'app e una notifica).
 */
export function saveState(db: SqlDriver, state: AppState): Promise<void> {
  const run = queue.then(() => writeState(db, state));
  queue = run.catch(() => {});
  return run;
}

/** Riscrive tutto lo stato in una transazione: i dati sono pochi, così resta semplice. */
async function writeState(db: SqlDriver, state: AppState): Promise<void> {
  const s = normalize(state);
  await db.transaction(async () => {
    await db.exec('DELETE FROM cycles; DELETE FROM days; DELETE FROM votes; DELETE FROM settings; DELETE FROM notes;');
    for (const c of s.cycles) await db.run('INSERT INTO cycles (start, end) VALUES (?, ?)', [c.start, c.end]);
    for (const d of s.days) {
      await db.run('INSERT INTO days (date, mood, intimacy) VALUES (?, ?, ?)', [d.date, d.mood, d.intimacy ? 1 : 0]);
    }
    for (const v of s.votes) {
      await db.run('INSERT INTO votes (tip_id, date, vote) VALUES (?, ?, ?)', [v.tipId, v.date, v.vote]);
    }
    for (const [key, value] of Object.entries(s.settings)) {
      await db.run('INSERT INTO settings (key, value) VALUES (?, ?)', [key, JSON.stringify(value)]);
    }
    for (const [key, value] of Object.entries(s.notes)) {
      await db.run('INSERT INTO notes (key, value) VALUES (?, ?)', [key, JSON.stringify(value)]);
    }
  });
}
