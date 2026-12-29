import { compareDates, type ISODate } from './date';
import { normalize } from './backup';
import { CUSTOM_PREFIX, hash } from './tips';
import { EMPTY_STATE, type AppState, type Band, type DayLog, type Mood, type Notes, type Profile, type Settings, type Signal } from './types';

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

/** Aggiorna la sua scheda e ne segna la data. Senza differenze non cambia niente. */
export function updateProfile(state: AppState, patch: Partial<Profile>, date: ISODate): AppState {
  const next = updateNotes(state, { profile: { ...state.notes.profile, ...patch } });
  const same = JSON.stringify({ ...next.notes.profile, updated: null }) === JSON.stringify({ ...state.notes.profile, updated: null });
  return same ? state : updateNotes(next, { profile: { ...next.notes.profile, updated: date } });
}

/** Salva un articolo in cima ai segnalibri; ripetuto, lo toglie. */
export function toggleBookmark(state: AppState, id: string): AppState {
  const rest = state.bookmarks.filter((b) => b !== id);
  return { ...state, bookmarks: rest.length < state.bookmarks.length ? rest : [id, ...rest] };
}

/** La risposta del giorno: la prima resta. Una a una domanda che non c'è più viene sostituita. */
export function answerQuiz(state: AppState, date: ISODate, questionId: string, choice: number): AppState {
  if (state.quiz.some((q) => q.date === date && q.questionId === questionId)) return state;
  return normalize({ ...state, quiz: [...state.quiz, { date, questionId, choice }] });
}

/** Cancella tutto ciò che è stato segnato. Restano la lingua e il blocco con l'impronta, che riguardano il telefono. */
export function eraseAll(state: AppState): AppState {
  const { language, biometric } = state.settings;
  return { ...EMPTY_STATE, settings: { ...EMPTY_STATE.settings, language, biometric } };
}

/** Segna un consiglio come seguito quel giorno; ripetuto, lo toglie. */
export function toggleDone(state: AppState, tipId: string, date: ISODate): AppState {
  const rest = state.done.filter((d) => !(d.tipId === tipId && d.date === date));
  const done = rest.length < state.done.length ? rest : [...rest, { tipId, date }];
  return normalize({ ...state, done });
}

export function isDone(state: AppState, tipId: string, date: ISODate): boolean {
  return state.done.some((d) => d.tipId === tipId && d.date === date);
}

/** Aggiunge un consiglio dell'utente. Lo stesso testo non entra due volte. */
export function addTip(state: AppState, text: string, band: Band, date: ISODate): AppState {
  const clean = text.trim();
  if (!clean || state.notes.tips.some((t) => t.text.toLowerCase() === clean.toLowerCase())) return state;
  const id = `${CUSTOM_PREFIX}${hash(clean.toLowerCase()).toString(36)}`;
  return updateNotes(state, { tips: [...state.notes.tips, { id, text: clean, band, added: date }] });
}

/** Toglie un consiglio dell'utente insieme ai suoi voti e ai giorni in cui è stato seguito. */
export function removeTip(state: AppState, id: string): AppState {
  return normalize({
    ...state,
    votes: state.votes.filter((v) => v.tipId !== id),
    done: state.done.filter((d) => d.tipId !== id),
    notes: { ...state.notes, tips: state.notes.tips.filter((t) => t.id !== id) },
  });
}

/** Aggiunge un'idea regalo in cima all'elenco. */
export function addGift(state: AppState, text: string, date: ISODate): AppState {
  const clean = text.trim();
  if (!clean || state.notes.gifts.some((g) => g.text.toLowerCase() === clean.toLowerCase())) return state;
  return updateNotes(state, { gifts: [{ text: clean, added: date, given: false }, ...state.notes.gifts] });
}

export function toggleGiven(state: AppState, text: string): AppState {
  return updateNotes(state, { gifts: state.notes.gifts.map((g) => (g.text === text ? { ...g, given: !g.given } : g)) });
}

export function removeGift(state: AppState, text: string): AppState {
  return updateNotes(state, { gifts: state.notes.gifts.filter((g) => g.text !== text) });
}
