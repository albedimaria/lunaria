import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { endPeriod, removeCycle, startCycle, toggleIntimacy, toggleSignal } from '../domain/actions';
import { monthGrid } from '../domain/calendar';
import { monthSummary } from '../domain/month';
import { compareDates, monthOf, type ISODate } from '../domain/date';
import { dayState } from '../domain/today';
import type { AppState } from '../domain/types';
import { CalendarGrid } from './CalendarGrid';
import { withDayEntry } from './dayEdit';
import { dayMonth, MOOD_EMOJI, MOOD_LABEL, sheetDate } from './labels';
import { MonthNav } from './MonthNav';
import { MoodSheet } from './MoodSheet';
import { Section, ValueRow } from './Rows';
import { SignalChips } from './SignalChips';
import { colors, fonts } from './theme';

interface Props {
  state: AppState;
  today: ISODate;
  update: (f: (s: AppState) => AppState) => void | Promise<void>;
}

/** Il mese con ciclo, ovulazione, rapporti e umori; il foglio del giorno sotto. */
export function CalendarView({ state, today, update }: Props) {
  const [{ year, month }, setYm] = useState(monthOf(today));
  const [selected, setSelected] = useState<ISODate | null>(null);
  const [moodOpen, setMoodOpen] = useState(false);
  const cells = useMemo(() => monthGrid(state, year, month, today), [state, year, month, today]);

  const toggleIntimacyOn = (date: ISODate) => {
    if (compareDates(date, today) > 0) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    update((s) => toggleIntimacy(s, date));
  };

  return (
    <View style={styles.wrap}>
      <ScrollView contentContainerStyle={styles.cal}>
        <MonthNav
          year={year}
          month={month}
          onChange={(y, m) => {
            setYm({ year: y, month: m });
            setSelected(null);
          }}
        />
        <View style={{ height: 14 }} />
        <CalendarGrid
          cells={cells}
          selected={selected}
          onPress={(d) => setSelected((cur) => (cur === d ? null : d))}
          onLongPress={toggleIntimacyOn}
        />
        <Text style={styles.press}>Tieni premuto un giorno per segnare un rapporto</Text>
        <Legend />
        <MonthPanel state={state} year={year} month={month} today={today} />
      </ScrollView>
      {selected ? (
        <DayPanel
          date={selected}
          state={state}
          today={today}
          onClose={() => setSelected(null)}
          onMood={() => setMoodOpen(true)}
          onToggleIntimacy={() => toggleIntimacyOn(selected)}
          update={update}
        />
      ) : null}
      {selected ? (
        <MoodSheet
          visible={moodOpen}
          initial={state.days.find((d) => d.date === selected)?.mood ?? null}
          signals={state.days.find((d) => d.date === selected)?.signals ?? []}
          onClose={() => setMoodOpen(false)}
          onSave={(m, signals) => {
            setMoodOpen(false);
            update((s) => withDayEntry(s, selected, m, signals));
          }}
        />
      ) : null}
    </View>
  );
}

/** «11–15 dicembre», o «30 novembre – 4 dicembre» a cavallo di due mesi. */
function dateRange(from: ISODate, to: ISODate): string {
  return from.slice(0, 7) === to.slice(0, 7) ? `${Number(from.slice(8))}–${dayMonth(to)}` : `${dayMonth(from)} – ${dayMonth(to)}`;
}

/** Il mese in breve, sotto la griglia. Senza dati non compare. */
function MonthPanel({ state, year, month, today }: { state: AppState; year: number; month: number; today: ISODate }) {
  const m = useMemo(() => monthSummary(state, year, month, today), [state, year, month, today]);
  const rows = [
    ...m.starts.map((d) => ({ label: 'Inizio del ciclo', value: dayMonth(d) })),
    ...(m.nextStart ? [{ label: 'Prossimo ciclo', value: `circa ${dayMonth(m.nextStart)}` }] : []),
    ...(m.ovulation ? [{ label: 'Ovulazione', value: dateRange(m.ovulation.from, m.ovulation.to) }] : []),
    ...(m.intimacy ? [{ label: 'Rapporti', value: String(m.intimacy) }] : []),
    ...(m.mood ? [{ label: 'Umore più frequente', value: MOOD_LABEL[m.mood] }] : []),
  ];
  if (!rows.length) return null;
  return (
    <View style={styles.month} testID="month-summary">
      <Section title="Il mese">
        {rows.map((r, i) => (
          <ValueRow key={i} label={r.label} value={r.value} />
        ))}
      </Section>
    </View>
  );
}

function Legend() {
  return (
    <View style={styles.legend}>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { backgroundColor: colors.viola }]} />
        <Text style={styles.legendText}>ciclo</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { borderWidth: 1.2, borderStyle: 'dashed', borderColor: colors.viola }]} />
        <Text style={styles.legendText}>previsto</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { borderWidth: 1.2, borderColor: colors.ocra }]} />
        <Text style={styles.legendText}>ovulazione</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={styles.legendDot} />
        <Text style={styles.legendText}>rapporto</Text>
      </View>
    </View>
  );
}

interface PanelProps {
  date: ISODate;
  state: AppState;
  today: ISODate;
  onClose: () => void;
  onMood: () => void;
  onToggleIntimacy: () => void;
  update: Props['update'];
}

function Toggle({ label, on, onPress, testID }: { label: string; on?: boolean; onPress: () => void; testID?: string }) {
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected: !!on }}
      hitSlop={8}
      style={[styles.tog, on && styles.togOn]}
    >
      <Text style={[styles.togText, on && styles.togTextOn]}>{label}</Text>
    </Pressable>
  );
}

function DayPanel({ date, state, today, onClose, onMood, onToggleIntimacy, update }: PanelProps) {
  const future = compareDates(date, today) > 0;
  const info = dayState(state, date, today);
  const log = state.days.find((d) => d.date === date);
  const cycle = state.cycles.find((c) => c.start === date);
  // la fine si segna nei primi 12 giorni del ciclo, anche oltre la durata stimata
  const inPeriod = !!info && !info.projected && info.cycleStart !== date && info.cycleDay <= 12;
  const owner = info ? state.cycles.find((c) => c.start === info.cycleStart) : undefined;

  return (
    <View style={styles.sheet} testID="day-sheet">
      <Pressable onPress={onClose} accessibilityLabel="Chiudi il giorno" hitSlop={10}>
        <View style={styles.grab} />
      </Pressable>
      <Text style={styles.sheetTitle}>{sheetDate(date)}</Text>
      <View style={[styles.row, styles.rowFirst]}>
        <Text style={styles.rowLabel}>Fase</Text>
        <Text style={{ color: colors.ocra, fontFamily: fonts.ui, fontSize: 15.5 }}>
          {info ? `${info.plant}${future ? ', prevista' : ''}` : '—'}
        </Text>
      </View>
      {future ? null : (
        <>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Umore</Text>
            {log?.mood ? (
              <Pressable onPress={onMood} hitSlop={8} testID="day-mood">
                <Text style={styles.rowValue}>
                  {MOOD_EMOJI[log.mood]} {MOOD_LABEL[log.mood]}
                </Text>
              </Pressable>
            ) : (
              <Toggle label="Segna" onPress={onMood} testID="day-mood" />
            )}
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Segnali</Text>
            <SignalChips compact value={log?.signals ?? []} onToggle={(signal) => update((s) => toggleSignal(s, date, signal))} />
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Rapporto</Text>
            <Toggle
              label={log?.intimacy ? '✓ segnato' : 'Segna'}
              on={log?.intimacy}
              onPress={onToggleIntimacy}
              testID="day-intimacy"
            />
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Ciclo</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {inPeriod && owner ? (
                <Toggle
                  label={owner.end === date ? '✓ finisce qui' : 'Finisce qui'}
                  on={owner.end === date}
                  onPress={() => update((s) => endPeriod(s, date))}
                />
              ) : null}
              <Toggle
                label={cycle ? '✓ inizia qui' : 'Inizia qui'}
                on={!!cycle}
                testID="day-cycle"
                onPress={() => update((s) => (cycle ? removeCycle(s, date) : startCycle(s, date)))}
              />
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  cal: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 430 },
  press: { fontFamily: fonts.ui, fontSize: 14, color: colors.muto, textAlign: 'center', marginTop: 6 },
  /** Il calendario ha un margine suo: le righe arrivano ai bordi come nelle altre schermate. */
  month: { marginHorizontal: -18, marginTop: -6 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14, marginTop: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 12, height: 12, borderRadius: 6 },
  legendDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.ocra, marginHorizontal: 3.5 },
  legendText: { fontFamily: fonts.ui, fontSize: 14, color: colors.muto },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.notte,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: 1,
    borderColor: colors.filo,
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 18,
  },
  grab: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.filo, alignSelf: 'center', marginBottom: 12 },
  sheetTitle: { fontFamily: fonts.fell, fontSize: 22, color: colors.osso },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    minHeight: 48,
  },
  rowFirst: { borderTopWidth: 0, marginTop: 6 },
  rowLabel: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.muto, marginRight: 12 },
  rowValue: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.osso },
  tog: { borderWidth: 1, borderColor: colors.filo, borderRadius: 16, paddingVertical: 5, paddingHorizontal: 12 },
  togOn: { borderColor: colors.ocra },
  togText: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.osso },
  togTextOn: { color: colors.ocra },
});
