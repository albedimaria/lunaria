import { normalCdf, periodChance, predict, projectedStarts, type Prediction } from './cycle';
import { addDays, compareDates, daysInMonth, diffDays, makeDate, type ISODate } from './date';
import { cycleDay, phaseForDay } from './phase';
import { seedLevel } from './thermometer';
import { dayState } from './today';
import type { AppState, Band, Phase } from './types';

/** Oltre questi giorni l'errore accumulato rende la previsione inutile. */
export const PLAN_HORIZON = 180;
export type Confidence = 'high' | 'medium' | 'low';
const HIGH = 0.7;
const MEDIUM = 0.45;

export interface Forecast {
  date: ISODate;
  phase: Phase;
  band: Band;
  value: number;
  /** Seme pieno del termometro, 0..SEED_COUNT-1. */
  seed: number;
  /** Probabilità (0-1) che sia un giorno di mestruazione. */
  periodChance: number;
  /** Probabilità (0-1) che la fase indicata sia quella giusta. */
  phaseChance: number;
  confidence: Confidence;
}

/**
 * Probabilità della fase prevista, spostando gli inizi futuri di quanto possono sbagliare.
 * Nel ciclo in corso l'inizio è certo e varia la durata; nei cicli previsti varia l'inizio,
 * con uno scarto che cresce a ogni ciclo.
 */
function phaseProbability(p: Prediction, today: ISODate, date: ISODate, periodLength: number, phase: Phase, hormonal: boolean): number {
  const starts = projectedStarts(p, today, 12);
  const k = starts.filter((s) => compareDates(s, date) <= 0).length;
  const start = k === 0 ? (p.lastStart as ISODate) : starts[k - 1];
  const day = cycleDay(start, date);
  const sd = Math.max(0.6, p.spread * Math.sqrt(Math.max(1, k)));
  const reach = Math.ceil(3 * sd);
  let right = 0;
  let total = 0;
  for (let shift = -reach; shift <= reach; shift++) {
    const length = k === 0 ? p.cycleLength + shift : p.cycleLength;
    if (length < 15) continue;
    // nel ciclo in corso oggi non è ancora ricominciato: le durate già superate non sono possibili
    if (k === 0 && compareDates(addDays(start, length), today) <= 0) continue;
    const w = normalCdf((shift + 0.5) / sd) - normalCdf((shift - 0.5) / sd);
    let d = k === 0 ? day : day - shift;
    let period = periodLength;
    if (d < 1) d += length;
    else if (d > length) {
      d -= length;
      period = p.periodLength;
    }
    total += w;
    if (phaseForDay(Math.max(1, d), length, period, hormonal) === phase) right += w;
  }
  return total > 0 ? right / total : 0;
}

/** La previsione per un giorno futuro; null per il passato, senza cicli o troppo lontano. */
export function forecast(state: AppState, date: ISODate, today: ISODate, prediction: Prediction = predict(state.cycles, today)): Forecast | null {
  const ahead = diffDays(today, date);
  if (ahead <= 0 || ahead > PLAN_HORIZON) return null;
  const s = dayState(state, date, today, prediction);
  if (!s) return null;
  const chance = phaseProbability(prediction, today, date, s.periodLength, s.phase, state.settings.hormonal);
  return {
    date,
    phase: s.phase,
    band: s.reading.band,
    value: s.reading.value,
    seed: seedLevel(s.reading.value),
    // la mestruazione in corso è già iniziata: non è una previsione
    periodChance: s.phase === 'mestruale' && !s.projected ? 1 : periodChance(prediction, today, date),
    phaseChance: chance,
    confidence: chance >= HIGH ? 'high' : chance >= MEDIUM ? 'medium' : 'low',
  };
}

export interface DayRange {
  from: ISODate;
  to: ISODate;
}

/** Sotto questo valore del termometro un giorno non è da consigliare per un programma. */
const MIN_GOOD = 2.5;
/** Quanto un giorno può valere meno del migliore e restare consigliato. */
const TOLERANCE = 0.75;

/**
 * I giorni del mese più adatti a un'uscita o a un viaggio: termometro alto e ciclo improbabile.
 * Al massimo due periodi, in ordine di data. Vuoto se nessun giorno spicca.
 */
export function bestDays(state: AppState, year: number, month1: number, today: ISODate): DayRange[] {
  const prediction = predict(state.cycles, today);
  const scored: { date: ISODate; score: number }[] = [];
  for (let d = 1; d <= daysInMonth(year, month1); d++) {
    const f = forecast(state, makeDate(year, month1, d), today, prediction);
    if (f) scored.push({ date: f.date, score: f.value * (1 - f.periodChance) });
  }
  const max = Math.max(0, ...scored.map((s) => s.score));
  if (max < MIN_GOOD) return [];
  const runs: (DayRange & { best: number })[] = [];
  for (const s of scored) {
    if (s.score < Math.max(MIN_GOOD, max - TOLERANCE)) continue;
    const last = runs[runs.length - 1];
    if (last && addDays(last.to, 1) === s.date) {
      last.to = s.date;
      last.best = Math.max(last.best, s.score);
    } else runs.push({ from: s.date, to: s.date, best: s.score });
  }
  return runs
    .sort((a, b) => b.best - a.best)
    .slice(0, 2)
    .sort((a, b) => compareDates(a.from, b.from))
    .map(({ from, to }) => ({ from, to }));
}
