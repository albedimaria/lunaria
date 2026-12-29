import { addDays } from './date';
import { cycleStats, insights } from './insights';
import { EMPTY_STATE, type AppState, type Cycle, type DayLog } from './types';

function history(from: string, lengths: number[], periodDays = 5): Cycle[] {
  const out: Cycle[] = [];
  let d = from;
  for (const len of lengths) {
    out.push({ start: d, end: addDays(d, periodDays - 1) });
    d = addDays(d, len);
  }
  out.push({ start: d, end: null });
  return out;
}

const state = (cycles: Cycle[], days: DayLog[] = []): AppState => ({ ...EMPTY_STATE, cycles, days });

describe('cosa ho notato', () => {
  test('con pochi dati non dice niente', () => {
    expect(insights(state(history('2026-10-01', [28, 29])), '2026-12-17')).toEqual([]);
    expect(insights(EMPTY_STATE, '2026-12-17')).toEqual([]);
  });

  test('cicli regolari e durata della mestruazione', () => {
    const out = insights(state(history('2026-06-01', [28, 29, 28, 27])), '2026-12-17');
    expect(out).toContainEqual(expect.objectContaining({ kind: 'regular', average: 28, cycles: 4 }));
    expect(out).toContainEqual({ kind: 'period', average: 5, cycles: 4 });
  });

  test('cicli irregolari: intervallo delle durate', () => {
    const out = insights(state(history('2026-04-01', [24, 34, 27, 31])), '2026-12-17');
    expect(out).toContainEqual({ kind: 'irregular', min: 24, max: 34, cycles: 4 });
  });

  test('umore ricorrente in una fase, solo da più cicli', () => {
    const cycles = history('2026-09-01', [28, 28, 28]);
    // nei giorni premestruali (25-28) dei primi due cicli: stanca
    const days: DayLog[] = [0, 1].flatMap((k) =>
      [24, 25, 26, 27].map((o) => ({ date: addDays(cycles[k].start, o), mood: 'stanca' as const, intimacy: false })),
    );
    const out = insights(state(cycles, days), '2026-12-17');
    expect(out).toContainEqual(expect.objectContaining({ kind: 'phaseMood', phase: 'premestruale', mood: 'stanca', count: 8 }));

    // gli stessi otto umori in un solo ciclo non bastano
    const one = days.map((d, i) => ({ ...d, date: addDays(cycles[0].start, 4 + i) }));
    expect(insights(state(cycles, one), '2026-12-17').some((i) => i.kind === 'phaseMood')).toBe(false);
  });

  test('statistiche per ciclo', () => {
    const stats = cycleStats(state(history('2026-06-01', [28, 30], 4)));
    expect(stats).toEqual([
      { start: '2026-06-01', length: 28, periodLength: 4, loggedPeriod: 4 },
      { start: '2026-06-29', length: 30, periodLength: 4, loggedPeriod: 4 },
    ]);
  });
});
