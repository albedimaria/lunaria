import * as Haptics from 'expo-haptics';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { endPeriod, removeCycle, startCycle, toggleIntimacy, toggleSignal } from '../domain/actions';
import { monthGrid } from '../domain/calendar';
import { monthSummary } from '../domain/month';
import { bestDays, forecast } from '../domain/planner';
import { compareDates, monthOf, type ISODate } from '../domain/date';
import { dayState } from '../domain/today';
import type { AppState, Phase } from '../domain/types';
import { CalendarGrid } from './CalendarGrid';
import { withDayEntry } from './dayEdit';
import { Icon } from './Icon';
import { MOOD_EMOJI } from './labels';
import { MonthNav } from './MonthNav';
import { MoodSheet } from './MoodSheet';
import { Section, ValueRow } from './Rows';
import { Seeds } from './Seeds';
import { SignalChips } from './SignalChips';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

interface Props {
  state: AppState;
  today: ISODate;
  update: (f: (s: AppState) => AppState) => void | Promise<void>;
  /** Giorno da mostrare aperto all'arrivo; `at` distingue due richieste dello stesso giorno. */
  open?: { day: ISODate; at: string };
  /** Tocco sulla fase nel foglio del giorno: apre la sua scheda. */
  onOpenPhase?: (phase: Phase) => void;
}

/** Il mese con ciclo, ovulazione, rapporti e umori; il foglio del giorno sotto. */
export function CalendarView({ state, today, update, open, onOpenPhase }: Props) {
  const t = useStrings();
  const [{ year, month }, setYm] = useState(monthOf(today));
  const [selected, setSelected] = useState<ISODate | null>(null);
  const [moodOpen, setMoodOpen] = useState(false);
  const openDay = open?.day;
  const openAt = open?.at;
  useEffect(() => {
    if (!openDay) return;
    setYm(monthOf(openDay));
    setSelected(openDay);
  }, [openDay, openAt]);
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
        <Text style={styles.press}>{t.calendar.hint}</Text>
        {state.cycles.length ? <Text style={styles.press}>{t.calendar.forecastHint}</Text> : null}
        <Legend ovulation={!state.settings.hormonal} />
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
          onOpenPhase={onOpenPhase}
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

/** Il mese in breve, sotto la griglia. Senza dati non compare. */
function MonthPanel({ state, year, month, today }: { state: AppState; year: number; month: number; today: ISODate }) {
  const t = useStrings();
  const m = useMemo(() => monthSummary(state, year, month, today), [state, year, month, today]);
  const outing = useMemo(() => bestDays(state, year, month, today), [state, year, month, today]);
  const rows = [
    ...m.starts.map((d) => ({ label: t.calendar.cycleStart, value: t.dayMonth(d) })),
    ...(m.nextStart ? [{ label: t.calendar.nextCycle, value: t.calendar.about(t.dayMonth(m.nextStart)) }] : []),
    ...(m.ovulation ? [{ label: t.calendar.ovulation, value: t.dateRange(m.ovulation.from, m.ovulation.to) }] : []),
    ...(outing.length
      ? [{ label: t.calendar.outing, value: outing.map((r) => (r.from === r.to ? t.dayMonth(r.from) : t.dateRange(r.from, r.to))).join('\n') }]
      : []),
    ...(m.intimacy ? [{ label: t.calendar.intimacies, value: String(m.intimacy) }] : []),
    ...(m.mood ? [{ label: t.calendar.topMood, value: t.mood[m.mood] }] : []),
  ];
  if (!rows.length) return null;
  return (
    <View style={styles.month} testID="month-summary">
      <Section title={t.calendar.monthTitle}>
        {rows.map((r, i) => (
          <ValueRow key={i} label={r.label} value={r.value} />
        ))}
      </Section>
    </View>
  );
}

function Legend({ ovulation }: { ovulation: boolean }) {
  const t = useStrings();
  return (
    <View style={styles.legend}>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { backgroundColor: colors.viola }]} />
        <Text style={styles.legendText}>{t.calendar.legendCycle}</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.swatch, { borderWidth: 1.2, borderStyle: 'dashed', borderColor: colors.viola }]} />
        <Text style={styles.legendText}>{t.calendar.legendPredicted}</Text>
      </View>
      {ovulation ? (
        <View style={styles.legendItem}>
          <View style={[styles.swatch, { borderWidth: 1.2, borderColor: colors.ocra }]} />
          <Text style={styles.legendText}>{t.calendar.legendOvulation}</Text>
        </View>
      ) : null}
      <View style={styles.legendItem}>
        <View style={styles.legendDot} />
        <Text style={styles.legendText}>{t.calendar.legendIntimacy}</Text>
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
  onOpenPhase: Props['onOpenPhase'];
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

function DayPanel({ date, state, today, onClose, onMood, onToggleIntimacy, update, onOpenPhase }: PanelProps) {
  const t = useStrings();
  const future = compareDates(date, today) > 0;
  const info = dayState(state, date, today);
  const plan = future ? forecast(state, date, today) : null;
  const log = state.days.find((d) => d.date === date);
  // con un contraccettivo ormonale ha un nome medico solo la mestruazione
  const named = info && (!state.settings.hormonal || info.phase === 'mestruale') ? info.phase : null;
  const when = (name: string) => (future ? t.calendar.predictedPlant(name) : name);
  const cycle = state.cycles.find((c) => c.start === date);
  // la fine si segna nei primi 12 giorni del ciclo, anche oltre la durata stimata
  const inPeriod = !!info && !info.projected && info.cycleStart !== date && info.cycleDay <= 12;
  const owner = info ? state.cycles.find((c) => c.start === info.cycleStart) : undefined;

  return (
    <View style={styles.sheet} testID="day-sheet">
      <Pressable onPress={onClose} accessibilityLabel={t.calendar.closeDay} hitSlop={10}>
        <View style={styles.grab} />
      </Pressable>
      <Text style={styles.sheetTitle}>{t.sheetDate(date)}</Text>
      {future && info && !plan ? <Text style={styles.far}>{t.calendar.tooFar}</Text> : null}
      <View style={[styles.row, styles.rowFirst, future && info && !plan ? { display: 'none' } : null]}>
        <Text style={styles.rowLabel}>{t.calendar.phase}</Text>
        {named ? (
          <Pressable
            onPress={() => onOpenPhase?.(named)}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityHint={t.calendar.readPhase}
            testID="day-phase"
            style={({ pressed }) => [styles.phase, pressed && { opacity: 0.7 }]}
          >
            <Text style={styles.phaseText}>{when(t.guide.phases[named].short)}</Text>
            <Icon name="chevron" size={14} color={colors.muto} />
          </Pressable>
        ) : (
          <Text style={styles.phaseText}>{info ? when(t.plants[info.phase]) : '—'}</Text>
        )}
      </View>
      {plan ? (
        <>
          <View style={styles.row} accessible accessibilityLabel={t.today.thermometer(t.band[plan.band])} testID="plan-thermometer">
            <Text style={styles.rowLabel}>{t.calendar.thermometer}</Text>
            <Seeds level={plan.seed} />
          </View>
          <View style={styles.row} accessible>
            <Text style={styles.rowLabel}>{t.calendar.periodChance}</Text>
            <Text style={styles.rowValue}>{Math.round(plan.periodChance * 100)}%</Text>
          </View>
          <View style={styles.row} accessible testID="plan-confidence">
            <Text style={styles.rowLabel}>{t.calendar.confidence}</Text>
            <Text style={styles.rowValue}>{t.calendar.confidenceLevel[plan.confidence]}</Text>
          </View>
        </>
      ) : null}
      {future ? null : (
        <>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>{t.calendar.mood}</Text>
            {log?.mood ? (
              <Pressable onPress={onMood} hitSlop={8} testID="day-mood">
                <Text style={styles.rowValue}>
                  {MOOD_EMOJI[log.mood]} {t.mood[log.mood]}
                </Text>
              </Pressable>
            ) : (
              <Toggle label={t.calendar.mark} onPress={onMood} testID="day-mood" />
            )}
          </View>
          <View style={[styles.row, styles.rowStack]}>
            <Text style={styles.rowLabel}>{t.calendar.signals}</Text>
            <SignalChips compact value={log?.signals ?? []} onToggle={(signal) => update((s) => toggleSignal(s, date, signal))} />
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>{t.calendar.intimacy}</Text>
            <Toggle
              label={log?.intimacy ? t.calendar.marked : t.calendar.mark}
              on={log?.intimacy}
              onPress={onToggleIntimacy}
              testID="day-intimacy"
            />
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>{t.calendar.cycle}</Text>
            <View style={styles.toggles}>
              {inPeriod && owner ? (
                <Toggle
                  label={owner.end === date ? t.calendar.endedHere : t.calendar.endsHere}
                  on={owner.end === date}
                  onPress={() => update((s) => endPeriod(s, date))}
                />
              ) : null}
              <Toggle
                label={cycle ? t.calendar.startedHere : t.calendar.startsHere}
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
  far: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.muto, marginTop: 8 },
  phase: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  phaseText: { color: colors.ocra, fontFamily: fonts.ui, fontSize: 15.5 },
  rowFirst: { borderTopWidth: 0, marginTop: 6 },
  // i simboli sotto l'etichetta: accanto non ci stanno con un'area di tocco comoda
  rowStack: { flexDirection: 'column', alignItems: 'stretch', gap: 10 },
  rowLabel: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.muto, marginRight: 12 },
  rowValue: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.osso },
  tog: { borderWidth: 1, borderColor: colors.filo, borderRadius: 16, paddingVertical: 5, paddingHorizontal: 12 },
  /** Su uno schermo stretto i due pulsanti vanno a capo. */
  toggles: { flexShrink: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 },
  togOn: { borderColor: colors.ocra },
  togText: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.osso },
  togTextOn: { color: colors.ocra },
});
