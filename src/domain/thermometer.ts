import { addDays, compareDates, type ISODate } from './date';
import { ovulationDay, phaseForDay } from './phase';
import { sortCycles } from './cycle';
import type { Band, Cycle, DayLog, Mood } from './types';

/** Dove si colloca ogni umore sul termometro (0 = 🧸, 4 = 🔥). */
export const MOOD_VALUE: Record<Mood, number> = {
  stanca: 0,
  giu: 0,
  nervosa: 1,
  serena: 2,
  affettuosa: 3,
  piccante: 4,
};

/** Peso massimo della correzione dagli umori passati. */
export const MAX_CORRECTION = 0.6;
/** Peso aggiunto da ogni umore registrato, fino al massimo. */
const WEIGHT_PER_SAMPLE = 0.15;
/** Giorni vicini considerati "lo stesso giorno del ciclo". */
const SAMPLE_WINDOW = 1;

/** Valore di base per fase, in [0, 4]. */
export function baseValue(day: number, cycleLength: number, periodLength: number): number {
  const phase = phaseForDay(day, cycleLength, periodLength);
  switch (phase) {
    case 'mestruale':
    case 'premestruale':
      return 0;
    case 'ovulazione':
      return 4;
    case 'luteale':
      return 2;
    case 'follicolare': {
      const from = periodLength + 1;
      const to = ovulationDay(cycleLength) - 3;
      if (to <= from) return 2;
      const t = Math.min(1, Math.max(0, (day - from) / (to - from)));
      return 1 + 2 * t;
    }
  }
}

/**
 * Umori registrati nei cicli passati nello stesso giorno del ciclo (± 1 giorno).
 * Conta solo i cicli conclusi, iniziati prima di `currentStart`.
 */
export function pastMoodSamples(
  cycles: readonly Cycle[],
  days: readonly DayLog[],
  day: number,
  currentStart: ISODate,
): number[] {
  const moods = new Map<ISODate, Mood>();
  for (const d of days) if (d.mood) moods.set(d.date, d.mood);
  const sorted = sortCycles(cycles);
  const samples: number[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const c = sorted[i];
    if (compareDates(c.start, currentStart) >= 0) break;
    const nextStart = sorted[i + 1]?.start ?? currentStart;
    for (let off = -SAMPLE_WINDOW; off <= SAMPLE_WINDOW; off++) {
      const dayInCycle = day + off;
      if (dayInCycle < 1) continue;
      const date = addDays(c.start, dayInCycle - 1);
      if (compareDates(date, nextStart) >= 0) continue;
      const m = moods.get(date);
      if (m) samples.push(MOOD_VALUE[m]);
    }
  }
  return samples;
}

export interface Reading {
  base: number;
  value: number;
  band: Band;
  samples: number;
}

/** Quanti semi mostra il termometro. */
export const SEED_COUNT = 7;

/** Indice dell'ultimo seme pieno (0..SEED_COUNT-1) per una lettura da 0 a 4. */
export function seedLevel(value: number): number {
  return Math.min(SEED_COUNT - 1, Math.max(0, Math.round((value * (SEED_COUNT - 1)) / 4)));
}

export function toBand(value: number): Band {
  return Math.min(4, Math.max(0, Math.round(value))) as Band;
}

/** Base per fase, spostata verso la media degli umori passati nello stesso giorno. */
export function reading(base: number, samples: readonly number[]): Reading {
  if (samples.length === 0) return { base, value: base, band: toBand(base), samples: 0 };
  const avg = samples.reduce((s, x) => s + x, 0) / samples.length;
  const w = Math.min(MAX_CORRECTION, samples.length * WEIGHT_PER_SAMPLE);
  const value = base + w * (avg - base);
  return { base, value, band: toBand(value), samples: samples.length };
}
