import type { Band, Mood } from '../domain/types';

export const MOOD_EMOJI: Record<Mood, string> = {
  serena: '😌',
  stanca: '😴',
  nervosa: '😤',
  giu: '😔',
  affettuosa: '🥰',
  piccante: '🔥',
};

export const MOOD_LABEL: Record<Mood, string> = {
  serena: 'serena',
  stanca: 'stanca',
  nervosa: 'nervosa',
  giu: 'giù',
  affettuosa: 'affettuosa',
  piccante: 'piccante',
};

/** Solo per l'accessibilità: a schermo il termometro è fatto di semi. */
export const BAND_LABEL: Record<Band, string> = {
  0: 'coccole',
  1: 'tenerezza',
  2: 'equilibrio',
  3: 'calore',
  4: 'piccante',
};

const WEEKDAYS = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MONTHS = [
  'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
  'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre',
];

function parts(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { y, m, d, wd };
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** «mercoledì 17 dicembre» */
export function longDate(iso: string): string {
  const { m, d, wd } = parts(iso);
  return `${WEEKDAYS[wd]} ${d} ${MONTHS[m - 1]}`;
}

/** «17 dicembre» */
export function dayMonth(iso: string): string {
  const { m, d } = parts(iso);
  return `${d} ${MONTHS[m - 1]}`;
}

/** «Mercoledì» */
export function weekdayName(iso: string): string {
  return capitalize(WEEKDAYS[parts(iso).wd]);
}

/** «17 dicembre 2025» */
export function dayMonthYear(iso: string): string {
  return `${dayMonth(iso)} ${parts(iso).y}`;
}

/** «Mercoledì 17» */
export function sheetDate(iso: string): string {
  const { d, wd } = parts(iso);
  return `${capitalize(WEEKDAYS[wd])} ${d}`;
}

export function monthName(month1: number): string {
  return capitalize(MONTHS[month1 - 1]);
}

const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));

/** «dic» */
export function monthShort(month1: number): string {
  return MONTHS_SHORT[month1 - 1];
}

export const WEEKDAY_INITIALS = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];
