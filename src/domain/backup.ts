import { compareDates, isISODate } from './date';
import {
  DEFAULT_SETTINGS,
  MOODS,
  type AppState,
  type Cycle,
  type DayLog,
  EMPTY_NOTES,
  type ImportantDate,
  type Mood,
  NOTE_FIELDS,
  type Notes,
  type Settings,
  type TipVote,
} from './types';

export const BACKUP_FORMAT = 'lunaria-backup';
/** 2: aggiunge le note su di lei. I backup della versione 1 restano importabili. */
export const BACKUP_VERSION = 2;
/** Lunghezza massima di una nota. */
export const MAX_NOTE_LENGTH = 160;
const MAX_DATES = 20;

export interface BackupFile extends AppState {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
}

export class BackupError extends Error {}

function lastBy<T>(items: readonly T[], key: (t: T) => string): T[] {
  const m = new Map<string, T>();
  for (const it of items) m.set(key(it), it);
  return [...m.values()];
}

/** Ordina, toglie i doppioni (vince l'ultimo) e ripulisce: due stati uguali hanno la stessa forma. */
export function normalize(state: AppState): AppState {
  const days = lastBy(state.days, (d) => d.date)
    .filter((d) => d.mood !== null || d.intimacy)
    .map((d) => ({ date: d.date, mood: d.mood, intimacy: d.intimacy }))
    .sort((a, b) => compareDates(a.date, b.date));
  return {
    cycles: lastBy(state.cycles, (c) => c.start)
      .map((c) => ({ start: c.start, end: c.end }))
      .sort((a, b) => compareDates(a.start, b.start)),
    days,
    votes: lastBy(state.votes, (v) => `${v.tipId}|${v.date}`)
      .map((v) => ({ tipId: v.tipId, date: v.date, vote: v.vote }))
      .sort((a, b) => compareDates(a.date, b.date) || a.tipId.localeCompare(b.tipId)),
    settings: { ...DEFAULT_SETTINGS, ...state.settings },
    notes: normalizeNotes(state.notes),
  };
}

export function isMonthDay(x: unknown): x is string {
  if (typeof x !== 'string' || !/^\d{2}-\d{2}$/.test(x)) return false;
  const [m, d] = x.split('-').map(Number);
  // 2024 è bisestile: il 29 febbraio vale
  return m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(2024, m, 0)).getUTCDate();
}

export function normalizeNotes(notes: Notes | undefined): Notes {
  const n = notes ?? EMPTY_NOTES;
  const out: Notes = { ...EMPTY_NOTES, dates: [] };
  for (const f of NOTE_FIELDS) out[f] = (n[f] ?? '').trim().slice(0, MAX_NOTE_LENGTH);
  out.dates = (n.dates ?? [])
    .map((d) => ({ label: d.label.trim().slice(0, MAX_NOTE_LENGTH), date: d.date }))
    .filter((d) => d.label && isMonthDay(d.date))
    .sort((a, b) => a.date.localeCompare(b.date) || a.label.localeCompare(b.label))
    .slice(0, MAX_DATES);
  return out;
}

export function toBackup(state: AppState, now: Date = new Date()): BackupFile {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: now.toISOString(),
    ...normalize(state),
  };
}

export function serialize(state: AppState, now?: Date): string {
  return JSON.stringify(toBackup(state, now), null, 2);
}

function fail(msg: string): never {
  throw new BackupError(msg);
}

function asObject(x: unknown, what: string): Record<string, unknown> {
  if (typeof x !== 'object' || x === null || Array.isArray(x)) fail(`${what} non valido`);
  return x as Record<string, unknown>;
}

function asArray(x: unknown, what: string): unknown[] {
  if (!Array.isArray(x)) fail(`${what} non valido`);
  return x;
}

function parseCycle(x: unknown): Cycle {
  const o = asObject(x, 'ciclo');
  if (!isISODate(o.start)) fail('data di inizio ciclo non valida');
  if (o.end !== null && o.end !== undefined && !isISODate(o.end)) fail('data di fine ciclo non valida');
  const end = (o.end as string | null | undefined) ?? null;
  if (end && compareDates(end, o.start) < 0) fail('il ciclo finisce prima di iniziare');
  return { start: o.start, end };
}

function parseDay(x: unknown): DayLog {
  const o = asObject(x, 'giorno');
  if (!isISODate(o.date)) fail('data del giorno non valida');
  const mood = o.mood ?? null;
  if (mood !== null && !MOODS.includes(mood as Mood)) fail('umore non valido');
  return { date: o.date, mood: mood as Mood | null, intimacy: o.intimacy === true };
}

function parseVote(x: unknown): TipVote {
  const o = asObject(x, 'voto');
  if (typeof o.tipId !== 'string' || !isISODate(o.date) || (o.vote !== 1 && o.vote !== -1)) {
    fail('voto non valido');
  }
  return { tipId: o.tipId, date: o.date, vote: o.vote };
}

function parseSettings(x: unknown): Settings {
  const o = x === undefined ? {} : asObject(x, 'impostazioni');
  const s = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
    const v = o[key];
    if (v === undefined) continue;
    if (typeof v !== typeof DEFAULT_SETTINGS[key]) fail(`impostazione ${key} non valida`);
    (s as unknown as Record<string, unknown>)[key] = v;
  }
  if (s.notificationHour < 0 || s.notificationHour > 23) s.notificationHour = DEFAULT_SETTINGS.notificationHour;
  return s;
}

function parseNotes(x: unknown): Notes {
  if (x === undefined) return EMPTY_NOTES;
  const o = asObject(x, 'note');
  const out: Notes = { ...EMPTY_NOTES, dates: [] };
  for (const f of NOTE_FIELDS) {
    const v = o[f];
    if (v === undefined) continue;
    if (typeof v !== 'string') fail(`nota ${f} non valida`);
    out[f] = v;
  }
  out.dates = asArray(o.dates ?? [], 'elenco delle date').map((d): ImportantDate => {
    const od = asObject(d, 'data importante');
    if (typeof od.label !== 'string' || !isMonthDay(od.date)) fail('data importante non valida');
    return { label: od.label, date: od.date };
  });
  return out;
}

/** Legge un file di backup e restituisce lo stato, o lancia `BackupError`. */
export function parseBackup(json: string): AppState {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    fail('il file non è JSON');
  }
  const o = asObject(raw, 'backup');
  if (o.format !== BACKUP_FORMAT) fail('il file non è un backup di Lunaria');
  if (typeof o.version !== 'number' || o.version > BACKUP_VERSION) fail('versione del backup non supportata');
  return normalize({
    cycles: asArray(o.cycles, 'elenco dei cicli').map(parseCycle),
    days: asArray(o.days, 'elenco dei giorni').map(parseDay),
    votes: asArray(o.votes ?? [], 'elenco dei voti').map(parseVote),
    settings: parseSettings(o.settings),
    notes: parseNotes(o.notes),
  });
}
