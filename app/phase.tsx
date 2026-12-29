import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { averageCycleLength, averagePeriodLength } from '../src/domain/cycle';
import { phaseRange } from '../src/domain/phase';
import { PHASES, type Phase } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { GuideText } from '../src/ui/GuideText';
import { HormoneSection } from '../src/ui/HormoneSection';
import { Icon } from '../src/ui/Icon';
import { PLANT_PLATE } from '../src/ui/plants';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

const PLATE_HEIGHT = 120;

/** La scheda completa di una fase, con le due fasi vicine in fondo. */
export default function PhaseGuide() {
  const { guide } = useStrings();
  const { state } = useApp();
  const params = useLocalSearchParams<{ phase?: string }>();
  const phase: Phase = PHASES.find((p) => p === params.phase) ?? 'mestruale';
  const article = guide.phases[phase];
  const { ratio, source } = PLANT_PLATE[phase];
  const length = averageCycleLength(state.cycles);
  // con un contraccettivo ormonale i giorni delle fasi non valgono
  const range = state.settings.hormonal ? null : phaseRange(phase, length, averagePeriodLength(state.cycles));
  const at = PHASES.indexOf(phase);
  const previous = PHASES[(at + PHASES.length - 1) % PHASES.length];
  const next = PHASES[(at + 1) % PHASES.length];

  return (
    // la chiave riporta la pagina in cima quando si passa a un'altra fase
    <SubScreen key={phase} title={article.name} testID="phase-guide">
      <View style={styles.head}>
        <View style={styles.headText}>
          <Text style={styles.lead}>{article.lead}</Text>
        </View>
        <Image
          source={source}
          style={{ height: PLATE_HEIGHT, width: PLATE_HEIGHT * ratio }}
          contentFit="contain"
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
      </View>
      {range ? (
        <View accessible testID="phase-days">
          <Text style={styles.days}>{guide.days(range.from, range.to, length)}</Text>
          {state.cycles.length > 1 ? <Text style={styles.estimate}>{guide.estimate}</Text> : null}
        </View>
      ) : null}

      <GuideText sections={article.sections} />
      {range ? <HormoneSection phase={phase} /> : null}

      <View style={styles.links}>
        {[
          { label: guide.previous, phase: previous, testID: 'phase-previous' },
          { label: guide.next, phase: next, testID: 'phase-next' },
        ].map((l) => (
          <Pressable
            key={l.testID}
            onPress={() => router.setParams({ phase: l.phase })}
            accessibilityRole="button"
            testID={l.testID}
            style={({ pressed }) => [styles.link, pressed && { opacity: 0.7 }]}
          >
            <View style={styles.headText}>
              <Text style={styles.linkLabel}>{l.label}</Text>
              <Text style={styles.linkName}>{guide.phases[l.phase].name}</Text>
            </View>
            <Icon name="chevron" size={18} color={colors.muto} />
          </Pressable>
        ))}
        <Pressable
          onPress={() => router.dismissTo('/cycle')}
          accessibilityRole="button"
          testID="phase-all"
          style={({ pressed }) => [styles.link, pressed && { opacity: 0.7 }]}
        >
          <Text style={[styles.linkName, styles.headText]}>{guide.allPhases}</Text>
          <Icon name="chevron" size={18} color={colors.muto} />
        </Pressable>
      </View>
      <Text style={styles.disclaimer}>{guide.disclaimer}</Text>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  headText: { flex: 1 },
  lead: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText },
  days: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.ocra, marginTop: 16 },
  estimate: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto, marginTop: 2 },
  links: { marginTop: 28 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.filo },
  linkLabel: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto },
  linkName: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 23, color: colors.osso },
  disclaimer: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.filo },
});
