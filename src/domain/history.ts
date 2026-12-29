import { compareDates, diffDays, type ISODate } from './date';
import { sortCycles } from './cycle';
import { predictionErrors } from './accuracy';
import { cycleAnomalies, cycleStats } from './insights';
import { monthGrid } from './calendar';
import { MOODS, type AppState, type Mood, type Signal } from './types';

export interface CycleEntry {
  start: ISODate;
  /** Giorni fino al ciclo successivo; null per il ciclo in corso. */
  length: number | null;
  /** Durata del ciclo, o giorni trascorsi da inizio a oggi se è in corso. */
  days: number;
  /** Giorni di mestruazione, se la fine è stata segnata. */
  periodLength: number | null;
  /** Come sopra, ma senza scartare le durate oltre i 12 giorni, che falserebbero le medie. */
  loggedPeriod: number | null;
  /** Giorni con un rapporto segnato. */
  intimacy: number;
  /** Umore segnato più spesso; null se nessuno. A parità vince l'ordine di MOODS. */
  topMood: Mood | null;
  /** Quante volte ogni umore è stato segnato. */
  moods: Partial<Record<Mood, number>>;
  /** Quante volte ogni segnale è stato osservato. */
  signals: Partial<Record<Signal, number>>;
  /** Durata molto diversa dai cicli precedenti. */
  anomaly: 'long' | 'short' | null;
  /** Di quanti giorni l'inizio è arrivato dopo (+) o prima (−) del previsto; null se non c'era una previsione. */
  error: number | null;
}

/** Tutti i cicli iniziati entro oggi, dal più recente. */
export function cycleHistory(state: AppState, today: ISODate): CycleEntry[] {
  const sorted = sortCycles(state.cycles).filter((c) => compareDates(c.start, today) <= 0);
  const stats = cycleStats(state, 1000);
  const flags = cycleAnomalies(stats);
  const anomalyByStart = new Map(stats.map((s, i) => [s.start, flags[i]]));
  const errors = new Map(predictionErrors(sorted).map((e) => [e.start, e.error]));
  const out: CycleEntry[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const c = sorted[i];
    const next = sorted[i + 1];
    const length = next ? diffDays(c.start, next.start) : null;
    const until = next ? next.start : null;
    const inCycle = (d: ISODate) =>
      compareDates(d, c.start) >= 0 && (until ? compareDates(d, until) < 0 : compareDates(d, today) <= 0);
    let intimacy = 0;
    const moods = new Map<Mood, number>();
    const signals: Partial<Record<Signal, number>> = {};
    for (const d of state.days) {
      if (!inCycle(d.date)) continue;
      if (d.intimacy) intimacy++;
      if (d.mood) moods.set(d.mood, (moods.get(d.mood) ?? 0) + 1);
      for (const s of d.signals ?? []) signals[s] = (signals[s] ?? 0) + 1;
    }
    let topMood: Mood | null = null;
    let best = 0;
    for (const m of MOODS) {
      const n = moods.get(m) ?? 0;
      if (n > best) {
        topMood = m;
        best = n;
      }
    }
    const loggedPeriod = c.end ? diffDays(c.start, c.end) + 1 : null;
    out.push({
      start: c.start,
      length,
      days: length ?? diffDays(c.start, today) + 1,
      periodLength: loggedPeriod && loggedPeriod <= 12 ? loggedPeriod : null,
      loggedPeriod,
      intimacy,
      topMood,
      moods: Object.fromEntries(moods),
      signals,
      anomaly: anomalyByStart.get(c.start) ?? null,
      error: errors.get(c.start) ?? null,
    });
  }
  return out.reverse();
}

export interface YearDay {
  date: ISODate;
  period: 'recorded' | 'predicted' | null;
  ovulation: boolean;
  cycleStart: boolean;
  isToday: boolean;
}

export interface YearMonth {
  month1: number;
  days: YearDay[];
}

/** I dodici mesi di un anno, solo i giorni del mese, per la vista annuale. */
export function yearGrid(state: AppState, year: number, today: ISODate): YearMonth[] {
  const months: YearMonth[] = [];
  for (let m = 1; m <= 12; m++) {
    const days = monthGrid(state, year, m, today)
      .filter((c) => c.inMonth)
      .map((c) => ({ date: c.date, period: c.period, ovulation: c.ovulation, cycleStart: c.cycleStart, isToday: c.isToday }));
    months.push({ month1: m, days });
  }
  return months;
}
