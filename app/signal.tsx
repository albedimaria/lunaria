import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SIGNAL_SOURCES } from '../src/content/explain.it';
import { SIGNALS, type Signal } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { GuideText } from '../src/ui/GuideText';
import { LinkRow, ReadingEnd } from '../src/ui/Reading';
import { SIGNAL_ICON } from '../src/ui/SignalChips';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** La scheda di un segnale: cause, durata, rimedi e quando sentire un medico. */
export default function SignalGuide() {
  const t = useStrings();
  const { state } = useApp();
  const params = useLocalSearchParams<{ signal?: string }>();
  const signal: Signal = SIGNALS.find((s) => s === params.signal) ?? 'dolori';
  const e = t.explain.signals;
  const text = e.texts[signal];

  return (
    // la chiave riporta la pagina in cima quando si passa a un altro segnale
    <SubScreen key={signal} title={t.signal[signal]} testID="signal-guide">
      <Text style={styles.lead}>{text.lead}</Text>
      {state.settings.hormonal ? (
        <Text style={styles.note} testID="signal-hormonal">
          {e.hormonal}
        </Text>
      ) : null}
      <GuideText
        sections={[
          { title: e.sections.causes, text: text.causes },
          { title: e.sections.duration, text: text.duration },
          { title: e.sections.help, text: text.help },
          { title: e.sections.doctor, text: text.doctor },
        ]}
      />
      <View style={styles.others}>
        <Text style={styles.section} accessibilityRole="header">
          {e.others}
        </Text>
        {SIGNALS.filter((s) => s !== signal).map((s) => (
          <LinkRow key={s} label={t.signal[s]} icon={SIGNAL_ICON[s]} testID={`other-${s}`} onPress={() => router.setParams({ signal: s })} />
        ))}
      </View>
      <ReadingEnd sources={SIGNAL_SOURCES[signal]} />
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  lead: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText },
  note: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 23, color: colors.muto, marginTop: 12 },
  others: { marginTop: 28 },
  section: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginBottom: 6 },
});
