import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MOODS, type Mood, type Signal } from '../domain/types';
import { MOOD_EMOJI } from './labels';
import { Sheet } from './Sheet';
import { SignalChips } from './SignalChips';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

interface Props {
  visible: boolean;
  initial: Mood | null;
  signals: readonly Signal[];
  onClose: () => void;
  onSave: (mood: Mood | null, signals: Signal[]) => void;
}

/** «Com'è oggi?»: sei umori fissi, uno solo, e i segnali osservati. Si salva tutto insieme. */
export function MoodSheet({ visible, initial, signals: initialSignals, onClose, onSave }: Props) {
  const t = useStrings();
  const [mood, setMood] = useState<Mood | null>(initial);
  const [signals, setSignals] = useState<Signal[]>([...initialSignals]);
  useEffect(() => {
    if (!visible) return;
    setMood(initial);
    setSignals([...initialSignals]);
    // si riparte dai valori salvati solo all'apertura
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);
  return (
    <Sheet visible={visible} onClose={onClose} testID="mood-sheet" scroll>
      <Text style={styles.title}>{t.moodSheet.title}</Text>
      <Text style={styles.sub}>{t.moodSheet.intro}</Text>
      <View style={styles.grid}>
        {MOODS.map((m) => {
          const on = m === mood;
          return (
            <Pressable
              key={m}
              testID={`mood-${m}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={t.mood[m]}
              onPress={() => setMood(on ? null : m)}
              style={[styles.mood, on && styles.moodOn]}
            >
              <Text style={styles.emoji}>{MOOD_EMOJI[m]}</Text>
              <Text style={[styles.label, on && styles.labelOn]}>{t.mood[m]}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.section} accessibilityRole="header">
        {t.moodSheet.signals}
      </Text>
      <SignalChips
        value={signals}
        onToggle={(s) => setSignals((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))}
      />
      <Pressable
        testID="mood-save"
        accessibilityRole="button"
        style={({ pressed }) => [styles.save, pressed && { opacity: 0.85 }]}
        onPress={() => onSave(mood, signals)}
      >
        <Text style={styles.saveText}>{t.common.save}</Text>
      </Pressable>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.fell, fontSize: 26, color: colors.osso },
  sub: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto, marginTop: 2 },
  // tre per riga a ogni larghezza: lo spazio fra le caselle è quello che avanza, non una misura fissa
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginTop: 16 },
  mood: {
    width: '31.5%',
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 18,
    paddingTop: 11,
    paddingBottom: 10,
    alignItems: 'center',
    gap: 5,
  },
  moodOn: { borderColor: colors.ocra },
  emoji: { fontSize: 26 },
  label: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.day },
  labelOn: { color: colors.ocra },
  section: { fontFamily: fonts.fellSC, fontSize: 17, color: colors.ocra, letterSpacing: 0.6, marginTop: 20, marginBottom: 10 },
  save: { marginTop: 20, backgroundColor: colors.ocra, borderRadius: 24, paddingVertical: 14, alignItems: 'center' },
  saveText: { fontFamily: fonts.ui, fontSize: 16, color: colors.ink },
});
