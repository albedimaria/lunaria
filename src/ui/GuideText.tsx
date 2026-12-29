import { StyleSheet, Text, View } from 'react-native';
import type { GuideSection } from '../content/guide.it';
import { colors, fonts } from './theme';

/** Capitoli di una scheda: titolo e paragrafi. */
export function GuideText({ sections }: { sections: readonly GuideSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <View key={s.title} style={styles.section}>
          <Text style={styles.title} accessibilityRole="header">
            {s.title}
          </Text>
          {s.text.map((p) => (
            <Text key={p} style={styles.body}>
              {p}
            </Text>
          ))}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  title: { fontFamily: fonts.fell, fontSize: 24, lineHeight: 29, color: colors.osso },
  body: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 25, color: colors.tipText, marginTop: 10 },
});
