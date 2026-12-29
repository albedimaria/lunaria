import { addDays, compareDates, diffDays, type ISODate } from './date';
import type { Cycle } from './types';

export const DEFAULT_CYCLE_LENGTH = 28;
export const DEFAULT_PERIOD_LENGTH = 5;
/** Quanti cicli recenti entrano nella media. */
export const HISTORY_WINDOW = 8;
/** Peso di un ciclo rispetto al successivo: i più recenti contano di più. */
export const RECENCY_DECAY = 0.75;
/** Scarto tipico (giorni) prima di avere dati: vale come un ciclo osservato. */
export const PRIOR_SPREAD = 2;
const PRIOR_WEIGHT = 1;
/** Scarto minimo usato per le probabilità, anche con cicli identici. */
const MIN_SPREAD = 0.6;
export const LUTEAL_LENGTH = 14;
/** Durate fuori da questo intervallo sono quasi sempre un inizio dimenticato. */
const MIN_PLAUSIBLE = 15;
const MAX_PLAUSIBLE = 60;

export interface Prediction {
  /** Inizio dell'ultimo ciclo registrato; null senza storico. */
  lastStart: ISODate | null;
  cycleLength: number;
  periodLength: number;
  /** Inizio previsto del prossimo ciclo. */
  nextStart: ISODate | null;
  /** Giorni di incertezza (±) sulla previsione: lo scarto tipico arrotondato. */
  uncertainty: number;
  /** Scarto tipico stimato delle durate, in giorni. */
  spread: number;
  ovulation: ISODate | null;
  fertileStart: ISODate | null;
  fertileEnd: ISODate | null;
  /** Giorni di ritardo rispetto a `nextStart` (0 se non in ritardo). */
  lateDays: number;
}

export function sortCycles(cycles: readonly Cycle[]): Cycle[] {
  return [...cycles].sort((a, b) => compareDates(a.start, b.start));
}

/** Una durata fuori da questi limiti è quasi sempre un inizio non segnato. */
export function isPlausibleLength(days: number): boolean {
  return days >= MIN_PLAUSIBLE && days <= MAX_PLAUSIBLE;
}

/** Durate dei cicli completi (da un inizio al successivo), dalla più vecchia. */
export function cycleLengths(cycles: readonly Cycle[]): number[] {
  const sorted = sortCycles(cycles);
  const out: number[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const len = diffDays(sorted[i - 1].start, sorted[i].start);
    if (isPlausibleLength(len)) out.push(len);
  }
  return out;
}

function mean(xs: number[]): number {
  return xs.reduce((s, x) => s + x, 0) / xs.length;
}

/** Pesi dei cicli recenti, dal più vecchio: l'ultimo vale 1, il precedente RECENCY_DECAY, e così via. */
function recencyWeights(n: number): number[] {
  return Array.from({ length: n }, (_, i) => RECENCY_DECAY ** (n - 1 - i));
}

function weightedMean(xs: readonly number[], ws: readonly number[]): number {
  const tw = ws.reduce((s, w) => s + w, 0);
  return xs.reduce((s, x, i) => s + x * ws[i], 0) / tw;
}

/** Durata media pesata sui cicli recenti. */
export function averageCycleLength(cycles: readonly Cycle[]): number {
  const lens = cycleLengths(cycles).slice(-HISTORY_WINDOW);
  return lens.length ? Math.round(weightedMean(lens, recencyWeights(lens.length))) : DEFAULT_CYCLE_LENGTH;
}

/**
 * Scarto tipico delle durate (deviazione standard pesata), avvicinato a PRIOR_SPREAD
 * quando i cicli sono pochi: con un solo ciclo vale circa PRIOR_SPREAD.
 */
export function cycleSpread(cycles: readonly Cycle[]): number {
  const lens = cycleLengths(cycles).slice(-HISTORY_WINDOW);
  if (lens.length === 0) return PRIOR_SPREAD;
  const ws = recencyWeights(lens.length);
  const m = weightedMean(lens, ws);
  const tw = ws.reduce((s, w) => s + w, 0);
  const variance = lens.reduce((s, x, i) => s + ws[i] * (x - m) ** 2, 0) / tw;
  // un ciclo osservato in più conta come peso 1: con n cicli il prior pesa 1 / (n + 1)
  const n = lens.length;
  return Math.sqrt((PRIOR_WEIGHT * PRIOR_SPREAD ** 2 + n * variance) / (PRIOR_WEIGHT + n));
}

export function averagePeriodLength(cycles: readonly Cycle[]): number {
  const lens = sortCycles(cycles)
    .filter((c) => c.end)
    .map((c) => diffDays(c.start, c.end as ISODate) + 1)
    .filter((n) => n >= 1 && n <= 12)
    .slice(-HISTORY_WINDOW);
  return lens.length ? Math.round(mean(lens)) : DEFAULT_PERIOD_LENGTH;
}

export function predict(cycles: readonly Cycle[], today: ISODate): Prediction {
  const sorted = sortCycles(cycles).filter((c) => compareDates(c.start, today) <= 0);
  const cycleLength = averageCycleLength(sorted);
  const periodLength = averagePeriodLength(sorted);
  const spread = cycleSpread(sorted);
  const uncertainty = Math.round(spread);
  const last = sorted[sorted.length - 1];
  if (!last) {
    return {
      lastStart: null,
      cycleLength,
      periodLength,
      nextStart: null,
      uncertainty,
      spread,
      ovulation: null,
      fertileStart: null,
      fertileEnd: null,
      lateDays: 0,
    };
  }
  const nextStart = addDays(last.start, cycleLength);
  const ovulation = addDays(nextStart, -LUTEAL_LENGTH);
  return {
    lastStart: last.start,
    cycleLength,
    periodLength,
    nextStart,
    uncertainty,
    spread,
    ovulation,
    fertileStart: addDays(ovulation, -5),
    fertileEnd: addDays(ovulation, 1),
    lateDays: Math.max(0, diffDays(nextStart, today)),
  };
}

/** Giorni che mancano al prossimo ciclo (negativo se in ritardo). */
export function daysUntilNext(p: Prediction, today: ISODate): number | null {
  return p.nextStart ? diffDays(today, p.nextStart) : null;
}

/**
 * Inizi dei cicli futuri previsti, a partire da `nextStart`.
 * In ritardo, il primo inizio previsto slitta a oggi.
 */
export function projectedStarts(p: Prediction, today: ISODate, count: number): ISODate[] {
  if (!p.nextStart) return [];
  let start = p.lateDays > 0 ? today : p.nextStart;
  const out: ISODate[] = [];
  for (let i = 0; i < count; i++) {
    out.push(start);
    start = addDays(start, p.cycleLength);
  }
  return out;
}

/** Il ciclo che contiene `date` (l'ultimo iniziato entro quella data). */
export function cycleContaining(cycles: readonly Cycle[], date: ISODate): Cycle | null {
  const sorted = sortCycles(cycles);
  let found: Cycle | null = null;
  for (const c of sorted) {
    if (compareDates(c.start, date) <= 0) found = c;
    else break;
  }
  return found;
}

/** Ultimo giorno di mestruazione di un ciclo: quello registrato o quello stimato. */
export function periodEnd(cycle: Cycle, periodLength: number): ISODate {
  return cycle.end ?? addDays(cycle.start, periodLength - 1);
}

/** Funzione di ripartizione della normale standard (Abramowitz e Stegun 7.1.26). */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2));
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}

/**
 * Probabilità che `date` (dopo oggi) sia un giorno di mestruazione di un ciclo previsto.
 * Ogni inizio previsto è una normale con scarto `spread`, che cresce con la distanza:
 * il ciclo k-esimo ha scarto spread × √(k + 1).
 */
export function periodChance(p: Prediction, today: ISODate, date: ISODate, horizon = 12): number {
  if (!p.nextStart || compareDates(date, today) <= 0) return 0;
  let chance = 0;
  const starts = projectedStarts(p, today, horizon);
  for (let k = 0; k < starts.length; k++) {
    const sd = Math.max(MIN_SPREAD, p.spread * Math.sqrt(k + 1));
    const off = diffDays(starts[k], date);
    if (off < -4 * sd - 1) break;
    // inizio tra (date - periodLength, date]: il giorno cade dentro la mestruazione
    const pk = normalCdf((off + 0.5) / sd) - normalCdf((off - p.periodLength + 0.5) / sd);
    chance = Math.max(chance, pk);
  }
  return Math.min(1, chance);
}
