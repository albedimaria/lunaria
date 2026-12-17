import { NOTIFICATION_LINES } from '../content/notifications';
import { addDays, compareDates } from './date';
import { applyWeeklyCap, HORIZON_DAYS, planNotifications, type PlannedNotification } from './notifications';
import { PLANTS } from './phase';
import { DEFAULT_SETTINGS, EMPTY_NOTES, PHASES, type AppState, type Settings } from './types';

function state(starts: string[], settings: Partial<Settings> = {}): AppState {
  return {
    cycles: starts.map((start) => ({ start, end: null })),
    days: [],
    votes: [],
    settings: { ...DEFAULT_SETTINGS, onboarded: true, ...settings },
    notes: EMPTY_NOTES,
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
    const banned = [...PHASES, ...Object.values(PLANTS), 'giorno', 'fase', 'ovul', 'mestru']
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
