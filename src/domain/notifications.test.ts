import { it as italian } from '../content/it';
import { addDays, compareDates } from './date';
import { applyWeeklyCap, HORIZON_DAYS, MAX_LATE, planNotifications, type PlannedNotification } from './notifications';
import { DEFAULT_SETTINGS, EMPTY_NOTES, PHASES, type AppState, type Settings } from './types';

const NOTIFICATION_LINES = italian.notifications;

function state(starts: string[], settings: Partial<Settings> = {}): AppState {
  return {
    cycles: starts.map((start) => ({ start, end: null })),
    days: [],
    votes: [],
    done: [],
    // la luna piena ha i suoi test in fondo: qui resta spenta, per non entrare negli altri conteggi
    settings: { ...DEFAULT_SETTINGS, onboarded: true, notifyMoon: false, ...settings },
    notes: EMPTY_NOTES,
    bookmarks: [],
    quiz: [],
  };
}

const plan = (s: AppState, today: string, horizon = HORIZON_DAYS) =>
  planNotifications(s, today, NOTIFICATION_LINES, horizon);

function maxInAnyWeek(ns: PlannedNotification[]): number {
  let max = 0;
  for (const n of ns) {
    const end = addDays(n.date, 6);
    const count = ns.filter((m) => compareDates(m.date, n.date) >= 0 && compareDates(m.date, end) <= 0).length;
    max = Math.max(max, count);
  }
  return max;
}

const allBodies = (): string[] => [
  ...Object.values(NOTIFICATION_LINES.band).flat(),
  ...NOTIFICATION_LINES.arriving,
  NOTIFICATION_LINES.arrivingWithSupplies.replace('{nota}', 'tisane e cioccolato'),
  NOTIFICATION_LINES.dateSoon.replace('{nota}', 'il suo compleanno'),
  NOTIFICATION_LINES.lateFirst,
  ...NOTIFICATION_LINES.late,
  NOTIFICATION_LINES.discreet,
];

describe('piano delle notifiche', () => {
  test('cambio di fascia: notifica il giorno in cui la fascia cambia', () => {
    // ciclo iniziato il 1/12: giorno 6 (6/12) esce dalla mestruazione e sale di fascia
    const ns = plan(state(['2026-12-01']), '2026-12-03', 7);
    const band = ns.filter((n) => n.kind === 'band');
    expect(band.map((n) => n.date)).toContain('2026-12-06');
    expect(NOTIFICATION_LINES.band[1]).toContain(band.find((n) => n.date === '2026-12-06')?.body);
  });

  test('ciclo in arrivo: due giorni prima della previsione', () => {
    const ns = plan(state(['2026-12-01']), '2026-12-20');
    const arriving = ns.filter((n) => n.kind === 'arriving');
    expect(arriving.map((n) => n.date)).toEqual(['2026-12-27']);
    expect(arriving[0].periodActions).toBe(false);
    expect(arriving[0].moodActions).toBe(false);
  });

  test('ciclo in arrivo con le scorte nelle note: la lista entra nella frase', () => {
    const s = { ...state(['2026-12-01']), notes: { ...EMPTY_NOTES, supplies: 'tisane, cioccolato fondente' } };
    const arriving = plan(s, '2026-12-20').filter((n) => n.kind === 'arriving');
    expect(arriving).toHaveLength(1);
    expect(arriving[0].body).toBe('Nei prossimi giorni tieni in casa: tisane, cioccolato fondente.');
    // la versione discreta nasconde anche la lista
    const discreet = plan({ ...s, settings: { ...s.settings, discreet: true } }, '2026-12-20');
    expect(discreet.find((n) => n.kind === 'arriving')?.body).toBe(NOTIFICATION_LINES.discreet);
  });

  test('le azioni dell’umore stanno solo sulle notifiche del termometro', () => {
    const ns = plan(state(['2026-12-01'], { daily: true }), '2026-12-03', 14);
    for (const n of ns) expect(n.moodActions).toBe(n.kind === 'band' || n.kind === 'daily');
    expect(ns.some((n) => n.moodActions)).toBe(true);
    const discreet = plan(state(['2026-12-01'], { daily: true, discreet: true }), '2026-12-03', 14);
    expect(discreet.some((n) => n.moodActions)).toBe(false);
  });

  test('ritardo: dal giorno dopo la previsione, con le azioni', () => {
    const ns = plan(state(['2026-12-01']), '2026-12-28');
    const late = ns.filter((n) => n.kind === 'late');
    expect(late[0]).toMatchObject({ date: '2026-12-30', body: 'Ciclo previsto ieri.', periodActions: true });
    expect(late.length).toBeGreaterThan(1);
    expect(late[1].body).not.toBe('Ciclo previsto ieri.');
  });

  test('se l’app resta chiusa un mese, le notifiche continuano ad arrivare', () => {
    const ns = plan(state(['2026-12-01']), '2026-12-03');
    expect(ns.some((n) => n.date > '2027-01-03')).toBe(true);
    // il ritardo non insiste all'infinito
    expect(ns.filter((n) => n.kind === 'late')).toHaveLength(MAX_LATE);
    expect(maxInAnyWeek(ns)).toBeLessThanOrEqual(3);
  });

  test('date importanti: tre giorni prima, anche senza cicli', () => {
    const notes = { ...EMPTY_NOTES, dates: [{ label: 'il suo compleanno', date: '12-24' }] };
    const ns = plan({ ...state([]), notes }, '2026-12-17');
    expect(ns).toMatchObject([{ kind: 'date', date: '2026-12-21', body: 'Tra tre giorni: il suo compleanno.', periodActions: false, moodActions: false }]);
    // ha la precedenza sul resto e resta una al giorno
    const full = plan({ ...state(['2026-12-01'], { daily: true }), notes }, '2026-12-17');
    expect(full.filter((n) => n.date === '2026-12-21').map((n) => n.kind)).toEqual(['date']);
    const discreet = plan({ ...state([], { discreet: true }), notes }, '2026-12-17');
    expect(discreet[0].body).toBe(NOTIFICATION_LINES.discreet);
  });

  test('già in ritardo: nessun «in arrivo», il ritardo continua', () => {
    const ns = plan(state(['2026-11-01']), '2026-12-05');
    expect(ns.some((n) => n.kind === 'arriving')).toBe(false);
    expect(ns.filter((n) => n.kind === 'late').length).toBeGreaterThan(0);
  });

  test('al massimo 3 a settimana senza la giornaliera, una al giorno', () => {
    for (let i = 0; i < 60; i++) {
      const today = addDays('2026-12-01', i);
      const ns = plan(state(['2026-10-06', '2026-11-03', '2026-12-01']), today, 21);
      expect(maxInAnyWeek(ns)).toBeLessThanOrEqual(3);
      expect(new Set(ns.map((n) => n.date)).size).toBe(ns.length);
    }
  });

  test('il limite tiene il ritardo prima di tutto', () => {
    const kept = applyWeeklyCap([
      { date: '2026-12-01', kind: 'band' as const },
      { date: '2026-12-02', kind: 'band' as const },
      { date: '2026-12-03', kind: 'band' as const },
      { date: '2026-12-04', kind: 'late' as const },
    ]);
    expect(kept).toHaveLength(3);
    expect(kept.some((k) => k.kind === 'late')).toBe(true);
  });

  test('con la giornaliera: una notifica ogni giorno', () => {
    const ns = plan(state(['2026-12-01'], { daily: true }), '2026-12-03', 10);
    expect(ns).toHaveLength(10);
  });

  test('testo senza giorno né fase', () => {
    const banned = [...PHASES, ...Object.values(italian.plants), 'giorno', 'fase', 'ovul', 'mestru']
      .map((w) => w.toLowerCase());
    for (const body of allBodies()) {
      expect(body).not.toMatch(/\d/);
      for (const w of banned) expect(body.toLowerCase()).not.toContain(w);
      // una frase sola
      expect(body.replace(/\.$/, '')).not.toMatch(/[.!?]/);
    }
  });

  test('versione discreta: solo «Nuovo aggiornamento»', () => {
    const ns = plan(state(['2026-12-01'], { discreet: true }), '2026-12-20');
    expect(ns.length).toBeGreaterThan(0);
    for (const n of ns) expect(n.body).toBe('Nuovo aggiornamento');
  });

  test('notifiche spente o nessun ciclo: niente', () => {
    expect(plan(state(['2026-12-01'], { notificationsEnabled: false }), '2026-12-20')).toEqual([]);
    expect(plan(state([]), '2026-12-20')).toEqual([]);
  });

  test("all'ora scelta", () => {
    const ns = plan(state(['2026-12-01'], { notificationHour: 21 }), '2026-12-20');
    for (const n of ns) expect(n.hour).toBe(21);
  });
});

describe('luna piena e scelta delle notifiche', () => {
  test('tre giorni prima della luna piena, anche senza cicli', () => {
    // luna piena il 3 marzo 2026
    const ns = plan(state([], { notifyMoon: true }), '2026-02-20', 20);
    expect(ns).toMatchObject([{ id: 'moon-2026-02-28', kind: 'moon', date: '2026-02-28', body: 'Tra tre giorni c’è la luna piena.' }]);
  });

  test('con una nota sulla luna piena, la notifica la riporta', () => {
    const s = { ...state([], { notifyMoon: true }), notes: { ...EMPTY_NOTES, moon: { ...EMPTY_NOTES.moon, piena: 'dorme poco.' } } };
    expect(plan(s, '2026-02-20', 20)[0].body).toBe('Tra tre giorni c’è la luna piena: dorme poco.');
  });

  test('nella versione discreta resta il testo unico', () => {
    const ns = plan(state([], { notifyMoon: true, discreet: true }), '2026-02-20', 20);
    expect(ns.map((n) => n.body)).toEqual([NOTIFICATION_LINES.discreet]);
  });

  test('ogni gruppo si spegne da solo', () => {
    const notes = { ...EMPTY_NOTES, dates: [{ label: 'il suo compleanno', date: '12-24' }] };
    const kinds = (settings: Partial<Settings>) =>
      new Set(plan({ ...state(['2026-11-03', '2026-12-01'], { notifyMoon: true, ...settings }), notes }, '2026-12-17').map((n) => n.kind));
    const all = kinds({});
    expect([...all].sort()).toEqual(['arriving', 'band', 'date', 'late', 'moon']);
    expect(kinds({ notifyMoon: false }).has('moon')).toBe(false);
    expect(kinds({ notifyDates: false }).has('date')).toBe(false);
    expect(kinds({ notifyBand: false }).has('band')).toBe(false);
    const noCycle = kinds({ notifyCycle: false });
    expect(noCycle.has('arriving') || noCycle.has('late')).toBe(false);
  });
});
