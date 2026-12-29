import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { libraryDocs } from '../src/content/libraryDocs';
import { savedArticles, searchDocs, TOPIC_ARTICLES, TOPICS, type TopicId } from '../src/domain/library';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { ArticleRows, openArticle } from '../src/ui/ArticleRows';
import { Icon } from '../src/ui/Icon';
import { GroupTitle, LinkRow } from '../src/ui/Reading';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

const OTHER_TOPICS = TOPICS.filter((topic) => topic !== 'basi');

/** Un argomento con un solo articolo apre direttamente quello. */
function openTopic(topic: TopicId) {
  const ids = TOPIC_ARTICLES[topic];
  if (ids.length === 1) openArticle(ids[0]);
  else router.push({ pathname: '/topic', params: { id: topic } });
}

/** La biblioteca: ricerca, segnalibri, le basi già aperte e gli altri argomenti. */
export default function LibraryScreen() {
  const { library } = useStrings();
  const { state } = useApp();
  const [query, setQuery] = useState('');
  const saved = savedArticles(state.bookmarks);

  const docs = useMemo(() => libraryDocs(library), [library]);
  const searching = query.trim().length > 0;
  const found = useMemo(() => searchDocs(docs, query), [docs, query]);

  return (
    <SubScreen title={library.title} testID="library">
      <View style={styles.search}>
        <Icon name="search" size={20} color={colors.muto} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={library.search}
          placeholderTextColor={colors.muto}
          accessibilityLabel={library.search}
          returnKeyType="search"
          autoCorrect={false}
          style={styles.input}
          testID="library-search"
        />
        {searching ? (
          <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel={library.clearSearch} style={styles.clear} testID="library-clear">
            <Icon name="close" size={18} color={colors.muto} />
          </Pressable>
        ) : null}
      </View>

      {searching ? (
        <View testID="library-results">
          <Text style={styles.count} accessibilityLiveRegion="polite">
            {found.length ? library.results(found.length) : library.noResults}
          </Text>
          <ArticleRows ids={found} leads />
        </View>
      ) : (
        <>
          {saved.length ? (
            <View testID="library-saved">
              <GroupTitle title={library.saved} />
              <ArticleRows ids={saved} />
            </View>
          ) : null}
          <GroupTitle title={library.topics.basi.title} note={library.topics.basi.note} />
          <ArticleRows ids={TOPIC_ARTICLES.basi} />
          <View style={styles.topics}>
            {OTHER_TOPICS.map((topic) => (
              <LinkRow
                key={topic}
                label={library.topics[topic].title}
                note={library.topics[topic].note}
                testID={`topic-${topic}`}
                onPress={() => openTopic(topic)}
              />
            ))}
          </View>
        </>
      )}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 50, marginTop: 10, paddingLeft: 14, borderWidth: 1, borderColor: colors.filo, borderRadius: 12 },
  input: { flex: 1, minHeight: 48, paddingVertical: 8, fontFamily: fonts.ui, fontSize: 17, color: colors.osso },
  clear: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  count: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto, marginTop: 18, marginBottom: 12 },
  topics: { marginTop: 32 },
});
