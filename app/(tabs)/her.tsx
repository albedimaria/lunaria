import { router } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { upcomingDates } from '../../src/domain/anniversary';
import { averageError } from '../../src/domain/accuracy';
import { cycleStats, insights, sampleSpread } from '../../src/domain/insights';
import { rangeNotes } from '../../src/domain/ranges';
import { NOTE_FIELDS, PROFILE_FIELDS } from '../../src/domain/types';
import { useApp } from '../../src/state/AppProvider';
import { ChartLegend, CycleChart } from '../../src/ui/CycleChart';
import { RangeText } from '../../src/ui/RangeText';
import { MARGIN, Row, Section, ValueRow } from '../../src/ui/Rows';
import { useStrings } from '../../src/state/strings';
import { colors, fonts } from '../../src/ui/theme';

const average = (xs: readonly number[]) => Math.round(xs.reduce((s, x) => s + x, 0) / xs.length);

/** Tutto quello che l'app sa di lei: note, date, ricorrenze, cicli. */
export default function HerScreen() {
  const t = useStrings();
  const { state, today } = useApp();
  const noticed = useMemo(() => insights(state, today), [state, today]);
  const error = useMemo(() => averageError(state.cycles), [state.cycles]);
  const stats = useMemo(() => cycleStats(state), [state]);
  const dates = useMemo(() => upcomingDates(state.notes.dates, today).slice(0, 3), [state.notes.dates, today]);
  const written = NOTE_FIELDS.map((f) => state.notes[f]).filter(Boolean);
  const { profile } = state.notes;
  const told = [profile.closeness && t.more.profile.closenessOptions[profile.closeness], ...PROFILE_FIELDS.map((f) => profile[f])].filter(Boolean);
  const ranges = rangeNotes(stats, state.settings.hormonal);
  const lengths = stats.map((s) => s.length);
  const periods = stats.map((s) => s.periodLength).filter((n): n is number => n !== null);

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} testID="her">
        <Text style={styles.title}>{t.her.title}</Text>

        <Section title={t.more.her.groupKnow}>
          <Row label={t.guide.title} note={t.guide.note} chevron onPress={() => router.push('/cycle')} testID="open-cycle-guide" />
          <Row label={t.library.title} note={t.library.note} chevron onPress={() => router.push('/library')} testID="open-library" />
        </Section>
        <Section title={t.more.her.groupHer}>
          <Row
            label={t.more.profile.title}
            note={told.length ? told.join(', ') : t.more.profile.note}
            noteLines={2}
            chevron
            onPress={() => router.push('/profile')}
            testID="open-profile"
          />
          <Row
            label={t.her.notes}
            note={written.length ? written.join(', ') : t.her.notesEmpty}
            chevron
            onPress={() => router.push('/notes')}
            testID="open-notes"
          />
        </Section>
        <Section title={t.more.her.groupYou}>
          <Row label={t.her.tips} note={t.her.tipsNote} chevron onPress={() => router.push('/tips')} testID="open-tips" />
          <Row label={t.her.gifts} note={t.her.giftsNote} chevron onPress={() => router.push('/gifts')} testID="open-gifts" />
          <Row label={t.more.worked.title} note={t.more.worked.note} chevron onPress={() => router.push('/works')} testID="open-works" />
        </Section>
        <Section title={t.more.her.groupCycles}>
          <Row label={t.more.report.row} chevron onPress={() => router.push('/report')} testID="open-report" />
          <Row label={t.her.history} chevron onPress={() => router.push('/history')} testID="open-history" />
        </Section>

        {dates.length ? (
          <Section title={t.her.dates}>
            {dates.map((d) => (
              <ValueRow
                key={`${d.date}-${d.label}`}
                label={d.label}
                value={d.inDays === 0 ? t.her.today : d.inDays === 1 ? t.her.tomorrow : t.her.inDays(t.dayMonth(d.date), d.inDays)}
              />
            ))}
          </Section>
        ) : null}

        <Section title={t.her.noticed} intro={noticed.length ? undefined : t.her.noticedEmpty}>
          {noticed.map((i, k) => {
            const { title, detail } = t.insight(i);
            return (
              <View key={k} style={styles.insight} accessible>
                <Text style={styles.insightTitle}>{title}</Text>
                <Text style={styles.insightDetail}>{detail}</Text>
              </View>
            );
          })}
        </Section>

        {stats.length === 0 ? (
          <Section title={t.her.stats} intro={t.her.statsEmpty}>
            {null}
          </Section>
        ) : (
          <Section title={t.her.stats}>
            <View style={styles.chart}>
              <CycleChart stats={stats} average={average(lengths)} />
              <ChartLegend />
            </View>
            <ValueRow label={t.her.average} value={t.common.days(average(lengths))} />
            {lengths.length >= 2 ? <ValueRow label={t.her.spread} value={`± ${t.common.days(Math.round(sampleSpread(lengths)))}`} /> : null}
            <ValueRow label={t.her.range} value={t.her.rangeValue(Math.min(...lengths), Math.max(...lengths))} />
            {error !== null ? <ValueRow label={t.her.forecastError} value={t.her.onAverage(error)} /> : null}
            {periods.length ? <ValueRow label={t.her.period} value={t.her.onAverage(average(periods))} /> : null}
          </Section>
        )}

        {ranges.length ? (
          <Section title={t.more.ranges.title}>
            <View style={styles.ranges}>
              <RangeText items={ranges.map(({ kind, count, of }) => ({ kind, fact: t.more.ranges.many(kind, count, of) }))} />
            </View>
          </Section>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingTop: 8, paddingBottom: 40 },
  title: { fontFamily: fonts.fell, fontSize: 34, color: colors.osso, paddingHorizontal: MARGIN },
  ranges: { paddingHorizontal: MARGIN },
  insight: { paddingHorizontal: MARGIN, paddingVertical: 12 },
  insightTitle: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto },
  insightDetail: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.osso, marginTop: 2 },
  chart: { paddingHorizontal: MARGIN, paddingTop: 8, paddingBottom: 18 },
});
