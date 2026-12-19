import { router } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { INSIGHTS_EMPTY, insightText } from '../../src/content/insights';
import { upcomingDates } from '../../src/domain/anniversary';
import { cycleStats, insights, sampleSpread } from '../../src/domain/insights';
import { NOTE_FIELDS } from '../../src/domain/types';
import { useApp } from '../../src/state/AppProvider';
import { ChartLegend, CycleChart } from '../../src/ui/CycleChart';
import { dayMonth } from '../../src/ui/labels';
import { MARGIN, Row, Section, ValueRow } from '../../src/ui/Rows';
import { colors, fonts } from '../../src/ui/theme';

const days = (n: number) => `${n} ${n === 1 ? 'giorno' : 'giorni'}`;
const average = (xs: readonly number[]) => Math.round(xs.reduce((s, x) => s + x, 0) / xs.length);

/** Tutto quello che l'app sa di lei: note, date, ricorrenze, cicli. */
export default function HerScreen() {
  const { state, today } = useApp();
  const noticed = useMemo(() => insights(state, today), [state, today]);
  const stats = useMemo(() => cycleStats(state), [state]);
  const dates = useMemo(() => upcomingDates(state.notes.dates, today).slice(0, 3), [state.notes.dates, today]);
  const written = NOTE_FIELDS.map((f) => state.notes[f]).filter(Boolean);
  const lengths = stats.map((s) => s.length);
  const periods = stats.map((s) => s.periodLength).filter((n): n is number => n !== null);

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} testID="her">
        <Text style={styles.title}>Lei</Text>

        <View style={styles.first}>
          <Row
            label="Note su di lei"
            note={written.length ? written.join(', ') : 'Cibo, fiori, scorte e date importanti.'}
            chevron
            onPress={() => router.push('/notes')}
            testID="open-notes"
          />
          <View style={styles.rule} />
          <Row label="Storico" chevron onPress={() => router.push('/history')} testID="open-history" />
        </View>

        {dates.length ? (
          <Section title="Date importanti">
            {dates.map((d) => (
              <ValueRow
                key={`${d.date}-${d.label}`}
                label={d.label}
                value={d.inDays === 0 ? 'oggi' : d.inDays === 1 ? 'domani' : `${dayMonth(d.date)}, tra ${d.inDays} giorni`}
              />
            ))}
          </Section>
        ) : null}

        <Section title="Cosa ho notato" intro={noticed.length ? undefined : INSIGHTS_EMPTY}>
          {noticed.map((i, k) => {
            const t = insightText(i);
            return (
              <View key={k} style={styles.insight} accessible>
                <Text style={styles.insightTitle}>{t.title}</Text>
                <Text style={styles.insightDetail}>{t.detail}</Text>
              </View>
            );
          })}
        </Section>

        {stats.length === 0 ? (
          <Section title="Statistiche" intro="Le statistiche compaiono quando inizia il secondo ciclo.">
            {null}
          </Section>
        ) : (
          <Section title="Statistiche">
            <View style={styles.chart}>
              <CycleChart stats={stats} average={average(lengths)} />
              <ChartLegend />
            </View>
            <ValueRow label="Durata media" value={days(average(lengths))} />
            {lengths.length >= 2 ? <ValueRow label="Variazione tipica" value={`± ${days(Math.round(sampleSpread(lengths)))}`} /> : null}
            <ValueRow label="Più breve e più lungo" value={`${Math.min(...lengths)} e ${Math.max(...lengths)} giorni`} />
            {periods.length ? <ValueRow label="Mestruazione" value={`in media ${days(average(periods))}`} /> : null}
          </Section>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingTop: 8, paddingBottom: 40 },
  title: { fontFamily: fonts.fell, fontSize: 34, color: colors.osso, paddingHorizontal: MARGIN },
  first: { marginTop: 14 },
  rule: { height: 1, backgroundColor: colors.divider },
  insight: { paddingHorizontal: MARGIN, paddingVertical: 12 },
  insightTitle: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto },
  insightDetail: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.osso, marginTop: 2 },
  chart: { paddingHorizontal: MARGIN, paddingTop: 8, paddingBottom: 18 },
});
