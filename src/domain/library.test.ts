import { toggleBookmark } from './actions';
import { savedArticles, searchDocs } from './library';
import { EMPTY_STATE } from './types';

const docs = [
  { id: 'a', title: 'Perché fa male', lead: 'I crampi.', body: 'L’utero si contrae.' },
  { id: 'b', title: 'Quanto dura', lead: 'Da due a sette giorni.', body: 'Il dolore dell’utero passa presto.' },
  { id: 'c', title: 'Crampi forti', lead: 'Quando parlarne.', body: 'Con un medico.' },
];

describe('ricerca', () => {
  test('ignora accenti, maiuscole e punteggiatura', () => {
    expect(searchDocs(docs, 'PERCHE')).toEqual(['a']);
    expect(searchDocs(docs, 'UTERO!')).toEqual(['a', 'b']);
  });
  test('prima il titolo, poi il sommario, poi il testo', () => {
    expect(searchDocs(docs, 'crampi')).toEqual(['c', 'a']);
  });
  test('servono tutte le parole, anche solo l’inizio, mai la metà di una parola', () => {
    expect(searchDocs(docs, 'dur sett')).toEqual(['b']);
    expect(searchDocs(docs, 'crampi giorni')).toEqual([]);
    expect(searchDocs(docs, 'ampi')).toEqual([]);
  });
  test('una ricerca vuota o di soli segni non trova niente', () => {
    expect(searchDocs(docs, '  ')).toEqual([]);
    expect(searchDocs(docs, '?!')).toEqual([]);
  });
});

test('segnalibri: l’ultimo salvato sta in cima e un articolo tolto non compare', () => {
  let s = toggleBookmark(toggleBookmark(EMPTY_STATE, 'durata'), 'normale');
  expect(savedArticles([...s.bookmarks, 'non-esiste'])).toEqual(['normale', 'durata']);
  s = toggleBookmark(s, 'normale');
  expect(s.bookmarks).toEqual(['durata']);
});
