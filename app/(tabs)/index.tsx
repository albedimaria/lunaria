import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PHASE_WHY, TIPS } from '../../src/content/tips';
import {
  endPeriod,
  hasIntimacy,
  removeCycle,
  setMood,
  startCycle,
  todayVote,
  toggleIntimacy,
  voteTip,
} from '../../src/domain/actions';
import { metaLine, summarize } from '../../src/domain/summary';
import { tipText } from '../../src/domain/tips';
import { useApp } from '../../src/state/AppProvider';
import { Icon } from '../../src/ui/Icon';
import { MOOD_LABEL } from '../../src/ui/labels';
import { Medallion } from '../../src/ui/Medallion';
import { MoodSheet } from '../../src/ui/MoodSheet';
import { Pill } from '../../src/ui/Pill';
import { Sheet } from '../../src/ui/Sheet';
import { colors, fonts } from '../../src/ui/theme';

const MAX_PERIOD_DAYS = 12;
const MIN_GAP_DAYS = 10;

export default function Today() {
  const { state, today, update } = useApp();
  const { width, height } = useWindowDimensions();
  const summary = useMemo(() => summarize(state, today, TIPS), [state, today]);
  const [moodOpen, setMoodOpen] = useState(false);
  const [cycleOpen, setCycleOpen] = useState(false);
  const log = state.days.find((d) => d.date === today);
  const mood = log?.mood ?? null;
  const intimacy = hasIntimacy(state, today);
  const { day, tip } = summary;

  const header = (
    <View style={styles.top}>
      <Text style={styles.word}>Lunaria</Text>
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
  // il medaglione si restringe sugli schermi bassi, così la pagina sta in una schermata
  const medallion = Math.round(Math.max(210, Math.min(300, height * 0.33, width - 70)));
  const current = state.cycles.find((c) => c.start === day.cycleStart);
  const startedToday = day.cycleStart === today;
  /** La fine si può segnare nei primi giorni del ciclo, anche oltre la durata media. */
  const canEnd = !startedToday && day.cycleDay <= MAX_PERIOD_DAYS;
  /** Un nuovo inizio a pochi giorni dal precedente è quasi sempre un tocco per errore. */
  const canStart = day.cycleDay > MIN_GAP_DAYS;

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {header}
        <View style={{ marginTop: 6 }}>
          <Medallion
            phase={day.phase}
            band={day.reading.band}
            value={day.reading.value}
            dimmed={moodOpen}
            size={medallion}
          />
        </View>
        <Text style={styles.plant} testID="plant-name">
          {day.plant}
        </Text>
        <Text style={styles.meta}>{metaLine(summary)}</Text>
        {tip ? (
          <View style={styles.card}>
            <Text style={styles.tip} testID="tip">
              {tipText(tip, state.notes)}
            </Text>
            <View style={styles.cardFoot}>
              <Text style={styles.why} testID="tip-why">
                {PHASE_WHY[day.phase]}
              </Text>
              <VoteButton
                icon="thumbUp"
                on={vote === 1}
                label="Consiglio utile"
                testID="vote-up"
                onPress={() => update((s) => voteTip(s, tip.id, today, 1))}
              />
              <VoteButton
                icon="thumbDown"
                on={vote === -1}
                label="Consiglio da non ripetere"
                testID="vote-down"
                onPress={() => update((s) => voteTip(s, tip.id, today, -1))}
              />
            </View>
          </View>
        ) : null}
      </ScrollView>
      <View style={styles.quick}>
        <Pill style={styles.q} label="Ciclo" icon={<Icon name="drop" />} testID="quick-cycle" onPress={() => setCycleOpen(true)} />
        <Pill
          style={styles.q}
          label="Rapporto"
          icon={<Icon name="seeds" />}
          on={intimacy}
          testID="quick-intimacy"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            update((s) => toggleIntimacy(s, today));
          }}
        />
        <Pill
          style={styles.q}
          label={mood ? MOOD_LABEL[mood].replace(/^./, (c) => c.toUpperCase()) : 'Umore'}
          icon={<Icon name="heart" />}
          on={!!mood}
          testID="quick-mood"
          onPress={() => setMoodOpen(true)}
        />
      </View>

      <MoodSheet
        visible={moodOpen}
        initial={mood}
        onClose={() => setMoodOpen(false)}
        onSave={(m) => {
          setMoodOpen(false);
          update((s) => setMood(s, today, m));
        }}
      />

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

/** Voto del consiglio: icona a filo, ocra quando scelto. */
function VoteButton({ icon, on, label, testID, onPress }: { icon: 'thumbUp' | 'thumbDown'; on: boolean; label: string; testID: string; onPress: () => void }) {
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

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingBottom: 16 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingHorizontal: 24, paddingTop: 10 },
  word: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.8 },
  plant: { fontFamily: fonts.fell, fontSize: 32, color: colors.osso, textAlign: 'center', marginTop: 2 },
  meta: { fontFamily: fonts.ui, fontSize: 15, color: colors.muto, textAlign: 'center', marginTop: 4 },
  card: {
    marginTop: 16,
    marginHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 6,
    paddingLeft: 18,
    paddingRight: 8,
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 18,
  },
  tip: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 27, color: colors.tipText, paddingRight: 10 },
  cardFoot: { flexDirection: 'row', alignItems: 'center', marginTop: 8, borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 4 },
  why: { flex: 1, fontFamily: fonts.ui, fontSize: 14, lineHeight: 19, color: colors.muto, paddingRight: 6 },
  voteBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  quick: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingBottom: 16, paddingTop: 8 },
  q: { flex: 1, paddingHorizontal: 4 },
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
  bigText: { fontFamily: fonts.uiSemi, fontSize: 19, color: colors.ink },
  sheetTitle: { fontFamily: fonts.fell, fontSize: 26, color: colors.osso, marginTop: 4 },
  sheetActions: { gap: 10, marginTop: 16 },
  sheetNote: { fontFamily: fonts.ui, fontSize: 15, color: colors.muto, marginTop: 14 },
});
