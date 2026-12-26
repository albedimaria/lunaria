import { compareDates, isISODate } from './date';
import { isLanguageSetting } from './language';
import { MOON_PHASES } from './moon';
import {
  DEFAULT_SETTINGS,
  MOODS,
  BANDS,
  SIGNALS,
  type AppState,
  type Band,
  type CustomTip,
  type Gift,
  type TipDone,
  type Cycle,
  type DayLog,
  EMPTY_MOON_NOTES,
  EMPTY_NOTES,
  type ImportantDate,
  type Mood,
  NOTE_FIELDS,
  type Notes,
  type Settings,
  type Signal,
  type TipVote,
} from './types';

export const BACKUP_FORMAT = 'lunaria-backup';
/**
 * 2: aggiunge le note su di lei. 3: aggiunge i segnali osservati nei giorni.
 * 4: aggiunge i consigli dell'utente, le idee regalo e i consigli seguiti.
 * I backup delle versioni precedenti restano importabili.
 * Le note sulla luna e la scelta delle notifiche sono campi facoltativi: la versione non cambia.
 */
export const BACKUP_VERSION = 4;
/** Lunghezza massima di una nota. */
export const MAX_NOTE_LENGTH = 160;
const MAX_DATES = 20;
/** Lunghezza massima di un consiglio scritto dall'utente: deve stare nel widget. */
export const MAX_TIP_LENGTH = 90;

export interface BackupFile extends AppState {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
}

/** Che cosa non va nel file. Il testo per l'utente sta in `src/content`. */
export type BackupErrorCode =
  | 'notJson' | 'notLunaria' | 'version' | 'backup'
  | 'cycles' | 'cycle' | 'cycleStart' | 'cycleEnd' | 'cycleOrder'
  | 'days' | 'day' | 'dayDate' | 'mood' | 'signals'
  | 'votes' | 'vote' | 'settings' | 'setting' | 'notes' | 'note' | 'dates' | 'date';

export class BackupError extends Error {
  constructor(readonly code: BackupErrorCode) {
    super(code);
  }
}

function lastBy<T>(items: readonly T[], key: (t: T) => string): T[] {
  const m = new Map<string, T>();
  for (const it of items) m.set(key(it), it);
  return [...m.values()];
}

function firstBy<T>(items: readonly T[], key: (t: T) => string): T[] {
  const m = new Map<string, T>();
  for (const it of items) if (!m.has(key(it))) m.set(key(it), it);
  return [...m.values()];
}

/** Segnali validi, senza doppioni, nell'ordine di SIGNALS. */
export function cleanSignals(xs: readonly unknown[] | undefined): Signal[] {
  if (!xs) return [];
  return SIGNALS.filter((s) => xs.includes(s));
}

/** Ordina, toglie i doppioni (vince l'ultimo) e ripulisce: due stati uguali hanno la stessa forma. */
export function normalize(state: AppState): AppState {
  const days = lastBy(state.days, (d) => d.date)
    .map((d) => {
      const signals = cleanSignals(d.signals);
      const out: DayLog = { date: d.date, mood: d.mood, intimacy: d.intimacy };
      if (signals.length) out.signals = signals;
      return out;
    })
    .filter((d) => d.mood !== null || d.intimacy || (d.signals?.length ?? 0) > 0)
    .sort((a, b) => compareDates(a.date, b.date));
  return {
    cycles: lastBy(state.cycles, (c) => c.start)
      .map((c) => ({ start: c.start, end: c.end }))
      .sort((a, b) => compareDates(a.start, b.start)),
    days,
    votes: lastBy(state.votes, (v) => `${v.tipId}|${v.date}`)
      .map((v) => ({ tipId: v.tipId, date: v.date, vote: v.vote }))
      .sort((a, b) => compareDates(a.date, b.date) || a.tipId.localeCompare(b.tipId)),
    done: lastBy(state.done, (d) => `${d.tipId}|${d.date}`)
      .map((d) => ({ tipId: d.tipId, date: d.date }))
      .sort((a, b) => compareDates(a.date, b.date) || a.tipId.localeCompare(b.tipId)),
    settings: normalizeSettings(state.settings),
    notes: normalizeNotes(state.notes),
  };
}

/** Una lingua sconosciuta, per esempio da un backup più nuovo, torna automatica. */
function normalizeSettings(settings: Settings): Settings {
  const s = { ...DEFAULT_SETTINGS, ...settings };
  return isLanguageSetting(s.language) ? s : { ...s, language: DEFAULT_SETTINGS.language };
}

export function isMonthDay(x: unknown): x is string {
  if (typeof x !== 'string' || !/^\d{2}-\d{2}$/.test(x)) return false;
  const [m, d] = x.split('-').map(Number);
  // 2024 è bisestile: il 29 febbraio vale
  return m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(2024, m, 0)).getUTCDate();
}

export function normalizeNotes(notes: Notes | undefined): Notes {
  const n = notes ?? EMPTY_NOTES;
  const out: Notes = { ...EMPTY_NOTES };
  for (const f of NOTE_FIELDS) out[f] = (n[f] ?? '').trim().slice(0, MAX_NOTE_LENGTH);
  out.dates = (n.dates ?? [])
    .map((d) => ({ label: d.label.trim().slice(0, MAX_NOTE_LENGTH), date: d.date }))
    .filter((d) => d.label && isMonthDay(d.date))
    .sort((a, b) => a.date.localeCompare(b.date) || a.label.localeCompare(b.label))
    .slice(0, MAX_DATES);
  // a parità di testo resta la prima voce: le più vecchie hanno già voti e giorni collegati
  out.tips = firstBy((n.tips ?? []).map((x) => ({ id: x.id, text: x.text.trim().slice(0, MAX_TIP_LENGTH), band: x.band, added: x.added })), (x) => x.id)
    .filter((x) => x.text);
  out.gifts = firstBy((n.gifts ?? []).map((g) => ({ text: g.text.trim().slice(0, MAX_NOTE_LENGTH), added: g.added, given: g.given })), (g) => g.text.toLowerCase())
    .filter((g) => g.text);
  out.moon = { ...EMPTY_MOON_NOTES };
  for (const phase of MOON_PHASES) out.moon[phase] = (n.moon?.[phase] ?? '').trim().slice(0, MAX_NOTE_LENGTH);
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

function fail(code: BackupErrorCode): never {
  throw new BackupError(code);
}

function asObject(x: unknown, what: BackupErrorCode): Record<string, unknown> {
  if (typeof x !== 'object' || x === null || Array.isArray(x)) fail(what);
  return x as Record<string, unknown>;
}

function asArray(x: unknown, what: BackupErrorCode): unknown[] {
  if (!Array.isArray(x)) fail(what);
  return x;
}

function parseCycle(x: unknown): Cycle {
  const o = asObject(x, 'cycle');
  if (!isISODate(o.start)) fail('cycleStart');
  if (o.end !== null && o.end !== undefined && !isISODate(o.end)) fail('cycleEnd');
  const end = (o.end as string | null | undefined) ?? null;
  if (end && compareDates(end, o.start) < 0) fail('cycleOrder');
  return { start: o.start, end };
}

function parseDay(x: unknown): DayLog {
  const o = asObject(x, 'day');
  if (!isISODate(o.date)) fail('dayDate');
  const mood = o.mood ?? null;
  if (mood !== null && !MOODS.includes(mood as Mood)) fail('mood');
  const day: DayLog = { date: o.date, mood: mood as Mood | null, intimacy: o.intimacy === true };
  if (o.signals !== undefined && o.signals !== null) {
    if (!Array.isArray(o.signals) || o.signals.some((s) => !SIGNALS.includes(s as Signal))) fail('signals');
    const signals = cleanSignals(o.signals);
    if (signals.length) day.signals = signals;
  }
  return day;
}

function parseVote(x: unknown): TipVote {
  const o = asObject(x, 'vote');
  if (typeof o.tipId !== 'string' || !isISODate(o.date) || (o.vote !== 1 && o.vote !== -1)) {
    fail('vote');
  }
  return { tipId: o.tipId, date: o.date, vote: o.vote };
}

function parseDone(x: unknown): TipDone {
  const o = asObject(x, 'vote');
  if (typeof o.tipId !== 'string' || !isISODate(o.date)) fail('vote');
  return { tipId: o.tipId, date: o.date };
}

function parseSettings(x: unknown): Settings {
  const o = x === undefined ? {} : asObject(x, 'settings');
  const s = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
    const v = o[key];
    if (v === undefined) continue;
    if (typeof v !== typeof DEFAULT_SETTINGS[key]) fail('setting');
    (s as unknown as Record<string, unknown>)[key] = v;
  }
  if (s.notificationHour < 0 || s.notificationHour > 23) s.notificationHour = DEFAULT_SETTINGS.notificationHour;
  return s;
}

function parseNotes(x: unknown): Notes {
  if (x === undefined) return EMPTY_NOTES;
  const o = asObject(x, 'notes');
  const out: Notes = { ...EMPTY_NOTES };
  for (const f of NOTE_FIELDS) {
    const v = o[f];
    if (v === undefined) continue;
    if (typeof v !== 'string') fail('note');
    out[f] = v;
  }
  out.dates = asArray(o.dates ?? [], 'dates').map((d): ImportantDate => {
    const od = asObject(d, 'date');
    if (typeof od.label !== 'string' || !isMonthDay(od.date)) fail('date');
    return { label: od.label, date: od.date };
  });
  out.tips = asArray(o.tips ?? [], 'note').map((x): CustomTip => {
    const ot = asObject(x, 'note');
    if (typeof ot.id !== 'string' || typeof ot.text !== 'string' || !isISODate(ot.added) || !BANDS.includes(ot.band as Band)) fail('note');
    return { id: ot.id, text: ot.text, band: ot.band as Band, added: ot.added };
  });
  out.gifts = asArray(o.gifts ?? [], 'note').map((x): Gift => {
    const og = asObject(x, 'note');
    if (typeof og.text !== 'string' || !isISODate(og.added)) fail('note');
    return { text: og.text, added: og.added, given: og.given === true };
  });
  if (o.moon !== undefined) {
    const om = asObject(o.moon, 'note');
    out.moon = { ...EMPTY_MOON_NOTES };
    for (const phase of MOON_PHASES) {
      const v = om[phase];
      if (v === undefined) continue;
      if (typeof v !== 'string') fail('note');
      out.moon[phase] = v;
    }
  }
  return out;
}

/** Legge un file di backup e restituisce lo stato, o lancia `BackupError`. */
export function parseBackup(json: string): AppState {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    fail('notJson');
  }
  const o = asObject(raw, 'backup');
  if (o.format !== BACKUP_FORMAT) fail('notLunaria');
  if (typeof o.version !== 'number' || o.version > BACKUP_VERSION) fail('version');
  return normalize({
    cycles: asArray(o.cycles, 'cycles').map(parseCycle),
    days: asArray(o.days, 'days').map(parseDay),
    votes: asArray(o.votes ?? [], 'votes').map(parseVote),
    done: asArray(o.done ?? [], 'votes').map(parseDone),
    settings: parseSettings(o.settings),
    notes: parseNotes(o.notes),
  });
}
