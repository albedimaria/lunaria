import { phaseForDay } from './phase';

export interface DialDay {
  /** Giorno del ciclo, da 1. */
  day: number;
  kind: 'period' | 'ovulation' | 'plain';
  when: 'past' | 'today' | 'future';
}

/**
 * I giorni del quadrante, uno per seme. In ritardo l'anello si allunga fino a oggi,
 * così oggi è sempre sul quadrante.
 */
export function dialDays(cycleDay: number, cycleLength: number, periodLength: number, hormonal = false): DialDay[] {
  const total = Math.max(cycleLength, cycleDay);
  return Array.from({ length: total }, (_, i) => {
    const day = i + 1;
    const phase = phaseForDay(day, cycleLength, periodLength, hormonal);
    return {
      day,
      kind: phase === 'mestruale' ? 'period' : phase === 'ovulazione' ? 'ovulation' : 'plain',
      when: day < cycleDay ? 'past' : day === cycleDay ? 'today' : 'future',
    };
  });
}
