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
import { OutlookRows } from '../../src/ui/OutlookRows';
import { PhaseSheet } from '../../src/ui/PhaseSheet';
import { Pill } from '../../src/ui/Pill';
import { MARGIN } from '../../src/ui/Rows';
import { Sheet } from '../../src/ui/Sheet';
import { Thermometer } from '../../src/ui/Thermometer';
import { colors, fonts } from '../../src/ui/theme';

/** Testi delle sezioni sotto la prima schermata. */
const COPY = {
  tipTitle: 'Il consiglio di oggi',
  tipQuestion: 'Ti è stato utile?',
  yes: 'Sì',
  no: 'No',
  yesLabel: 'Consiglio utile',
  noLabel: 'Consiglio da non ripetere',
  outlookTitle: 'Prossimi giorni',
} as const;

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
  /** Sotto la prima schermata c'è altro: il titolo della sezione successiva deve spuntare. */
  const more = !!tip || next.length > 0;
  const first = viewport ? viewport - (more ? PEEK : 0) : 0;
  // Il quadrante prende lo spazio lasciato dai testi, così figura e consiglio stanno nella prima
  // schermata anche su un telefono basso o con i caratteri grandi. Prima della misura vale una stima.
  const room = first && copy ? first - copy - DIAL_GAPS : height * 0.38;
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
        <View style={[styles.first, first ? { minHeight: first } : null]}>
          <CycleDial
            days={dialDays(day.cycleDay, summary.prediction.cycleLength, day.periodLength)}
            phase={day.phase}
            size={dial}
            dimmed={moodOpen}
            onPressPlant={() => setPhaseOpen(true)}
          />
          <View onLayout={(e) => setCopy(e.nativeEvent.layout.height)}>
            <Pressable
              onPress={() => setPhaseOpen(true)}
              accessibilityRole="button"
              accessibilityLabel={day.plant}
              accessibilityHint="Spiega questa fase"
              testID="open-phase"
              style={({ pressed }) => [styles.caption, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.plant} testID="plant-name">
                {day.plant}
              </Text>
              <Icon name="chevron" size={14} color={colors.muto} />
            </Pressable>
            <Text style={styles.meta}>{nextCycleLine(summary)}</Text>
            {tip ? (
              <View style={styles.lead}>
                <Text style={styles.tip} testID="tip" accessibilityRole="header">
                  {tipText(tip, state.notes)}
                </Text>
                <Text style={styles.why} testID="tip-why">
                  {PHASE_WHY[day.phase]}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
        {tip ? (
          <View style={styles.block}>
            <Text style={styles.blockTitle} accessibilityRole="header">
              {COPY.tipTitle}
            </Text>
            <View style={styles.ask}>
              <Text style={styles.question}>{COPY.tipQuestion}</Text>
              <View style={styles.choice}>
                <ChoiceButton
                  text={COPY.yes}
                  on={vote === 1}
                  label={COPY.yesLabel}
                  testID="vote-up"
                  onPress={() => update((s) => voteTip(s, tip.id, today, 1))}
                />
                <ChoiceButton
                  text={COPY.no}
                  on={vote === -1}
                  label={COPY.noLabel}
                  testID="vote-down"
                  onPress={() => update((s) => voteTip(s, tip.id, today, -1))}
                />
              </View>
            </View>
          </View>
        ) : null}
        {next.length ? (
          <View style={styles.block}>
            <Text style={styles.blockTitle} accessibilityRole="header">
              {COPY.outlookTitle}
            </Text>
            <OutlookRows days={next} />
          </View>
        ) : null}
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

/** Una delle due risposte al consiglio. Toccata di nuovo, toglie il voto. */
function ChoiceButton({
  text,
  on,
  label,
  testID,
  onPress,
}: {
  text: string;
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
      hitSlop={{ top: 3, bottom: 3 }}
      testID={testID}
      style={({ pressed }) => [styles.choiceBtn, on && styles.choiceOn, pressed && { opacity: 0.7 }]}
    >
      <Text style={[styles.choiceText, on && { color: colors.ocra }]}>{text}</Text>
    </Pressable>
  );
}

/** Aria sopra il quadrante e sotto i testi. */
const DIAL_GAPS = 20;
/** Quanto spunta la sezione successiva sopra la barra: filetto, aria e titolo. */
const PEEK = 46;

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { flexGrow: 1 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22, paddingTop: 10 },
  word: { fontFamily: fonts.fellSC, fontSize: 20, color: colors.ocra, letterSpacing: 0.8 },
  first: { justifyContent: 'center', paddingVertical: DIAL_GAPS / 2 },
  caption: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', gap: 6, minHeight: 48, paddingHorizontal: 16, paddingTop: 6 },
  plant: { fontFamily: fonts.fellSC, fontSize: 20, lineHeight: 26, color: colors.ocra, letterSpacing: 0.8 },
  meta: { fontFamily: fonts.ui, fontSize: 14, lineHeight: 20, color: colors.muto, textAlign: 'center', marginHorizontal: MARGIN, marginTop: -6 },
  lead: { marginTop: 18, marginHorizontal: MARGIN, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  tip: { fontFamily: fonts.fell, fontSize: 28, lineHeight: 34, color: colors.tipText },
  why: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 8 },
  block: { marginHorizontal: MARGIN, paddingTop: 14, paddingBottom: 26, borderTopWidth: 1, borderTopColor: colors.filo },
  blockTitle: { fontFamily: fonts.fellSC, fontSize: 18, lineHeight: 24, color: colors.ocra, letterSpacing: 0.6, marginBottom: 8 },
  ask: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 },
  question: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.osso },
  choice: { flexDirection: 'row', borderWidth: 1, borderColor: colors.filo, borderRadius: 24, padding: 3 },
  choiceBtn: { minWidth: 60, minHeight: 42, paddingHorizontal: 14, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  choiceOn: { backgroundColor: colors.notte },
  choiceText: { fontFamily: fonts.ui, fontSize: 16, color: colors.muto },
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
