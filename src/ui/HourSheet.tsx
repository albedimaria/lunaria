import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Sheet } from './Sheet';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

const HOURS = Array.from({ length: 24 }, (_, h) => h);

interface Props {
  visible: boolean;
  value: number;
  onClose: () => void;
  onPick: (hour: number) => void;
}

/** L'ora delle notifiche in un tocco solo. */
export function HourSheet({ visible, value, onClose, onPick }: Props) {
  const t = useStrings();
  return (
    <Sheet visible={visible} onClose={onClose} testID="hour-sheet">
      <Text style={styles.title} accessibilityRole="header">
        {t.settings.hourTitle}
      </Text>
      <View style={styles.grid} accessibilityRole="radiogroup">
        {HOURS.map((h) => {
          const on = h === value;
          return (
            <Pressable
              key={h}
              onPress={() => onPick(h)}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={t.settings.hourLabel(h)}
              testID={`hour-${h}`}
              style={({ pressed }) => [styles.cell, pressed && styles.pressed, on && styles.on]}
            >
              <Text style={[styles.hour, on && styles.hourOn]}>{h}</Text>
            </Pressable>
          );
        })}
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.fell, fontSize: 26, color: colors.osso, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 14 },
  cell: { width: `${100 / 6}%`, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: colors.divider },
  on: { backgroundColor: colors.ocra },
  hour: { fontFamily: fonts.ui, fontSize: 18, color: colors.osso },
  hourOn: { color: colors.ink },
});
