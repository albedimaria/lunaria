import { MOMENTS, momentForDay, nextMilestone, type Moment } from './moment';
import { phaseForDay } from './phase';
import type { Phase } from './types';

const PHASE_OF: Partial<Record<Moment, Phase>> = {
  primoGiorno: 'mestruale',
  secondoGiorno: 'mestruale',
  flussoCala: 'mestruale',
  ripresa: 'follicolare',
  crescita: 'follicolare',
  vigilia: 'ovulazione',
  ovulazione: 'ovulazione',
  dopoOvulazione: 'ovulazione',
  luteale: 'luteale',
  piccoLuteale: 'luteale',
  premestruale: 'premestruale',
  ultimiGiorni: 'premestruale',
  attesa: 'premestruale',
  ritardo: 'premestruale',
  ritardoLungo: 'premestruale',
};

const spans = (length: number, period: number, until = length) => {
  const out: [Moment, number][] = [];
  for (let d = 1; d <= until; d++) {
    const m = momentForDay(d, length, period);
    const last = out[out.length - 1];
    if (last?.[0] === m) last[1]++;
    else out.push([m, 1]);
  }
  return out;
};

describe('momento del giorno', () => {
  test('ciclo da 28 con 5 di mestruazione', () => {
    expect(spans(28, 5, 40)).toEqual([
      ['primoGiorno', 1],
      ['secondoGiorno', 1],
      ['flussoCala', 3],
      ['ripresa', 4],
      ['crescita', 3],
      ['vigilia', 2],
      ['ovulazione', 1],
      ['dopoOvulazione', 2],
      ['luteale', 2],
      ['piccoLuteale', 3],
      ['premestruale', 3],
      ['ultimiGiorni', 2],
      ['attesa', 2],
      ['ritardo', 6],
      ['ritardoLungo', 5],
    ]);
  });

  test('in un ciclo lungo si allunga solo la prima metà', () => {
    const short = new Map(spans(28, 5));
    const long = new Map(spans(38, 5));
    expect(long.get('ripresa')! + long.get('crescita')!).toBe(short.get('ripresa')! + short.get('crescita')! + 10);
    for (const m of ['vigilia', 'luteale', 'piccoLuteale', 'premestruale', 'ultimiGiorni'] as const) expect(long.get(m)).toBe(short.get(m));
  });

  test('ogni momento sta dentro la sua fase, con qualunque durata', () => {
    for (let length = 15; length <= 60; length++) {
      for (let period = 1; period <= 12; period++) {
        for (let day = 1; day <= length + 20; day++) {
          expect(PHASE_OF[momentForDay(day, length, period)]).toBe(phaseForDay(day, length, period));
        }
      }
    }
  });

  test('il testo cambia più spesso della fase', () => {
    for (let length = 24; length <= 38; length++) expect(spans(length, 5).length).toBeGreaterThanOrEqual(12);
  });

  test('con un contraccettivo ormonale restano solo i tre momenti senza fasi', () => {
    const seen = new Set(Array.from({ length: 40 }, (_, i) => momentForDay(i + 1, 28, 5, true)));
    expect([...seen]).toEqual(['ormonaleFlusso', 'ormonale', 'ormonaleRitardo']);
    expect(momentForDay(29, 28, 5, true)).toBe('ormonale');
  });

  test('ogni momento è raggiungibile; un giorno non valido è un errore', () => {
    const seen = new Set<Moment>();
    for (let d = 1; d <= 45; d++) for (const h of [false, true]) seen.add(momentForDay(d, 28, 5, h));
    expect(seen.size).toBe(MOMENTS.length);
    expect(() => momentForDay(0, 28, 5)).toThrow(RangeError);
  });
});

describe('prossima tappa', () => {
  test('ovulazione come intervallo, poi il ciclo', () => {
    expect(nextMilestone(1, 28)).toEqual({ kind: 'ovulation', from: 12, to: 16 });
    expect(nextMilestone(12, 28)).toEqual({ kind: 'ovulation', from: 1, to: 5 });
    expect(nextMilestone(13, 28)).toEqual({ kind: 'period', inDays: 16 });
    expect(nextMilestone(28, 28)).toEqual({ kind: 'period', inDays: 1 });
    expect(nextMilestone(29, 28)).toEqual({ kind: 'period', inDays: 0 });
  });

  test('niente stima in ritardo o con un contraccettivo ormonale', () => {
    expect(nextMilestone(30, 28)).toBeNull();
    expect(nextMilestone(10, 28, true)).toBeNull();
  });
});
