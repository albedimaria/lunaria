import { StyleSheet, View } from 'react-native';
import { SEED_COUNT } from '../domain/thermometer';
import { colors } from './theme';

const SEEDS = Array.from({ length: SEED_COUNT }, (_, i) => i);

/** Il termometro in piccolo: sette semi, pieni fino a `level`. */
export function Seeds({ level }: { level: number }) {
  return (
    <View style={styles.seeds}>
      {SEEDS.map((s) => (
        <View key={s} style={[styles.seed, s <= level && styles.full]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  seeds: { flexDirection: 'row', gap: 4 },
  seed: { width: 8, height: 8, borderRadius: 4, borderWidth: 1, borderColor: colors.ocra },
  full: { backgroundColor: colors.ocra },
});
