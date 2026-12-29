import { diffDays, type ISODate } from './date';
import { LUTEAL_LENGTH } from './cycle';
import type { Phase } from './types';

/** Giorni di ovulazione: il giorno stimato ± questo margine. */
export const OVULATION_MARGIN = 2;
/** Ultimi giorni del ciclo considerati premestruali. */
export const PREMENSTRUAL_DAYS = 6;

/** Giorno del ciclo, contando da 1 il giorno d'inizio. */
export function cycleDay(start: ISODate, date: ISODate): number {
  return diffDays(start, date) + 1;
}

/**
 * Fase per un giorno del ciclo.
 * Ordine di precedenza: mestruazione, ovulazione, premestruale, follicolare, luteale.
 * Oltre la durata prevista (ritardo) resta premestruale.
 * Con un contraccettivo ormonale non c'è ovulazione: fuori dalla mestruazione vale sempre 'follicolare'.
 */
export function phaseForDay(day: number, cycleLength: number, periodLength: number, hormonal = false): Phase {
  if (day < 1) throw new RangeError(`giorno del ciclo non valido: ${day}`);
  if (day <= periodLength) return 'mestruale';
  if (hormonal) return 'follicolare';
  if (day > cycleLength) return 'premestruale';
  const ov = ovulationDay(cycleLength);
  if (Math.abs(day - ov) <= OVULATION_MARGIN) return 'ovulazione';
  if (day > cycleLength - PREMENSTRUAL_DAYS) return 'premestruale';
  if (day < ov) return 'follicolare';
  return 'luteale';
}

/** Giorno stimato dell'ovulazione: 14 giorni prima dell'inizio del ciclo successivo. */
export function ovulationDay(cycleLength: number): number {
  return cycleLength + 1 - LUTEAL_LENGTH;
}

/** Primo e ultimo giorno di una fase in un ciclo di quella durata; `null` se il ciclo è troppo breve per contenerla. */
export function phaseRange(phase: Phase, cycleLength: number, periodLength: number): { from: number; to: number } | null {
  let from = 0;
  let to = 0;
  for (let day = 1; day <= cycleLength; day++) {
    if (phaseForDay(day, cycleLength, periodLength) !== phase) continue;
    from ||= day;
    to = day;
  }
  return from ? { from, to } : null;
}
