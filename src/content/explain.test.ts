import { LANGUAGES } from '../domain/language';
import { HORMONES } from '../domain/hormones';
import { MOMENTS } from '../domain/moment';
import { SIGNALS } from '../domain/types';
import { DAY_SOURCES, REVISED, SIGNAL_SOURCES } from './explain.it';
import { STRINGS } from './index';

const momentParts = ['body', 'feel', 'help', 'after'] as const;
const signalParts = ['causes', 'duration', 'help', 'doctor'] as const;

/** Tutte le frasi di giorno e segnali, in una lingua. */
function sentences(l: (typeof LANGUAGES)[number]): string[] {
  const { day, signals } = STRINGS[l].explain;
  return [
    ...MOMENTS.flatMap((m) => [day.moments[m].lead, ...momentParts.flatMap((p) => day.moments[m][p])]),
    ...SIGNALS.flatMap((s) => [signals.texts[s].lead, ...signalParts.flatMap((p) => signals.texts[s][p])]),
  ];
}

describe('oggi, segnali e ormoni spiegati', () => {
  test.each(LANGUAGES)('%s: ogni momento e ogni segnale ha tutti i capitoli', (l) => {
    const { day, signals } = STRINGS[l].explain;
    expect(Object.keys(day.moments).sort()).toEqual([...MOMENTS].sort());
    expect(Object.keys(signals.texts).sort()).toEqual([...SIGNALS].sort());
    for (const m of MOMENTS) {
      expect(day.moments[m].title).toBeTruthy();
      for (const part of momentParts) expect(day.moments[m][part].length).toBeGreaterThan(0);
    }
    for (const s of SIGNALS) for (const part of signalParts) expect(signals.texts[s][part].length).toBeGreaterThan(0);
    for (const text of sentences(l)) expect(text).toMatch(/\S.*\.$/);
  });

  test.each(LANGUAGES)('%s: ogni momento ha titolo e testi suoi', (l) => {
    const moments = MOMENTS.map((m) => STRINGS[l].explain.day.moments[m]);
    expect(new Set(moments.map((m) => m.title)).size).toBe(MOMENTS.length);
    expect(new Set(moments.map((m) => m.lead)).size).toBe(MOMENTS.length);
    expect(new Set(moments.map((m) => m.body.join(' '))).size).toBe(MOMENTS.length);
  });

  test('italiano: niente parole vietate dalle regole del copy', () => {
    for (const text of sentences('it')) expect(text).not.toMatch(/davvero|\bver[ie]\b|ogni volta|alla volta|—/i);
  });

  test.each(LANGUAGES)('%s: nessun giorno è detto sicuro', (l) => {
    for (const text of sentences(l)) expect(text).not.toMatch(/giorn[oi] sicur|safe day|d[ií]as? segur/i);
  });

  test('ogni segnale ha le sue fonti e la revisione ha una data', () => {
    for (const s of SIGNALS) expect(SIGNAL_SOURCES[s].length).toBeGreaterThan(0);
    expect(DAY_SOURCES.length).toBeGreaterThan(0);
    expect(REVISED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test.each(LANGUAGES)('%s: gli ormoni hanno nomi diversi e la prossima tappa ha tutte le forme', (l) => {
    const { day, hormones } = STRINGS[l].explain;
    expect(new Set(HORMONES.map((h) => hormones.names[h])).size).toBe(HORMONES.length);
    const forms = [day.period(0, true), day.period(1, true), day.period(6, true), day.period(6, false), day.ovulation(3, 7)];
    expect(new Set(forms).size).toBe(forms.length);
    for (const f of forms) expect(f).toMatch(/\.$/);
  });
});
