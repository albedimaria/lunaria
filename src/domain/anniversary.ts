import { addDays, compareDates, daysInMonth, diffDays, makeDate, monthOf, type ISODate } from './date';
import type { Gift, ImportantDate, Notes } from './types';

/** Quanti giorni prima arriva il promemoria di una data importante. */
export const DATE_NOTICE_DAYS = 3;

/** Quanti giorni prima arriva il promemoria delle idee regalo, se ce ne sono. */
export const GIFT_NOTICE_DAYS = 14;
/** Da quanti giorni prima le idee regalo compaiono in Oggi. */
export const GIFT_WINDOW_DAYS = 21;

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

/** La prossima data importante vicina e le idee ancora da regalare; null se manca una delle due. */
export function giftReminder(notes: Pick<Notes, 'dates' | 'gifts'>, today: ISODate): { date: UpcomingDate; gifts: Gift[] } | null {
  const gifts = notes.gifts.filter((g) => !g.given);
  const date = upcomingDates(notes.dates, today)[0];
  return gifts.length && date && date.inDays <= GIFT_WINDOW_DAYS ? { date, gifts } : null;
}

/** Giorni in cui avvisare, tra `today` e `last`, con le etichette di quel giorno. */
export function dateNotices(dates: readonly ImportantDate[], today: ISODate, last: ISODate, notice = DATE_NOTICE_DAYS): { on: ISODate; labels: string[] }[] {
  const byDay = new Map<ISODate, string[]>();
  for (const d of dates) {
    // si cerca dal giorno d'avviso in poi: se è già passato vale la volta dopo
    const on = addDays(nextOccurrence(d.date, addDays(today, notice)), -notice);
    if (compareDates(on, last) <= 0) byDay.set(on, [...(byDay.get(on) ?? []), d.label]);
  }
  return [...byDay].map(([on, labels]) => ({ on, labels }));
}
