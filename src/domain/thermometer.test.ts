import { addDays } from './date';
import { baseValue, MAX_CORRECTION, pastMoodSamples, reading, toBand } from './thermometer';
import { dayState } from './today';
import type { Cycle, DayLog } from './types';

describe('termometro: base per fase', () => {
  test('mestruale e premestruale: coccole', () => {
    expect(toBand(baseValue(1, 28, 5))).toBe(0);
    expect(toBand(baseValue(26, 28, 5))).toBe(0);
  });

  test('ovulazione: piccante', () => {
    expect(toBand(baseValue(15, 28, 5))).toBe(4);
  });

  test('inizio luteale: neutro', () => {
    expect(toBand(baseValue(20, 28, 5))).toBe(2);
  });

  test('follicolare: in salita', () => {
    const values = [6, 8, 10, 12].map((d) => baseValue(d, 28, 5));
    for (let i = 1; i < values.length; i++) expect(values[i]).toBeGreaterThanOrEqual(values[i - 1]);
    expect(toBand(values[0])).toBe(1);
    expect(toBand(values[values.length - 1])).toBe(3);
  });

  test('senza umori la lettura è la base', () => {
    const r = reading(2, []);
    expect(r).toEqual({ base: 2, value: 2, band: 2, samples: 0 });
  });
});

describe('termometro: correzione dagli umori', () => {
  test('si sposta verso la media degli umori, con un peso limitato', () => {
    expect(reading(0, [4]).value).toBeCloseTo(0.6);
    expect(reading(0, [4, 4, 4, 4, 4, 4]).value).toBeCloseTo(4 * MAX_CORRECTION);
    expect(reading(0, [4, 4, 4, 4, 4, 4]).band).toBe(2);
    expect(reading(4, [0, 0]).band).toBe(3);
  });

  const cycles: Cycle[] = [
    { start: '2026-09-01', end: null },
    { start: '2026-09-29', end: null },
    { start: '2026-10-27', end: null },
    { start: '2026-11-24', end: null },
  ];

  test('raccoglie lo stesso giorno (±1) dei cicli passati, non del ciclo in corso', () => {
    const days: DayLog[] = [
      { date: addDays('2026-09-01', 1), mood: 'piccante', intimacy: false }, // giorno 2
      { date: addDays('2026-09-29', 2), mood: 'affettuosa', intimacy: false }, // giorno 3
      { date: addDays('2026-10-27', 9), mood: 'stanca', intimacy: false }, // giorno 10, fuori
      { date: addDays('2026-11-24', 1), mood: 'giu', intimacy: false }, // ciclo in corso
    ];
    expect(pastMoodSamples(cycles, days, 2, '2026-11-24').sort()).toEqual([3, 4]);
  });

  test('mestruazione con umori piccanti nei cicli passati: sale di fascia', () => {
    const days: DayLog[] = ['2026-09-01', '2026-09-29', '2026-10-27'].map((s) => ({
      date: addDays(s, 1),
      mood: 'piccante',
      intimacy: false,
    }));
    const plain = dayState({ cycles, days: [] }, '2026-11-25', '2026-11-25');
    const corrected = dayState({ cycles, days }, '2026-11-25', '2026-11-25');
    expect(plain?.phase).toBe('mestruale');
    expect(plain?.reading.band).toBe(0);
    expect(corrected?.reading.samples).toBe(3);
    expect(corrected?.reading.band).toBe(2);
  });
});

describe('seedLevel', () => {
  it('distribuisce la lettura su sette semi', () => {
    const { seedLevel } = require('./thermometer') as typeof import('./thermometer');
    expect([0, 1, 2, 3, 4].map(seedLevel)).toEqual([0, 2, 3, 5, 6]);
    expect(seedLevel(2.6)).toBe(4);
    expect(seedLevel(-1)).toBe(0);
    expect(seedLevel(9)).toBe(6);
  });
});
