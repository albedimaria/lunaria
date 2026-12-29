import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { giftReminder } from '../../src/domain/anniversary';
import { endPeriod, hasIntimacy, isDone, removeCycle, startCycle, todayVote, toggleDone, toggleIntimacy, voteTip } from '../../src/domain/actions';
import { addDays } from '../../src/domain/date';
import { dialDays } from '../../src/domain/dial';
import { momentForDay } from '../../src/domain/moment';
import { cycleReport, REPORT_DAYS } from '../../src/domain/report';
import { moonSummary } from '../../src/domain/moon';
import { outlook } from '../../src/domain/outlook';
import { summarize } from '../../src/domain/summary';
import { tipText } from '../../src/domain/tips';
import { useApp } from '../../src/state/AppProvider';
import { Icon, type IconName } from '../../src/ui/Icon';
import { capitalize } from '../../src/content/dates';
import { CycleDial } from '../../src/ui/CycleDial';
import { withDayEntry } from '../../src/ui/dayEdit';
import { MoodSheet } from '../../src/ui/MoodSheet';
import { MoonGlyph } from '../../src/ui/MoonGlyph';
import { MoonSheet } from '../../src/ui/MoonSheet';
import { OutlookRows } from '../../src/ui/OutlookRows';
import { PhaseSheet } from '../../src/ui/PhaseSheet';
import { Pill } from '../../src/ui/Pill';
import { QuizBlock } from '../../src/ui/QuizBlock';
import { MARGIN } from '../../src/ui/Rows';
import { Sheet } from '../../src/ui/Sheet';
import { Thermometer } from '../../src/ui/Thermometer';
import { useStrings } from '../../src/state/strings';
import { colors, fonts } from '../../src/ui/theme';

const MAX_PERIOD_DAYS = 12;
const MIN_GAP_DAYS = 10;

export default function Today() {
  const t = useStrings();
  const { state, today, update } = useApp();
  const { width, height } = useWindowDimensions();
  const summary = useMemo(() => summarize(state, today, t.tips), [state, today, t]);
  const { day, tip } = summary;
  const [moodOpen, setMoodOpen] = useState(false);
  const [cycleOpen, setCycleOpen] = useState(false);
  const [phaseOpen, setPhaseOpen] = useState(false);
  const [moonOpen, setMoonOpen] = useState(false);
  const moon = useMemo(() => moonSummary(today), [today]);
  const next = useMemo(() => outlook(state, today), [state, today]);
  const gifts = useMemo(() => giftReminder(state.notes, today), [state.notes, today]);
  /** Nei primi giorni di un ciclo, il resoconto di quello appena finito. */
  const report = useMemo(() => (day && day.cycleDay <= REPORT_DAYS ? cycleReport(state, today) : null), [day, state, today]);
  const { hormonal } = state.settings;
  /** Altezza visibile della pagina e altezza dei testi sotto il quadrante. */
  const [viewport, setViewport] = useState(0);
  const [copy, setCopy] = useState(0);
  const log = state.days.find((d) => d.date === today);
  const mood = log?.mood ?? null;
  const intimacy = hasIntimacy(state, today);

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
            <Text style={styles.bigText}>{t.today.startedToday}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const done = tip ? isDone(state, tip.id, today) : false;
  const vote = tip ? todayVote(state, tip.id, today) : null;
  /** Sotto la prima schermata c'è «Oggi, spiegato»: il suo titolo deve spuntare. */
  const first = viewport ? viewport - PEEK : 0;
  const moment = t.explain.day.moments[momentForDay(day.cycleDay, summary.prediction.cycleLength, day.periodLength, hormonal)];
  const moonNote = state.notes.moon[moon.phase];
  /** Apre il calendario su un giorno del ciclo in corso. */
  const openDay = (cycleDay: number) =>
    router.navigate({ pathname: '/calendar', params: { day: addDays(day.cycleStart, cycleDay - 1), at: String(Date.now()) } });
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
            days={dialDays(day.cycleDay, summary.prediction.cycleLength, day.periodLength, hormonal)}
            phase={day.phase}
            size={dial}
            dimmed={moodOpen}
            onPressPlant={() => setPhaseOpen(true)}
            onPressDay={openDay}
          />
          <View onLayout={(e) => setCopy(e.nativeEvent.layout.height)}>
            <Pressable
              onPress={() => setPhaseOpen(true)}
              accessibilityRole="button"
              accessibilityLabel={hormonal && day.phase !== 'mestruale' ? t.plants[day.phase] : `${t.plants[day.phase]}, ${t.guide.phases[day.phase].name}`}
              accessibilityHint={t.today.explainPhase}
              testID="open-phase"
              style={({ pressed }) => [styles.caption, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.plant} testID="plant-name">
                {t.plants[day.phase]}
              </Text>
              <Icon name="chevron" size={14} color={colors.muto} />
            </Pressable>
            {hormonal && day.phase !== 'mestruale' ? null : (
              <Text style={styles.phaseName} onPress={() => setPhaseOpen(true)} accessible={false} testID="phase-name">
                {t.guide.phases[day.phase].name}
              </Text>
            )}
            <Text style={styles.meta}>
              {summary.daysToNext === null ? '' : t.today.nextCycle(summary.daysToNext, summary.prediction.uncertainty > 0)}
            </Text>
            {tip ? (
              <View style={styles.lead}>
                <Text style={styles.tip} testID="tip" accessibilityRole="header">
                  {tipText(tip, state.notes)}
                </Text>
                <Text style={styles.why} testID="tip-why">
                  {hormonal && day.phase !== 'mestruale' ? t.hormonal.why : t.phaseWhy[day.phase]}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
        <Pressable
          onPress={() => router.push('/day')}
          accessibilityRole="button"
          accessibilityLabel={`${t.explain.day.title}. ${moment.title}. ${moment.lead}`}
          testID="open-day"
          style={({ pressed }) => [styles.block, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.blockTitle}>{t.explain.day.title}</Text>
          <View style={styles.explain}>
            <View style={styles.explainText}>
              <Text style={styles.question} testID="day-moment">
                {moment.title}
              </Text>
              <Text style={styles.moonLine}>{moment.lead}</Text>
            </View>
            <Icon name="chevron" size={14} color={colors.muto} />
          </View>
        </Pressable>
        {report ? (
          <Pressable
            onPress={() => router.push({ pathname: '/report', params: { start: report.entry.start } })}
            accessibilityRole="button"
            testID="report-ready"
            style={({ pressed }) => [styles.block, pressed && { opacity: 0.7 }]}
          >
            <Text style={styles.blockTitle}>{t.more.report.ready}</Text>
            <View style={styles.explain}>
              <Text style={[styles.question, styles.explainText]}>{t.more.report.readyText(report.entry.length)}</Text>
              <Icon name="chevron" size={14} color={colors.muto} />
            </View>
          </Pressable>
        ) : null}
        <View style={styles.block}>
          {/* la data come chiave: la domanda di un giorno nuovo parte chiusa */}
          <QuizBlock key={today} />
        </View>
        <Pressable
          onPress={() => setMoonOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`${t.moon.phase[moon.phase]}, ${t.moon.upcoming(moon.upcoming.kind, moon.upcoming.inDays)}`}
          accessibilityHint={t.moon.open}
          testID="open-moon"
          style={({ pressed }) => [styles.block, pressed && { opacity: 0.7 }]}
        >
          <View style={styles.blockHead}>
            <Text style={[styles.blockTitle, styles.blockTitleInRow]}>{t.moon.title}</Text>
            <MoonGlyph lit={moon.lit} waxing={moon.waxing} size={20} />
          </View>
          <View style={styles.ask}>
            <Text style={styles.question} testID="moon-phase">
              {t.moon.phase[moon.phase]}
            </Text>
            <View style={styles.moonNext}>
              <Text style={styles.giftDate}>{t.moon.upcoming(moon.upcoming.kind, moon.upcoming.inDays)}</Text>
              <Icon name="chevron" size={14} color={colors.muto} />
            </View>
          </View>
          {moonNote ? (
            <Text style={[styles.moonLine, { color: colors.tipText }]} testID="moon-note">
              {moonNote}
            </Text>
          ) : null}
          <Text style={styles.moonLine} testID="moon-line">
            {t.moon.tradition[moon.phase][0]}
          </Text>
        </Pressable>
        {next.length ? (
          <View style={styles.block}>
            <Text style={styles.blockTitle} accessibilityRole="header">
              {t.today.outlookTitle}
            </Text>
            <OutlookRows days={next} />
          </View>
        ) : null}
        {gifts ? (
          <Pressable onPress={() => router.push('/gifts')} accessibilityRole="button" testID="gift-reminder" style={styles.block}>
            <Text style={styles.blockTitle}>{t.today.giftsTitle}</Text>
            <Text style={[styles.giftDate, { marginBottom: 6 }]}>
              {gifts.date.label}, {gifts.date.inDays === 0 ? t.her.today : gifts.date.inDays === 1 ? t.her.tomorrow : t.her.inDays(t.dayMonth(gifts.date.date), gifts.date.inDays)}
            </Text>
            {gifts.gifts.slice(0, 3).map((g) => (
              <Text key={g.text} style={styles.question}>
                {g.text}
              </Text>
            ))}
          </Pressable>
        ) : null}
        {tip ? (
          <View style={styles.block}>
            <Text style={styles.blockTitle} accessibilityRole="header">
              {t.today.tipTitle}
            </Text>
            <View style={[styles.ask, styles.askGap]}>
              <Text style={styles.question}>{t.today.doneQuestion}</Text>
              <View style={styles.choice}>
                <ChoiceButton
                  text={t.today.done}
                  on={done}
                  label={t.today.doneLabel}
                  testID="tip-done"
                  onPress={() => update((s) => toggleDone(s, tip.id, today))}
                />
              </View>
            </View>
            <View style={styles.ask}>
              <Text style={styles.question}>{t.today.tipQuestion}</Text>
              <View style={styles.choice}>
                <ChoiceButton
                  text={t.today.yes}
                  on={vote === 1}
                  label={t.today.tipUseful}
                  testID="vote-up"
                  onPress={() => update((s) => voteTip(s, tip.id, today, 1))}
                />
                <ChoiceButton
                  text={t.today.no}
                  on={vote === -1}
                  label={t.today.tipNotUseful}
                  testID="vote-down"
                  onPress={() => update((s) => voteTip(s, tip.id, today, -1))}
                />
              </View>
            </View>
          </View>
        ) : null}
      </ScrollView>
      <View style={styles.bar}>
        <BarButton icon="drop" label={t.today.cycle} testID="quick-cycle" onPress={() => setCycleOpen(true)} />
        <BarButton
          icon="seeds"
          label={t.today.intimacy}
          on={intimacy}
          testID="quick-intimacy"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            update((s) => toggleIntimacy(s, today));
          }}
        />
        <BarButton
          icon="heart"
          label={mood ? capitalize(t.mood[mood]) : t.today.mood}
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

      <MoonSheet moon={moon} note={moonNote} visible={moonOpen} onClose={() => setMoonOpen(false)} />

      <PhaseSheet phase={day.phase} hormonal={hormonal} visible={phaseOpen} onClose={() => setPhaseOpen(false)} />

      <Sheet visible={cycleOpen} onClose={() => setCycleOpen(false)} testID="cycle-sheet">
        <Text style={styles.sheetTitle}>{t.today.cycle}</Text>
        <View style={styles.sheetActions}>
          {startedToday ? null : canStart ? (
            <Pill
              label={t.today.cycleStart}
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
              label={t.today.cycleUndoStart}
              onPress={() => {
                setCycleOpen(false);
                update((s) => removeCycle(s, today));
              }}
            />
          ) : null}
          {canEnd && current ? (
            <Pill
              label={current.end === today ? t.today.cycleEnded : t.today.cycleEnd}
              on={current.end === today}
              onPress={() => {
                setCycleOpen(false);
                update((s) => endPeriod(s, today));
              }}
            />
          ) : null}
        </View>
        <Pressable
          onPress={() => {
            setCycleOpen(false);
            router.navigate('/calendar');
          }}
          accessibilityRole="link"
          testID="cycle-other-days"
          style={({ pressed }) => [styles.sheetLink, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.sheetNote}>{t.today.otherDays}</Text>
          <Icon name="chevron" size={14} color={colors.muto} />
        </Pressable>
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
      <Text style={[styles.barText, on && { color: colors.ocra }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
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
  phaseName: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.osso, textAlign: 'center', marginTop: -8, marginBottom: 8 },
  meta: { fontFamily: fonts.ui, fontSize: 14, lineHeight: 20, color: colors.muto, textAlign: 'center', marginHorizontal: MARGIN, marginTop: -6 },
  lead: { marginTop: 18, marginHorizontal: MARGIN, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  tip: { fontFamily: fonts.fell, fontSize: 28, lineHeight: 34, color: colors.tipText },
  why: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 8 },
  block: { marginHorizontal: MARGIN, paddingTop: 14, paddingBottom: 26, borderTopWidth: 1, borderTopColor: colors.filo },
  blockTitle: { fontFamily: fonts.fellSC, fontSize: 18, lineHeight: 24, color: colors.ocra, letterSpacing: 0.6, marginBottom: 8 },
  blockHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  blockTitleInRow: { marginBottom: 0 },
  explain: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  explainText: { flex: 1 },
  moonNext: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  moonLine: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 4 },
  ask: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 },
  askGap: { marginBottom: 12 },
  giftDate: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto },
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
  sheetLink: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 48, marginTop: 6 },
  sheetNote: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
});
