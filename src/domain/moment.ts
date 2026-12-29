import { OVULATION_MARGIN, ovulationDay, PREMENSTRUAL_DAYS } from './phase';

/**
 * I momenti del ciclo, più fini delle cinque fasi: danno il testo di «Oggi, spiegato».
 * Gli ultimi tre valgono con un contraccettivo ormonale, dove le fasi naturali non ci sono.
 */
export const MOMENTS = [
  'primoGiorno',
  'secondoGiorno',
  'flussoCala',
  'ripresa',
  'crescita',
  'vigilia',
  'ovulazione',
  'dopoOvulazione',
  'luteale',
  'piccoLuteale',
  'premestruale',
  'ultimiGiorni',
  'attesa',
  'ritardo',
  'ritardoLungo',
  'ormonale',
  'ormonaleFlusso',
  'ormonaleRitardo',
] as const;

export type Moment = (typeof MOMENTS)[number];

/** Oltre questi giorni di ritardo il testo cambia. */
export const LONG_DELAY = 7;

/**
 * Il momento di un giorno del ciclo. Segue la stessa precedenza di `phaseForDay`:
 * mestruazione, ovulazione, premestruale, follicolare, luteale.
 * Il giorno dopo l'ultimo è quello in cui il ciclo è previsto: il ritardo comincia da quello seguente.
 */
export function momentForDay(day: number, cycleLength: number, periodLength: number, hormonal = false): Moment {
  if (day < 1) throw new RangeError(`giorno del ciclo non valido: ${day}`);
  const late = day - cycleLength - 1;
  if (hormonal) {
    if (day <= periodLength) return 'ormonaleFlusso';
    return late > 0 ? 'ormonaleRitardo' : 'ormonale';
  }
  if (day <= periodLength) return day === 1 ? 'primoGiorno' : day === 2 ? 'secondoGiorno' : 'flussoCala';
  if (late > LONG_DELAY) return 'ritardoLungo';
  if (late > 0) return 'ritardo';
  if (day >= cycleLength) return 'attesa';

  const ov = ovulationDay(cycleLength);
  if (Math.abs(day - ov) <= OVULATION_MARGIN) return day < ov ? 'vigilia' : day === ov ? 'ovulazione' : 'dopoOvulazione';
  if (day > cycleLength - PREMENSTRUAL_DAYS) return day <= cycleLength - PREMENSTRUAL_DAYS / 2 ? 'premestruale' : 'ultimiGiorni';
  if (day < ov) {
    // la prima metà cambia durata da un ciclo all'altro: si divide in proporzione
    const first = periodLength + 1;
    const last = ov - OVULATION_MARGIN - 1;
    return day <= (first + last) / 2 ? 'ripresa' : 'crescita';
  }
  return day <= ov + OVULATION_MARGIN + 2 ? 'luteale' : 'piccoLuteale';
}

/** Che cosa arriva dopo, in giorni da oggi. L'ovulazione è un intervallo, mai un giorno solo. */
export type Milestone = { kind: 'ovulation'; from: number; to: number } | { kind: 'period'; inDays: number };

/** La prossima tappa stimata; `null` con un contraccettivo ormonale o quando la data prevista è passata. */
export function nextMilestone(day: number, cycleLength: number, hormonal = false): Milestone | null {
  if (hormonal || day > cycleLength + 1) return null;
  const from = ovulationDay(cycleLength) - OVULATION_MARGIN - day;
  if (from > 0) return { kind: 'ovulation', from, to: from + 2 * OVULATION_MARGIN };
  return { kind: 'period', inDays: cycleLength + 1 - day };
}
