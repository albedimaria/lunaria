import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tipText } from '../src/domain/tips';
import { workedTips } from '../src/domain/worked';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { GroupTitle } from '../src/ui/Reading';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** I consigli seguiti che sono andati bene, fase per fase. */
export default function WorksScreen() {
  const t = useStrings();
  const { state, today } = useApp();
  const w = t.more.worked;
  const groups = useMemo(() => {
    const byId = new Map([...t.tips, ...state.notes.tips].map((tip) => [tip.id, tipText(tip, state.notes)]));
    return workedTips(state, today).flatMap(({ phase, tips }) => {
      // un consiglio tolto dalla raccolta non ha più un testo
      const rows = tips.flatMap((tip) => {
        const label = byId.get(tip.tipId);
        return label ? [{ ...tip, label }] : [];
      });
      return rows.length ? [{ phase, rows }] : [];
    });
  }, [state, today, t]);

  return (
    <SubScreen title={w.title} testID="works">
      <Text style={styles.intro} testID={groups.length ? undefined : 'works-empty'}>
        {groups.length ? w.intro : w.empty}
      </Text>
      {groups.map(({ phase, rows }) => (
        <View key={phase ?? 'other'} testID={`works-${phase ?? 'other'}`}>
          <GroupTitle title={phase ? t.guide.phases[phase].name : w.otherDays} />
          {rows.map((r) => (
            <View key={r.tipId} style={styles.row} accessible>
              <Text style={styles.tip}>{r.label}</Text>
              <Text style={styles.meta}>{w.times(r.good, r.times)}</Text>
            </View>
          ))}
        </View>
      ))}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  intro: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.muto, marginTop: 6 },
  row: { paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.divider },
  tip: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.osso },
  meta: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto, marginTop: 2 },
});
