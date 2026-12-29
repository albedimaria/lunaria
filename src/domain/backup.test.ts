import { BackupError, parseBackup, serialize } from './backup';
import { DEFAULT_SETTINGS, EMPTY_PROFILE, EMPTY_STATE, type AppState } from './types';

const state: AppState = {
  cycles: [{ start: '2026-12-05', end: null }, { start: '2026-11-07', end: '2026-11-11' }],
  days: [{ date: '2026-12-17', mood: 'piccante', intimacy: true }],
  votes: [{ tipId: 'a', date: '2026-12-17', vote: 1 }],
  done: [{ tipId: 'a', date: '2026-12-17' }],
  settings: { ...DEFAULT_SETTINGS, onboarded: true },
  notes: {
    food: 'il sushi',
    flowers: 'le peonie',
    cheer: '',
    supplies: 'tisane',
    dates: [{ label: 'Anniversario', date: '06-21' }],
    tips: [{ id: 'mio-1', text: 'Portala a ballare.', band: 3, added: '2026-12-10' }],
    gifts: [{ text: 'un corso di ceramica', added: '2026-12-01', given: false }],
    moon: { nuova: '', crescente: '', piena: 'dorme poco', calante: '' },
    profile: { ...EMPTY_PROFILE, comfort: 'una coperta e una serie', closeness: 'compagnia', updated: '2026-12-20' },
  },
  bookmarks: ['pillola', 'crampi'],
  quiz: [{ date: '2026-12-20', questionId: 'q-01', choice: 2 }],
};

describe('backup JSON', () => {
  test('round-trip: lo stato torna identico (normalizzato)', () => {
    const back = parseBackup(serialize(state));
    expect(back.cycles.map((c) => c.start)).toEqual(['2026-11-07', '2026-12-05']);
    expect(parseBackup(serialize(back))).toEqual(back);
    expect(back.days).toEqual(state.days);
    expect(back.settings).toEqual(state.settings);
  });

  test('le note sopravvivono al round-trip', () => {
    expect(parseBackup(serialize(state)).notes).toEqual(state.notes);
  });

  test('un backup della versione 1 (senza note) resta importabile', () => {
    const v1 = JSON.stringify({
      format: 'lunaria-backup',
      version: 1,
      exportedAt: '2026-12-17T10:00:00.000Z',
      cycles: [{ start: '2026-11-07', end: '2026-11-11' }],
      days: [{ date: '2026-11-08', mood: 'stanca', intimacy: true }],
      votes: [{ tipId: 'cocc-01', date: '2026-11-08', vote: 1 }],
      settings: { onboarded: true, notificationHour: 20 },
    });
    const s = parseBackup(v1);
    expect(s.cycles).toEqual([{ start: '2026-11-07', end: '2026-11-11' }]);
    expect(s.days).toEqual([{ date: '2026-11-08', mood: 'stanca', intimacy: true }]);
    expect(s.settings.notificationHour).toBe(20);
    expect(s.notes).toEqual(EMPTY_STATE.notes);
    // e riesportato diventa un backup della versione corrente con lo stesso contenuto
    expect(parseBackup(serialize(s))).toEqual(s);
  });

  test('un backup della versione 4 resta importabile: segnalibri, quiz e scheda partono vuoti', () => {
    const { profile, ...oldNotes } = state.notes;
    const v4 = JSON.stringify({
      format: 'lunaria-backup',
      version: 4,
      exportedAt: '2026-12-20T10:00:00.000Z',
      cycles: state.cycles,
      days: [{ date: '2026-12-17', mood: 'piccante', intimacy: true, signals: ['dolori', 'gonfiore'] }],
      votes: state.votes,
      done: state.done,
      settings: state.settings,
      notes: oldNotes,
    });
    const s = parseBackup(v4);
    expect(s.cycles).toHaveLength(2);
    expect(s.days[0].signals).toEqual(['dolori', 'gonfiore']);
    expect(s.votes).toEqual(state.votes);
    expect(s.done).toEqual(state.done);
    expect(s.settings).toEqual(state.settings);
    expect(s.notes).toEqual({ ...state.notes, profile: EMPTY_PROFILE });
    expect(profile.comfort).toBeTruthy();
    expect(s.bookmarks).toEqual([]);
    expect(s.quiz).toEqual([]);
    expect(parseBackup(serialize(s))).toEqual(s);
  });

  test('i dati della versione 5 sopravvivono al round-trip', () => {
    const s: AppState = { ...state, days: [{ date: '2026-12-17', mood: null, intimacy: false, signals: ['nausea', 'schiena', 'seno', 'acne', 'voglie'] }] };
    const back = parseBackup(serialize(s));
    expect(back.days).toEqual(s.days);
    expect(back.bookmarks).toEqual(s.bookmarks);
    expect(back.quiz).toEqual(s.quiz);
    expect(back.notes.profile).toEqual(s.notes.profile);
  });

  test.each([
    ['segnalibri', { bookmarks: [3] }],
    ['quiz', { quiz: [{ date: '2026-12-20', questionId: 'q-01', choice: -1 }] }],
    ['scheda', { notes: { profile: { closeness: 'forse' } } }],
  ])('rifiuta: %s non validi', (_, extra) => {
    expect(() => parseBackup(JSON.stringify({ format: 'lunaria-backup', version: 5, cycles: [], days: [], ...extra }))).toThrow(BackupError);
  });

  test('note: data importante non valida', () => {
    const bad = '{"format":"lunaria-backup","version":2,"cycles":[],"days":[],"notes":{"dates":[{"label":"x","date":"02-30"}]}}';
    expect(() => parseBackup(bad)).toThrow(BackupError);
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
