import { cycleHistory, type CycleEntry } from './history';
import { isPlausibleLength } from './cycle';
import type { ISODate } from './date';
import { outsideRange, type RangeKind } from './ranges';
import { MOODS, SIGNALS, type AppState, type Mood, type Signal } from './types';

/** Cicli precedenti con cui si confronta un resoconto. */
export const REPORT_WINDOW = 6;
/** Giorni dall'inizio di un ciclo in cui Oggi propone il resoconto di quello finito. */
export const REPORT_DAYS = 3;

export interface CycleReport {
  entry: CycleEntry & { length: number };
  /** Umori segnati, dal più frequente. */
  moods: { mood: Mood; count: number }[];
  /** Segnali visti in questo ciclo, con la media nei cicli precedenti (null se non ce ne sono). */
  signals: { signal: Signal; count: number; usual: number | null }[];
  /** Segnali presenti in tutti i cicli precedenti, almeno due, e assenti in questo. */
  missing: Signal[];
  /** Media dei cicli precedenti, arrotondata; null se non ce ne sono con una durata plausibile. */
  previous: { cycles: number; length: number; periodLength: number | null } | null;
  /** Che cosa sta fuori dagli intervalli comuni. */
  outside: RangeKind[];
  /** Scarto tra la fine prevista e quella effettiva, cioè l'inizio del ciclo dopo; null senza previsione. */
  forecast: number | null;
  /** Inizio del resoconto prima e di quello dopo. */
  older: ISODate | null;
  newer: ISODate | null;
}

const mean = (xs: readonly number[]) => Math.round(xs.reduce((s, x) => s + x, 0) / xs.length);

/** Il resoconto di un ciclo finito; senza `start`, dell'ultimo. */
export function cycleReport(state: AppState, today: ISODate, start?: ISODate): CycleReport | null {
  const all = cycleHistory(state, today);
  const done = all.filter((e): e is CycleEntry & { length: number } => e.length !== null);
  const i = start ? done.findIndex((e) => e.start === start) : 0;
  const entry = done[i];
  if (!entry) return null;
  // una durata impossibile nasconde un inizio non segnato: falserebbe il confronto
  const before = done.slice(i + 1).filter((e) => isPlausibleLength(e.length)).slice(0, REPORT_WINDOW);
  const periods = before.map((e) => e.periodLength).filter((n): n is number => n !== null);
  // un ciclo senza niente di segnato non dice che i segnali mancavano
  const observed = before.filter((e) => Object.keys(e.signals).length || Object.keys(e.moods).length);
  const seen = Object.keys(entry.signals).length > 0 || Object.keys(entry.moods).length > 0;
  return {
    entry,
    moods: MOODS.flatMap((mood) => (entry.moods[mood] ? [{ mood, count: entry.moods[mood] }] : [])).sort((a, b) => b.count - a.count),
    signals: SIGNALS.flatMap((signal) => {
      const count = entry.signals[signal];
      if (!count) return [];
      return [{ signal, count, usual: observed.length ? observed.reduce((s, e) => s + (e.signals[signal] ?? 0), 0) / observed.length : null }];
    }),
    missing: seen && observed.length >= 2 ? SIGNALS.filter((s) => !entry.signals[s] && observed.every((e) => e.signals[s])) : [],
    previous: before.length ? { cycles: before.length, length: mean(before.map((e) => e.length)), periodLength: periods.length ? mean(periods) : null } : null,
    outside: outsideRange(entry, state.settings.hormonal),
    forecast: all[all.indexOf(entry) - 1]?.error ?? null,
    older: done[i + 1]?.start ?? null,
    newer: done[i - 1]?.start ?? null,
  };
}
