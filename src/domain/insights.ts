import { cycleLengths, isPlausibleLength, sortCycles } from './cycle';
import { compareDates, diffDays, type ISODate } from './date';
import { followedEffect } from './followed';
import { dayState } from './today';
import { MOODS, PHASES, SIGNALS, type AppState, type Mood, type Phase, type Signal } from './types';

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
/** Cicli precedenti necessari per giudicare un ciclo anomalo. */
export const ANOMALY_HISTORY = 3;
/** Scarto minimo, in giorni, dalla media dei cicli precedenti. */
export const ANOMALY_MIN_DAYS = 7;
/** Scarto minimo in multipli dello scarto tipico dei cicli precedenti. */
export const ANOMALY_SPREADS = 2.5;
/** Giorni con lo stesso segnale in una fase prima di dire qualcosa. */
export const MIN_SIGNAL_DAYS = 4;

export type Insight =
  | { kind: 'phaseMood'; phase: Phase; mood: Mood; share: number; count: number }
  | { kind: 'regular'; average: number; spread: number; cycles: number }
  | { kind: 'irregular'; min: number; max: number; cycles: number }
  | { kind: 'period'; average: number; cycles: number }
  | { kind: 'anomaly'; start: ISODate; length: number; average: number; direction: 'long' | 'short' }
  | { kind: 'phaseSignal'; phase: Phase; signal: Signal; count: number; cycles: number }
  /** Buon umore il giorno dopo un consiglio seguito, e negli altri giorni. */
  | { kind: 'followed'; good: number; count: number; otherGood: number; otherCount: number };

export interface CycleStat {
  start: ISODate;
  /** Giorni fino al ciclo successivo. */
  length: number;
  /** Giorni di mestruazione, se la fine è stata segnata. */
  periodLength: number | null;
  /** Come sopra, ma senza scartare le durate oltre i 12 giorni, che falserebbero le medie. */
  loggedPeriod: number | null;
}

/** Cicli completi, dal più vecchio, con durata plausibile. */
export function cycleStats(state: Pick<AppState, 'cycles'>, limit = 12): CycleStat[] {
  const sorted = sortCycles(state.cycles);
  const out: CycleStat[] = [];
  for (let i = 0; i + 1 < sorted.length; i++) {
    const c = sorted[i];
    const length = diffDays(c.start, sorted[i + 1].start);
    if (!isPlausibleLength(length)) continue;
    const loggedPeriod = c.end ? diffDays(c.start, c.end) + 1 : null;
    out.push({ start: c.start, length, periodLength: loggedPeriod && loggedPeriod <= 12 ? loggedPeriod : null, loggedPeriod });
  }
  return out.slice(-limit);
}

export function sampleSpread(xs: readonly number[]): number {
  if (xs.length < 2) return 0;
  const m = xs.reduce((s, x) => s + x, 0) / xs.length;
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1));
}

/**
 * Per ogni ciclo completo, se la sua durata si discosta molto dai cicli precedenti.
 * Serve uno storico di ANOMALY_HISTORY cicli; lo scarto deve superare sia
 * ANOMALY_MIN_DAYS sia ANOMALY_SPREADS volte lo scarto tipico.
 */
export function cycleAnomalies(stats: readonly CycleStat[]): ('long' | 'short' | null)[] {
  return stats.map((c, i) => {
    const prev = stats.slice(Math.max(0, i - 8), i).map((p) => p.length);
    if (prev.length < ANOMALY_HISTORY) return null;
    const avg = prev.reduce((sum, x) => sum + x, 0) / prev.length;
    const limit = Math.max(ANOMALY_MIN_DAYS, ANOMALY_SPREADS * sampleSpread(prev));
    if (c.length - avg > limit) return 'long';
    if (avg - c.length > limit) return 'short';
    return null;
  });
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

  // solo l'ultimo ciclo completo: un'anomalia vecchia non serve più a niente
  const all = cycleStats(state, 100);
  const flags = cycleAnomalies(all);
  const last = all.length - 1;
  if (last >= 0 && flags[last]) {
    const prev = all.slice(Math.max(0, last - 8), last).map((p) => p.length);
    out.push({
      kind: 'anomaly',
      start: all[last].start,
      length: all[last].length,
      average: Math.round(prev.reduce((sum, x) => sum + x, 0) / prev.length),
      direction: flags[last] as 'long' | 'short',
    });
  }

  // senza ovulazione l'unica «fase» riconoscibile è la mestruazione
  const phases: readonly Phase[] = state.settings.hormonal ? ['mestruale'] : PHASES;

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
  for (const phase of phases) {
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
  
  const signalsByPhase = new Map<Phase, Map<Signal, { count: number; cycles: Set<ISODate> }>>();
  for (const d of state.days) {
    if (!d.signals?.length || compareDates(d.date, today) > 0) continue;
    const s = dayState(state, d.date, today);
    if (!s) continue;
    let g = signalsByPhase.get(s.phase);
    if (!g) signalsByPhase.set(s.phase, (g = new Map()));
    for (const sig of d.signals) {
      let e = g.get(sig);
      if (!e) g.set(sig, (e = { count: 0, cycles: new Set() }));
      e.count++;
      e.cycles.add(s.cycleStart);
    }
  }
  for (const phase of phases) {
    const g = signalsByPhase.get(phase);
    if (!g) continue;
    let best: Signal | null = null;
    let bestN = 0;
    for (const sig of SIGNALS) {
      const e = g.get(sig);
      if (e && e.count > bestN && e.cycles.size >= MIN_PHASE_CYCLES) {
        best = sig;
        bestN = e.count;
      }
    }
    if (best && bestN >= MIN_SIGNAL_DAYS) {
      out.push({ kind: 'phaseSignal', phase, signal: best, count: bestN, cycles: g.get(best)!.cycles.size });
    }
  }

  const followed = followedEffect(state, today);
  if (followed) out.push({ kind: 'followed', ...followed });
  return out;
}
