import { compareDates, isISODate } from './date';
import { isLanguageSetting } from './language';
import { MOON_PHASES } from './moon';
import {
  DEFAULT_SETTINGS,
  MOODS,
  BANDS,
  SIGNALS,
  CLOSENESS,
  EMPTY_PROFILE,
  PROFILE_FIELDS,
  type AppState,
  type Band,
  type Closeness,
  type Profile,
  type QuizAnswer,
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
 * 5: aggiunge i segnali nuovi, i segnalibri, le risposte al quiz e «La sua scheda».
 * I backup delle versioni precedenti restano importabili.
 * Le note sulla luna e la scelta delle notifiche sono campi facoltativi: la versione non cambia.
 */
export const BACKUP_VERSION = 5;
/** Lunghezza massima di una nota. */
export const MAX_NOTE_LENGTH = 160;
/** Lunghezza massima di una risposta nella sua scheda. */
export const MAX_PROFILE_LENGTH = 400;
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
  | 'votes' | 'vote' | 'settings' | 'setting' | 'notes' | 'note' | 'dates' | 'date' | 'profile' | 'bookmarks' | 'quiz';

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
    bookmarks: [...new Set(state.bookmarks ?? [])],
    quiz: lastBy(state.quiz ?? [], (q) => q.date)
      .map((q) => ({ date: q.date, questionId: q.questionId, choice: q.choice }))
      .sort((a, b) => compareDates(a.date, b.date)),
  };
}

/** Una lingua sconosciuta, per esempio da un backup più nuovo, torna automatica. */
function normalizeSettings(settings: Settings): Settings {
  const s = { ...DEFAULT_SETTINGS, ...settings };
  return isLanguageSetting(s.language) ? s : { ...s, language: DEFAULT_SETTINGS.language };
}

function normalizeProfile(profile: Profile | undefined): Profile {
  const p = { ...EMPTY_PROFILE, ...profile };
  const out: Profile = { ...EMPTY_PROFILE, closeness: CLOSENESS.includes(p.closeness as Closeness) ? p.closeness : null };
  for (const f of PROFILE_FIELDS) out[f] = (p[f] ?? '').trim().slice(0, MAX_PROFILE_LENGTH);
  const written = out.closeness !== null || PROFILE_FIELDS.some((f) => out[f]);
  out.updated = written && isISODate(p.updated) ? p.updated : null;
  return out;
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
  out.profile = normalizeProfile(n.profile);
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
  out.profile = parseProfile(o.profile);
  return out;
}

function parseProfile(x: unknown): Profile {
  if (x === undefined) return EMPTY_PROFILE;
  const o = asObject(x, 'profile');
  const out: Profile = { ...EMPTY_PROFILE };
  for (const f of PROFILE_FIELDS) {
    const v = o[f];
    if (v === undefined) continue;
    if (typeof v !== 'string') fail('profile');
    out[f] = v;
  }
  const closeness = o.closeness ?? null;
  if (closeness !== null && !CLOSENESS.includes(closeness as Closeness)) fail('profile');
  out.closeness = closeness as Closeness | null;
  const updated = o.updated ?? null;
  if (updated !== null && !isISODate(updated)) fail('profile');
  out.updated = updated;
  return out;
}

function parseBookmark(x: unknown): string {
  if (typeof x !== 'string' || !x) fail('bookmarks');
  return x;
}

function parseQuiz(x: unknown): QuizAnswer {
  const o = asObject(x, 'quiz');
  if (!isISODate(o.date) || typeof o.questionId !== 'string' || typeof o.choice !== 'number' || !Number.isInteger(o.choice) || o.choice < 0) fail('quiz');
  return { date: o.date, questionId: o.questionId, choice: o.choice };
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
    bookmarks: asArray(o.bookmarks ?? [], 'bookmarks').map(parseBookmark),
    quiz: asArray(o.quiz ?? [], 'quiz').map(parseQuiz),
  });
}
