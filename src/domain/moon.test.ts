import { addDays, diffDays } from './date';
import { fullMoonsBetween, moonOn, moonSummary, nextMoon, phaseInstant } from './moon';

const MINUTE = 60_000;
/** Lunazione più vicina a un istante: intera per la luna nuova, con mezzo per la piena. */
const lunation = (iso: string, full: boolean) => {
  const k = (Date.parse(iso) / 86_400_000 + 2440587.5 - 2451550.09766) / 29.530588861;
  return full ? Math.round(k - 0.5) + 0.5 : Math.round(k);
};

describe('istanti di luna nuova e piena', () => {
  it.each([
    ['2000-01-06T18:14:00Z', false],
    ['2024-04-08T18:21:00Z', false],
    ['2025-03-14T06:55:00Z', true],
    ['2026-03-03T11:38:00Z', true],
  ])('%s', (iso, full) => {
    const got = phaseInstant(lunation(iso, full));
    expect(Math.abs(got - Date.parse(iso))).toBeLessThan(10 * MINUTE);
  });
});

describe('la luna di un giorno', () => {
  // date lontane dalla mezzanotte in ogni fuso tra UTC-8 e UTC+8
  it('il giorno della luna piena è «piena» ed è illuminata quasi del tutto', () => {
    const m = moonOn('2026-03-03');
    expect(m.phase).toBe('piena');
    expect(m.lit).toBeGreaterThan(0.99);
  });

  it('prima della piena cresce, dopo cala', () => {
    expect(moonOn('2026-02-25')).toMatchObject({ phase: 'crescente', waxing: true });
    expect(moonOn('2026-03-08')).toMatchObject({ phase: 'calante', waxing: false });
  });

  it('la parte illuminata sale ogni giorno fino alla piena', () => {
    let prev = -1;
    for (let d = '2026-02-19'; d <= '2026-03-03'; d = addDays(d, 1)) {
      const { lit } = moonOn(d);
      expect(lit).toBeGreaterThan(prev);
      prev = lit;
    }
  });

  it('ogni lunazione ha un solo giorno di luna piena e uno di luna nuova', () => {
    const days = Array.from({ length: 365 }, (_, i) => moonOn(addDays('2026-01-01', i)).phase);
    const full = days.filter((p) => p === 'piena').length;
    const dark = days.filter((p) => p === 'nuova').length;
    expect(full === 12 || full === 13).toBe(true);
    expect(dark === 12 || dark === 13).toBe(true);
  });
});

describe('prossime lune', () => {
  it('oggi vale, se la luna piena è oggi', () => {
    expect(nextMoon('2026-03-03', 'piena')).toBe('2026-03-03');
    expect(nextMoon('2026-03-04', 'piena')).not.toBe('2026-03-03');
  });

  it('due lune piene distano 29 o 30 giorni', () => {
    const moons = fullMoonsBetween('2026-01-01', '2026-12-31');
    for (let i = 1; i < moons.length; i++) {
      const gap = diffDays(moons[i - 1], moons[i]);
      expect(gap === 29 || gap === 30).toBe(true);
    }
  });

  it('il riepilogo guarda alla prossima luna che non sia oggi', () => {
    const s = moonSummary('2026-03-03');
    expect(s.nextFull).toBe('2026-03-03');
    expect(s.upcoming.kind).toBe('nuova');
    expect(s.upcoming.inDays).toBe(diffDays('2026-03-03', s.upcoming.date));
    expect(s.upcoming.inDays).toBeGreaterThan(12);
  });
});
