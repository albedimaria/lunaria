import { it as italian } from '../content/it';
import { averageError, predictionErrors } from './accuracy';
import { addGift, addTip, isDone, removeGift, removeTip, setMood, toggleDone, toggleGiven, updateNotes, updateSettings, voteTip } from './actions';
import { giftReminder } from './anniversary';
import { parseBackup, serialize } from './backup';
import { monthGrid } from './calendar';
import { addDays } from './date';
import { dialDays } from './dial';
import { followedEffect, followedTips } from './followed';
import { cycleHistory } from './history';
import { insights } from './insights';
import { planNotifications } from './notifications';
import { bestDays, forecast, PLAN_HORIZON } from './planner';
import { summarize } from './summary';
import { withCustomTips } from './tips';
import { dayState } from './today';
import { EMPTY_STATE, type AppState, type Cycle, type Mood } from './types';

/** Inizi separati dalle durate date, mestruazione di 5 giorni. */
function cycles(first: string, lens: number[]): Cycle[] {
  const starts = lens.reduce((acc, l) => [...acc, addDays(acc[acc.length - 1], l)], [first]);
  return starts.map((start) => ({ start, end: addDays(start, 4) }));
}
const withCycles = (first: string, lens: number[]): AppState => ({ ...EMPTY_STATE, cycles: cycles(first, lens) });

// ultimo inizio 2026-12-05: il prossimo è previsto il 2027-01-02, ovulazione intorno al 19 dicembre
const regular = withCycles('2026-08-15', [28, 28, 28, 28]);
const TODAY = '2026-12-10';

describe('scegli il giorno', () => {
  test('niente previsione per oggi, il passato, senza cicli o troppo lontano', () => {
    expect(forecast(regular, TODAY, TODAY)).toBeNull();
    expect(forecast(regular, '2026-12-09', TODAY)).toBeNull();
    expect(forecast(EMPTY_STATE, '2026-12-20', TODAY)).toBeNull();
    expect(forecast(regular, addDays(TODAY, PLAN_HORIZON), TODAY)).not.toBeNull();
    expect(forecast(regular, addDays(TODAY, PLAN_HORIZON + 1), TODAY)).toBeNull();
  });

  test('la sicurezza cala con la distanza e con cicli irregolari', () => {
    const near = forecast(regular, '2026-12-19', TODAY)!;
    expect(near.phase).toBe('ovulazione');
    expect(near.confidence).toBe('high');
    const far = forecast(regular, addDays('2026-12-19', 28 * 5), TODAY)!;
    expect(far.phase).toBe('ovulazione');
    expect(far.phaseChance).toBeLessThan(near.phaseChance);
    const irregular = forecast(withCycles('2026-08-15', [22, 34, 24, 32]), '2026-12-19', TODAY)!;
    expect(irregular.phaseChance).toBeLessThan(near.phaseChance);
  });

  test('la probabilità della fase resta fra 0 e 1 su tutto l’orizzonte, anche in ritardo', () => {
    for (const today of [TODAY, '2027-01-08']) {
      for (let i = 1; i <= PLAN_HORIZON; i++) {
        const f = forecast(regular, addDays(today, i), today)!;
        expect(f.phaseChance).toBeGreaterThan(0);
        expect(f.phaseChance).toBeLessThanOrEqual(1 + 1e-9);
      }
    }
  });

  test('i giorni consigliati sono futuri, intorno all’ovulazione e lontani dal ciclo', () => {
    expect(bestDays(regular, 2026, 12, TODAY)).toEqual([{ from: '2026-12-17', to: '2026-12-21' }]);
    expect(bestDays(regular, 2026, 11, TODAY)).toEqual([]);
    expect(bestDays(regular, 2026, 12, '2026-12-18')[0].from).toBe('2026-12-19');
  });
});

describe('contraccettivo ormonale', () => {
  const on = updateSettings(regular, { hormonal: true });

  test('nessuna ovulazione in calendario, quadrante e previsioni; la mestruazione resta', () => {
    const cells = monthGrid(on, 2026, 12, TODAY);
    expect(cells.some((c) => c.ovulation)).toBe(false);
    expect(cells.some((c) => c.period === 'recorded')).toBe(true);
    expect(dialDays(6, 28, 5, true).some((d) => d.kind === 'ovulation')).toBe(false);
    expect(bestDays(on, 2026, 12, TODAY)).toEqual([]);
  });

  test('il termometro sta al centro e si sposta solo con gli umori', () => {
    for (let i = 0; i < 28; i++) expect(dayState(on, addDays('2026-12-05', i), TODAY)!.reading.value).toBe(2);
    const moods = ['2026-08-27', '2026-09-24', '2026-10-22', '2026-11-19'].reduce((s, d) => setMood(s, d, 'piccante'), on);
    expect(dayState(moods, '2026-12-17', '2026-12-17')!.reading.value).toBeGreaterThan(2);
  });

  test('fuori dalla mestruazione solo consigli senza fase', () => {
    for (let i = 5; i < 28; i++) {
      const tip = summarize(on, addDays('2026-12-05', i), italian.tips).tip;
      expect(tip).not.toBeNull();
      expect(tip!.phases).toBeUndefined();
    }
  });

  test('spento, non cambia niente', () => {
    expect(dayState(updateSettings(on, { hormonal: false }), '2026-12-19', TODAY)!.phase).toBe('ovulazione');
  });
});

describe('previsto e reale', () => {
  test('confronta ogni inizio con la previsione fatta dai soli cicli precedenti', () => {
    const e = predictionErrors(cycles('2026-08-01', [28, 31, 28]));
    expect(e[0].error).toBe(0);
    expect(e[1].error).toBe(3);
    // la media pesata di 28 e 31 è 30: il terzo arriva 2 giorni prima
    expect(e[2].error).toBe(-2);
    expect(averageError(cycles('2026-08-01', [28, 31, 28]))).toBe(2);
    expect(averageError(cycles('2026-08-01', [28, 31]))).toBeNull();
  });

  test('salta le durate implausibili e il primo ciclo', () => {
    expect(predictionErrors(cycles('2026-01-01', [90, 28]))).toHaveLength(1);
    const h = cycleHistory(withCycles('2026-08-01', [28, 31]), '2026-12-10');
    expect(h.map((x) => x.error)).toEqual([3, 0, null]);
  });
});

describe('consigli dell’utente', () => {
  const mine = addTip(regular, '  Portala a ballare. ', 2, TODAY);

  test('niente doppioni né testi vuoti; entra nella raccolta dal giorno dopo', () => {
    expect(mine.notes.tips).toHaveLength(1);
    expect(addTip(mine, 'portala a ballare.', 4, TODAY)).toBe(mine);
    expect(addTip(mine, '   ', 4, TODAY)).toBe(mine);
    expect(withCustomTips([], mine.notes, TODAY)).toEqual([]);
    expect(withCustomTips([], mine.notes, '2026-12-11')).toHaveLength(1);
    expect(summarize(mine, TODAY, italian.tips).tip).toEqual(summarize(regular, TODAY, italian.tips).tip);
  });

  test('prima o poi esce come consiglio del giorno', () => {
    const s = updateSettings(mine, { hormonal: true });
    const shown = Array.from({ length: 60 }, (_, i) => summarize(s, addDays('2026-12-11', i), italian.tips).tip?.id);
    expect(shown).toContain(mine.notes.tips[0].id);
  });

  test('togliere un consiglio non cambia quello del giorno, se era un altro', () => {
    const two = addTip(mine, 'Cucina tu.', 2, TODAY);
    const { id } = two.notes.tips[1];
    for (let i = 0; i < 60; i++) {
      const day = addDays('2026-12-11', i);
      const before = summarize(two, day, italian.tips).tip;
      if (before?.id !== id) expect(summarize(removeTip(two, id), day, italian.tips).tip).toEqual(before);
    }
  });

  test('oltre cento idee e consigli, nessuno si perde', () => {
    let s = regular;
    for (let i = 0; i < 120; i++) s = addTip(addGift(s, `idea ${i}`, TODAY), `consiglio ${i}`, 2, TODAY);
    const back = parseBackup(serialize(s));
    expect([back.notes.gifts.length, back.notes.tips.length]).toEqual([120, 120]);
  });

  test('toglierlo cancella anche i suoi voti e i giorni in cui è stato seguito', () => {
    const { id } = mine.notes.tips[0];
    const used = toggleDone(voteTip(mine, id, '2026-12-11', 1), id, '2026-12-11');
    const after = removeTip(used, id);
    expect([after.notes.tips, after.votes, after.done]).toEqual([[], [], []]);
  });
});

describe('idee regalo', () => {
  const base = updateNotes(updateSettings(regular, { onboarded: true }), { dates: [{ label: 'il suo compleanno', date: '12-28' }] });
  const s = addGift(base, 'un corso di ceramica', TODAY);

  test('ricompaiono solo vicino a una data e finché non sono regalate', () => {
    expect(giftReminder(s.notes, TODAY)?.gifts).toHaveLength(1);
    expect(giftReminder(base.notes, TODAY)).toBeNull();
    expect(giftReminder(s.notes, '2026-12-01')).toBeNull();
    expect(giftReminder(toggleGiven(s, 'un corso di ceramica').notes, TODAY)).toBeNull();
    expect(removeGift(s, 'un corso di ceramica').notes.gifts).toEqual([]);
    expect(addGift(s, 'Un corso di ceramica', TODAY)).toBe(s);
  });

  test('la notifica arriva due settimane prima e non nomina l’idea', () => {
    const plan = planNotifications(s, TODAY, italian.notifications);
    const gift = plan.find((n) => n.kind === 'gift')!;
    expect(gift.date).toBe('2026-12-14');
    expect(gift.body).toBe('Tra due settimane il suo compleanno: rivedi le idee regalo.');
    expect(plan.map((n) => n.body).join()).not.toContain('ceramica');
    expect(planNotifications(base, TODAY, italian.notifications).some((n) => n.kind === 'gift')).toBe(false);
  });
});

describe('consigli seguiti', () => {
  test('si segna e si toglie, una volta al giorno', () => {
    const s = toggleDone(regular, 'cocc-01', TODAY);
    expect(isDone(s, 'cocc-01', TODAY)).toBe(true);
    expect(isDone(toggleDone(s, 'cocc-01', TODAY), 'cocc-01', TODAY)).toBe(false);
  });

  test('conta il buon umore del giorno dopo, e tace con pochi dati', () => {
    let s = regular;
    const log = (d: string, m: Mood) => (s = setMood(s, d, m));
    for (let i = 0; i < 10; i++) {
      const day = addDays('2026-11-01', i * 2);
      s = toggleDone(s, 'cocc-01', day);
      log(addDays(day, 1), i < 8 ? 'serena' : 'giu');
      if (i > 0) log(day, i < 4 ? 'affettuosa' : 'stanca');
      if (i === 3) expect(followedEffect(s, TODAY)).toBeNull();
    }
    expect(followedEffect(s, TODAY)).toEqual({ good: 8, count: 10, otherGood: 3, otherCount: 9 });
    expect(insights(s, TODAY).some((i) => i.kind === 'followed')).toBe(true);
    expect(followedTips(s)[0]).toEqual({ tipId: 'cocc-01', date: '2026-11-19', nextMood: 'giu' });
  });
});

test('un backup della versione 3 resta importabile e quello nuovo fa il giro completo', () => {
  const v3 = '{"format":"lunaria-backup","version":3,"cycles":[],"days":[],"notes":{"food":"sushi","dates":[]}}';
  expect(parseBackup(v3)).toMatchObject({ done: [], notes: { food: 'sushi', tips: [], gifts: [] }, settings: { hormonal: false } });
  const s = toggleDone(addGift(addTip(regular, 'Portala a ballare.', 3, TODAY), 'un libro', TODAY), 'x', TODAY);
  expect(parseBackup(serialize(s))).toEqual(s);
});
