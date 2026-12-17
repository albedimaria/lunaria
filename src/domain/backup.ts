import { compareDates, isISODate } from './date';
import {
  DEFAULT_SETTINGS,
  MOODS,
  type AppState,
  type Cycle,
  type DayLog,
  type Mood,
  type Settings,
  type TipVote,
} from './types';

export const BACKUP_FORMAT = 'lunaria-backup';
export const BACKUP_VERSION = 1;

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
  };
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
  });
}
