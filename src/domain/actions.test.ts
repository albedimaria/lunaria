import {
  endPeriod,
  hasIntimacy,
  removeCycle,
  setMood,
  startCycle,
  todayVote,
  toggleIntimacy,
  updateSettings,
  voteTip,
} from './actions';
import { monthGrid } from './calendar';
import { EMPTY_STATE } from './types';

describe('azioni', () => {
  test('segnare e togliere un rapporto', () => {
    const once = toggleIntimacy(EMPTY_STATE, '2026-12-17');
    expect(hasIntimacy(once, '2026-12-17')).toBe(true);
    const twice = toggleIntimacy(once, '2026-12-17');
    expect(hasIntimacy(twice, '2026-12-17')).toBe(false);
    expect(twice.days).toEqual([]);
  });

  test('il rapporto non cancella l’umore dello stesso giorno', () => {
    let s = setMood(EMPTY_STATE, '2026-12-17', 'piccante');
    s = toggleIntimacy(toggleIntimacy(s, '2026-12-17'), '2026-12-17');
    expect(s.days).toEqual([{ date: '2026-12-17', mood: 'piccante', intimacy: false }]);
  });

  test('umore: si cambia e si toglie', () => {
    let s = setMood(EMPTY_STATE, '2026-12-17', 'serena');
    s = setMood(s, '2026-12-17', 'stanca');
    expect(s.days).toEqual([{ date: '2026-12-17', mood: 'stanca', intimacy: false }]);
    expect(setMood(s, '2026-12-17', null).days).toEqual([]);
  });

  test('cicli: inizio, fine, rimozione, nessun doppione', () => {
    let s = startCycle(EMPTY_STATE, '2026-12-05');
    s = startCycle(s, '2026-12-05');
    expect(s.cycles).toEqual([{ start: '2026-12-05', end: null }]);
    s = endPeriod(s, '2026-12-09');
    expect(s.cycles[0].end).toBe('2026-12-09');
    expect(removeCycle(s, '2026-12-05').cycles).toEqual([]);
  });

  test('voto: uno per consiglio al giorno, ripetuto si toglie', () => {
    let s = voteTip(EMPTY_STATE, 'x', '2026-12-17', 1);
    expect(todayVote(s, 'x', '2026-12-17')).toBe(1);
    s = voteTip(s, 'x', '2026-12-17', -1);
    expect(s.votes).toHaveLength(1);
    expect(todayVote(s, 'x', '2026-12-17')).toBe(-1);
    s = voteTip(s, 'x', '2026-12-17', -1);
    expect(s.votes).toHaveLength(0);
  });

  test('impostazioni', () => {
    expect(updateSettings(EMPTY_STATE, { daily: true }).settings.daily).toBe(true);
  });
});

describe('calendario', () => {
  const s = setMood(toggleIntimacy(startCycle(EMPTY_STATE, '2026-12-05'), '2026-12-11'), '2026-12-17', 'piccante');
  const grid = monthGrid(s, 2026, 12, '2026-12-17');
  const cell = (d: string) => grid.find((c) => c.date === d)!;

  test('settimane complete da lunedì', () => {
    expect(grid.length % 7).toBe(0);
    expect(grid[0].date).toBe('2026-11-30');
  });

  test('mestruazione registrata, ovulazione, rapporto, umore', () => {
    expect(cell('2026-12-05').period).toBe('recorded');
    expect(cell('2026-12-09').period).toBe('recorded');
    expect(cell('2026-12-10').period).toBeNull();
    expect(cell('2026-12-19').ovulation).toBe(true);
    expect(cell('2026-12-11').intimacy).toBe(true);
    expect(cell('2026-12-17').mood).toBe('piccante');
    expect(cell('2026-12-17').isToday).toBe(true);
  });

  test('mestruazione prevista nel ciclo successivo', () => {
    const jan = monthGrid(s, 2027, 1, '2026-12-17');
    expect(jan.find((c) => c.date === '2027-01-02')?.period).toBe('predicted');
    const at = (d: string) => jan.find((c) => c.date === d)!;
    // con un solo ciclo i bordi della finestra prevista sono sfumati
    expect(at('2027-01-04').chance).toBeGreaterThan(at('2027-01-07').chance);
    expect(at('2027-01-04').chance).toBeGreaterThan(0.6);
    expect(at('2027-01-11').period).toBeNull();
    expect(at('2027-01-11').chance).toBe(0);
  });
});
