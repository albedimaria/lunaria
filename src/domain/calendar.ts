import { addDays, compareDates, daysInMonth, makeDate, weekdayMon0, type ISODate } from './date';
import { periodChance, predict } from './cycle';
import { dayState } from './today';
import type { AppState, DayLog, Mood } from './types';

export interface CalendarCell {
  date: ISODate;
  day: number;
  inMonth: boolean;
  isToday: boolean;
  /** Mestruazione registrata (fino a oggi) o prevista (da domani). */
  period: 'recorded' | 'predicted' | null;
  /** Per i giorni previsti: probabilità (0-1) che sia un giorno di ciclo, per la sfumatura. */
  chance: number;
  ovulation: boolean;
  cycleStart: boolean;
  mood: Mood | null;
  intimacy: boolean;
}

/** Sotto questa probabilità un giorno futuro non viene segnato come ciclo previsto. */
export const MIN_CHANCE = 0.15;

/** Griglia del mese, settimane da lunedì, sempre righe complete. */
export function monthGrid(state: AppState, year: number, month1: number, today: ISODate): CalendarCell[] {
  const first = makeDate(year, month1, 1);
  const lastDay = makeDate(year, month1, daysInMonth(year, month1));
  const gridStart = addDays(first, -weekdayMon0(first));
  const gridEnd = addDays(lastDay, 6 - weekdayMon0(lastDay));
  const prediction = predict(state.cycles, today);
  const logs = new Map<ISODate, DayLog>(state.days.map((d) => [d.date, d]));
  const starts = new Set(state.cycles.map((c) => c.start));
  const cells: CalendarCell[] = [];
  for (let d = gridStart; compareDates(d, gridEnd) <= 0; d = addDays(d, 1)) {
    const s = dayState(state, d, today, prediction);
    const future = compareDates(d, today) > 0;
    const log = logs.get(d);
    const isPeriod = s?.phase === 'mestruale';
    // il ciclo in corso continua nei prossimi giorni; i cicli futuri hanno una probabilità
    const ongoing = future && isPeriod && !s?.projected;
    const chance = future ? (ongoing ? 1 : periodChance(prediction, today, d)) : isPeriod ? 1 : 0;
    const period = future
      ? chance >= MIN_CHANCE
        ? 'predicted'
        : null
      : isPeriod
        ? s?.projected
          ? 'predicted'
          : 'recorded'
        : null;
    cells.push({
      date: d,
      day: Number(d.slice(8)),
      inMonth: d.slice(0, 7) === first.slice(0, 7),
      isToday: d === today,
      period,
      chance: period ? chance : 0,
      ovulation: s?.phase === 'ovulazione',
      cycleStart: starts.has(d),
      mood: log?.mood ?? null,
      intimacy: log?.intimacy ?? false,
    });
  }
  return cells;
}
