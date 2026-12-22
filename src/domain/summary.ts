import { daysUntilNext, predict, type Prediction } from './cycle';
import type { ISODate } from './date';
import { pickTip, withCustomTips } from './tips';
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
        tips: withCustomTips(tips, state.notes, today),
        band: day.reading.band,
        phase: state.settings.hormonal && day.phase !== 'mestruale' ? null : day.phase,
        date: today,
        // i voti di oggi non cambiano il consiglio già mostrato
        votes: state.votes.filter((v) => v.date < today),
      })
    : null;
  return { prediction, day, tip, daysToNext: daysUntilNext(prediction, today) };
}
