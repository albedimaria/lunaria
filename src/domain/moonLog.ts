import { compareDates, type ISODate } from './date';
import { MIN_PHASE_CYCLES, MIN_PHASE_MOODS, MIN_SHARE } from './insights';
import { MOON_PHASES, moonOn, type MoonPhase } from './moon';
import { MOODS, SIGNALS, type AppState, type Mood, type Signal } from './types';

export interface MoonLogRow {
  /** Il quarto della lunazione: intorno alla nuova, crescente, intorno alla piena, calante. */
  quarter: MoonPhase;
  /** Giorni con un umore o un segnale. */
  days: number;
  /** Giorni con un umore. */
  moods: number;
  /**
   * L'umore più frequente, solo con abbastanza umori da lune diverse e se copre almeno metà dei giorni:
   * le stesse soglie usate per le fasi del ciclo.
   */
  top: { mood: Mood; count: number } | null;
  /** Giorni con ciascun segnale. */
  signals: Record<Signal, number>;
}

/**
 * Umori e segnali segnati, raggruppati per quarto della lunazione. È un conteggio, non una causa.
 * Restano fuori i quarti senza giorni segnati.
 */
export function moonLog(state: Pick<AppState, 'days'>, today: ISODate): MoonLogRow[] {
  const rows = new Map<MoonPhase, { moods: Map<Mood, number>; lunations: Set<number>; days: number; signals: Record<Signal, number> }>();
  for (const d of state.days) {
    const signals = d.signals ?? [];
    if ((!d.mood && !signals.length) || compareDates(d.date, today) > 0) continue;
    const { quarter, lunation } = moonOn(d.date);
    let row = rows.get(quarter);
    if (!row) {
      row = { moods: new Map(), lunations: new Set(), days: 0, signals: Object.fromEntries(SIGNALS.map((s) => [s, 0])) as Record<Signal, number> };
      rows.set(quarter, row);
    }
    row.days++;
    if (d.mood) {
      row.moods.set(d.mood, (row.moods.get(d.mood) ?? 0) + 1);
      row.lunations.add(lunation);
    }
    for (const s of SIGNALS) if (signals.includes(s)) row.signals[s]++;
  }
  return MOON_PHASES.flatMap((quarter) => {
    const row = rows.get(quarter);
    if (!row) return [];
    const moods = [...row.moods.values()].reduce((sum, n) => sum + n, 0);
    // a parità vince il primo nell'ordine degli umori, così il risultato non dipende dall'ordine dei giorni
    const mood = MOODS.reduce<Mood | null>((best, m) => ((row.moods.get(m) ?? 0) > (best ? row.moods.get(best)! : 0) ? m : best), null);
    const count = mood ? row.moods.get(mood)! : 0;
    const enough = moods >= MIN_PHASE_MOODS && row.lunations.size >= MIN_PHASE_CYCLES && count / moods >= MIN_SHARE;
    return [{ quarter, days: row.days, moods, top: mood && enough ? { mood, count } : null, signals: row.signals }];
  });
}
