import { addDays, compareDates, type ISODate } from './date';
import { predict } from './cycle';
import { GOOD_MOODS } from './followed';
import { dayState } from './today';
import { PHASES, type AppState, type Phase } from './types';

export interface WorkedTip {
  tipId: string;
  /** Volte in cui è stato seguito, o segnato come utile, in quella fase. */
  times: number;
  /** Volte in cui è andata bene: 👍 quel giorno, o buon umore segnato il giorno dopo. */
  good: number;
  last: ISODate;
}

/** Con un contraccettivo ormonale fuori dalla mestruazione non ci sono fasi: `null` raccoglie gli altri giorni. */
export interface WorkedPhase {
  phase: Phase | null;
  tips: WorkedTip[];
}

/**
 * I consigli seguiti che sono andati bene almeno una volta, raggruppati per la fase del giorno.
 * Un 👎 quel giorno conta come andato male, qualunque sia l'umore dopo. È un conteggio, non una causa.
 */
export function workedTips(state: AppState, today: ISODate): WorkedPhase[] {
  const moods = new Map(state.days.map((d) => [d.date, d.mood]));
  const votes = new Map(state.votes.map((v) => [`${v.tipId}|${v.date}`, v.vote]));
  const prediction = predict(state.cycles, today);
  const groups = new Map<Phase | null, Map<string, WorkedTip>>();
  // chi risponde che è stato utile l'ha seguito, anche senza segnare «Fatto»
  const followed = new Map([...state.done, ...state.votes.filter((v) => v.vote === 1)].map(({ tipId, date }) => [`${tipId}|${date}`, { tipId, date }]));
  for (const d of followed.values()) {
    if (compareDates(d.date, today) > 0) continue;
    const day = dayState(state, d.date, today, prediction);
    if (!day) continue;
    const phase = state.settings.hormonal && day.phase !== 'mestruale' ? null : day.phase;
    const vote = votes.get(`${d.tipId}|${d.date}`);
    const next = moods.get(addDays(d.date, 1));
    const good = vote === 1 || (vote !== -1 && !!next && GOOD_MOODS.includes(next));
    let g = groups.get(phase);
    if (!g) groups.set(phase, (g = new Map()));
    const tip = g.get(d.tipId) ?? { tipId: d.tipId, times: 0, good: 0, last: d.date };
    g.set(d.tipId, { tipId: d.tipId, times: tip.times + 1, good: tip.good + (good ? 1 : 0), last: d.date > tip.last ? d.date : tip.last });
  }
  return [...PHASES, null].flatMap((phase) => {
    const tips = [...(groups.get(phase)?.values() ?? [])]
      .filter((t) => t.good > 0)
      .sort((a, b) => b.good - a.good || a.times - b.times || compareDates(b.last, a.last));
    return tips.length ? [{ phase, tips }] : [];
  });
}
