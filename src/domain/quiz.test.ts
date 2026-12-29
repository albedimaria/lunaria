import { LANGUAGES } from './language';
import { answerQuiz } from './actions';
import { addDays } from './date';
import { isArticle } from './library';
import { answerOf, OPTIONS, optionOrder, questionFor } from './quiz';
import { EMPTY_STATE } from './types';
import { STRINGS } from '../content';
import { QUIZ } from '../content/quiz.it';

const DAY = '2026-12-10';

describe('domanda del giorno', () => {
  test('almeno sessanta domande, id unici, ognuna con un articolo che esiste', () => {
    expect(QUIZ.length).toBeGreaterThanOrEqual(60);
    expect(new Set(QUIZ.map((q) => q.id)).size).toBe(QUIZ.length);
    for (const q of QUIZ) expect([q.id, isArticle(q.article)]).toEqual([q.id, true]);
  });

  test.each(LANGUAGES)('%s: ogni domanda ha tre opzioni diverse e una spiegazione, e l’articolo ha un titolo', (l) => {
    const { quiz, library } = STRINGS[l];
    expect(Object.keys(quiz).sort()).toEqual(QUIZ.map((q) => q.id).sort());
    expect(new Set(Object.values(quiz).map((q) => q.q)).size).toBe(QUIZ.length);
    for (const { id, article } of QUIZ) {
      expect(quiz[id].options).toHaveLength(OPTIONS);
      expect(new Set(quiz[id].options).size).toBe(OPTIONS);
      expect(quiz[id].why).toMatch(/\S.*\.$/);
      expect(library.articles[article].title).toBeTruthy();
    }
  });

  test('la stessa data dà la stessa domanda, prima e dopo la risposta', () => {
    const q = questionFor(QUIZ, [], DAY)!;
    expect(questionFor(QUIZ, [], DAY)).toBe(q);
    const s = answerQuiz(EMPTY_STATE, DAY, q.id, 2);
    expect(questionFor(QUIZ, s.quiz, DAY)).toBe(q);
    expect(answerOf(s.quiz, DAY)?.choice).toBe(2);
  });

  test('la risposta a una domanda che non c’è più lascia rispondere a quella di oggi', () => {
    const old = { ...EMPTY_STATE, quiz: [{ date: DAY, questionId: 'tolta', choice: 1 }] };
    const q = questionFor(QUIZ, old.quiz, DAY)!;
    expect(answerQuiz(old, DAY, q.id, 0).quiz).toEqual([{ date: DAY, questionId: q.id, choice: 0 }]);
  });

  test('nessuna domanda torna finché non sono finite tutte, poi il giro ricomincia', () => {
    let s = EMPTY_STATE;
    const seen: string[] = [];
    for (let i = 0; i < QUIZ.length * 2; i++) {
      const date = addDays(DAY, i);
      const q = questionFor(QUIZ, s.quiz, date)!;
      seen.push(q.id);
      s = answerQuiz(s, date, q.id, 0);
    }
    expect(new Set(seen.slice(0, QUIZ.length)).size).toBe(QUIZ.length);
    expect(new Set(seen.slice(QUIZ.length)).size).toBe(QUIZ.length);
    expect(seen[QUIZ.length]).not.toBe(seen[QUIZ.length - 1]);
  });

  test('una risposta a una domanda tolta dal catalogo non blocca il giorno', () => {
    expect(questionFor(QUIZ, [{ date: DAY, questionId: 'tolta', choice: 0 }], DAY)).not.toBeNull();
    expect(questionFor([], [], DAY)).toBeNull();
  });

  test('l’ordine delle opzioni è fisso per domanda e la risposta giusta non sta sempre nello stesso posto', () => {
    for (const { id } of QUIZ) {
      expect([...optionOrder(id)].sort()).toEqual([0, 1, 2]);
      expect(optionOrder(id)).toEqual(optionOrder(id));
    }
    const places = [0, 1, 2].map((p) => QUIZ.filter((q) => optionOrder(q.id)[p] === 0).length);
    for (const n of places) expect(n).toBeGreaterThan(QUIZ.length / 6);
  });
});
