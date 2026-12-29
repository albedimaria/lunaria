import { normalize } from '../domain/backup';
import { DEFAULT_SETTINGS, EMPTY_NOTES, SIGNALS, type AppState, type DayLog, type Mood, type Notes, type Settings, type Signal } from '../domain/types';
import type { SqlDriver } from './driver';

interface CycleRow { start: string; end: string | null }
interface DayRow { date: string; mood: string | null; intimacy: number; signals: string | null }
interface VoteRow { tip_id: string; date: string; vote: number }
interface SettingRow { key: string; value: string }

/** I salvataggi in corso, uno dopo l'altro; non si interrompe mai per un errore. */
let queue: Promise<unknown> = Promise.resolve();

/** La colonna `signals` è un array JSON: testo rovinato o voci sconosciute non fermano il caricamento. */
function parseSignals(text: string | null): Signal[] {
  if (!text) return [];
  try {
    const value: unknown = JSON.parse(text);
    return Array.isArray(value) ? SIGNALS.filter((s) => value.includes(s)) : [];
  } catch {
    return [];
  }
}

function dayFromRow(row: DayRow): DayLog {
  const day: DayLog = { date: row.date, mood: row.mood as Mood | null, intimacy: row.intimacy === 1 };
  const signals = parseSignals(row.signals);
  if (signals.length) day.signals = signals;
  return day;
}

/**
 * Legge lo stato, dopo i salvataggi in corso: la connessione è una sola, e una lettura a metà
 * di una riscrittura vedrebbe le tabelle vuote e riporterebbe l'app al primo avvio.
 */
export async function loadState(db: SqlDriver): Promise<AppState> {
  await queue;
  return readState(db);
}

async function readState(db: SqlDriver): Promise<AppState> {
  const cycles = await db.all<CycleRow>('SELECT start, end FROM cycles ORDER BY start');
  const days = await db.all<DayRow>('SELECT date, mood, intimacy, signals FROM days ORDER BY date');
  const votes = await db.all<VoteRow>('SELECT tip_id, date, vote FROM votes ORDER BY date, tip_id');
  const done = await db.all<{ tip_id: string; date: string }>('SELECT tip_id, date FROM done ORDER BY date, tip_id');
  const bookmarks = await db.all<{ article_id: string }>('SELECT article_id FROM bookmarks ORDER BY position');
  const quiz = await db.all<{ date: string; question_id: string; choice: number }>('SELECT date, question_id, choice FROM quiz ORDER BY date');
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
    days: days.map(dayFromRow),
    votes: votes.map((v) => ({ tipId: v.tip_id, date: v.date, vote: v.vote === 1 ? 1 : -1 })),
    done: done.map((d) => ({ tipId: d.tip_id, date: d.date })),
    settings,
    notes,
    bookmarks: bookmarks.map((b) => b.article_id),
    quiz: quiz.map((q) => ({ date: q.date, questionId: q.question_id, choice: q.choice })),
  });
}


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
    await db.exec('DELETE FROM cycles; DELETE FROM days; DELETE FROM votes; DELETE FROM done; DELETE FROM settings; DELETE FROM notes; DELETE FROM bookmarks; DELETE FROM quiz;');
    for (const c of s.cycles) await db.run('INSERT INTO cycles (start, end) VALUES (?, ?)', [c.start, c.end]);
    for (const d of s.days) {
      const signals = d.signals?.length ? JSON.stringify(d.signals) : null;
      await db.run('INSERT INTO days (date, mood, intimacy, signals) VALUES (?, ?, ?, ?)', [d.date, d.mood, d.intimacy ? 1 : 0, signals]);
    }
    for (const v of s.votes) {
      await db.run('INSERT INTO votes (tip_id, date, vote) VALUES (?, ?, ?)', [v.tipId, v.date, v.vote]);
    }
    for (const d of s.done) await db.run('INSERT INTO done (tip_id, date) VALUES (?, ?)', [d.tipId, d.date]);
    for (const [i, id] of s.bookmarks.entries()) await db.run('INSERT INTO bookmarks (article_id, position) VALUES (?, ?)', [id, i]);
    for (const q of s.quiz) await db.run('INSERT INTO quiz (date, question_id, choice) VALUES (?, ?, ?)', [q.date, q.questionId, q.choice]);
    for (const [key, value] of Object.entries(s.settings)) {
      await db.run('INSERT INTO settings (key, value) VALUES (?, ?)', [key, JSON.stringify(value)]);
    }
    for (const [key, value] of Object.entries(s.notes)) {
      await db.run('INSERT INTO notes (key, value) VALUES (?, ?)', [key, JSON.stringify(value)]);
    }
  });
}
