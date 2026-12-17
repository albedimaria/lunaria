import { addDays, weekdayMon0 } from './date';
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
    // tre cicli completi: modello personale, lo storico pesa 0.75
    expect(corrected?.reading.personal).toBe(true);
    expect(corrected?.reading.band).toBe(3);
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

describe('termometro personale', () => {
  const { personalReading, completedCycles, cyclePosition, moodHistory } =
    require('./thermometer') as typeof import('./thermometer');
  // quattro cicli da 28 giorni, il quinto in corso
  const starts = ['2026-07-06', '2026-08-03', '2026-08-31', '2026-09-28', '2026-10-26'];
  const cycles: Cycle[] = starts.map((s) => ({ start: s, end: null }));
  const current = starts[4];

  test('posizione nel ciclo: dall\'inizio fino all\'ovulazione, poi dalla fine', () => {
    expect(cyclePosition(3, 28)).toEqual({ anchor: 'start', pos: 3 });
    expect(cyclePosition(26, 28)).toEqual({ anchor: 'end', pos: 3 });
    expect(cyclePosition(35, 28)).toEqual({ anchor: 'end', pos: 1 });
  });

  test('conta solo i cicli completi', () => {
    expect(completedCycles(cycles, current)).toBe(4);
    expect(completedCycles(cycles.slice(0, 3), starts[2])).toBe(2);
  });

  test('cicli di durata diversa si allineano sui giorni premestruali', () => {
    const cs: Cycle[] = [{ start: '2026-01-01', end: null }, { start: '2026-02-02', end: null }];
    // 32 giorni: il giorno 30 è il terzultimo
    const h = moodHistory(cs, [{ date: addDays('2026-01-01', 29), mood: 'nervosa', intimacy: false }], '2026-02-02');
    expect(h).toHaveLength(1);
    expect(h[0]).toMatchObject({ anchor: 'end', pos: 3, value: 1 });
  });

  test('con meno di tre cicli resta la correzione leggera', () => {
    const r = personalReading({
      cycles: cycles.slice(0, 3),
      days: [],
      day: 2,
      currentStart: starts[2],
      date: addDays(starts[2], 1),
      cycleLength: 28,
      periodLength: 5,
    });
    expect(r.personal).toBeUndefined();
    expect(r.value).toBe(0);
  });

  test('lo storico per giorno del ciclo pesa più della fase', () => {
    // in tutti i cicli passati, il giorno 2 e i vicini sono stati affettuosi
    const days: DayLog[] = starts.slice(0, 4).flatMap((s) =>
      [0, 1, 2].map((o) => ({ date: addDays(s, o), mood: 'affettuosa' as const, intimacy: false })),
    );
    const r = personalReading({ cycles, days, day: 2, currentStart: current, date: addDays(current, 1), cycleLength: 28, periodLength: 5 });
    expect(r.personal).toBe(true);
    expect(r.base).toBe(0);
    expect(r.value).toBeGreaterThan(2.3);
    expect(r.band).toBe(3);
  });

  test('il giorno della settimana sposta la lettura', () => {
    // umori registrati in luteale: piccante il sabato, serena negli altri giorni
    const days: DayLog[] = [];
    for (const s of starts.slice(0, 4)) {
      for (let d = 16; d <= 20; d++) {
        const date = addDays(s, d - 1);
        days.push({ date, mood: weekdayMon0(date) === 5 ? 'piccante' : 'serena', intimacy: false });
      }
    }
    const read = (date: string) =>
      personalReading({ cycles, days, day: 1 + Math.round((Date.parse(date) - Date.parse(current)) / 864e5), currentStart: current, date, cycleLength: 28, periodLength: 5 });
    // giorno 10 (follicolare): sabato 2026-11-07 contro venerdì 2026-11-06
    const sat = read('2026-11-07');
    const fri = read('2026-11-06');
    expect(sat.value).toBeGreaterThan(fri.value);
  });
});
