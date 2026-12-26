import { addDays } from './date';
import { moonOn } from './moon';
import { moonLog } from './moonLog';
import type { DayLog, Mood, Signal } from './types';

const day = (date: string, mood: Mood | null, signals: Signal[] = []): DayLog => ({ date, mood, intimacy: false, signals });

// lune piene del 3 marzo e del 1° aprile 2026 (mezzogiorno UTC e dintorni: stesso giorno in ogni fuso vicino)
const FULL_A = '2026-03-03';
const FULL_B = '2026-04-02';

describe('quarti della lunazione', () => {
  it('la luna piena e la nuova stanno al centro del loro quarto', () => {
    for (const offset of [-3, -1, 0, 1, 3]) expect(moonOn(addDays(FULL_A, offset)).quarter).toBe('piena');
    expect(moonOn(addDays(FULL_A, -7)).quarter).toBe('crescente');
    expect(moonOn(addDays(FULL_A, 7)).quarter).toBe('calante');
    expect(moonOn(addDays(FULL_A, 15)).quarter).toBe('nuova');
  });

  it('ogni quarto dura sette o otto giorni', () => {
    const quarters = Array.from({ length: 120 }, (_, i) => moonOn(addDays('2026-01-01', i)).quarter);
    let run = 1;
    const runs: number[] = [];
    for (let i = 1; i < quarters.length; i++) {
      if (quarters[i] === quarters[i - 1]) run++;
      else {
        runs.push(run);
        run = 1;
      }
    }
    // la prima serie può essere tagliata dall'inizio della finestra
    for (const r of runs.slice(1)) expect(r === 7 || r === 8).toBe(true);
  });

  it('i giorni prima della luna nuova contano con la lunazione che inizia', () => {
    const around = [-2, 0, 2].map((o) => moonOn(addDays('2026-03-18', o)));
    expect(around.map((m) => m.quarter)).toEqual(['nuova', 'nuova', 'nuova']);
    expect(new Set(around.map((m) => m.lunation)).size).toBe(1);
  });
});

describe('umori e segnali per fase lunare', () => {
  it('senza giorni segnati non c’è nulla', () => {
    expect(moonLog({ days: [] }, '2026-04-10')).toEqual([]);
    expect(moonLog({ days: [{ date: FULL_A, mood: null, intimacy: true }] }, '2026-04-10')).toEqual([]);
  });

  it('conta giorni, umori e segnali nel quarto giusto, nell’ordine della lunazione', () => {
    const days = [day(FULL_A, 'serena', ['testa']), day(addDays(FULL_A, 1), null, ['testa', 'sonno']), day(addDays(FULL_A, -7), 'stanca')];
    const rows = moonLog({ days }, '2026-04-10');
    expect(rows.map((r) => r.quarter)).toEqual(['crescente', 'piena']);
    expect(rows[1]).toMatchObject({ days: 2, moods: 1, top: null });
    expect(rows[1].signals).toMatchObject({ testa: 2, sonno: 1, dolori: 0 });
  });

  it('i giorni futuri restano fuori', () => {
    expect(moonLog({ days: [day(FULL_B, 'serena')] }, FULL_A)).toEqual([]);
  });

  it('l’umore più frequente compare solo con sei umori, da due lune, e se copre metà dei giorni', () => {
    const one = [-2, -1, 0, 1, 2, 3].map((o) => day(addDays(FULL_A, o), 'nervosa'));
    // sei umori, ma tutti della stessa luna
    expect(moonLog({ days: one }, '2026-04-10')[0].top).toBeNull();
    const two = [...one.slice(0, 3), ...[-1, 0, 1].map((o) => day(addDays(FULL_B, o), 'nervosa'))];
    expect(moonLog({ days: two }, '2026-04-10')[0].top).toEqual({ mood: 'nervosa', count: 6 });
    // cinque non bastano
    expect(moonLog({ days: two.slice(1) }, '2026-04-10')[0].top).toBeNull();
    // sei umori da due lune, ma nessuno arriva a metà
    const mixed = two.map((d, i) => ({ ...d, mood: (['nervosa', 'nervosa', 'serena', 'serena', 'stanca', 'giu'] as Mood[])[i] }));
    expect(moonLog({ days: mixed }, '2026-04-10')[0].top).toBeNull();
  });
});
