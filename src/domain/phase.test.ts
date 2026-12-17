import { cycleDay, ovulationDay, phaseForDay, PLANTS } from './phase';
import type { Phase } from './types';

describe('fase per ogni giorno del ciclo', () => {
  test('ciclo da 28 con 5 di mestruazione', () => {
    const expected: Phase[] = [];
    for (let d = 1; d <= 28; d++) {
      if (d <= 5) expected.push('mestruale');
      else if (d < 13) expected.push('follicolare');
      else if (d <= 17) expected.push('ovulazione');
      else if (d <= 22) expected.push('luteale');
      else expected.push('premestruale');
    }
    const actual = Array.from({ length: 28 }, (_, i) => phaseForDay(i + 1, 28, 5));
    expect(actual).toEqual(expected);
  });

  test('ovulazione 14 giorni prima del ciclo successivo', () => {
    expect(ovulationDay(28)).toBe(15);
    expect(ovulationDay(32)).toBe(19);
  });

  test('ciclo da 32: più giorni follicolari', () => {
    expect(phaseForDay(16, 32, 5)).toBe('follicolare');
    expect(phaseForDay(17, 32, 5)).toBe('ovulazione');
    expect(phaseForDay(26, 32, 5)).toBe('luteale');
    expect(phaseForDay(27, 32, 5)).toBe('premestruale');
  });

  test('ciclo corto: la mestruazione ha la precedenza', () => {
    expect(phaseForDay(7, 21, 7)).toBe('mestruale');
    expect(phaseForDay(8, 21, 7)).toBe('ovulazione');
  });

  test('in ritardo resta premestruale', () => {
    expect(phaseForDay(29, 28, 5)).toBe('premestruale');
    expect(phaseForDay(40, 28, 5)).toBe('premestruale');
  });

  test('giorno del ciclo parte da 1', () => {
    expect(cycleDay('2026-12-05', '2026-12-05')).toBe(1);
    expect(cycleDay('2026-12-05', '2026-12-17')).toBe(13);
    expect(() => phaseForDay(0, 28, 5)).toThrow(RangeError);
  });

  test('ogni fase ha la sua pianta', () => {
    expect(PLANTS).toEqual({
      mestruale: 'Papavero',
      follicolare: 'Lunaria',
      ovulazione: 'Belladonna',
      luteale: 'Mandragora',
      premestruale: 'Aconito',
    });
  });
});
