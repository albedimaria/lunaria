import { monthGrid, type CalendarCell } from './calendar';
import { predict, projectedStarts } from './cycle';
import { compareDates, type ISODate } from './date';
import { MOODS, type AppState, type Mood } from './types';

/** Umori minimi in un mese prima di indicare il più frequente. */
export const MIN_MONTH_MOODS = 3;

export interface MonthSummary {
  /** Inizi registrati nel mese. */
  starts: ISODate[];
  /** Primo inizio previsto nel mese, se cade qui. */
  nextStart: ISODate | null;
  /** La finestra di ovulazione che cade per più giorni nel mese. */
  ovulation: { from: ISODate; to: ISODate } | null;
  intimacy: number;
  mood: Mood | null;
}

/** I giorni di ovulazione consecutivi, con quanti cadono nel mese. */
function ovulationRuns(cells: readonly CalendarCell[]): { from: ISODate; to: ISODate; inMonth: number }[] {
  const runs: { from: ISODate; to: ISODate; inMonth: number }[] = [];
  let open = false;
  for (const c of cells) {
    if (!c.ovulation) {
      open = false;
      continue;
    }
    if (!open) runs.push({ from: c.date, to: c.date, inMonth: 0 });
    open = true;
    const run = runs[runs.length - 1];
    run.to = c.date;
    if (c.inMonth) run.inMonth++;
  }
  return runs;
}

/** Cosa succede nel mese mostrato dal calendario. */
export function monthSummary(state: AppState, year: number, month1: number, today: ISODate): MonthSummary {
  const cells = monthGrid(state, year, month1, today);
  const inMonth = cells.filter((c) => c.inMonth);
  const dates = new Set(inMonth.map((c) => c.date));
  const next = projectedStarts(predict(state.cycles, today), today, 12).find((d) => dates.has(d) && compareDates(d, today) >= 0);

  const best = ovulationRuns(cells).reduce<{ from: ISODate; to: ISODate; inMonth: number } | null>(
    (a, b) => (b.inMonth > (a?.inMonth ?? 0) ? b : a),
    null,
  );

  const counts = new Map<Mood, number>();
  for (const c of inMonth) if (c.mood) counts.set(c.mood, (counts.get(c.mood) ?? 0) + 1);
  const logged = [...counts.values()].reduce((s, n) => s + n, 0);
  let mood: Mood | null = null;
  if (logged >= MIN_MONTH_MOODS) {
    for (const m of MOODS) if ((counts.get(m) ?? 0) > (mood ? (counts.get(mood) ?? 0) : 0)) mood = m;
  }

  return {
    starts: inMonth.filter((c) => c.cycleStart && compareDates(c.date, today) <= 0).map((c) => c.date),
    nextStart: next ?? null,
    ovulation: best ? { from: best.from, to: best.to } : null,
    intimacy: inMonth.filter((c) => c.intimacy).length,
    mood,
  };
}
