import { HORMONES, hormoneLevel, hormonePeakDay, hormoneTrend } from './hormones';
import { ovulationDay } from './phase';

const LENGTHS = Array.from({ length: 46 }, (_, i) => i + 15);

describe('andamento tipico degli ormoni', () => {
  test('livelli tra 0 e 1, senza salti, con qualunque durata', () => {
    for (const length of LENGTHS) {
      for (const h of HORMONES) {
        let before = hormoneLevel(h, 1, length);
        for (let day = 1; day <= length; day += 0.05) {
          const v = hormoneLevel(h, day, length);
          expect(v).toBeGreaterThanOrEqual(0);
          expect(v).toBeLessThanOrEqual(1);
          expect(Math.abs(v - before)).toBeLessThan(0.1);
          before = v;
        }
      }
    }
  });

  test('ordine dei picchi: estrogeni, poi LH e FSH insieme, poi progesterone', () => {
    for (const length of LENGTHS.filter((l) => l >= 18)) {
      const ov = ovulationDay(length);
      expect(hormonePeakDay('estrogeni', length)).toBe(ov - 1);
      expect(hormonePeakDay('lh', length)).toBe(ov);
      expect(hormonePeakDay('fsh', length)).toBe(ov);
      expect(hormonePeakDay('progesterone', length)).toBe(ov + 7);
    }
  });

  test('gli estrogeni risalgono dopo l’ovulazione, sotto il primo picco', () => {
    expect(hormoneLevel('estrogeni', 22, 28)).toBeGreaterThan(hormoneLevel('estrogeni', 16.5, 28));
    expect(hormoneLevel('estrogeni', 22, 28)).toBeLessThan(hormoneLevel('estrogeni', 13.58, 28));
  });

  test('progesterone basso per tutta la prima metà, anche in un ciclo lungo', () => {
    for (const length of [24, 28, 38, 50]) {
      for (let d = 1; d <= ovulationDay(length) - 2; d++) expect(hormoneTrend('progesterone', d, length)).toBe('basso');
    }
  });

  test('prima del flusso estrogeni e progesterone scendono e l’FSH risale', () => {
    expect(hormoneTrend('estrogeni', 26, 28)).toBe('scende');
    expect(hormoneTrend('progesterone', 26, 28)).toBe('scende');
    expect(hormoneTrend('fsh', 26, 28)).toBe('sale');
  });

  test('un solo giorno è il massimo', () => {
    for (const h of HORMONES) {
      const days = Array.from({ length: 28 }, (_, i) => hormoneTrend(h, i + 1, 28)).filter((x) => x === 'massimo');
      expect(days).toHaveLength(1);
    }
  });
});
