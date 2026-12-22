import { StyleSheet, Text, View } from 'react-native';
import { SEED_COUNT, seedLevel } from '../domain/thermometer';
import type { Band } from '../domain/types';
import { useStrings } from '../state/strings';
import { colors } from './theme';

const SEEDS = Array.from({ length: SEED_COUNT }, (_, i) => i);

/** Il termometro in una riga: 🧸, sette semi, 🔥. */
export function Thermometer({ value, band }: { value: number; band: Band }) {
  const t = useStrings();
  const level = seedLevel(value);
  return (
    <View style={styles.row} accessible accessibilityLabel={t.today.thermometer(t.band[band])} testID={`thermometer-band-${band}`}>
      <Text style={styles.end}>🧸</Text>
      {SEEDS.map((i) => (
        <View key={i} style={[styles.seed, i <= level && styles.full]} />
      ))}
      <Text style={styles.end}>🔥</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  end: { fontSize: 15 },
  seed: { width: 10, height: 10, borderRadius: 5, borderWidth: 1.2, borderColor: colors.ocra },
  full: { backgroundColor: colors.ocra },
});
