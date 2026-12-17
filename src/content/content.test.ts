import { candidates } from '../domain/tips';
import { BANDS, PHASES } from '../domain/types';
import { TIPS } from './tips';

describe('raccolta dei consigli', () => {
  test('almeno 80 consigli, almeno 15 per fascia', () => {
    expect(TIPS.length).toBeGreaterThanOrEqual(80);
    for (const band of BANDS) expect(TIPS.filter((t) => t.band === band).length).toBeGreaterThanOrEqual(15);
  });

  test('id e testi unici', () => {
    expect(new Set(TIPS.map((t) => t.id)).size).toBe(TIPS.length);
    expect(new Set(TIPS.map((t) => t.text)).size).toBe(TIPS.length);
  });

  test('ogni fascia ha candidati per ogni fase', () => {
    for (const band of BANDS) for (const phase of PHASES) expect(candidates(TIPS, band, phase).length).toBeGreaterThan(5);
  });

  test('niente parole vietate dalle regole del copy', () => {
    const banned = [/davvero/i, /\bver[ie]\b/i, /ogni volta/i, /\balla volta\b/i, /peperoncino/i, /🌶/];
    for (const t of TIPS) for (const b of banned) expect(t.text).not.toMatch(b);
  });

  test('testi brevi, punto finale', () => {
    for (const t of TIPS) {
      expect(t.text.length).toBeLessThanOrEqual(80);
      expect(t.text).toMatch(/\.$/);
    }
  });
});
