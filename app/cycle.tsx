import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PHASES, SIGNALS } from '../src/domain/types';
import { useStrings } from '../src/state/strings';
import { GuideText } from '../src/ui/GuideText';
import { HormoneSection } from '../src/ui/HormoneSection';
import { Icon } from '../src/ui/Icon';
import { PLANT_PLATE, PLANT_PLATE_SMALL } from '../src/ui/plants';
import { LinkRow } from '../src/ui/Reading';
import { SIGNAL_ICON } from '../src/ui/SignalChips';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

const PLATE = 44;

/** «Le fasi del ciclo»: come funziona il ciclo, le cinque fasi e quando sentire un medico, con la curva degli ormoni e i segnali. */
export default function CycleGuide() {
  const { guide, plants, explain, signal } = useStrings();
  return (
    <SubScreen title={guide.title} testID="cycle-guide">
      {guide.intro.map((p) => (
        <Text key={p} style={styles.body}>
          {p}
        </Text>
      ))}

      <HormoneSection />

      <Text style={styles.section} accessibilityRole="header">
        {guide.phasesTitle}
      </Text>
      {PHASES.map((p) => (
        <Pressable
          key={p}
          onPress={() => router.push({ pathname: '/phase', params: { phase: p } })}
          accessibilityRole="button"
          testID={`guide-${p}`}
          style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
        >
          <View style={styles.plate}>
            <Image source={PLANT_PLATE_SMALL[p]} style={{ height: PLATE, width: PLATE * PLANT_PLATE[p].ratio }} contentFit="contain" />
          </View>
          <View style={styles.names}>
            <Text style={styles.name}>{guide.phases[p].name}</Text>
            <Text style={styles.plant}>{plants[p]}</Text>
          </View>
          <Icon name="chevron" size={18} color={colors.muto} />
        </Pressable>
      ))}

      <Text style={styles.section} accessibilityRole="header">
        {explain.signals.title}
      </Text>
      <Text style={[styles.plant, { marginBottom: 10 }]}>{explain.signals.intro}</Text>
      {SIGNALS.map((s) => (
        <LinkRow
          key={s}
          label={signal[s]}
          icon={SIGNAL_ICON[s]}
          testID={`guide-signal-${s}`}
          onPress={() => router.push({ pathname: '/signal', params: { signal: s } })}
        />
      ))}

      <GuideText sections={guide.general} />

      <View style={styles.sources}>
        <Text style={styles.sourcesTitle} accessibilityRole="header">
          {guide.sourcesTitle}
        </Text>
        {guide.sources.map((s) => (
          <Text key={s} style={styles.source}>
            {s}
          </Text>
        ))}
        <Text style={[styles.source, { marginTop: 14 }]}>{guide.disclaimer}</Text>
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  body: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 25, color: colors.tipText, marginTop: 10 },
  section: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginTop: 28, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.filo },
  plate: { width: 44, alignItems: 'center' },
  names: { flex: 1 },
  name: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 23, color: colors.osso },
  plant: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto },
  sources: { marginTop: 28, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  sourcesTitle: { fontFamily: fonts.fellSC, fontSize: 17, letterSpacing: 0.6, color: colors.muto },
  source: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 6 },
});
