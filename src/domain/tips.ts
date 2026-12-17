import { weekdayMon0, type ISODate } from './date';
import type { Band, Notes, Phase, Tip, TipVote } from './types';

/** Peso di un consiglio dato il saldo dei voti (👍 − 👎). */
export function voteWeight(net: number): number {
  return Math.min(8, Math.max(0.125, 2 ** net));
}

export function netVotes(votes: readonly TipVote[]): Map<string, number> {
  const out = new Map<string, number>();
  for (const v of votes) out.set(v.tipId, (out.get(v.tipId) ?? 0) + v.vote);
  return out;
}

/** Hash FNV-1a a 32 bit: stesso giorno, stesso consiglio. */
export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Numero pseudo-casuale in [0, 1) deterministico per un seme. */
export function seeded(seed: string): number {
  let t = (hash(seed) + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Quanto pesa un consiglio del weekend il sabato e la domenica, rispetto agli altri. */
export const WEEKEND_BOOST = 3;

export function isWeekend(date: ISODate): boolean {
  return weekdayMon0(date) >= 5;
}

/** Consigli adatti a fascia e fase; quelli del weekend solo il sabato e la domenica. */
export function candidates(tips: readonly Tip[], band: Band, phase: Phase, date?: ISODate): Tip[] {
  const weekend = date ? isWeekend(date) : false;
  const inBand = tips.filter((t) => t.band === band && (!t.weekend || weekend));
  const withPhase = inBand.filter((t) => !t.phases || t.phases.includes(phase));
  return withPhase.length ? withPhase : inBand;
}

export interface PickInput {
  tips: readonly Tip[];
  band: Band;
  phase: Phase;
  date: ISODate;
  votes: readonly TipVote[];
  /** Consigli mostrati di recente, da evitare se possibile. */
  recent?: readonly string[];
}

/** Sceglie il consiglio del giorno, pesato dai voti e stabile per tutta la giornata. */
export function pickTip({ tips, band, phase, date, votes, recent = [] }: PickInput): Tip | null {
  let pool = candidates(tips, band, phase, date);
  const fresh = pool.filter((t) => !recent.includes(t.id));
  if (fresh.length) pool = fresh;
  if (!pool.length) return null;
  const net = netVotes(votes);
  const weights = pool.map((t) => voteWeight(net.get(t.id) ?? 0) * (t.weekend ? WEEKEND_BOOST : 1));
  const total = weights.reduce((s, w) => s + w, 0);
  let r = seeded(`${date}:${band}`) * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r < 0) return pool[i];
  }
  return pool[pool.length - 1];
}

/** Testo da mostrare: la variante con la nota se lei ha quella nota, altrimenti il testo generico. */
export function tipText(tip: Tip, notes: Notes): string {
  const value = tip.withNote ? notes[tip.withNote.field].trim() : '';
  return tip.withNote && value ? tip.withNote.text.replace('{nota}', value) : tip.text;
}
