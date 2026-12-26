import { addDays, compareDates, diffDays, localISODate, type ISODate } from './date';

export type MoonPhase = 'nuova' | 'crescente' | 'piena' | 'calante';

export const MOON_PHASES: readonly MoonPhase[] = ['nuova', 'crescente', 'piena', 'calante'];

/** Quanti giorni prima della luna piena arriva la notifica. */
export const FULL_MOON_NOTICE_DAYS = 3;

const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
/** Mezzanotte UTC del 1° gennaio 1970 in giorni giuliani. */
const UNIX_EPOCH_JD = 2440587.5;
const LUNATION_DAYS = 29.530588861;

/**
 * Istante di una luna nuova (`k` intero) o piena (`k` intero più 0,5), in millisecondi Unix.
 * Meeus, «Astronomical Algorithms», cap. 49, con i termini periodici principali:
 * lo scarto dal valore esatto resta sotto i cinque minuti.
 */
export function phaseInstant(k: number): number {
  const full = Math.abs(k % 1) > 0.25;
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = (2.5534 + 29.1053567 * k - 0.0000014 * T * T) * RAD;
  const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T * T * T) * RAD;
  const F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T * T * T) * RAD;
  const O = (124.7746 - 1.56375588 * k + 0.0020672 * T * T) * RAD;
  const c = full
    ? [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209]
    : [-0.4072, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208];
  const periodic =
    c[0] * Math.sin(Mp) +
    c[1] * E * Math.sin(M) +
    c[2] * Math.sin(2 * Mp) +
    c[3] * Math.sin(2 * F) +
    c[4] * E * Math.sin(Mp - M) +
    c[5] * E * Math.sin(Mp + M) +
    c[6] * E * E * Math.sin(2 * M) -
    0.00111 * Math.sin(Mp - 2 * F) -
    0.00057 * Math.sin(Mp + 2 * F) +
    0.00056 * E * Math.sin(2 * Mp + M) -
    0.00042 * Math.sin(3 * Mp) +
    0.00042 * E * Math.sin(M + 2 * F) +
    0.00038 * E * Math.sin(M - 2 * F) -
    0.00024 * E * Math.sin(2 * Mp - M) -
    0.00017 * Math.sin(O);
  const jde = 2451550.09766 + LUNATION_DAYS * k + 0.00015437 * T * T + periodic;
  // il tempo delle effemeridi è avanti di circa 70 secondi su quello civile
  return (jde - UNIX_EPOCH_JD) * DAY_MS - 70_000;
}

/** Mezzogiorno locale del giorno: la fase di un giorno si legge lì. */
function noon(date: ISODate): number {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0).getTime();
}

/** Numero della lunazione in corso a un certo istante: l'ultima luna nuova non successiva. */
function lunationAt(ms: number): number {
  let k = Math.floor((ms / DAY_MS + UNIX_EPOCH_JD - 2451550.09766) / LUNATION_DAYS);
  while (phaseInstant(k) > ms) k--;
  while (phaseInstant(k + 1) <= ms) k++;
  return k;
}

export interface MoonDay {
  phase: MoonPhase;
  /** Parte illuminata del disco, da 0 a 1. */
  lit: number;
  /** La parte illuminata sta aumentando. */
  waxing: boolean;
  /** Il quarto della lunazione in cui cade il giorno: la luna nuova e la piena stanno a metà del loro. */
  quarter: MoonPhase;
  /** Numero progressivo della lunazione, per contare da quante lune diverse vengono i dati. */
  lunation: number;
}

const QUARTERS: readonly MoonPhase[] = ['nuova', 'crescente', 'piena', 'calante'];

/** Il giorno locale in cui cade un istante. */
const dayOf = (ms: number): ISODate => localISODate(new Date(ms));

/** La luna in un giorno. «Nuova» e «piena» valgono per il solo giorno in cui cade l'istante esatto. */
export function moonOn(date: ISODate): MoonDay {
  const at = noon(date);
  const k = lunationAt(at);
  const start = phaseInstant(k);
  const full = phaseInstant(k + 0.5);
  const end = phaseInstant(k + 1);
  // prima della piena l'angolo va da 0 a metà giro, dopo da metà giro al giro intero
  const turn = at < full ? (0.5 * (at - start)) / (full - start) : 0.5 + (0.5 * (at - full)) / (end - full);
  const lit = (1 - Math.cos(2 * Math.PI * turn)) / 2;
  const waxing = at < full;
  let phase: MoonPhase = waxing ? 'crescente' : 'calante';
  if (dayOf(full) === date) phase = 'piena';
  else if (dayOf(start) === date || dayOf(end) === date) phase = 'nuova';
  // sposta di un ottavo di giro, così ogni quarto ha al centro il suo momento
  const quarter = QUARTERS[Math.floor(((turn + 0.125) % 1) * 4)];
  // gli ultimi giorni prima della luna nuova contano con la lunazione che inizia
  return { phase, lit, waxing, quarter, lunation: turn >= 0.875 ? k + 1 : k };
}

/** Il primo giorno, da `from` compreso, con la luna piena o nuova. */
export function nextMoon(from: ISODate, kind: 'piena' | 'nuova'): ISODate {
  const offset = kind === 'piena' ? 0.5 : 0;
  for (let k = lunationAt(noon(from)) - 1; ; k++) {
    const day = dayOf(phaseInstant(k + offset));
    if (compareDates(day, from) >= 0) return day;
  }
}

/** I giorni di luna piena fra `from` e `to`, estremi compresi. */
export function fullMoonsBetween(from: ISODate, to: ISODate): ISODate[] {
  const out: ISODate[] = [];
  for (let d = nextMoon(from, 'piena'); compareDates(d, to) <= 0; d = nextMoon(addDays(d, 1), 'piena')) out.push(d);
  return out;
}

export interface MoonSummary extends MoonDay {
  /** Prossima luna piena, oggi compreso. */
  nextFull: ISODate;
  /** Prossima luna nuova, oggi compreso. */
  nextNew: ISODate;
  /** Giorni che mancano al prossimo fra luna piena e luna nuova che non sia oggi. */
  upcoming: { kind: 'piena' | 'nuova'; date: ISODate; inDays: number };
}

/** Quello che serve a Oggi e alla scheda della luna. */
export function moonSummary(today: ISODate): MoonSummary {
  const day = moonOn(today);
  const nextFull = nextMoon(today, 'piena');
  const nextNew = nextMoon(today, 'nuova');
  const tomorrow = addDays(today, 1);
  const full = nextMoon(tomorrow, 'piena');
  const dark = nextMoon(tomorrow, 'nuova');
  const kind = compareDates(full, dark) <= 0 ? 'piena' : 'nuova';
  const date = kind === 'piena' ? full : dark;
  return { ...day, nextFull, nextNew, upcoming: { kind, date, inDays: diffDays(today, date) } };
}
