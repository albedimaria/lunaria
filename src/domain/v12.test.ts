import { it as italian } from '../content/it';
import { dateNotices, nextOccurrence, upcomingDates } from './anniversary';
import { dialDays } from './dial';
import { monthSummary } from './month';
import { summarize } from './summary';
import { EMPTY_STATE, type AppState, type DayLog } from './types';

describe('quadrante', () => {
  test('un seme per giorno, oggi compreso', () => {
    const d = dialDays(20, 30, 5);
    expect(d).toHaveLength(30);
    expect(d.filter((x) => x.kind === 'period').map((x) => x.day)).toEqual([1, 2, 3, 4, 5]);
    expect(d.filter((x) => x.kind === 'ovulation').map((x) => x.day)).toEqual([15, 16, 17, 18, 19]);
    expect(d.filter((x) => x.when === 'today').map((x) => x.day)).toEqual([20]);
    expect(d[18].when).toBe('past');
    expect(d[20].when).toBe('future');
  });

  test('in ritardo l’anello arriva fino a oggi', () => {
    const d = dialDays(33, 28, 5);
    expect(d).toHaveLength(33);
    expect(d[32].when).toBe('today');
  });
});

describe('date importanti', () => {
  test('prossima volta: quest’anno, oggi, l’anno dopo', () => {
    expect(nextOccurrence('12-24', '2026-12-17')).toBe('2026-12-24');
    expect(nextOccurrence('12-17', '2026-12-17')).toBe('2026-12-17');
    expect(nextOccurrence('03-14', '2026-12-17')).toBe('2027-03-14');
    expect(nextOccurrence('02-29', '2026-12-17')).toBe('2027-02-28');
    expect(nextOccurrence('02-29', '2027-12-17')).toBe('2028-02-29');
  });

  test('avviso tre giorni prima, a cavallo dell’anno, etichette unite', () => {
    const dates = [
      { label: 'anniversario', date: '01-01' },
      { label: 'compleanno', date: '01-01' },
      { label: 'troppo vicina', date: '12-19' },
    ];
    expect(dateNotices(dates, '2026-12-17', '2027-01-30')).toEqual([{ on: '2026-12-29', labels: ['anniversario', 'compleanno'] }]);
    expect(dateNotices([{ label: 'x', date: '12-20' }], '2026-12-17', '2026-12-30')).toEqual([{ on: '2026-12-17', labels: ['x'] }]);
  });

  test('in ordine di vicinanza', () => {
    const up = upcomingDates([{ label: 'b', date: '03-14' }, { label: 'a', date: '12-17' }], '2026-12-17');
    expect(up.map((u) => [u.label, u.inDays])).toEqual([['a', 0], ['b', 87]]);
  });
});

describe('riepilogo del mese', () => {
  const day = (date: string, mood: DayLog['mood'], intimacy = false): DayLog => ({ date, mood, intimacy });
  const s: AppState = {
    ...EMPTY_STATE,
    cycles: [{ start: '2026-11-07', end: null }, { start: '2026-12-05', end: null }],
    days: [day('2026-12-06', 'stanca'), day('2026-12-08', 'stanca', true), day('2026-12-10', 'serena'), day('2026-11-10', 'giu', true)],
  };

  test('inizio, ovulazione, rapporti e umore del mese', () => {
    expect(monthSummary(s, 2026, 12, '2026-12-17')).toEqual({
      starts: ['2026-12-05'],
      nextStart: null,
      ovulation: { from: '2026-12-17', to: '2026-12-21' },
      intimacy: 1,
      mood: 'stanca',
    });
  });

  test('mese futuro: solo le previsioni', () => {
    const jan = monthSummary(s, 2027, 1, '2026-12-17');
    expect(jan).toMatchObject({ starts: [], nextStart: '2027-01-02', intimacy: 0, mood: null });
  });

  test('pochi umori: nessuno indicato; nessun dato: tutto vuoto', () => {
    expect(monthSummary(s, 2026, 11, '2026-12-17').mood).toBeNull();
    expect(monthSummary(EMPTY_STATE, 2026, 12, '2026-12-17')).toEqual({ starts: [], nextStart: null, ovulation: null, intimacy: 0, mood: null });
  });
});

test('riga del prossimo ciclo', () => {
  const line = (start: string, today: string) => {
    const s = summarize({ ...EMPTY_STATE, cycles: [{ start, end: null }] }, today, []);
    return italian.today.nextCycle(s.daysToNext!, s.prediction.uncertainty > 0);
  };
  expect(line('2026-12-05', '2026-12-17')).toBe('Il prossimo ciclo tra circa 16 giorni');
  expect(line('2026-12-05', '2027-01-01')).toBe('Il prossimo ciclo previsto domani');
  expect(line('2026-12-05', '2027-01-02')).toBe('Il prossimo ciclo previsto oggi');
  expect(line('2026-12-05', '2027-01-03')).toBe('Ciclo in ritardo di 1 giorno');
});
