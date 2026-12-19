import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PHASE_WHY, TIPS } from '../../src/content/tips';
import { endPeriod, hasIntimacy, removeCycle, startCycle, todayVote, toggleIntimacy, voteTip } from '../../src/domain/actions';
import { dialDays } from '../../src/domain/dial';
import { outlook } from '../../src/domain/outlook';
import { nextCycleLine, summarize } from '../../src/domain/summary';
import { tipText } from '../../src/domain/tips';
import { useApp } from '../../src/state/AppProvider';
import { Icon, type IconName } from '../../src/ui/Icon';
import { capitalize, MOOD_LABEL } from '../../src/ui/labels';
import { CycleDial } from '../../src/ui/CycleDial';
import { withDayEntry } from '../../src/ui/dayEdit';
import { MoodSheet } from '../../src/ui/MoodSheet';
import { OutlookStrip } from '../../src/ui/OutlookStrip';
import { PhaseSheet } from '../../src/ui/PhaseSheet';
import { Pill } from '../../src/ui/Pill';
import { Sheet } from '../../src/ui/Sheet';
import { Thermometer } from '../../src/ui/Thermometer';
import { colors, fonts } from '../../src/ui/theme';

const MAX_PERIOD_DAYS = 12;
const MIN_GAP_DAYS = 10;

export default function Today() {
  const { state, today, update } = useApp();
  const { width, height } = useWindowDimensions();
  const summary = useMemo(() => summarize(state, today, TIPS), [state, today]);
  const [moodOpen, setMoodOpen] = useState(false);
  const [cycleOpen, setCycleOpen] = useState(false);
  const [phaseOpen, setPhaseOpen] = useState(false);
  const next = useMemo(() => outlook(state, today), [state, today]);
  /** Altezza visibile della pagina e altezza dei testi sotto il quadrante. */
  const [viewport, setViewport] = useState(0);
  const [copy, setCopy] = useState(0);
  const log = state.days.find((d) => d.date === today);
  const mood = log?.mood ?? null;
  const intimacy = hasIntimacy(state, today);
  const { day, tip } = summary;

  const header = (
    <View style={styles.top}>
      <Text style={styles.word}>Lunaria</Text>
      {day ? <Thermometer value={day.reading.value} band={day.reading.band} /> : null}
    </View>
  );

  if (!day) {
    return (
      <SafeAreaView style={styles.wrap} edges={['top']}>
        {header}
        <View style={styles.empty}>
          <Pressable
            testID="cycle-started-today"
            accessibilityRole="button"
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              update((s) => startCycle(s, today));
            }}
            style={({ pressed }) => [styles.bigButton, pressed && { opacity: 0.85 }]}
          >
            <Icon name="drop" size={22} color={colors.ink} />
            <Text style={styles.bigText}>Il ciclo è iniziato oggi</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const vote = tip ? todayVote(state, tip.id, today) : null;
  // Il quadrante prende lo spazio lasciato dai testi, così la pagina sta in una schermata
  // anche su un telefono basso o con i caratteri grandi. Prima della misura vale una stima.
  const room = viewport && copy ? viewport - copy - DIAL_GAPS : height * 0.38;
  const dial = Math.round(Math.max(170, Math.min(350, width - 36, room)));
  const current = state.cycles.find((c) => c.start === day.cycleStart);
  const startedToday = day.cycleStart === today;
  /** La fine si può segnare nei primi giorni del ciclo, anche oltre la durata media. */
  const canEnd = !startedToday && day.cycleDay <= MAX_PERIOD_DAYS;
  /** Un nuovo inizio a pochi giorni dal precedente è quasi sempre un tocco per errore. */
  const canStart = day.cycleDay > MIN_GAP_DAYS;

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      {header}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        onLayout={(e) => setViewport(e.nativeEvent.layout.height)}
      >
        <View style={styles.body}>
          <CycleDial
            days={dialDays(day.cycleDay, summary.prediction.cycleLength, day.periodLength)}
            phase={day.phase}
            size={dial}
            dimmed={moodOpen}
          />
          <View onLayout={(e) => setCopy(e.nativeEvent.layout.height)}>
            <Pressable
              onPress={() => setPhaseOpen(true)}
              accessibilityRole="button"
              accessibilityLabel={day.plant}
              accessibilityHint="Spiega questa fase"
              testID="open-phase"
              style={({ pressed }) => [styles.plantRow, pressed && { opacity: 0.7 }]}
            >
              {/* uno spazio largo come la freccia tiene il nome al centro */}
              <View style={styles.plantSide} />
              <Text style={styles.plant} testID="plant-name">
                {day.plant}
              </Text>
              <View style={styles.plantSide}>
                <Icon name="chevron" size={17} color={colors.muto} />
              </View>
            </Pressable>
            <Text style={styles.meta}>{nextCycleLine(summary)}</Text>
            {tip ? (
              <>
                <Text style={styles.tip} testID="tip">
                  {tipText(tip, state.notes)}
                </Text>
                <View style={styles.vote}>
                  <VoteButton
                    icon="thumbUp"
                    on={vote === 1}
                    label="Consiglio utile"
                    testID="vote-up"
                    onPress={() => update((s) => voteTip(s, tip.id, today, 1))}
                  />
                  <Text style={styles.why} testID="tip-why">
                    {PHASE_WHY[day.phase]}
                  </Text>
                  <VoteButton
                    icon="thumbDown"
                    on={vote === -1}
                    label="Consiglio da non ripetere"
                    testID="vote-down"
                    onPress={() => update((s) => voteTip(s, tip.id, today, -1))}
                  />
                </View>
              </>
            ) : null}
            <OutlookStrip days={next} />
          </View>
        </View>
      </ScrollView>
      <View style={styles.bar}>
        <BarButton icon="drop" label="Ciclo" testID="quick-cycle" onPress={() => setCycleOpen(true)} />
        <BarButton
          icon="seeds"
          label="Rapporto"
          on={intimacy}
          testID="quick-intimacy"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            update((s) => toggleIntimacy(s, today));
          }}
        />
        <BarButton
          icon="heart"
          label={mood ? capitalize(MOOD_LABEL[mood]) : 'Umore'}
          on={!!mood || !!log?.signals?.length}
          testID="quick-mood"
          onPress={() => setMoodOpen(true)}
        />
      </View>

      <MoodSheet
        visible={moodOpen}
        initial={mood}
        signals={log?.signals ?? []}
        onClose={() => setMoodOpen(false)}
        onSave={(m, signals) => {
          setMoodOpen(false);
          update((s) => withDayEntry(s, today, m, signals));
        }}
      />

      <PhaseSheet phase={day.phase} visible={phaseOpen} onClose={() => setPhaseOpen(false)} />

      <Sheet visible={cycleOpen} onClose={() => setCycleOpen(false)} testID="cycle-sheet">
        <Text style={styles.sheetTitle}>Ciclo</Text>
        <View style={styles.sheetActions}>
          {startedToday ? null : canStart ? (
            <Pill
              label="È iniziato oggi"
              testID="cycle-start-today"
              onPress={() => {
                setCycleOpen(false);
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                update((s) => startCycle(s, today));
              }}
            />
          ) : null}
          {startedToday ? (
            <Pill
              label="Togli l’inizio di oggi"
              onPress={() => {
                setCycleOpen(false);
                update((s) => removeCycle(s, today));
              }}
            />
          ) : null}
          {canEnd && current ? (
            <Pill
              label={current.end === today ? 'Fine segnata oggi' : 'È finito oggi'}
              on={current.end === today}
              onPress={() => {
                setCycleOpen(false);
                update((s) => endPeriod(s, today));
              }}
            />
          ) : null}
        </View>
        <Text style={styles.sheetNote}>Per gli altri giorni usa il calendario.</Text>
      </Sheet>
    </SafeAreaView>
  );
}

/** Una delle tre azioni di Oggi, in una barra divisa da filetti. Attiva, ha il fondo acceso e il testo ocra. */
function BarButton({
  icon,
  label,
  on,
  testID,
  onPress,
}: {
  icon: IconName;
  label: string;
  on?: boolean;
  testID: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!on }}
      testID={testID}
      style={({ pressed }) => [
        styles.barBtn,
        icon !== 'drop' && styles.barLine,
        on && styles.barOn,
        pressed && { backgroundColor: colors.divider },
      ]}
    >
      <Icon name={icon} size={18} />
      <Text style={[styles.barText, on && { color: colors.ocra }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Voto del consiglio: icona a filo, ocra quando scelto. */
function VoteButton({
  icon,
  on,
  label,
  testID,
  onPress,
}: {
  icon: 'thumbUp' | 'thumbDown';
  on: boolean;
  label: string;
  testID: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: on }}
      hitSlop={4}
      testID={testID}
      style={({ pressed }) => [styles.voteBtn, pressed && { opacity: 0.6 }]}
    >
      <Icon name={icon} size={21} color={on ? colors.ocra : colors.muto} />
    </Pressable>
  );
}

/** Aria sopra il quadrante e sotto i testi. */
const DIAL_GAPS = 12;

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { flexGrow: 1 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22, paddingTop: 10 },
  word: { fontFamily: fonts.fellSC, fontSize: 20, color: colors.ocra, letterSpacing: 0.8 },
  body: { flex: 1, justifyContent: 'center', paddingVertical: DIAL_GAPS / 2 },
  plantRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', paddingTop: 8, minHeight: 48 },
  plantSide: { width: 26, alignItems: 'flex-end', paddingTop: 4 },
  plant: { fontFamily: fonts.fell, fontSize: 36, lineHeight: 42, color: colors.osso, textAlign: 'center' },
  meta: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto, textAlign: 'center' },
  tip: {
    fontFamily: fonts.fell,
    fontSize: 23,
    lineHeight: 29,
    color: colors.tipText,
    textAlign: 'center',
    marginTop: 18,
    marginHorizontal: 28,
  },
  vote: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginHorizontal: 12 },
  why: { flex: 1, fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, textAlign: 'center' },
  voteBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  bar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider },
  barBtn: { flex: 1, height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 4 },
  barLine: { borderLeftWidth: 1, borderLeftColor: colors.divider },
  barOn: { backgroundColor: colors.notte },
  barText: { fontFamily: fonts.ui, fontSize: 16, color: colors.osso, flexShrink: 1 },
  empty: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  bigButton: {
    backgroundColor: colors.ocra,
    borderRadius: 32,
    paddingVertical: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  bigText: { fontFamily: fonts.ui, fontSize: 18, color: colors.ink },
  sheetTitle: { fontFamily: fonts.fell, fontSize: 26, color: colors.osso, marginTop: 4 },
  sheetActions: { gap: 10, marginTop: 16 },
  sheetNote: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto, marginTop: 14 },
});
