import { addDays, compareDates, type ISODate } from './date';
import type { AppState, Mood } from './types';

/** Umori segnati necessari, sia dopo un consiglio seguito sia negli altri giorni. */
export const MIN_FOLLOWED = 5;
export const GOOD_MOODS: readonly Mood[] = ['serena', 'affettuosa', 'piccante'];

export interface FollowedEffect {
  good: number;
  count: number;
  otherGood: number;
  otherCount: number;
}

/**
 * Quante volte era di buon umore il giorno dopo un consiglio seguito, e quante negli altri giorni.
 * Il confronto parte dal primo consiglio seguito: prima non si poteva segnare. È un conteggio, non una causa.
 */
export function followedEffect(state: Pick<AppState, 'days' | 'done'>, today: ISODate): FollowedEffect | null {
  if (!state.done.length) return null;
  const after = new Set(state.done.map((d) => addDays(d.date, 1)));
  const first = state.done.reduce((min, d) => (d.date < min ? d.date : min), state.done[0].date);
  const out: FollowedEffect = { good: 0, count: 0, otherGood: 0, otherCount: 0 };
  for (const d of state.days) {
    if (!d.mood || compareDates(d.date, first) <= 0 || compareDates(d.date, today) > 0) continue;
    const good = GOOD_MOODS.includes(d.mood) ? 1 : 0;
    if (after.has(d.date)) {
      out.count++;
      out.good += good;
    } else {
      out.otherCount++;
      out.otherGood += good;
    }
  }
  return out.count >= MIN_FOLLOWED && out.otherCount >= MIN_FOLLOWED ? out : null;
}

export interface FollowedTip {
  tipId: string;
  date: ISODate;
  /** Umore segnato il giorno dopo. */
  nextMood: Mood | null;
}

/** Gli ultimi consigli seguiti, dal più recente. */
export function followedTips(state: Pick<AppState, 'days' | 'done'>, limit = 20): FollowedTip[] {
  const moods = new Map(state.days.map((d) => [d.date, d.mood]));
  return [...state.done]
    .sort((a, b) => compareDates(b.date, a.date))
    .slice(0, limit)
    .map((d) => ({ ...d, nextMood: moods.get(addDays(d.date, 1)) ?? null }));
}
