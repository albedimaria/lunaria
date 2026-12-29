import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { monthOf } from '../src/domain/date';
import { cycleHistory, yearGrid, type CycleEntry } from '../src/domain/history';
import { moonLog, type MoonLogRow } from '../src/domain/moonLog';
import { SIGNALS } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { Icon } from '../src/ui/Icon';
import { Segmented } from '../src/ui/Segmented';
import { SubScreen } from '../src/ui/SubScreen';
import { useStrings } from '../src/state/strings';
import { colors, fonts } from '../src/ui/theme';
import { YearView } from '../src/ui/YearView';

type View_ = 'list' | 'year' | 'moon';

/** Tutti i cicli segnati, dal più recente, e l'anno a colpo d'occhio. */
export default function HistoryScreen() {
  const t = useStrings();
  const { state, today } = useApp();
  const [view, setView] = useState<View_>('list');
  const thisYear = monthOf(today).year;
  const [year, setYear] = useState(thisYear);
  const entries = useMemo(() => cycleHistory(state, today), [state, today]);
  const months = useMemo(() => yearGrid(state, year, today), [state, year, today]);
  const moon = useMemo(() => moonLog(state, today), [state, today]);
  const longest = Math.max(1, ...entries.map((e) => e.days));
  const firstYear = entries.length ? monthOf(entries[entries.length - 1].start).year : thisYear;

  return (
    <SubScreen title={t.history.title} testID="history">
      {entries.length === 0 ? (
        <Text style={styles.empty} testID="history-empty">
          {t.history.empty}
        </Text>
      ) : (
        <>
          <View style={styles.bar}>
            <Segmented options={[
                { value: 'list', label: t.history.list },
                { value: 'year', label: t.history.year },
                { value: 'moon', label: t.history.moon },
              ]} value={view} onChange={setView} testID="history-view" />
            {view === 'year' ? (
              <View style={styles.years}>
                <YearArrow label={t.history.prevYear} back disabled={year <= firstYear} onPress={() => setYear((y) => y - 1)} />
                <Text style={styles.year} testID="history-year">
                  {year}
                </Text>
                <YearArrow label={t.history.nextYear} disabled={year > thisYear} onPress={() => setYear((y) => y + 1)} />
              </View>
            ) : null}
          </View>
          {view === 'list' ? (
            <View testID="history-list">
              {entries.map((e, i) => (
                <Entry key={e.start} entry={e} longest={longest} first={i === 0} sameYear={monthOf(e.start).year === thisYear} />
              ))}
            </View>
          ) : view === 'year' ? (
            <>
              <YearView year={year} months={months} />
              <YearLegend ovulation={!state.settings.hormonal} />
            </>
          ) : (
            <View testID="history-moon">
              <Text style={styles.intro}>{moon.length ? t.history.moonIntro : t.history.moonEmpty}</Text>
              {moon.map((row, i) => (
                <MoonRow key={row.quarter} row={row} first={i === 0} />
              ))}
            </View>
          )}
        </>
      )}
    </SubScreen>
  );
}

function YearArrow({ label, back, disabled, onPress }: { label: string; back?: boolean; disabled: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={6}
      style={[styles.arrow, back && { transform: [{ rotate: '180deg' }] }, disabled && { opacity: 0.3 }]}
    >
      <Icon name="chevron" size={18} color={colors.muto} />
    </Pressable>
  );
}

/** Un ciclo: quando è iniziato, quanto è durato, e che cosa è stato segnato in quei giorni. */
function Entry({ entry: e, longest, first, sameYear }: { entry: CycleEntry; longest: number; first: boolean; sameYear: boolean }) {
  const t = useStrings();
  const facts: [string, string][] = [];
  if (e.periodLength !== null) facts.push([t.history.period, t.common.days(e.periodLength)]);
  if (e.intimacy) facts.push([t.history.intimacies, String(e.intimacy)]);
  if (e.topMood) facts.push([t.history.topMood, t.mood[e.topMood]]);
  for (const s of SIGNALS) {
    const n = e.signals[s];
    if (n) facts.push([t.signal[s], t.common.days(n)]);
  }
  if (e.error !== null) facts.push([t.history.forecast, t.history.forecastError(e.error)]);
  const length = e.length === null ? t.history.ongoing(e.days) : t.common.days(e.length);
  return (
    <Pressable
      // il ciclo in corso non ha ancora un resoconto
      disabled={e.length === null}
      onPress={() => router.push({ pathname: '/report', params: { start: e.start } })}
      accessibilityRole={e.length === null ? undefined : 'button'}
      accessibilityHint={e.length === null ? undefined : t.more.report.open}
      testID={`cycle-${e.start}`}
      style={({ pressed }) => [styles.entry, !first && styles.line, pressed && { opacity: 0.7 }]}
    >
      <View style={styles.head}>
        <Text style={styles.start}>{sameYear ? t.dayMonth(e.start) : t.dayMonthYear(e.start)}</Text>
        <Text style={styles.length}>{length}</Text>
        {e.length === null ? null : <Icon name="chevron" size={16} color={colors.muto} />}
      </View>
      <View style={styles.track}>
        <View style={[styles.cycleBar, { width: `${Math.max(8, (e.days / longest) * 100)}%` }, e.length === null && styles.open]}>
          {e.periodLength ? <View style={[styles.period, { width: `${Math.min(100, (e.periodLength / e.days) * 100)}%` }]} /> : null}
        </View>
      </View>
      {e.anomaly ? <Text style={styles.anomaly}>{e.anomaly === 'long' ? t.history.longer : t.history.shorter}</Text> : null}
      {facts.length ? (
        <View style={styles.facts}>
          {facts.map(([label, value]) => (
            <Text key={label} style={styles.fact}>
              {label} <Text style={styles.factValue}>{value}</Text>
            </Text>
          ))}
        </View>
      ) : null}
    </Pressable>
  );
}

/** Un quarto della lunazione: quanti giorni segnati, l'umore più frequente se i dati bastano, i segnali. */
function MoonRow({ row, first }: { row: MoonLogRow; first: boolean }) {
  const t = useStrings();
  const facts: [string, string][] = [];
  if (row.top) facts.push([t.history.topMood, t.history.moonShare(t.mood[row.top.mood], row.top.count, row.moods)]);
  for (const s of SIGNALS) {
    const n = row.signals[s];
    if (n) facts.push([t.signal[s], t.common.days(n)]);
  }
  return (
    <View style={[styles.entry, !first && styles.line]} accessible testID={`moon-${row.quarter}`}>
      <Text style={styles.start}>{t.history.moonWhen[row.quarter]}</Text>
      <Text style={styles.moonDays}>{t.history.moonDays(row.days)}</Text>
      {facts.length ? (
        <View style={styles.facts}>
          {facts.map(([label, value]) => (
            <Text key={label} style={styles.fact}>
              {label} <Text style={styles.factValue}>{value}</Text>
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function YearLegend({ ovulation }: { ovulation: boolean }) {
  const t = useStrings();
  return (
    <View style={styles.legend}>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { backgroundColor: colors.violaChiaro }]} />
        <Text style={styles.legendText}>{t.calendar.legendCycle}</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { borderWidth: 1.2, borderColor: colors.violaChiaro }]} />
        <Text style={styles.legendText}>{t.calendar.legendPredicted}</Text>
      </View>
      {ovulation ? (
        <View style={styles.legendItem}>
          <View style={[styles.swatch, { borderWidth: 1.2, borderColor: colors.ocra }]} />
          <Text style={styles.legendText}>{t.calendar.legendOvulation}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.muto, marginTop: 16 },
  // con tre viste gli anni vanno a capo sui telefoni stretti
  bar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', rowGap: 8, marginTop: 10, marginBottom: 14 },
  intro: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 22, color: colors.muto, marginBottom: 2 },
  moonDays: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto, marginTop: 2 },
  years: { flexDirection: 'row', alignItems: 'center' },
  year: { fontFamily: fonts.ui, fontSize: 17, color: colors.osso, minWidth: 52, textAlign: 'center' },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  entry: { paddingVertical: 16 },
  line: { borderTopWidth: 1, borderTopColor: colors.divider },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 },
  // in Libre Caslon: in IM Fell l'1 sembra una I
  start: { fontFamily: fonts.ui, fontSize: 18, color: colors.osso },
  length: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.osso, flexShrink: 1, textAlign: 'right', marginLeft: 'auto' },
  track: { marginTop: 10 },
  cycleBar: { height: 8, borderRadius: 4, borderWidth: 1, borderColor: colors.violaChiaro, overflow: 'hidden' },
  // il ciclo in corso non ha ancora una fine
  open: { borderRightWidth: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 },
  period: { height: '100%', backgroundColor: colors.violaChiaro },
  anomaly: { fontFamily: fonts.ui, fontSize: 15, color: colors.ocra, marginTop: 10 },
  facts: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 4, marginTop: 10 },
  fact: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto },
  factValue: { color: colors.osso },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 11, height: 11, borderRadius: 6 },
  legendText: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
});
