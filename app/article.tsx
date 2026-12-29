import { Redirect, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LIBRARY_REVISED, LIBRARY_SOURCES } from '../src/content/library.it';
import { toggleBookmark } from '../src/domain/actions';
import { isArticle, topicOf, TOPIC_ARTICLES, type ArticleId } from '../src/domain/library';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { ArticleRows } from '../src/ui/ArticleRows';
import { GuideText } from '../src/ui/GuideText';
import { Icon } from '../src/ui/Icon';
import { GroupTitle, ReadingEnd } from '../src/ui/Reading';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** Un articolo della biblioteca, con segnalibro, fonti e gli altri dello stesso argomento. */
export default function ArticleScreen() {
  const { library } = useStrings();
  const { state, update } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  if (!isArticle(id)) return <Redirect href="/library" />;

  const article = library.articles[id];
  const saved = state.bookmarks.includes(id);
  const others = (TOPIC_ARTICLES[topicOf(id)] as readonly ArticleId[]).filter((a) => a !== id);

  return (
    <SubScreen
      title={article.title}
      testID="article"
      action={
        <Pressable
          onPress={() => update((s) => toggleBookmark(s, id))}
          accessibilityRole="button"
          accessibilityLabel={saved ? library.unsave : library.save}
          accessibilityState={{ selected: saved }}
          testID="bookmark"
          style={({ pressed }) => [styles.bookmark, pressed && { opacity: 0.7 }]}
        >
          <Icon name={saved ? 'bookmarkOn' : 'bookmark'} size={22} color={saved ? colors.ocra : colors.muto} />
        </Pressable>
      }
    >
      <Text style={styles.lead}>{article.lead}</Text>
      <GuideText sections={article.sections} />

      {article.evidence ? (
        <View style={styles.block}>
          <Text style={styles.title} accessibilityRole="header">
            {library.evidenceTitle}
          </Text>
          <Text style={styles.body}>{library.evidenceNote}</Text>
          {article.evidence.map((e) => (
            <Item key={e.claim} title={e.claim} label={library.evidence[e.level]} text={e.text} />
          ))}
        </View>
      ) : null}
      {article.myths ? (
        <View style={styles.list}>
          {article.myths.map((m) => (
            <Item key={m.claim} title={m.claim} label={library.verdict[m.verdict]} text={m.text} />
          ))}
        </View>
      ) : null}
      {article.terms ? (
        <View style={styles.list}>
          {article.terms.map((x) => (
            <Item key={x.term} title={x.term} text={x.text} />
          ))}
        </View>
      ) : null}

      {others.length ? (
        <>
          <GroupTitle title={library.more} />
          <ArticleRows ids={others} />
        </>
      ) : null}
      <ReadingEnd sources={LIBRARY_SOURCES[id]} revised={LIBRARY_REVISED} />
    </SubScreen>
  );
}

/** Una voce: affermazione con il suo giudizio, o termine del glossario. */
function Item({ title, label, text }: { title: string; label?: string; text: string }) {
  return (
    <View style={styles.item} accessible>
      <Text style={styles.itemTitle}>{title}</Text>
      {label ? <Text style={styles.itemLabel}>{label}</Text> : null}
      <Text style={styles.itemText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bookmark: { width: 48, height: 48, marginRight: -13, alignItems: 'center', justifyContent: 'center' },
  lead: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText },
  block: { marginTop: 24, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  title: { fontFamily: fonts.fell, fontSize: 24, lineHeight: 29, color: colors.osso },
  body: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 22, color: colors.muto, marginTop: 6 },
  list: { marginTop: 20 },
  item: { paddingVertical: 16, borderTopWidth: 1, borderTopColor: colors.divider },
  itemTitle: { fontFamily: fonts.ui, fontSize: 17.5, lineHeight: 24, color: colors.osso },
  itemLabel: { fontFamily: fonts.fellSC, fontSize: 17, lineHeight: 22, letterSpacing: 0.6, color: colors.ocra, marginTop: 4 },
  itemText: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.tipText, marginTop: 6 },
});
