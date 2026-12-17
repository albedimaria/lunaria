import { addDays, compareDates, daysInMonth, diffDays, makeDate, monthOf, type ISODate } from './date';
import type { ImportantDate } from './types';

/** Quanti giorni prima arriva il promemoria di una data importante. */
export const DATE_NOTICE_DAYS = 3;

/** La prossima volta (da oggi compreso) di una data `MM-DD`. Il 29 febbraio vale il 28 negli anni non bisestili. */
export function nextOccurrence(monthDay: string, today: ISODate): ISODate {
  const [m, d] = monthDay.split('-').map(Number);
  const inYear = (y: number) => makeDate(y, m, Math.min(d, daysInMonth(y, m)));
  const { year } = monthOf(today);
  const thisYear = inYear(year);
  return compareDates(thisYear, today) >= 0 ? thisYear : inYear(year + 1);
}

export interface UpcomingDate {
  label: string;
  date: ISODate;
  /** Giorni che mancano; 0 = oggi. */
  inDays: number;
}

/** Le date importanti dalla più vicina. */
export function upcomingDates(dates: readonly ImportantDate[], today: ISODate): UpcomingDate[] {
  return dates
    .map((d) => {
      const date = nextOccurrence(d.date, today);
      return { label: d.label, date, inDays: diffDays(today, date) };
    })
    .sort((a, b) => a.inDays - b.inDays || a.label.localeCompare(b.label));
}

/** Giorni in cui avvisare, tra `today` e `last`, con le etichette di quel giorno unite da «e». */
export function dateNotices(dates: readonly ImportantDate[], today: ISODate, last: ISODate): { on: ISODate; labels: string }[] {
  const byDay = new Map<ISODate, string[]>();
  for (const d of dates) {
    // si cerca dal giorno d'avviso in poi: se è già passato vale la volta dopo
    const on = addDays(nextOccurrence(d.date, addDays(today, DATE_NOTICE_DAYS)), -DATE_NOTICE_DAYS);
    if (compareDates(on, last) <= 0) byDay.set(on, [...(byDay.get(on) ?? []), d.label]);
  }
  return [...byDay].map(([on, labels]) => ({ on, labels: labels.join(' e ') }));
}
