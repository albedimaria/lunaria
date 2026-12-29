/** Struttura della biblioteca: argomenti e articoli, uguali in ogni lingua. I testi stanno in `src/content/library.*.ts`. */
export const TOPICS = ['basi', 'dolore', 'premestruo', 'fertilita', 'sesso', 'prodotti', 'benessere', 'miti', 'glossario'] as const;
export type TopicId = (typeof TOPICS)[number];

/** Gli articoli, nell'ordine in cui compaiono. `basi` viene per primo: è il punto da cui partire. */
export const TOPIC_ARTICLES = {
  basi: ['mestruazione', 'durata', 'cambio', 'perche-male', 'normale', 'pillola', 'incinta', 'non-dire'],
  dolore: ['dismenorrea', 'endometriosi', 'adenomiosi', 'fibromi', 'ovaio-policistico'],
  premestruo: ['sindrome-premestruale', 'disturbo-disforico', 'parlarne'],
  fertilita: ['finestra-fertile', 'gravidanza', 'metodi', 'effetti', 'emergenza'],
  sesso: ['desiderio', 'durante-la-mestruazione', 'rapporti-dolorosi', 'infezioni'],
  prodotti: ['perdite', 'scegliere', 'shock-tossico'],
  benessere: ['sonno', 'alimentazione', 'movimento'],
  miti: ['mito-o-fatto'],
  glossario: ['glossario'],
} as const satisfies Record<TopicId, readonly string[]>;

export type ArticleId = (typeof TOPIC_ARTICLES)[TopicId][number];

export const ARTICLES: readonly ArticleId[] = TOPICS.flatMap((t) => TOPIC_ARTICLES[t] as readonly ArticleId[]);

export function isArticle(id: string | undefined): id is ArticleId {
  return ARTICLES.includes(id as ArticleId);
}

export function topicOf(id: ArticleId): TopicId {
  return TOPICS.find((t) => (TOPIC_ARTICLES[t] as readonly string[]).includes(id))!;
}

/** I segnalibri ancora presenti nella biblioteca, nell'ordine salvato. */
export function savedArticles(bookmarks: readonly string[]): ArticleId[] {
  return bookmarks.filter(isArticle);
}

/** Senza accenti, maiuscole e apostrofi curvi: «Perché» si trova scrivendo «perche». */
export function searchable(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, "'").toLowerCase();
}

/** Un testo da cercare: il titolo pesa più del sommario, e il sommario più del corpo. */
export interface SearchDoc<Id extends string = string> {
  id: Id;
  title: string;
  lead: string;
  body: string;
}

/**
 * Tutte le parole cercate devono comparire, anche solo come inizio di parola.
 * Prima chi le ha nel titolo, poi nel sommario, poi nel testo; a parità vale l'ordine della biblioteca.
 */
export function searchDocs<Id extends string>(docs: readonly SearchDoc<Id>[], query: string): Id[] {
  const words = searchable(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (!words.length) return [];
  const starts = (text: string, word: string) => ` ${searchable(text).replace(/[^\p{L}\p{N}]+/gu, ' ')}`.includes(` ${word}`);
  return docs
    .map((d, order) => {
      let score = 0;
      for (const w of words) {
        const s = starts(d.title, w) ? 3 : starts(d.lead, w) ? 2 : starts(d.body, w) ? 1 : 0;
        if (!s) return null;
        score += s;
      }
      return { id: d.id, score, order };
    })
    .filter((x): x is { id: Id; score: number; order: number } => x !== null)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((x) => x.id);
}
