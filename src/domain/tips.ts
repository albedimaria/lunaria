import type { ISODate } from './date';
import type { Band, Phase, Tip, TipVote } from './types';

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

export function candidates(tips: readonly Tip[], band: Band, phase: Phase): Tip[] {
  const inBand = tips.filter((t) => t.band === band);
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
  let pool = candidates(tips, band, phase);
  const fresh = pool.filter((t) => !recent.includes(t.id));
  if (fresh.length) pool = fresh;
  if (!pool.length) return null;
  const net = netVotes(votes);
  const weights = pool.map((t) => voteWeight(net.get(t.id) ?? 0));
  const total = weights.reduce((s, w) => s + w, 0);
  let r = seeded(`${date}:${band}`) * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r < 0) return pool[i];
  }
  return pool[pool.length - 1];
}
