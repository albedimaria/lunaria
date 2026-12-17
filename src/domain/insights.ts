import { cycleLengths, sortCycles } from './cycle';
import { compareDates, diffDays, type ISODate } from './date';
import { dayState } from './today';
import { MOODS, PHASES, type AppState, type Mood, type Phase } from './types';

/** Umori minimi in una fase prima di dire qualcosa. */
export const MIN_PHASE_MOODS = 6;
/** Cicli diversi da cui devono venire quegli umori. */
export const MIN_PHASE_CYCLES = 2;
/** Quota minima dell'umore più frequente perché sia una ricorrenza. */
export const MIN_SHARE = 0.5;
/** Durate di ciclo minime per parlare di regolarità. */
export const MIN_LENGTHS = 3;
/** Scarto tipico (giorni) sotto il quale i cicli sono regolari. */
export const REGULAR_SPREAD = 2;

export type Insight =
  | { kind: 'phaseMood'; phase: Phase; mood: Mood; share: number; count: number }
  | { kind: 'regular'; average: number; spread: number; cycles: number }
  | { kind: 'irregular'; min: number; max: number; cycles: number }
  | { kind: 'period'; average: number; cycles: number };

export interface CycleStat {
  start: ISODate;
  /** Giorni fino al ciclo successivo. */
  length: number;
  /** Giorni di mestruazione, se la fine è stata segnata. */
  periodLength: number | null;
}

/** Cicli completi, dal più vecchio, con durata plausibile. */
export function cycleStats(state: Pick<AppState, 'cycles'>, limit = 12): CycleStat[] {
  const sorted = sortCycles(state.cycles);
  const out: CycleStat[] = [];
  for (let i = 0; i + 1 < sorted.length; i++) {
    const c = sorted[i];
    const length = diffDays(c.start, sorted[i + 1].start);
    if (length < 15 || length > 60) continue;
    const periodLength = c.end ? diffDays(c.start, c.end) + 1 : null;
    out.push({ start: c.start, length, periodLength: periodLength && periodLength <= 12 ? periodLength : null });
  }
  return out.slice(-limit);
}

export function sampleSpread(xs: readonly number[]): number {
  if (xs.length < 2) return 0;
  const m = xs.reduce((s, x) => s + x, 0) / xs.length;
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1));
}

/** Ricorrenze nei dati. Con pochi dati restituisce un elenco vuoto. */
export function insights(state: AppState, today: ISODate): Insight[] {
  const out: Insight[] = [];

  const lens = cycleLengths(state.cycles);
  if (lens.length >= MIN_LENGTHS) {
    const spread = sampleSpread(lens);
    if (spread <= REGULAR_SPREAD) {
      const average = Math.round(lens.reduce((s, x) => s + x, 0) / lens.length);
      out.push({ kind: 'regular', average, spread, cycles: lens.length });
    } else {
      out.push({ kind: 'irregular', min: Math.min(...lens), max: Math.max(...lens), cycles: lens.length });
    }
  }

  const periods = cycleStats(state, 100)
    .map((c) => c.periodLength)
    .filter((n): n is number => n !== null);
  if (periods.length >= MIN_LENGTHS) {
    out.push({ kind: 'period', average: Math.round(periods.reduce((s, x) => s + x, 0) / periods.length), cycles: periods.length });
  }

  const byPhase = new Map<Phase, { moods: Map<Mood, number>; cycles: Set<ISODate>; count: number }>();
  for (const d of state.days) {
    if (!d.mood || compareDates(d.date, today) > 0) continue;
    const s = dayState(state, d.date, today);
    if (!s) continue;
    let g = byPhase.get(s.phase);
    if (!g) byPhase.set(s.phase, (g = { moods: new Map(), cycles: new Set(), count: 0 }));
    g.moods.set(d.mood, (g.moods.get(d.mood) ?? 0) + 1);
    g.cycles.add(s.cycleStart);
    g.count++;
  }
  for (const phase of PHASES) {
    const g = byPhase.get(phase);
    if (!g || g.count < MIN_PHASE_MOODS || g.cycles.size < MIN_PHASE_CYCLES) continue;
    let best: Mood | null = null;
    let bestN = 0;
    for (const m of MOODS) {
      const n = g.moods.get(m) ?? 0;
      if (n > bestN) {
        best = m;
        bestN = n;
      }
    }
    const share = bestN / g.count;
    if (best && share >= MIN_SHARE) out.push({ kind: 'phaseMood', phase, mood: best, share, count: g.count });
  }
  return out;
}
