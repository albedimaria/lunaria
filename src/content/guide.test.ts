import { LANGUAGES } from '../domain/language';
import { phaseForDay, phaseRange } from '../domain/phase';
import { PHASES } from '../domain/types';
import { STRINGS } from './index';

describe('schede delle fasi', () => {
  test.each(LANGUAGES)('%s: ogni fase ha definizione, ormoni e corpo, con testi completi', (l) => {
    for (const phase of PHASES) {
      const { name, short, lead, sections } = STRINGS[l].guide.phases[phase];
      expect(name && short && lead).toBeTruthy();
      expect(sections.length).toBeGreaterThanOrEqual(5);
      expect(new Set(sections.map((s) => s.title)).size).toBe(sections.length);
      const words = sections.flatMap((s) => s.text).join(' ').split(/\s+/).length;
      expect(words).toBeGreaterThan(200);
      for (const s of sections) for (const p of s.text) expect(p).toMatch(/\.$/);
    }
  });

  test('italiano: niente parole vietate dalle regole del copy', () => {
    const { guide } = STRINGS.it;
    const all = [...guide.intro, ...guide.general.flatMap((s) => s.text), ...PHASES.flatMap((p) => guide.phases[p].sections.flatMap((s) => s.text))];
    for (const text of all) expect(text).not.toMatch(/davvero|\bver[ie]\b|ogni volta|alla volta|—/i);
  });

  test('un giorno solo, più giorni', () => {
    expect(STRINGS.it.guide.days(8, 8, 23)).toBe('Giorno 8 in un ciclo di 23');
    expect(STRINGS.it.guide.days(18, 22, 28)).toBe('Giorni 18-22 in un ciclo di 28');
  });
});

describe('giorni di una fase', () => {
  test('ciclo da 28 con 5 di mestruazione', () => {
    expect(PHASES.map((p) => phaseRange(p, 28, 5))).toEqual([
      { from: 1, to: 5 },
      { from: 6, to: 12 },
      { from: 13, to: 17 },
      { from: 18, to: 22 },
      { from: 23, to: 28 },
    ]);
  });

  test('gli intervalli coprono il ciclo e concordano con phaseForDay', () => {
    for (let length = 18; length <= 45; length++) {
      for (const phase of PHASES) {
        const range = phaseRange(phase, length, 5);
        for (let day = 1; day <= length; day++) {
          expect(!!range && day >= range.from && day <= range.to).toBe(phaseForDay(day, length, 5) === phase);
        }
      }
    }
  });

  test('fase assente in un ciclo troppo breve', () => {
    expect(phaseRange('follicolare', 20, 6)).toBeNull();
  });
});
