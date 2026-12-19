import { toggleSignal, setMood } from './actions';
import { parseBackup, serialize } from './backup';
import { addDays } from './date';
import { cycleHistory, yearGrid } from './history';
import { cycleAnomalies, cycleStats, insights } from './insights';
import { outlook } from './outlook';
import { applySignals, personalReading } from './thermometer';
import { insightText } from '../content/insights';
import { PHASE_GUIDE } from '../content/phaseGuide';
import { SIGNAL_LABEL } from '../content/signals';
import { EMPTY_STATE, PHASES, SIGNALS, type AppState, type Cycle } from './types';

/** Cicli regolari di `len` giorni a partire da `first`. */
function cycles(first: string, lens: number[]): Cycle[] {
  const out: Cycle[] = [];
  let start = first;
  out.push({ start, end: addDays(start, 4) });
  for (const l of lens) {
    start = addDays(start, l);
    out.push({ start, end: addDays(start, 4) });
  }
  return out;
}

function stateWith(c: Cycle[], extra: Partial<AppState> = {}): AppState {
  return { ...EMPTY_STATE, cycles: c, ...extra };
}

describe('segnali osservati', () => {
  test('toggleSignal aggiunge, toglie e libera il giorno vuoto', () => {
    let s = toggleSignal(EMPTY_STATE, '2026-12-10', 'dolori');
    expect(s.days).toEqual([{ date: '2026-12-10', mood: null, intimacy: false, signals: ['dolori'] }]);
    s = toggleSignal(s, '2026-12-10', 'testa');
    expect(s.days[0].signals).toEqual(['dolori', 'testa']);
    s = toggleSignal(toggleSignal(s, '2026-12-10', 'dolori'), '2026-12-10', 'testa');
    expect(s.days).toEqual([]);
  });

  test('l’umore non cancella i segnali dello stesso giorno', () => {
    const s = setMood(toggleSignal(EMPTY_STATE, '2026-12-10', 'sonno'), '2026-12-10', 'stanca');
    expect(s.days[0]).toEqual({ date: '2026-12-10', mood: 'stanca', intimacy: false, signals: ['sonno'] });
  });

  test('backup: i segnali fanno il giro completo, la versione 2 resta importabile', () => {
    const s = toggleSignal(toggleSignal(stateWith(cycles('2026-10-01', [28])), '2026-11-02', 'gonfiore'), '2026-11-02', 'dolori');
    const back = parseBackup(serialize(s));
    expect(back.days[0].signals).toEqual(['dolori', 'gonfiore']);
    const v2 = '{"format":"lunaria-backup","version":2,"cycles":[],"days":[{"date":"2026-11-02","mood":"serena","intimacy":false}]}';
    expect(parseBackup(v2).days).toEqual([{ date: '2026-11-02', mood: 'serena', intimacy: false }]);
    const bad = '{"format":"lunaria-backup","version":3,"cycles":[],"days":[{"date":"2026-11-02","mood":null,"intimacy":false,"signals":["febbre"]}]}';
    expect(() => parseBackup(bad)).toThrow('segnali non validi');
  });

  test('il termometro scende verso 🧸 con i segnali, mai sotto zero', () => {
    const r = { base: 4, value: 4, band: 4 as const, samples: 0 };
    expect(applySignals(r, undefined)).toBe(r);
    const one = applySignals(r, ['dolori']);
    expect(one.value).toBeCloseTo(2.6);
    expect(one.band).toBe(3);
    const many = applySignals(r, [...SIGNALS]);
    expect(many.value).toBeCloseTo(1.6);
    expect(many.signals).toBe(5);
  });

  test('personalReading legge i segnali del giorno', () => {
    const c = cycles('2026-10-01', [28, 28]);
    const date = addDays(c[2].start, 13); // ovulazione
    const input = { cycles: c, days: [], day: 14, currentStart: c[2].start, date, cycleLength: 28, periodLength: 5 };
    const without = personalReading(input);
    const withPain = personalReading({ ...input, days: [{ date, mood: null, intimacy: false, signals: ['dolori' as const] }] });
    expect(withPain.value).toBeLessThan(without.value);
  });
});

describe('ciclo anomalo', () => {
  test('segnala solo uno scarto grande rispetto ai precedenti', () => {
    const regular = stateWith(cycles('2026-01-01', [28, 29, 28, 27, 29]));
    expect(cycleAnomalies(cycleStats(regular, 100)).every((x) => x === null)).toBe(true);
    const long = stateWith(cycles('2026-01-01', [28, 29, 28, 40, 28]));
    expect(cycleAnomalies(cycleStats(long, 100))).toEqual([null, null, null, 'long', null]);
    const short = stateWith(cycles('2026-01-01', [28, 29, 28, 19]));
    expect(cycleAnomalies(cycleStats(short, 100))).toEqual([null, null, null, 'short']);
  });

  test('con meno di tre cicli precedenti non dice niente', () => {
    expect(cycleAnomalies(cycleStats(stateWith(cycles('2026-01-01', [28, 45])), 100))).toEqual([null, null]);
  });

  test('insight solo per l’ultimo ciclo completo', () => {
    const s = stateWith(cycles('2026-01-01', [28, 29, 28, 40]));
    const today = addDays(s.cycles[4].start, 3);
    const a = insights(s, today).find((i) => i.kind === 'anomaly');
    expect(a).toEqual({ kind: 'anomaly', start: s.cycles[3].start, length: 40, average: 28, direction: 'long' });
    const text = insightText(a!);
    expect(text.title).toBe('Ciclo più lungo del solito');
    expect(text.detail).toMatch(/è durato 40 giorni; di solito ne dura 28\.$/);
    const later = stateWith(cycles('2026-01-01', [28, 29, 28, 40, 28]));
    expect(insights(later, addDays(later.cycles[5].start, 3)).some((i) => i.kind === 'anomaly')).toBe(false);
  });

  test('l’articolo davanti alla data', () => {
    const t = insightText({ kind: 'anomaly', start: '2026-03-08', length: 40, average: 28, direction: 'long' });
    expect(t.detail.startsWith('Il ciclo iniziato l’8 marzo')).toBe(true);
  });
});

describe('segnali ricorrenti per fase', () => {
  test('quattro giorni con lo stesso segnale in due cicli', () => {
    const c = cycles('2026-09-01', [28, 28, 28]);
    const days = [0, 1].flatMap((k) => [0, 1].map((d) => ({ date: addDays(c[k].start, d), mood: null, intimacy: false, signals: ['dolori' as const] })));
    const s = stateWith(c, { days });
    const today = addDays(c[3].start, 10);
    const found = insights(s, today).find((i) => i.kind === 'phaseSignal');
    expect(found).toEqual({ kind: 'phaseSignal', phase: 'mestruale', signal: 'dolori', count: 4, cycles: 2 });
    expect(insightText(found!).detail).toBe('Hai segnato dolori in 4 giorni, in 2 cicli diversi.');
    const oneCycle = stateWith(c, { days: days.slice(0, 2) });
    expect(insights(oneCycle, today).some((i) => i.kind === 'phaseSignal')).toBe(false);
  });
});

describe('prossimi giorni', () => {
  test('tre giorni dopo oggi, con l’inizio del ciclo previsto', () => {
    const s = stateWith(cycles('2026-10-01', [28, 28]));
    const today = addDays(s.cycles[2].start, 26); // giorno 27 di 28
    const o = outlook(s, today);
    expect(o.map((d) => d.date)).toEqual([addDays(today, 1), addDays(today, 2), addDays(today, 3)]);
    expect(o[0].cycleDay).toBe(28);
    expect(o[1]).toMatchObject({ cycleDay: 1, phase: 'mestruale', cycleStarts: true, phaseStarts: true, plant: 'Papavero' });
    expect(o[2].cycleStarts).toBe(false);
    expect(o[1].periodChance).toBeGreaterThan(0.3);
    for (const d of o) expect(d.seed).toBeGreaterThanOrEqual(0);
  });

  test('vuoto senza cicli', () => {
    expect(outlook(EMPTY_STATE, '2026-12-19')).toEqual([]);
  });
});

describe('storico', () => {
  test('dal più recente, ciclo in corso senza durata, conteggi per ciclo', () => {
    const c = cycles('2026-01-01', [28, 29, 28, 40]);
    const days = [
      { date: addDays(c[3].start, 2), mood: 'stanca' as const, intimacy: true, signals: ['testa' as const] },
      { date: addDays(c[3].start, 5), mood: 'stanca' as const, intimacy: false },
      { date: addDays(c[3].start, 6), mood: 'serena' as const, intimacy: true },
    ];
    const s = stateWith(c, { days });
    const today = addDays(c[4].start, 9);
    const h = cycleHistory(s, today);
    expect(h).toHaveLength(5);
    expect(h[0]).toMatchObject({ start: c[4].start, length: null, days: 10, anomaly: null });
    expect(h[1]).toMatchObject({ start: c[3].start, length: 40, days: 40, periodLength: 5, intimacy: 2, topMood: 'stanca', signals: { testa: 1 }, anomaly: 'long' });
    expect(h[4].start).toBe(c[0].start);
  });

  test('vista annuale: dodici mesi con i giorni giusti', () => {
    const s = stateWith(cycles('2026-01-05', [28, 28]));
    const y = yearGrid(s, 2026, '2026-03-10');
    expect(y).toHaveLength(12);
    expect(y[1].days).toHaveLength(28);
    expect(y[0].days.find((d) => d.date === '2026-01-05')).toMatchObject({ cycleStart: true, period: 'recorded' });
    expect(y[2].days.find((d) => d.date === '2026-03-10')?.isToday).toBe(true);
  });
});

describe('contenuti', () => {
  test('una guida per ogni fase e un’etichetta per ogni segnale', () => {
    for (const p of PHASES) {
      expect(PHASE_GUIDE[p].body.length).toBeGreaterThan(0);
      expect(PHASE_GUIDE[p].support.length).toBeGreaterThan(0);
    }
    for (const s of SIGNALS) expect(SIGNAL_LABEL[s]).toBeTruthy();
  });
});
