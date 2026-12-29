import { Redirect, router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { DAY_SOURCES } from '../src/content/explain.it';
import { daysUntilNext, predict } from '../src/domain/cycle';
import { momentForDay, nextMilestone } from '../src/domain/moment';
import { dayState } from '../src/domain/today';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { GuideText } from '../src/ui/GuideText';
import { LinkRow, ReadingEnd } from '../src/ui/Reading';
import { SIGNAL_ICON } from '../src/ui/SignalChips';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** «Oggi, spiegato»: il giorno del ciclo in quattro capitoli, con i collegamenti alle altre schede. */
export default function DayGuide() {
  const t = useStrings();
  const { state, today } = useApp();
  const { hormonal } = state.settings;
  const prediction = predict(state.cycles, today);
  const day = dayState(state, today, today, prediction);
  if (!day) return <Redirect href="/" />;

  const { cycleLength } = prediction;
  const e = t.explain.day;
  const text = e.moments[momentForDay(day.cycleDay, cycleLength, day.periodLength, hormonal)];
  const milestone = nextMilestone(day.cycleDay, cycleLength, hormonal);
  const approximate = prediction.uncertainty > 0;
  const next = milestone ? [milestone.kind === 'ovulation' ? e.ovulation(milestone.from, milestone.to) : e.period(milestone.inDays, approximate)] : [];
  const natural = !hormonal || day.phase === 'mestruale';
  const signals = state.days.find((d) => d.date === today)?.signals ?? [];

  return (
    <SubScreen title={text.title} testID="day-guide">
      <Text style={styles.lead}>{text.lead}</Text>
      <Text style={styles.days} testID="day-position">
        {hormonal || day.cycleDay > cycleLength
          ? t.today.nextCycle(daysUntilNext(prediction, today) ?? 0, approximate)
          : t.guide.days(day.cycleDay, day.cycleDay, cycleLength)}
      </Text>

      <GuideText
        sections={[
          { title: e.sections.body, text: text.body },
          { title: e.sections.feel, text: text.feel },
          { title: e.sections.help, text: text.help },
          { title: e.sections.after, text: [...next, ...text.after] },
        ]}
      />

      {signals.length ? (
        <View style={styles.links}>
          <Text style={styles.section} accessibilityRole="header">
            {e.signals}
          </Text>
          {signals.map((s) => (
            <LinkRow
              key={s}
              label={t.signal[s]}
              icon={SIGNAL_ICON[s]}
              testID={`day-signal-${s}`}
              onPress={() => router.push({ pathname: '/signal', params: { signal: s } })}
            />
          ))}
        </View>
      ) : null}

      <View style={styles.links}>
        {natural ? (
          <LinkRow
            label={e.phase(t.guide.phases[day.phase].name)}
            testID="day-phase"
            onPress={() => router.push({ pathname: '/phase', params: { phase: day.phase } })}
          />
        ) : null}
        <LinkRow label={natural ? t.explain.hormones.title : t.guide.title} testID="day-cycle" onPress={() => router.push('/cycle')} />
      </View>
      <ReadingEnd sources={DAY_SOURCES} />
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  lead: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText },
  days: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.ocra, marginTop: 14 },
  links: { marginTop: 28 },
  section: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginBottom: 6 },
});
