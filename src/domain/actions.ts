import { compareDates, type ISODate } from './date';
import { normalize } from './backup';
import type { AppState, DayLog, Mood, Notes, Settings, Signal } from './types';

/** Riduttori puri: ogni modifica allo stato passa da qui. */

export function startCycle(state: AppState, date: ISODate): AppState {
  if (state.cycles.some((c) => c.start === date)) return state;
  return normalize({ ...state, cycles: [...state.cycles, { start: date, end: null }] });
}

export function removeCycle(state: AppState, start: ISODate): AppState {
  return { ...state, cycles: state.cycles.filter((c) => c.start !== start) };
}

/** Segna la fine della mestruazione del ciclo che contiene `date`. */
export function endPeriod(state: AppState, date: ISODate): AppState {
  const owner = [...state.cycles]
    .filter((c) => compareDates(c.start, date) <= 0)
    .sort((a, b) => compareDates(b.start, a.start))[0];
  if (!owner) return state;
  return {
    ...state,
    cycles: state.cycles.map((c) => (c.start === owner.start ? { ...c, end: date } : c)),
  };
}

function updateDay(state: AppState, date: ISODate, f: (d: DayLog) => DayLog): AppState {
  const current = state.days.find((d) => d.date === date) ?? { date, mood: null, intimacy: false };
  const next = f(current);
  const rest = state.days.filter((d) => d.date !== date);
  const empty = next.mood === null && !next.intimacy && !(next.signals?.length);
  const days = empty ? rest : [...rest, next];
  return normalize({ ...state, days });
}

export function setMood(state: AppState, date: ISODate, mood: Mood | null): AppState {
  return updateDay(state, date, (d) => ({ ...d, mood }));
}

export function toggleIntimacy(state: AppState, date: ISODate): AppState {
  return updateDay(state, date, (d) => ({ ...d, intimacy: !d.intimacy }));
}

/** Aggiunge o toglie un segnale osservato in quel giorno. */
export function toggleSignal(state: AppState, date: ISODate, signal: Signal): AppState {
  return updateDay(state, date, (d) => {
    const current = d.signals ?? [];
    const signals = current.includes(signal) ? current.filter((s) => s !== signal) : [...current, signal];
    return { ...d, signals };
  });
}

export function hasIntimacy(state: AppState, date: ISODate): boolean {
  return state.days.some((d) => d.date === date && d.intimacy);
}

/** Un voto per consiglio al giorno; lo stesso voto ripetuto lo toglie. */
export function voteTip(state: AppState, tipId: string, date: ISODate, vote: 1 | -1): AppState {
  const existing = state.votes.find((v) => v.tipId === tipId && v.date === date);
  const rest = state.votes.filter((v) => !(v.tipId === tipId && v.date === date));
  const votes = existing?.vote === vote ? rest : [...rest, { tipId, date, vote }];
  return normalize({ ...state, votes });
}

export function todayVote(state: AppState, tipId: string, date: ISODate): 1 | -1 | null {
  return state.votes.find((v) => v.tipId === tipId && v.date === date)?.vote ?? null;
}

export function updateSettings(state: AppState, patch: Partial<Settings>): AppState {
  return { ...state, settings: { ...state.settings, ...patch } };
}

export function updateNotes(state: AppState, patch: Partial<Notes>): AppState {
  return normalize({ ...state, notes: { ...state.notes, ...patch } });
}
