import { addDays, compareDates, diffDays, weekdayMon0, type ISODate } from './date';
import { ovulationDay, phaseForDay } from './phase';
import { DEFAULT_PERIOD_LENGTH, sortCycles } from './cycle';
import type { Band, Cycle, DayLog, Mood, Signal } from './types';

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

/** Base con un contraccettivo ormonale: al centro, perché le fasi non dicono niente. */
export const HORMONAL_BASE = 2;

/** Valore di base per fase, in [0, 4]. */
export function baseValue(day: number, cycleLength: number, periodLength: number, hormonal = false): number {
  if (hormonal) return HORMONAL_BASE;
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
  /** La lettura viene dal modello personale (3 o più cicli completi). */
  personal?: boolean;
  /** Segnali osservati quel giorno che hanno spostato la lettura verso 🧸. */
  signals?: number;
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

/* ---------- Termometro personale ---------- */

/** Cicli completi necessari prima che lo storico pesi più della fase. */
export const PERSONAL_AFTER = 3;
/** Peso massimo dello storico nel modello personale. */
export const MAX_PERSONAL = 0.85;
/** Peso aggiunto da ogni umore (pesato dalla vicinanza) nel modello personale. */
const PERSONAL_WEIGHT_PER_SAMPLE = 0.25;
/** Larghezza del nucleo gaussiano sui giorni del ciclo, e distanza massima considerata. */
const KERNEL_SD = 1.2;
const KERNEL_REACH = 3;
/** Pseudo-osservazioni che tirano a zero l'effetto del giorno della settimana. */
const WEEKDAY_SHRINK = 4;
/** Effetto massimo del giorno della settimana, in fasce. */
const MAX_WEEKDAY = 1;

/**
 * Posizione di un giorno nel ciclo: fino all'ovulazione si conta dall'inizio,
 * dopo si conta all'indietro dal ciclo successivo. Così cicli di durata diversa
 * si allineano sia sulla mestruazione sia sui giorni premestruali.
 */
export interface CyclePosition {
  anchor: 'start' | 'end';
  pos: number;
}

export function cyclePosition(day: number, cycleLength: number): CyclePosition {
  if (day <= ovulationDay(cycleLength)) return { anchor: 'start', pos: day };
  return { anchor: 'end', pos: Math.max(1, cycleLength - day + 1) };
}

export interface MoodPoint extends CyclePosition {
  date: ISODate;
  weekday: number;
  value: number;
  /** Valore di base per fase quel giorno: serve a misurare lo scarto. */
  base: number;
}

/** Umori registrati nei cicli completi iniziati prima di `before`, con la loro posizione nel ciclo. */
export function moodHistory(cycles: readonly Cycle[], days: readonly DayLog[], before: ISODate): MoodPoint[] {
  const moods = new Map<ISODate, Mood>();
  for (const d of days) if (d.mood) moods.set(d.date, d.mood);
  const sorted = sortCycles(cycles);
  const out: MoodPoint[] = [];
  for (let i = 0; i + 1 < sorted.length; i++) {
    const c = sorted[i];
    const next = sorted[i + 1].start;
    if (compareDates(next, before) > 0) break;
    const length = diffDays(c.start, next);
    if (length < 15 || length > 60) continue;
    const periodLength = c.end ? Math.min(12, diffDays(c.start, c.end) + 1) : DEFAULT_PERIOD_LENGTH;
    for (let day = 1; day <= length; day++) {
      const date = addDays(c.start, day - 1);
      const m = moods.get(date);
      if (!m) continue;
      out.push({
        ...cyclePosition(day, length),
        date,
        weekday: weekdayMon0(date),
        value: MOOD_VALUE[m],
        base: baseValue(day, length, periodLength),
      });
    }
  }
  return out;
}

/** Cicli completi (con un inizio successivo) iniziati prima di `before`. */
export function completedCycles(cycles: readonly Cycle[], before: ISODate): number {
  const sorted = sortCycles(cycles);
  let n = 0;
  for (let i = 0; i + 1 < sorted.length; i++) {
    if (compareDates(sorted[i + 1].start, before) > 0) break;
    const length = diffDays(sorted[i].start, sorted[i + 1].start);
    if (length >= 15 && length <= 60) n++;
  }
  return n;
}

function kernelMean(points: readonly MoodPoint[], target: CyclePosition): { mean: number; weight: number; samples: number } {
  let weight = 0;
  let sum = 0;
  let samples = 0;
  for (const p of points) {
    if (p.anchor !== target.anchor) continue;
    const dist = Math.abs(p.pos - target.pos);
    if (dist > KERNEL_REACH) continue;
    const w = Math.exp(-(dist * dist) / (2 * KERNEL_SD * KERNEL_SD));
    weight += w;
    sum += w * p.value;
    samples++;
  }
  return { mean: weight > 0 ? sum / weight : 0, weight, samples };
}

interface History {
  points: (MoodPoint & { residual: number })[];
}

/** Lo storico non cambia tra un giorno e l'altro del calendario: lo calcolo una volta per stato. */
const historyCache = new WeakMap<readonly DayLog[], WeakMap<readonly Cycle[], Map<ISODate, History>>>();

function cachedHistory(cycles: readonly Cycle[], days: readonly DayLog[], before: ISODate): History {
  let byCycles = historyCache.get(days);
  if (!byCycles) historyCache.set(days, (byCycles = new WeakMap()));
  let byDate = byCycles.get(cycles);
  if (!byDate) byCycles.set(cycles, (byDate = new Map()));
  let h = byDate.get(before);
  if (!h) {
    const raw = moodHistory(cycles, days, before);
    h = { points: raw.map((p) => ({ ...p, residual: p.value - kernelMean(raw, p).mean })) };
    byDate.set(before, h);
  }
  return h;
}

export interface PersonalInput {
  cycles: readonly Cycle[];
  days: readonly DayLog[];
  /** Giorno del ciclo in corso (da 1). */
  day: number;
  currentStart: ISODate;
  date: ISODate;
  cycleLength: number;
  periodLength: number;
  hormonal?: boolean;
}

/**
 * Lettura del termometro per un giorno.
 * Con meno di PERSONAL_AFTER cicli completi: base per fase corretta dagli umori dello stesso giorno.
 * Dopo: media degli umori passati nelle posizioni vicine del ciclo (nucleo gaussiano),
 * che pesa fino a MAX_PERSONAL, più l'effetto del giorno della settimana.
 */
/**
 * Quanto ogni segnale osservato oggi sposta la lettura verso 🧸: una quota del valore.
 * Il gonfiore pesa meno degli altri. I cinque segnali aggiunti dopo non spostano la lettura:
 * nessuna fonte dice quanto (vedi SPEC.md).
 */
export const SIGNAL_PULL: Record<Signal, number> = {
  dolori: 0.35,
  testa: 0.3,
  stanchezza: 0.3,
  sonno: 0.2,
  gonfiore: 0.15,
  nausea: 0,
  schiena: 0,
  seno: 0,
  acne: 0,
  voglie: 0,
};
/** Spostamento massimo dai segnali, come quota del valore. */
export const MAX_SIGNAL_PULL = 0.6;

/** Sposta una lettura verso 🧸 in base ai segnali osservati quel giorno. */
export function applySignals(r: Reading, signals: readonly Signal[] | undefined): Reading {
  const moving = (signals ?? []).filter((s) => SIGNAL_PULL[s] > 0);
  if (!moving.length) return r;
  const pull = Math.min(MAX_SIGNAL_PULL, moving.reduce((s, x) => s + SIGNAL_PULL[x], 0));
  const value = r.value * (1 - pull);
  return { ...r, value, band: toBand(value), signals: moving.length };
}

export function personalReading(input: PersonalInput): Reading {
  const today = input.days.find((d) => d.date === input.date);
  return applySignals(personalReadingFromMoods(input), today?.signals);
}

function personalReadingFromMoods(input: PersonalInput): Reading {
  const { cycles, days, day, currentStart, date, cycleLength, periodLength, hormonal } = input;
  const base = baseValue(day, cycleLength, periodLength, hormonal);
  if (completedCycles(cycles, currentStart) < PERSONAL_AFTER) {
    return reading(base, pastMoodSamples(cycles, days, day, currentStart));
  }
  const history = cachedHistory(cycles, days, currentStart);
  const target = cyclePosition(day, cycleLength);
  const near = kernelMean(history.points, target);
  let value = base;
  if (near.weight > 0) {
    const weight = Math.min(MAX_PERSONAL, near.weight * PERSONAL_WEIGHT_PER_SAMPLE);
    value = base + weight * (near.mean - base);
  }
  // effetto del giorno della settimana: scarto dalla media dello stesso giorno del ciclo
  const weekday = weekdayMon0(date);
  let residual = 0;
  let count = 0;
  for (const p of history.points) {
    if (p.weekday !== weekday) continue;
    residual += p.residual;
    count++;
  }
  const offset = Math.max(-MAX_WEEKDAY, Math.min(MAX_WEEKDAY, residual / (count + WEEKDAY_SHRINK)));
  value = Math.min(4, Math.max(0, value + offset));
  return { base, value, band: toBand(value), samples: near.samples, personal: true };
}
