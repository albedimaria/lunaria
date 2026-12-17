import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MOODS, type Mood } from '../domain/types';
import { MOOD_EMOJI, MOOD_LABEL } from './labels';
import { Sheet } from './Sheet';
import { colors, fonts } from './theme';

interface Props {
  visible: boolean;
  initial: Mood | null;
  onClose: () => void;
  onSave: (mood: Mood | null) => void;
}

/** «Com'è oggi?»: sei umori fissi, uno solo. */
export function MoodSheet({ visible, initial, onClose, onSave }: Props) {
  const [mood, setMood] = useState<Mood | null>(initial);
  useEffect(() => {
    if (visible) setMood(initial);
  }, [visible, initial]);
  return (
    <Sheet visible={visible} onClose={onClose} testID="mood-sheet">
      <Text style={styles.title}>Com’è oggi?</Text>
      <Text style={styles.sub}>Una scelta, la puoi cambiare quando vuoi.</Text>
      <View style={styles.grid}>
        {MOODS.map((m) => {
          const on = m === mood;
          return (
            <Pressable
              key={m}
              testID={`mood-${m}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={MOOD_LABEL[m]}
              onPress={() => setMood(on ? null : m)}
              style={[styles.mood, on && styles.moodOn]}
            >
              <Text style={styles.emoji}>{MOOD_EMOJI[m]}</Text>
              <Text style={[styles.label, on && styles.labelOn]}>{MOOD_LABEL[m]}</Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        testID="mood-save"
        accessibilityRole="button"
        style={({ pressed }) => [styles.save, pressed && { opacity: 0.85 }]}
        onPress={() => onSave(mood)}
      >
        <Text style={styles.saveText}>Salva</Text>
      </Pressable>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.fell, fontSize: 26, color: colors.osso, marginTop: 4 },
  sub: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 18 },
  mood: {
    width: '31.5%',
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 18,
    paddingTop: 14,
    paddingBottom: 12,
    alignItems: 'center',
    gap: 6,
  },
  moodOn: { borderColor: colors.ocra },
  emoji: { fontSize: 28 },
  label: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.day },
  labelOn: { color: colors.ocra },
  save: { marginTop: 18, backgroundColor: colors.ocra, borderRadius: 24, paddingVertical: 14, alignItems: 'center' },
  saveText: { fontFamily: fonts.ui, fontSize: 16, color: colors.ink },
});
