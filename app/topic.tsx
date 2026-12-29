import { Redirect, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { TOPIC_ARTICLES, TOPICS, type TopicId } from '../src/domain/library';
import { useStrings } from '../src/state/strings';
import { ArticleRows } from '../src/ui/ArticleRows';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** Gli articoli di un argomento. */
export default function TopicScreen() {
  const { library } = useStrings();
  const { id } = useLocalSearchParams<{ id?: string }>();
  if (!TOPICS.includes(id as TopicId)) return <Redirect href="/library" />;
  const topic = id as TopicId;
  return (
    <SubScreen title={library.topics[topic].title} testID="topic">
      <Text style={styles.note}>{library.topics[topic].note}</Text>
      <View style={styles.list}>
        <ArticleRows ids={TOPIC_ARTICLES[topic]} leads />
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  note: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 23, color: colors.muto },
  list: { marginTop: 20 },
});
