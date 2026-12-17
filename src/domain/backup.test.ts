import { BackupError, parseBackup, serialize } from './backup';
import { DEFAULT_SETTINGS, EMPTY_STATE, type AppState } from './types';

const state: AppState = {
  cycles: [{ start: '2026-12-05', end: null }, { start: '2026-11-07', end: '2026-11-11' }],
  days: [{ date: '2026-12-17', mood: 'piccante', intimacy: true }],
  votes: [{ tipId: 'a', date: '2026-12-17', vote: 1 }],
  settings: { ...DEFAULT_SETTINGS, onboarded: true },
};

describe('backup JSON', () => {
  test('round-trip: lo stato torna identico (normalizzato)', () => {
    const back = parseBackup(serialize(state));
    expect(back.cycles.map((c) => c.start)).toEqual(['2026-11-07', '2026-12-05']);
    expect(parseBackup(serialize(back))).toEqual(back);
    expect(back.days).toEqual(state.days);
    expect(back.settings).toEqual(state.settings);
  });

  test('stato vuoto', () => {
    expect(parseBackup(serialize(EMPTY_STATE))).toEqual(EMPTY_STATE);
  });

  test.each([
    ['non JSON', 'ciao'],
    ['altro formato', '{"format":"altro"}'],
    ['versione futura', '{"format":"lunaria-backup","version":99,"cycles":[],"days":[]}'],
    ['data sbagliata', '{"format":"lunaria-backup","version":1,"cycles":[{"start":"2026-13-01"}],"days":[]}'],
    ['umore sconosciuto', '{"format":"lunaria-backup","version":1,"cycles":[],"days":[{"date":"2026-12-01","mood":"felice"}]}'],
    ['fine prima dell’inizio', '{"format":"lunaria-backup","version":1,"cycles":[{"start":"2026-12-05","end":"2026-12-01"}],"days":[]}'],
  ])('rifiuta: %s', (_, json) => {
    expect(() => parseBackup(json)).toThrow(BackupError);
  });

  test('impostazioni mancanti: default', () => {
    const s = parseBackup('{"format":"lunaria-backup","version":1,"cycles":[],"days":[]}');
    expect(s.settings).toEqual(DEFAULT_SETTINGS);
  });
});

describe('backup con doppioni', () => {
  it('tiene una sola riga per data, ciclo e voto', () => {
    const dup: AppState = {
      ...EMPTY_STATE,
      cycles: [{ start: '2026-11-01', end: null }, { start: '2026-11-01', end: '2026-11-05' }],
      days: [
        { date: '2026-11-02', mood: 'serena', intimacy: false },
        { date: '2026-11-02', mood: 'stanca', intimacy: true },
      ],
      votes: [
        { tipId: 'a', date: '2026-11-02', vote: 1 },
        { tipId: 'a', date: '2026-11-02', vote: -1 },
      ],
    };
    const back = parseBackup(serialize(dup, new Date('2026-12-17T00:00:00Z')));
    expect(back.cycles).toEqual([{ start: '2026-11-01', end: '2026-11-05' }]);
    expect(back.days).toEqual([{ date: '2026-11-02', mood: 'stanca', intimacy: true }]);
    expect(back.votes).toHaveLength(1);
  });
});
