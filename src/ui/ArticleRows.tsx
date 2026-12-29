import { router } from 'expo-router';
import type { ArticleId } from '../domain/library';
import { useStrings } from '../state/strings';
import { LinkRow } from './Reading';

export function openArticle(id: ArticleId) {
  router.push({ pathname: '/article', params: { id } });
}

/** Righe che aprono gli articoli. Con `leads` mostrano anche il sommario. */
export function ArticleRows({ ids, leads }: { ids: readonly ArticleId[]; leads?: boolean }) {
  const { articles } = useStrings().library;
  return (
    <>
      {ids.map((id) => (
        <LinkRow
          key={id}
          label={articles[id].title}
          note={leads ? articles[id].lead : undefined}
          testID={`article-${id}`}
          onPress={() => openArticle(id)}
        />
      ))}
    </>
  );
}
