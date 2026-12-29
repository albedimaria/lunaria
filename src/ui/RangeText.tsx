import { StyleSheet, Text, View } from 'react-native';
import type { RangeKind } from '../domain/ranges';
import { useStrings } from '../state/strings';
import { openArticle } from './ArticleRows';
import { LinkRow } from './Reading';
import { colors, fonts } from './theme';

/** Che cosa sta fuori dagli intervalli abituali, che cosa può voler dire, e l'articolo per approfondire. */
export function RangeText({ items }: { items: readonly { kind: RangeKind; fact: string }[] }) {
  const r = useStrings().more.ranges;
  return (
    <View testID="ranges">
      {items.map(({ kind, fact }) => (
        <View key={kind} style={styles.item} accessible>
          <Text style={styles.fact}>{fact}</Text>
          <Text style={styles.why}>{r.why[kind]}</Text>
        </View>
      ))}
      <Text style={styles.note}>{r.note}</Text>
      <View style={styles.link}>
        <LinkRow label={r.read} testID="ranges-read" onPress={() => openArticle('normale')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { marginTop: 12 },
  fact: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.osso },
  why: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.tipText, marginTop: 4 },
  note: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 12 },
  link: { marginTop: 16 },
});
