import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import type { Band, Phase } from '../domain/types';
import { BAND_LABEL } from './labels';
import { PLANT_IMAGE } from './plants';
import { colors } from './theme';

const SIZE = 300;
/** I cinque semi sull'arco inferiore, da 🧸 (sinistra) a 🔥 (destra). */
const SEEDS = [
  [26, 195],
  [74, 258],
  [150, 282],
  [226, 258],
  [274, 195],
];

interface Props {
  phase: Phase;
  band: Band;
  size?: number;
  dimmed?: boolean;
}

/** Medaglione di Oggi: incisione della pianta, doppio anello ocra, termometro a semi. */
export function Medallion({ phase, band, size = SIZE, dimmed = false }: Props) {
  const k = size / SIZE;
  const inset = 42 * k;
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
            r={7}
            stroke={colors.ocra}
            strokeWidth={1.2}
            fill={i <= band ? colors.ocra : colors.ink}
          />
        ))}
      </Svg>
      <Text style={[styles.end, { left: 0, top: 154 * k }]}>🧸</Text>
      <Text style={[styles.end, { right: 0, top: 154 * k }]}>🔥</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'center' },
  end: { position: 'absolute', fontSize: 16 },
});
