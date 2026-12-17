import {
  averageCycleLength,
  cycleLengths,
  daysUntilNext,
  DEFAULT_CYCLE_LENGTH,
  DEFAULT_PERIOD_LENGTH,
  predict,
  projectedStarts,
} from './cycle';
import { addDays } from './date';
import type { Cycle } from './types';

const c = (start: string, end: string | null = null): Cycle => ({ start, end });

/** Cicli consecutivi con le durate date, a partire da `from`. */
function history(from: string, lengths: number[]): Cycle[] {
  const out = [c(from)];
  let d = from;
  for (const len of lengths) {
    d = addDays(d, len);
    out.push(c(d));
  }
  return out;
}

describe('previsione', () => {
  test('nessuno storico: niente previsione, default 28 e 5', () => {
    const p = predict([], '2026-12-17');
    expect(p.lastStart).toBeNull();
    expect(p.nextStart).toBeNull();
    expect(p.cycleLength).toBe(DEFAULT_CYCLE_LENGTH);
    expect(p.periodLength).toBe(DEFAULT_PERIOD_LENGTH);
    expect(p.lateDays).toBe(0);
  });

  test('un ciclo: default 28 giorni, ±2 di incertezza', () => {
    const p = predict([c('2026-12-05')], '2026-12-17');
    expect(p.cycleLength).toBe(28);
    expect(p.nextStart).toBe('2027-01-02');
    expect(p.ovulation).toBe('2026-12-19');
    expect(p.fertileStart).toBe('2026-12-14');
    expect(p.fertileEnd).toBe('2026-12-20');
    expect(p.uncertainty).toBe(2);
    expect(daysUntilNext(p, '2026-12-17')).toBe(16);
  });

  test('sei cicli regolari da 30: media 30, nessuna incertezza', () => {
    const cycles = history('2026-06-01', [30, 30, 30, 30, 30]);
    expect(cycles).toHaveLength(6);
    const today = addDays(cycles[5].start, 3);
    const p = predict(cycles, today);
    expect(p.cycleLength).toBe(30);
    expect(p.nextStart).toBe(addDays(cycles[5].start, 30));
    expect(p.uncertainty).toBe(0);
  });

  test('usa solo gli ultimi 6 cicli', () => {
    const cycles = history('2025-01-01', [40, 40, 40, 26, 26, 26, 26, 26, 26]);
    expect(averageCycleLength(cycles)).toBe(26);
  });

  test('cicli irregolari: media arrotondata', () => {
    const cycles = history('2026-03-01', [25, 33, 27, 31, 29, 24]);
    // ultimi 6: 25 33 27 31 29 24 → 169 / 6 = 28.17
    expect(averageCycleLength(cycles)).toBe(28);
  });

  test('scarta durate implausibili (inizio dimenticato)', () => {
    const cycles = history('2026-01-01', [28, 58 + 30, 28]);
    expect(cycleLengths(cycles)).toEqual([28, 28]);
  });

  test('due cicli: ancora ±2, tre cicli: certezza', () => {
    expect(predict(history('2026-10-01', [29]), '2026-11-05').uncertainty).toBe(2);
    expect(predict(history('2026-09-01', [29, 29]), '2026-11-05').uncertainty).toBe(0);
  });

  test('durata della mestruazione dalla fine registrata', () => {
    const p = predict([c('2026-10-01', '2026-10-04'), c('2026-10-29', '2026-11-01')], '2026-11-10');
    expect(p.periodLength).toBe(4);
  });

  test('ritardo: conta i giorni oltre la previsione', () => {
    const p = predict([c('2026-11-01')], '2026-12-03');
    expect(p.nextStart).toBe('2026-11-29');
    expect(p.lateDays).toBe(4);
    expect(daysUntilNext(p, '2026-12-03')).toBe(-4);
    // in ritardo il ciclo previsto slitta a oggi
    expect(projectedStarts(p, '2026-12-03', 2)).toEqual(['2026-12-03', '2026-12-31']);
  });

  test('il giorno previsto non è ancora ritardo', () => {
    expect(predict([c('2026-11-01')], '2026-11-29').lateDays).toBe(0);
  });

  test('ignora cicli segnati nel futuro', () => {
    const p = predict([c('2026-11-01'), c('2027-01-01')], '2026-11-10');
    expect(p.lastStart).toBe('2026-11-01');
  });
});
