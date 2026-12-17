import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cycleStats, sampleSpread } from '../src/domain/insights';
import { useApp } from '../src/state/AppProvider';
import { ChartLegend, CycleChart } from '../src/ui/CycleChart';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const days = (n: number) => `${n} ${n === 1 ? 'giorno' : 'giorni'}`;

/** Durata dei cicli e regolarità. */
export default function StatsScreen() {
  const { state } = useApp();
  const stats = useMemo(() => cycleStats(state), [state]);
  const lengths = stats.map((s) => s.length);
  const periods = stats.map((s) => s.periodLength).filter((n): n is number => n !== null);
  const avg = (xs: number[]) => Math.round(xs.reduce((s, x) => s + x, 0) / xs.length);

  return (
    <SubScreen title="Statistiche" testID="stats">
      {stats.length === 0 ? (
        <Text style={styles.empty} testID="stats-empty">
          Le statistiche compaiono quando inizia il secondo ciclo.
        </Text>
      ) : (
        <>
          <View style={{ marginTop: 12 }}>
            <CycleChart stats={stats} average={avg(lengths)} />
            <ChartLegend />
          </View>
          <View style={{ marginTop: 18 }}>
            <Row label="Durata media" value={days(avg(lengths))} />
            {lengths.length >= 2 ? <Row label="Variazione tipica" value={`± ${days(Math.round(sampleSpread(lengths)))}`} /> : null}
            <Row label="Più breve e più lungo" value={`${Math.min(...lengths)} e ${Math.max(...lengths)} giorni`} />
            {periods.length ? <Row label="Mestruazione" value={`in media ${days(avg(periods))}`} /> : null}
            <Row label="Cicli completi" value={String(stats.length)} />
          </View>
        </>
      )}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.muto, marginTop: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  label: { fontFamily: fonts.ui, fontSize: 17, color: colors.muto },
  value: { fontFamily: fonts.ui, fontSize: 17, color: colors.osso },
});
