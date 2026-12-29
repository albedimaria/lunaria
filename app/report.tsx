import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { addDays, type ISODate } from '../src/domain/date';
import { cycleReport } from '../src/domain/report';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { RangeText } from '../src/ui/RangeText';
import { GroupTitle, LinkRow } from '../src/ui/Reading';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** Il resoconto di un ciclo finito: durata, umori, segnali e confronto con i precedenti. */
export default function ReportScreen() {
  const t = useStrings();
  const { state, today } = useApp();
  const { start } = useLocalSearchParams<{ start?: string }>();
  const report = useMemo(() => cycleReport(state, today, start), [state, today, start]);
  const r = t.more.report;
  // un inizio che non c'è più, per esempio tolto dal calendario
  if (!report && start) return <Redirect href="/history" />;
  if (!report) {
    return (
      <SubScreen title={r.title} testID="report">
        <Text style={styles.empty}>{r.empty}</Text>
      </SubScreen>
    );
  }
  const { entry, previous, moods, signals, missing, outside } = report;
  const open = (to: ISODate) => router.replace({ pathname: '/report', params: { start: to } });

  return (
    <SubScreen title={r.title} testID="report">
      <Text style={styles.range}>{r.range(t.dayMonth(entry.start), t.dayMonth(addDays(entry.start, entry.length - 1)))}</Text>

      <Figure label={r.length} value={t.common.days(entry.length)}>
        {previous ? r.lengthDiff(entry.length - previous.length, previous.cycles) : report.older ? null : r.first}
      </Figure>
      <Figure label={r.period} value={entry.loggedPeriod === null ? r.periodUnknown : t.common.days(entry.loggedPeriod)}>
        {previous?.periodLength && entry.loggedPeriod ? r.usual(t.common.days(previous.periodLength)) : null}
      </Figure>
      {report.forecast === null ? null : <Figure label={r.forecast} value={t.history.forecastError(report.forecast)} />}

      {outside.length ? (
        <>
          <GroupTitle title={t.more.ranges.title} />
          <RangeText items={outside.map((kind) => ({ kind, fact: t.more.ranges.one[kind] }))} />
        </>
      ) : null}

      <GroupTitle title={r.moods} note={moods.length ? undefined : r.noMoods} />
      {moods.map(({ mood, count }) => (
        <Bar key={mood} label={t.mood[mood]} value={r.times(count)} share={count / moods[0].count} />
      ))}

      <GroupTitle title={r.signals} note={signals.length ? undefined : r.noSignals} />
      {signals.map(({ signal, count, usual }) => (
        <Bar
          key={signal}
          label={t.signal[signal]}
          value={r.times(count)}
          note={usual === null ? undefined : r.usual(t.decimal(usual))}
          share={count / Math.max(...signals.map((s) => s.count))}
        />
      ))}
      {missing.length ? <Text style={styles.note}>{r.missing(missing.map((s) => t.signal[s]).join(', '))}</Text> : null}
      <Text style={styles.note}>{r.counts}</Text>

      {report.older || report.newer ? (
        <View style={styles.links}>
          {report.older ? <LinkRow label={r.older} testID="report-older" onPress={() => open(report.older!)} /> : null}
          {report.newer ? <LinkRow label={r.newer} testID="report-newer" onPress={() => open(report.newer!)} /> : null}
        </View>
      ) : null}
    </SubScreen>
  );
}

/** Un numero del ciclo, con il confronto sotto. */
function Figure({ label, value, children }: { label: string; value: string; children?: string | null }) {
  return (
    <View style={styles.figure} accessible>
      <View style={styles.head}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      {children ? <Text style={styles.compare}>{children}</Text> : null}
    </View>
  );
}

/** Quanti giorni un umore o un segnale è comparso. La barra ripete il numero scritto accanto. */
function Bar({ label, value, note, share }: { label: string; value: string; note?: string; share: number }) {
  return (
    <View style={styles.barRow} accessible>
      <View style={styles.head}>
        <Text style={styles.barLabel}>{label}</Text>
        <Text style={styles.barValue}>
          {value}
          {note ? <Text style={styles.usual}>, {note}</Text> : null}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.max(4, share * 100)}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.muto, marginTop: 12 },
  range: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.ocra, marginBottom: 12 },
  figure: { paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.filo },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 14 },
  label: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 24, color: colors.muto },
  value: { fontFamily: fonts.ui, fontSize: 19, lineHeight: 26, color: colors.osso },
  compare: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 22, color: colors.muto, marginTop: 2 },
  barRow: { paddingVertical: 9 },
  barLabel: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.osso },
  barValue: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 23, color: colors.osso },
  usual: { color: colors.muto },
  track: { height: 4, marginTop: 6, backgroundColor: colors.divider, borderRadius: 2 },
  fill: { height: 4, backgroundColor: colors.violaChiaro, borderRadius: 2 },
  note: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 22, color: colors.muto, marginTop: 14 },
  links: { marginTop: 26 },
});
