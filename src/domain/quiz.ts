import type { ISODate } from './date';
import type { ArticleId } from './library';
import { hash, seeded } from './tips';
import type { QuizAnswer } from './types';

/** Struttura di una domanda, uguale in ogni lingua. Nei testi la risposta giusta è sempre la prima. */
export interface QuizQuestion {
  id: string;
  /** L'articolo che contiene la risposta. */
  article: ArticleId;
}

/** Posizione della risposta giusta nel catalogo. */
export const RIGHT = 0;
export const OPTIONS = 3;

export function answerOf(quiz: readonly QuizAnswer[], date: ISODate): QuizAnswer | null {
  return quiz.find((q) => q.date === date) ?? null;
}

/**
 * La domanda di un giorno. Se ha già risposto resta quella; altrimenti si sceglie, sempre allo stesso modo
 * per la stessa data, tra quelle a cui ha risposto meno volte: una domanda torna solo quando sono finite tutte.
 */
export function questionFor<Q extends { id: string }>(questions: readonly Q[], quiz: readonly QuizAnswer[], date: ISODate): Q | null {
  if (!questions.length) return null;
  const today = answerOf(quiz, date);
  const answered = today && questions.find((q) => q.id === today.questionId);
  if (answered) return answered;

  const past = quiz.filter((q) => q.date < date);
  const times = new Map<string, number>();
  for (const q of past) times.set(q.questionId, (times.get(q.questionId) ?? 0) + 1);
  const least = Math.min(...questions.map((q) => times.get(q.id) ?? 0));
  const pool = questions.filter((q) => (times.get(q.id) ?? 0) === least);
  // al cambio di giro la domanda di ieri non torna subito
  const last = past[past.length - 1]?.questionId;
  const fresh = pool.length > 1 ? pool.filter((q) => q.id !== last) : pool;
  const rank = (q: Q) => hash(`${date}|${q.id}`);
  return fresh.reduce((best, q) => (rank(q) < rank(best) ? q : best));
}

/** L'ordine in cui mostrare le opzioni: posizioni nel catalogo, mescolate sempre allo stesso modo per una domanda. */
export function optionOrder(id: string, count = OPTIONS): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(seeded(`${id}|${i}`) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
