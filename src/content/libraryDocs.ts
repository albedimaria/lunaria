import { ARTICLES, topicOf, type ArticleId, type SearchDoc } from '../domain/library';
import type { Library } from './library.it';

/** Gli articoli come testi da cercare. Il titolo dell'argomento conta: «contraccezione» trova anche i metodi. */
export function libraryDocs(library: Library): SearchDoc<ArticleId>[] {
  return ARTICLES.map((id) => {
    const { title, lead, sections, evidence = [], myths = [], terms = [] } = library.articles[id];
    const body = [
      library.topics[topicOf(id)].title,
      ...sections.flatMap((s) => [s.title, ...s.text]),
      ...evidence.flatMap((e) => [e.claim, e.text]),
      ...myths.flatMap((m) => [m.claim, m.text]),
      ...terms.flatMap((t) => [t.term, t.text]),
    ];
    return { id, title, lead, body: body.join(' ') };
  });
}
