import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import type { DialDay } from '../domain/dial';
import type { Phase } from '../domain/types';
import { PLANT_PLATE } from './plants';
import { colors, fonts } from './theme';

/** Il disegno è su un quadrato di 340 unità, poi scala. */
const BOX = 340;
const C = BOX / 2;
const R = 148;
/** Metà della diagonale della tavola: così resta dentro l'anello qualunque sia la sua forma. */
const PLATE_REACH = 133;

interface Props {
  days: readonly DialDay[];
  phase: Phase;
  size: number;
  dimmed?: boolean;
}

/** Il ciclo come un quadrante: un seme per giorno dall'alto in senso orario, la pianta della fase in mezzo. */
export function CycleDial({ days, phase, size, dimmed = false }: Props) {
  const k = size / BOX;
  const total = days.length;
  const today = days.find((d) => d.when === 'today');
  // con cicli lunghi i semi si stringono, per non toccarsi
  const fit = Math.min(1, (2 * Math.PI * R) / total / 30);
  const { source, ratio } = PLANT_PLATE[phase];
  const height = ((2 * PLATE_REACH) / Math.sqrt(1 + ratio * ratio)) * k;
  const width = height * ratio;

  return (
    <View
      style={{ width: size, height: size, alignSelf: 'center', opacity: dimmed ? 0.5 : 1 }}
      accessible
      accessibilityRole="image"
      accessibilityLabel={today ? `Giorno ${today.day} del ciclo` : undefined}
      testID="cycle-dial"
    >
      <Image
        source={source}
        style={{ position: 'absolute', width, height, left: (size - width) / 2, top: (size - height) / 2 }}
        contentFit="contain"
      />
      <Svg width={size} height={size} viewBox={`0 0 ${BOX} ${BOX}`} style={StyleSheet.absoluteFill}>
        {days.map((d) => {
          const a = -Math.PI / 2 + ((d.day - 1) / total) * 2 * Math.PI;
          const cx = C + R * Math.cos(a);
          const cy = C + R * Math.sin(a);
          if (d.when === 'today') return null;
          if (d.kind === 'period') return <Circle key={d.day} cx={cx} cy={cy} r={8 * fit} fill={colors.violaChiaro} />;
          if (d.kind === 'ovulation') {
            return <Circle key={d.day} cx={cx} cy={cy} r={6.6 * fit} stroke={colors.ocra} strokeWidth={1.5} fill="none" />;
          }
          return d.when === 'past' ? (
            <Circle key={d.day} cx={cx} cy={cy} r={4.6 * fit} fill={colors.muto} />
          ) : (
            <Circle key={d.day} cx={cx} cy={cy} r={4.4 * fit} stroke={colors.muto} strokeWidth={1.1} opacity={0.8} fill="none" />
          );
        })}
        {today ? <Today day={today.day} total={total} /> : null}
      </Svg>
    </View>
  );
}

/** Oggi sta sopra gli altri semi e porta il numero del giorno. */
function Today({ day, total }: { day: number; total: number }) {
  const a = -Math.PI / 2 + ((day - 1) / total) * 2 * Math.PI;
  const cx = C + R * Math.cos(a);
  const cy = C + R * Math.sin(a);
  return (
    <>
      <Circle cx={cx} cy={cy} r={20} fill={colors.ink} />
      <Circle cx={cx} cy={cy} r={16.5} fill={colors.ocra} />
      <SvgText x={cx} y={cy + 5.6} fill={colors.ink} fontSize={16} fontFamily={fonts.ui} textAnchor="middle">
        {String(day)}
      </SvgText>
    </>
  );
}
