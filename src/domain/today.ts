import { compareDates, diffDays, type ISODate } from './date';
import { cycleContaining, predict, projectedStarts, type Prediction } from './cycle';
import { cycleDay, phaseForDay } from './phase';
import { personalReading, type Reading } from './thermometer';
import type { AppState, Phase, Settings } from './types';

export interface DayState {
  date: ISODate;
  cycleStart: ISODate;
  cycleDay: number;
  phase: Phase;
  /** Giorni di mestruazione del ciclo di quel giorno: registrati o stimati. */
  periodLength: number;
  reading: Reading;
  /** Il giorno è oltre `today` e cade in un ciclo previsto. */
  projected: boolean;
}

/**
 * Stato di un giorno qualsiasi. I giorni fino a `today` usano i cicli registrati,
 * quelli dopo i cicli previsti. Null se il giorno precede ogni dato.
 */
export function dayState(
  state: Pick<AppState, 'cycles' | 'days'> & { settings?: Pick<Settings, 'hormonal'> },
  date: ISODate,
  today: ISODate,
  prediction: Prediction = predict(state.cycles, today),
): DayState | null {
  if (!prediction.lastStart) return null;
  let start: ISODate | null = null;
  let periodLength = prediction.periodLength;
  let projected = false;
  if (compareDates(date, today) <= 0) {
    const c = cycleContaining(state.cycles, date);
    if (!c) return null;
    start = c.start;
    if (c.end) periodLength = diffDays(c.start, c.end) + 1;
  } else {
    start = prediction.lastStart;
    const current = cycleContaining(state.cycles, today);
    if (current?.end) periodLength = diffDays(current.start, current.end) + 1;
    for (const s of projectedStarts(prediction, today, 12)) {
      if (compareDates(s, date) <= 0) {
        start = s;
        projected = true;
        periodLength = prediction.periodLength;
      } else break;
    }
  }
  const day = cycleDay(start, date);
  const hormonal = state.settings?.hormonal ?? false;
  const phase = phaseForDay(day, prediction.cycleLength, periodLength, hormonal);
  const r = personalReading({
    cycles: state.cycles,
    days: state.days,
    day,
    currentStart: start,
    date,
    cycleLength: prediction.cycleLength,
    periodLength,
    hormonal,
  });
  return {
    date,
    cycleStart: start,
    cycleDay: day,
    phase,
    periodLength,
    reading: r,
    projected,
  };
}
