import {
  averageCycleLength,
  cycleLengths,
  cycleSpread,
  daysUntilNext,
  normalCdf,
  periodChance,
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

  test('sei cicli regolari da 30: media 30, incertezza di un giorno', () => {
    const cycles = history('2026-06-01', [30, 30, 30, 30, 30]);
    expect(cycles).toHaveLength(6);
    const today = addDays(cycles[5].start, 3);
    const p = predict(cycles, today);
    expect(p.cycleLength).toBe(30);
    expect(p.nextStart).toBe(addDays(cycles[5].start, 30));
    expect(p.uncertainty).toBe(1);
    expect(p.spread).toBeLessThan(1);
  });

  test('usa solo gli ultimi 8 cicli', () => {
    const cycles = history('2025-01-01', [40, 40, 40, 26, 26, 26, 26, 26, 26, 26, 26]);
    expect(averageCycleLength(cycles)).toBe(26);
  });

  test('cicli irregolari: media pesata sui più recenti', () => {
    const cycles = history('2026-03-01', [25, 33, 27, 31, 29, 24]);
    // pesi 0.75^5 … 1: la media pesata (27.6) sta sotto quella semplice (28.2)
    expect(averageCycleLength(cycles)).toBe(28);
    expect(averageCycleLength(history('2026-01-01', [24, 24, 24, 32, 32]))).toBe(29);
  });

  test('i cicli recenti pesano di più', () => {
    expect(averageCycleLength(history('2026-01-01', [26, 26, 26, 26, 34]))).toBeGreaterThan(28);
  });

  test('variabilità: cicli irregolari allargano la previsione', () => {
    const regular = predict(history('2026-01-01', [28, 28, 28, 28, 28, 28]), '2026-07-01');
    const irregular = predict(history('2026-01-01', [24, 33, 26, 35, 25, 31]), '2026-07-01');
    expect(regular.uncertainty).toBeLessThanOrEqual(1);
    expect(irregular.uncertainty).toBeGreaterThanOrEqual(3);
    expect(cycleSpread([])).toBe(2);
  });

  test('scarta durate implausibili (inizio dimenticato)', () => {
    const cycles = history('2026-01-01', [28, 58 + 30, 28]);
    expect(cycleLengths(cycles)).toEqual([28, 28]);
  });

  test('più cicli regolari, meno incertezza', () => {
    const one = predict([c('2026-10-01')], '2026-10-05').spread;
    const two = predict(history('2026-10-01', [29]), '2026-11-05').spread;
    const five = predict(history('2026-06-01', [29, 29, 29, 29]), '2026-11-05').spread;
    expect(one).toBe(2);
    expect(two).toBeLessThan(one);
    expect(five).toBeLessThan(two);
  });

  test('probabilità di mestruazione nei giorni previsti', () => {
    const cycles = history('2026-01-01', [28, 28, 28, 28, 28, 28]);
    const today = addDays(cycles[6].start, 5);
    const p = predict(cycles, today);
    const next = p.nextStart as string;
    expect(periodChance(p, today, addDays(next, 1))).toBeGreaterThan(0.8);
    expect(periodChance(p, today, addDays(next, -4))).toBeLessThan(0.05);
    expect(periodChance(p, today, today)).toBe(0);
    // un ciclo lontano è più sfumato del prossimo
    const far = addDays(next, 28 * 3 + 1);
    expect(periodChance(p, today, far)).toBeLessThan(periodChance(p, today, addDays(next, 1)));
  });

  test('con pochi dati i bordi della finestra sono sfumati', () => {
    const p = predict([c('2026-12-01')], '2026-12-05');
    const next = p.nextStart as string;
    const edge = periodChance(p, '2026-12-05', addDays(next, -2));
    expect(edge).toBeGreaterThan(0.05);
    expect(edge).toBeLessThan(0.5);
  });

  test('normale standard', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 6);
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 3);
    expect(normalCdf(-1.96)).toBeCloseTo(0.025, 3);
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
