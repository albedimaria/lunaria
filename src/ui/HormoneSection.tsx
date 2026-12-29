import { StyleSheet, Text, View } from 'react-native';
import { predict } from '../domain/cycle';
import { dayState } from '../domain/today';
import type { Phase } from '../domain/types';
import { useApp } from '../state/AppProvider';
import { useStrings } from '../state/strings';
import { HormoneChart } from './HormoneChart';
import { colors, fonts } from './theme';

/** «Gli ormoni, giorno per giorno»: la curva tipica nella durata dei suoi cicli, con oggi segnato quando ha senso. */
export function HormoneSection({ phase }: { phase?: Phase }) {
  const t = useStrings().explain.hormones;
  const { state, today } = useApp();
  const { hormonal } = state.settings;
  const prediction = predict(state.cycles, today);
  const { cycleLength } = prediction;
  const now = hormonal ? null : dayState(state, today, today, prediction);
  const day = now?.cycleDay ?? null;
  // nella scheda di una fase valgono i giorni medi scritti lì sopra, altrove la mestruazione di questo ciclo, come in Oggi
  const periodLength = phase || !now ? prediction.periodLength : now.periodLength;
  const late = day !== null && day > cycleLength;
  return (
    <View testID="hormones">
      <Text style={styles.title} accessibilityRole="header">
        {t.title}
      </Text>
      <Text style={styles.body}>{t.typical(cycleLength)}</Text>
      {hormonal || late ? (
        <Text style={styles.body} testID="hormones-note">
          {hormonal ? t.hormonal : t.late}
        </Text>
      ) : null}
      {day !== null && !late ? <Text style={styles.today}>{t.today(day)}</Text> : null}
      <HormoneChart cycleLength={cycleLength} periodLength={periodLength} today={late ? null : day} phase={phase} />
      <Text style={styles.scale}>{t.scale}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginTop: 28 },
  body: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 23, color: colors.tipText, marginTop: 6 },
  today: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.ocra, marginTop: 14 },
  scale: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 14 },
});
