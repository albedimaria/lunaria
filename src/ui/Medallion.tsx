import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { SEED_COUNT, seedLevel } from '../domain/thermometer';
import type { Band, Phase } from '../domain/types';
import { BAND_LABEL } from './labels';
import { PLANT_IMAGE } from './plants';
import { colors } from './theme';

const SIZE = 300;
/** Raggio del cerchio dei semi. 🧸 sta a ore 9, 🔥 a ore 3, i semi in mezzo a passo uguale. */
const R = 132;
const STEP = 180 / (SEED_COUNT + 1);
const SEEDS = Array.from({ length: SEED_COUNT }, (_, i) => {
  const a = ((180 - STEP * (i + 1)) * Math.PI) / 180;
  return [150 + R * Math.cos(a), 150 + R * Math.sin(a)];
});
const END_BOX = 24;

interface Props {
  phase: Phase;
  band: Band;
  /** Lettura continua da 0 a 4. */
  value: number;
  size?: number;
  dimmed?: boolean;
}

/** Medaglione di Oggi: incisione della pianta, doppio anello ocra, termometro a semi. */
export function Medallion({ phase, band, value, size = SIZE, dimmed = false }: Props) {
  const k = size / SIZE;
  const inset = 42 * k;
  const level = seedLevel(value);
  return (
    <View
      style={[styles.wrap, { width: size, height: size, opacity: dimmed ? 0.5 : 1 }]}
      testID={`thermometer-band-${band}`}
      accessible
      accessibilityLabel={`Termometro: ${BAND_LABEL[band]}`}
    >
      <View
        style={{
          position: 'absolute',
          top: inset,
          left: inset,
          width: size - 2 * inset,
          height: size - 2 * inset,
          borderRadius: size,
          overflow: 'hidden',
          backgroundColor: colors.ink,
        }}
      >
        <Image source={PLANT_IMAGE[phase]} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
      <Svg width={size} height={size} viewBox={`0 0 ${SIZE} ${SIZE}`} style={StyleSheet.absoluteFill}>
        <Circle cx={150} cy={150} r={112} stroke={colors.ocra} strokeWidth={1.2} fill="none" />
        <Circle cx={150} cy={150} r={118} stroke={colors.ocra} strokeWidth={0.5} opacity={0.6} fill="none" />
        {SEEDS.map(([cx, cy], i) => (
          <Circle
            key={i}
            cx={cx}
            cy={cy}
            r={6.5}
            stroke={colors.ocra}
            strokeWidth={1.2}
            fill={i <= level ? colors.ocra : colors.ink}
          />
        ))}
      </Svg>
      <View style={[styles.end, { left: (150 - R) * k - END_BOX / 2, top: 150 * k - END_BOX / 2 }]}>
        <Text style={styles.endText}>🧸</Text>
      </View>
      <View style={[styles.end, { left: (150 + R) * k - END_BOX / 2, top: 150 * k - END_BOX / 2 }]}>
        <Text style={styles.endText}>🔥</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'center' },
  end: { position: 'absolute', width: END_BOX, height: END_BOX, alignItems: 'center', justifyContent: 'center' },
  endText: { fontSize: 15, lineHeight: 20, includeFontPadding: false, textAlign: 'center' },
});
