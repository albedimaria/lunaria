import { daysUntilNext, predict, type Prediction } from './cycle';
import type { ISODate } from './date';
import { pickTip } from './tips';
import { dayState, type DayState } from './today';
import type { AppState, Tip } from './types';

export interface TodaySummary {
  prediction: Prediction;
  day: DayState | null;
  tip: Tip | null;
  /** Giorni al prossimo ciclo, negativi se in ritardo. */
  daysToNext: number | null;
}

/** Tutto ciò che serve a Oggi e al widget. */
export function summarize(state: AppState, today: ISODate, tips: readonly Tip[]): TodaySummary {
  const prediction = predict(state.cycles, today);
  const day = dayState(state, today, today, prediction);
  const tip = day
    ? pickTip({
        tips,
        band: day.reading.band,
        phase: day.phase,
        date: today,
        // i voti di oggi non cambiano il consiglio già mostrato
        votes: state.votes.filter((v) => v.date < today),
      })
    : null;
  return { prediction, day, tip, daysToNext: daysUntilNext(prediction, today) };
}

/** «giorno 13, il prossimo ciclo tra 15 giorni» */
export function metaLine(s: TodaySummary): string {
  if (!s.day || s.daysToNext === null) return '';
  const day = `giorno ${s.day.cycleDay}`;
  const n = s.daysToNext;
  const about = s.prediction.uncertainty > 0 ? 'circa ' : '';
  if (n > 1) return `${day}, il prossimo ciclo tra ${about}${n} giorni`;
  if (n === 1) return `${day}, il prossimo ciclo previsto domani`;
  if (n === 0) return `${day}, il prossimo ciclo previsto oggi`;
  return `${day}, ciclo in ritardo di ${-n} ${-n === 1 ? 'giorno' : 'giorni'}`;
}
