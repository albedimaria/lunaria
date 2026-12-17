import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { INSIGHTS_EMPTY, insightText } from '../src/content/insights';
import { insights } from '../src/domain/insights';
import { useApp } from '../src/state/AppProvider';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** Ricorrenze nei dati: con pochi dati la schermata lo dice e basta. */
export default function InsightsScreen() {
  const { state, today } = useApp();
  const list = useMemo(() => insights(state, today), [state, today]);
  return (
    <SubScreen title="Cosa ho notato" testID="insights">
      {list.length === 0 ? (
        <Text style={styles.empty} testID="insights-empty">
          {INSIGHTS_EMPTY}
        </Text>
      ) : (
        list.map((i, k) => {
          const t = insightText(i);
          return (
            <View key={k} style={[styles.item, k === 0 && styles.first]}>
              <Text style={styles.title}>{t.title}</Text>
              <Text style={styles.detail}>{t.detail}</Text>
            </View>
          );
        })
      )}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.muto, marginTop: 16 },
  item: { paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.divider },
  first: { borderTopWidth: 0 },
  title: { fontFamily: fonts.fellSC, fontSize: 15, color: colors.ocra, letterSpacing: 0.6 },
  detail: { fontFamily: fonts.ui, fontSize: 18, lineHeight: 25, color: colors.osso, marginTop: 4 },
});
