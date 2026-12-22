import { predict, sortCycles } from './cycle';
import { diffDays, type ISODate } from './date';
import type { Cycle } from './types';

/** Durate fuori da questo intervallo sono quasi sempre un inizio dimenticato: non dicono niente sulla previsione. */
const MIN_PLAUSIBLE = 15;
const MAX_PLAUSIBLE = 60;
/** Previsioni verificate necessarie prima di mostrare l'errore medio. */
export const MIN_CHECKED = 3;
/** Quante previsioni recenti entrano nell'errore medio. */
const RECENT = 8;

export interface PredictionError {
  start: ISODate;
  /** Giorni tra l'inizio previsto e quello vero: positivo se è arrivato dopo. */
  error: number;
}

/**
 * Per ogni ciclo dopo il primo, di quanto sbagliava la previsione. Si rifà il calcolo
 * con i soli cicli precedenti, quindi vale anche per quelli segnati a posteriori.
 */
export function predictionErrors(cycles: readonly Cycle[]): PredictionError[] {
  const sorted = sortCycles(cycles);
  const out: PredictionError[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1].start;
    const length = diffDays(prev, sorted[i].start);
    if (length < MIN_PLAUSIBLE || length > MAX_PLAUSIBLE) continue;
    const expected = predict(sorted.slice(0, i), prev).nextStart;
    if (expected) out.push({ start: sorted[i].start, error: diffDays(expected, sorted[i].start) });
  }
  return out;
}

/** Errore medio, in giorni, delle ultime previsioni; null se sono poche. */
export function averageError(cycles: readonly Cycle[]): number | null {
  const last = predictionErrors(cycles).slice(-RECENT);
  if (last.length < MIN_CHECKED) return null;
  return Math.round(last.reduce((s, e) => s + Math.abs(e.error), 0) / last.length);
}
