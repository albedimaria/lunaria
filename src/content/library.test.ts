import { LANGUAGES } from '../domain/language';
import { ARTICLES, searchDocs, TOPIC_ARTICLES, TOPICS } from '../domain/library';
import { STRINGS } from './index';
import { libraryDocs } from './libraryDocs';
import { LIBRARY_REVISED, LIBRARY_SOURCES } from './library.it';

const lib = (l: (typeof LANGUAGES)[number]) => STRINGS[l].library;

/** Tutte le frasi degli articoli, in una lingua. */
function sentences(l: (typeof LANGUAGES)[number]): string[] {
  return ARTICLES.flatMap((id) => {
    const a = lib(l).articles[id];
    return [
      a.lead,
      ...a.sections.flatMap((s) => s.text),
      ...(a.evidence ?? []).map((e) => e.text),
      ...(a.myths ?? []).map((m) => m.text),
      ...(a.terms ?? []).map((t) => t.text),
    ];
  });
}

describe('biblioteca', () => {
  test('ogni articolo sta in un solo argomento e le basi vengono per prime', () => {
    expect(new Set(ARTICLES).size).toBe(ARTICLES.length);
    expect(TOPICS[0]).toBe('basi');
    for (const topic of TOPICS) expect(TOPIC_ARTICLES[topic].length).toBeGreaterThan(0);
  });

  test('ogni articolo ha le sue fonti e la revisione ha una data', () => {
    expect(Object.keys(LIBRARY_SOURCES).sort()).toEqual([...ARTICLES].sort());
    for (const id of ARTICLES) {
      expect(LIBRARY_SOURCES[id].length).toBeGreaterThan(0);
      for (const s of LIBRARY_SOURCES[id]) expect(s.trim()).not.toBe('');
    }
    expect(LIBRARY_REVISED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test.each(LANGUAGES)('%s: ogni articolo ha titolo suo, sommario e contenuto', (l) => {
    expect(Object.keys(lib(l).articles).sort()).toEqual([...ARTICLES].sort());
    expect(new Set(ARTICLES.map((id) => lib(l).articles[id].title)).size).toBe(ARTICLES.length);
    for (const id of ARTICLES) {
      const a = lib(l).articles[id];
      expect(a.lead).toMatch(/\.$/);
      expect(a.sections.length + (a.myths?.length ?? 0) + (a.terms?.length ?? 0)).toBeGreaterThan(1);
      for (const s of a.sections) expect(s.text.length).toBeGreaterThan(0);
    }
    for (const text of sentences(l)) expect(text).toMatch(/\S.*[.?][»”]?$/);
  });

  test('nelle altre lingue ogni articolo ha gli stessi giudizi e livelli di prova', () => {
    const shape = (l: (typeof LANGUAGES)[number]) =>
      ARTICLES.map((id) => {
        const a = lib(l).articles[id];
        return [id, a.sections.map((s) => s.text.length), a.evidence?.map((e) => e.level), a.myths?.map((m) => m.verdict), a.terms?.length];
      });
    expect(shape('en')).toEqual(shape('it'));
    expect(shape('es')).toEqual(shape('it'));
  });

  test.each(LANGUAGES)('%s: il glossario è in ordine alfabetico', (l) => {
    const terms = lib(l).articles.glossario.terms!.map((t) => t.term);
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b, l)));
  });

  test('italiano: niente parole vietate dalle regole del copy', () => {
    for (const text of sentences('it')) expect(text).not.toMatch(/davvero|\bver[ie]\b|ogni volta|alla volta|—/i);
  });

  test.each(LANGUAGES)('%s: nessun giorno è detto sicuro e nessuna revisione medica è promessa', (l) => {
    for (const text of sentences(l)) {
      expect(text).not.toMatch(/giorn[oi] sicur|safe days?|d[ií]as? segur/i);
      expect(text).not.toMatch(/revisionat[oa] da|reviewed by|revisad[oa] por/i);
    }
  });

  test.each([
    ['it', 'contraccezione', 'metodi'],
    ['en', 'endometriosis', 'endometriosi'],
    ['es', 'endometriosis', 'endometriosi'],
  ] as const)('%s: la ricerca di «%s» trova l’articolo giusto', (l, query, id) => {
    expect(searchDocs(libraryDocs(lib(l)), query)).toContain(id);
  });
});
