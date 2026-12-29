import { cycleHistory } from './history';
import { addDays } from './date';
import { cycleStats } from './insights';
import { outsideRange, rangeNotes } from './ranges';
import { cycleReport } from './report';
import { EMPTY_STATE, type AppState, type Cycle, type DayLog } from './types';
import { workedTips } from './worked';

/** Inizi separati dalle durate date, mestruazione di `period` giorni. */
function cycles(first: string, lens: number[], period = 5): Cycle[] {
  const starts = lens.reduce((acc, l) => [...acc, addDays(acc[acc.length - 1], l)], [first]);
  return starts.map((start) => ({ start, end: addDays(start, period - 1) }));
}
const withCycles = (c: Cycle[], rest: Partial<AppState> = {}): AppState => ({ ...EMPTY_STATE, cycles: c, ...rest });
const day = (date: string, rest: Partial<DayLog>): DayLog => ({ date, mood: null, intimacy: false, ...rest });

describe('resoconto di fine ciclo', () => {
  const c = cycles('2026-01-01', [28, 30, 26, 32]);
  const today = addDays(c[4].start, 1);
  const days = [
    day(addDays(c[0].start, 1), { signals: ['testa'], mood: 'serena' }),
    day(addDays(c[1].start, 1), { signals: ['testa', 'dolori'] }),
    day(addDays(c[2].start, 1), { signals: ['testa'] }),
    day(addDays(c[3].start, 1), { signals: ['dolori'], mood: 'stanca' }),
    day(addDays(c[3].start, 2), { signals: ['dolori'], mood: 'stanca' }),
    day(addDays(c[3].start, 3), { mood: 'serena' }),
  ];
  const s = withCycles(c, { days });

  test('di solito è l’ultimo ciclo finito, con la media dei precedenti', () => {
    const r = cycleReport(s, today)!;
    expect(r.entry.start).toBe(c[3].start);
    expect(r.previous).toEqual({ cycles: 3, length: 28, periodLength: 5 });
    expect(r.moods).toEqual([{ mood: 'stanca', count: 2 }, { mood: 'serena', count: 1 }]);
    expect(r.signals).toEqual([{ signal: 'dolori', count: 2, usual: 1 / 3 }]);
    expect(r.missing).toEqual(['testa']);
    expect([r.older, r.newer]).toEqual([c[2].start, null]);
    // lo scarto è quello della fine del ciclo, cioè dell'inizio di quello in corso
    expect(r.forecast).toBe(cycleHistory(s, today)[0].error);
    expect(cycleReport(s, today, c[2].start)!.forecast).toBe(r.entry.error);
  });

  test('un inizio dimenticato non entra nel confronto', () => {
    const gap = cycles('2026-01-01', [28, 28, 84, 28]);
    const now = addDays(gap[4].start, 1);
    expect(cycleReport(withCycles(gap), now)!.previous).toEqual({ cycles: 2, length: 28, periodLength: 5 });
  });

  test('una mestruazione oltre i 12 giorni resta segnata, ma fuori dalle medie', () => {
    const long = withCycles(cycles('2026-01-01', [28], 15));
    const r = cycleReport(long, addDays('2026-01-01', 28))!;
    expect([r.entry.loggedPeriod, r.entry.periodLength, r.outside]).toEqual([15, null, ['period']]);
    expect(rangeNotes(cycleStats(long), false)).toEqual([{ kind: 'period', count: 1, of: 1 }]);
  });

  test('il primo ciclo non ha confronto', () => {
    const r = cycleReport(s, today, c[0].start)!;
    expect(r.previous).toBeNull();
    expect(r.signals).toEqual([{ signal: 'testa', count: 1, usual: null }]);
    expect(r.missing).toEqual([]);
    expect([r.older, r.newer]).toEqual([null, c[1].start]);
  });

  test('un ciclo senza appunti non dice che i segnali mancavano', () => {
    expect(cycleReport(withCycles(c, { days: days.slice(0, 3) }), today)!.missing).toEqual([]);
  });

  test('niente resoconto per il ciclo in corso, senza cicli o con un inizio inesistente', () => {
    expect(cycleReport(s, today, c[4].start)).toBeNull();
    expect(cycleReport(EMPTY_STATE, today)).toBeNull();
    expect(cycleReport(withCycles(c.slice(0, 1)), c[0].start)).toBeNull();
    expect(cycleReport(s, today, 'boh')).toBeNull();
  });
});

describe('intervalli abituali', () => {
  test('i limiti compresi sono abituali', () => {
    expect(outsideRange({ length: 21, loggedPeriod: 7 }, false)).toEqual([]);
    expect(outsideRange({ length: 35, loggedPeriod: 2 }, false)).toEqual([]);
    expect(outsideRange({ length: 20, loggedPeriod: 8 }, false)).toEqual(['short', 'period']);
    expect(outsideRange({ length: 36, loggedPeriod: null }, false)).toEqual(['long']);
    expect(outsideRange({ length: null, loggedPeriod: null }, false)).toEqual([]);
  });

  test('con un contraccettivo ormonale non valgono', () => {
    expect(outsideRange({ length: 50, loggedPeriod: 10 }, true)).toEqual([]);
  });

  test('la nota conta solo gli ultimi sei cicli', () => {
    const s = withCycles(cycles('2025-01-01', [40, 28, 28, 28, 28, 28, 28]));
    expect(rangeNotes(cycleStats(s), false)).toEqual([]);
    const t = withCycles(cycles('2025-01-01', [28, 28, 40, 20, 28, 40], 8));
    expect(rangeNotes(cycleStats(t), false)).toEqual([
      { kind: 'short', count: 1, of: 6 },
      { kind: 'long', count: 2, of: 6 },
      { kind: 'period', count: 6, of: 6 },
    ]);
    expect(rangeNotes(cycleStats(t), true)).toEqual([]);
  });
});

describe('che cosa ha funzionato', () => {
  const c = cycles('2026-01-01', [28, 28, 28]);
  const today = addDays(c[3].start, 20);
  const inPeriod = addDays(c[0].start, 1);
  const later = addDays(c[0].start, 8);

  test('un voto buono o un buon umore il giorno dopo contano; un voto contrario vince sull’umore', () => {
    const s = withCycles(c, {
      done: [
        { tipId: 'a', date: inPeriod },
        { tipId: 'a', date: addDays(c[1].start, 1) },
        { tipId: 'b', date: addDays(c[2].start, 1) },
        { tipId: 'c', date: later },
      ],
      votes: [
        { tipId: 'a', date: inPeriod, vote: 1 },
        { tipId: 'c', date: later, vote: -1 },
      ],
      days: [day(addDays(c[2].start, 2), { mood: 'affettuosa' }), day(addDays(later, 1), { mood: 'serena' })],
    });
    expect(workedTips(s, today)).toEqual([
      {
        phase: 'mestruale',
        tips: [
          { tipId: 'b', times: 1, good: 1, last: addDays(c[2].start, 1) },
          { tipId: 'a', times: 2, good: 1, last: addDays(c[1].start, 1) },
        ],
      },
    ]);
  });

  test('basta dire che è stato utile, anche senza «Fatto», e non conta due volte', () => {
    const votes = [{ tipId: 'a', date: inPeriod, vote: 1 as const }, { tipId: 'b', date: inPeriod, vote: -1 as const }];
    const expected = [{ phase: 'mestruale', tips: [{ tipId: 'a', times: 1, good: 1, last: inPeriod }] }];
    expect(workedTips(withCycles(c, { votes }), today)).toEqual(expected);
    expect(workedTips(withCycles(c, { votes, done: [{ tipId: 'a', date: inPeriod }] }), today)).toEqual(expected);
  });

  test('con un contraccettivo ormonale fuori dalla mestruazione c’è un solo gruppo', () => {
    const s = withCycles(c, {
      settings: { ...EMPTY_STATE.settings, hormonal: true },
      done: [{ tipId: 'a', date: later }, { tipId: 'b', date: addDays(later, 10) }],
      votes: [{ tipId: 'a', date: later, vote: 1 }, { tipId: 'b', date: addDays(later, 10), vote: 1 }],
    });
    expect(workedTips(s, today).map((g) => [g.phase, g.tips.length])).toEqual([[null, 2]]);
  });

  test('senza consigli seguiti o prima di ogni ciclo è vuoto', () => {
    expect(workedTips(EMPTY_STATE, today)).toEqual([]);
    expect(workedTips(withCycles(c, { done: [{ tipId: 'a', date: '2025-01-01' }] }), today)).toEqual([]);
  });
});
