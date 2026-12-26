import { addDays, type ISODate } from './date';
import { periodChance, predict } from './cycle';
import { moonOn } from './moon';
import { seedLevel } from './thermometer';
import { dayState } from './today';
import type { AppState, Band, Phase } from './types';

export interface OutlookDay {
  date: ISODate;
  cycleDay: number;
  phase: Phase;
  band: Band;
  /** Seme pieno del termometro, 0..SEED_COUNT-1. */
  seed: number;
  /** Probabilità (0-1) che sia un giorno di mestruazione. */
  periodChance: number;
  /** Il giorno apre una fase diversa da quella del giorno prima. */
  phaseStarts: boolean;
  /** È l'inizio previsto del prossimo ciclo. */
  cycleStarts: boolean;
  /** Quel giorno la luna è piena o nuova. */
  moon: 'piena' | 'nuova' | null;
}

function fullOrNew(date: ISODate): 'piena' | 'nuova' | null {
  const { phase } = moonOn(date);
  return phase === 'piena' || phase === 'nuova' ? phase : null;
}

/** I prossimi `count` giorni dopo oggi, per organizzarsi in anticipo. Vuoto senza cicli. */
export function outlook(state: AppState, today: ISODate, count = 3): OutlookDay[] {
  const prediction = predict(state.cycles, today);
  let prev = dayState(state, today, today, prediction);
  if (!prev) return [];
  const out: OutlookDay[] = [];
  for (let i = 1; i <= count; i++) {
    const date = addDays(today, i);
    const s = dayState(state, date, today, prediction);
    if (!s) break;
    const cycleStarts = s.cycleStart !== prev.cycleStart && s.cycleDay === 1;
    out.push({
      date,
      cycleDay: s.cycleDay,
      phase: s.phase,
      band: s.reading.band,
      seed: seedLevel(s.reading.value),
      periodChance: s.phase === 'mestruale' && !s.projected ? 1 : periodChance(prediction, today, date),
      phaseStarts: s.phase !== prev.phase,
      cycleStarts,
      moon: fullOrNew(date),
    });
    prev = s;
  }
  return out;
}
