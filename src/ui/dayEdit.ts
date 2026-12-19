import { setMood, toggleSignal } from '../domain/actions';
import type { ISODate } from '../domain/date';
import { SIGNALS, type AppState, type Mood, type Signal } from '../domain/types';

/** Applica in un colpo solo l'umore e i segnali scelti nel foglio del giorno. */
export function withDayEntry(state: AppState, date: ISODate, mood: Mood | null, signals: readonly Signal[]): AppState {
  const before = state.days.find((d) => d.date === date)?.signals ?? [];
  let next = setMood(state, date, mood);
  for (const s of SIGNALS) {
    if (before.includes(s) !== signals.includes(s)) next = toggleSignal(next, date, s);
  }
  return next;
}
