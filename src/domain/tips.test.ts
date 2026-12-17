import { addDays } from './date';
import { candidates, pickTip, voteWeight } from './tips';
import type { Tip, TipVote } from './types';

const tips: Tip[] = [
  { id: 'a', text: 'A', band: 0 },
  { id: 'b', text: 'B', band: 0 },
  { id: 'c', text: 'C', band: 0, phases: ['premestruale'] },
  { id: 'd', text: 'D', band: 4 },
];

function frequency(votes: TipVote[], runs = 2000): Record<string, number> {
  const out: Record<string, number> = {};
  for (let i = 0; i < runs; i++) {
    const t = pickTip({ tips, band: 0, phase: 'mestruale', date: addDays('2026-01-01', i), votes });
    if (t) out[t.id] = (out[t.id] ?? 0) + 1;
  }
  return out;
}

describe('selezione dei consigli', () => {
  test('filtra per fascia e fase', () => {
    expect(candidates(tips, 0, 'mestruale').map((t) => t.id)).toEqual(['a', 'b']);
    expect(candidates(tips, 0, 'premestruale').map((t) => t.id)).toEqual(['a', 'b', 'c']);
    expect(candidates(tips, 4, 'ovulazione').map((t) => t.id)).toEqual(['d']);
  });

  test('stesso giorno, stesso consiglio', () => {
    const args = { tips, band: 0 as const, phase: 'mestruale' as const, date: '2026-12-17', votes: [] };
    expect(pickTip(args)?.id).toBe(pickTip(args)?.id);
  });

  test('senza voti la scelta è circa uniforme', () => {
    const f = frequency([]);
    expect(f.a / f.b).toBeGreaterThan(0.8);
    expect(f.a / f.b).toBeLessThan(1.25);
  });

  test('👍 torna più spesso, 👎 meno', () => {
    const up = frequency([{ tipId: 'a', date: '2026-01-01', vote: 1 }]);
    expect(up.a / up.b).toBeGreaterThan(1.6);
    const down = frequency([{ tipId: 'a', date: '2026-01-01', vote: -1 }]);
    expect(down.a / down.b).toBeLessThan(0.65);
  });

  test('peso limitato tra 1/8 e 8', () => {
    expect(voteWeight(0)).toBe(1);
    expect(voteWeight(10)).toBe(8);
    expect(voteWeight(-10)).toBe(0.125);
  });

  test('evita i consigli recenti se possibile', () => {
    const t = pickTip({ tips, band: 0, phase: 'mestruale', date: '2026-12-17', votes: [], recent: ['a'] });
    expect(t?.id).toBe('b');
  });
});

describe('consiglio di oggi', () => {
  it('non cambia dopo un voto dato oggi', () => {
    const { summarize } = require('./summary') as typeof import('./summary');
    const { TIPS } = require('../content/tips') as typeof import('../content/tips');
    const state = { ...require('./types').EMPTY_STATE, cycles: [{ start: '2026-12-01', end: null }] };
    const before = summarize(state, '2026-12-17', TIPS).tip!;
    const voted = { ...state, votes: [{ tipId: before.id, date: '2026-12-17', vote: -1 }] };
    expect(summarize(voted, '2026-12-17', TIPS).tip!.id).toBe(before.id);
  });
});
