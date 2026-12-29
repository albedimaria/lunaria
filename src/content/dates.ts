import { monthOf, type ISODate } from '../domain/date';

interface DateWords {
  /** Da domenica a sabato. */
  weekdays: string[];
  months: string[];
  monthsShort: string[];
  /** Iniziali da lunedì a domenica, per la griglia del calendario. */
  weekdayInitials: string[];
  /** «17 dicembre» */
  dayMonth: (day: number, month: string) => string;
  /** «17 dicembre 2025», a partire da «17 dicembre». */
  withYear: (dayMonth: string, year: number) => string;
  /** Data breve con l'anno, per i backup e la versione. */
  numeric: (day: number, month1: number, year: number) => string;
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Le date nel formato di una lingua. Hermes ha `Intl`, ma qui il risultato non dipende dal telefono. */
export function makeDates(w: DateWords) {
  const day = (iso: ISODate) => Number(iso.slice(8, 10));
  const weekday = (iso: ISODate) => new Date(`${iso}T00:00:00Z`).getUTCDay();
  const dayMonth = (iso: ISODate) => w.dayMonth(day(iso), w.months[monthOf(iso).month - 1]);
  return {
    weekdayInitials: w.weekdayInitials,
    /** «mercoledì 17 dicembre» */
    longDate: (iso: ISODate) => `${w.weekdays[weekday(iso)]} ${dayMonth(iso)}`,
    /** «17 dicembre» */
    dayMonth,
    /** «17 dicembre 2025» */
    dayMonthYear: (iso: ISODate) => w.withYear(dayMonth(iso), monthOf(iso).year),
    /** «17 dic» */
    dayMonthShort: (iso: ISODate) => `${day(iso)} ${w.monthsShort[monthOf(iso).month - 1]}`,
    /** «17/12/2025» */
    numericDate: (iso: ISODate) => w.numeric(day(iso), monthOf(iso).month, monthOf(iso).year),
    /** «Mercoledì» */
    weekdayName: (iso: ISODate) => capitalize(w.weekdays[weekday(iso)]),
    /** «Mercoledì 17» */
    sheetDate: (iso: ISODate) => `${capitalize(w.weekdays[weekday(iso)])} ${day(iso)}`,
    /** «Dicembre» */
    monthName: (month1: number) => capitalize(w.months[month1 - 1]),
    /** «dic» */
    monthShort: (month1: number) => w.monthsShort[month1 - 1],
    /** «11–15 dicembre», o «30 novembre – 4 dicembre» a cavallo di due mesi. */
    dateRange: (from: ISODate, to: ISODate) =>
      from.slice(0, 7) === to.slice(0, 7) ? `${day(from)}–${dayMonth(to)}` : `${dayMonth(from)} – ${dayMonth(to)}`,
  };
}

/** Un numero con al massimo un decimale: «2», «1,5». */
export function decimal(n: number, separator: string): string {
  return String(Math.round(n * 10) / 10).replace('.', separator);
}
