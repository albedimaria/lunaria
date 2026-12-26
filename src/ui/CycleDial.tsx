import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import type { DialDay } from '../domain/dial';
import type { Phase } from '../domain/types';
import { DIAL_BOX, dialMarks, plateSize } from './dialMarks';
import { PLANT_PLATE } from './plants';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

interface Props {
  days: readonly DialDay[];
  phase: Phase;
  size: number;
  dimmed?: boolean;
  /** Tocco sulla tavola: apre la scheda della pianta. */
  onPressPlant?: () => void;
  /** Tocco su un seme di oggi o del passato: riceve il giorno del ciclo. */
  onPressDay?: (day: number) => void;
}

/** L'anello dei semi in unità del quadrante: chi tocca qui dentro sceglie un giorno. */
const RING_FROM = 122;
const RING_TO = 172;

/** Il ciclo come un quadrante: un seme per giorno dall'alto in senso orario, la pianta della fase in mezzo. */
export function CycleDial({ days, phase, size, dimmed = false, onPressPlant, onPressDay }: Props) {
  const t = useStrings();
  const { source, ratio } = PLANT_PLATE[phase];
  const { width, height } = plateSize(size, ratio);
  const marks = dialMarks(days);
  const hasToday = days.some((d) => d.when === 'today');
  const today = hasToday ? marks[marks.length - 1] : null;

  return (
    <View
      style={{ width: size, height: size, alignSelf: 'center', opacity: dimmed ? 0.5 : 1 }}
      accessible
      accessibilityRole="image"
      accessibilityLabel={today ? t.today.dial(today.day) : undefined}
      testID="cycle-dial"
    >
      <Image
        source={source}
        style={{ position: 'absolute', width, height, left: (size - width) / 2, top: (size - height) / 2 }}
        contentFit="contain"
      />
      <Svg width={size} height={size} viewBox={`0 0 ${DIAL_BOX} ${DIAL_BOX}`} style={StyleSheet.absoluteFill}>
        {marks.map((m, i) => (
          <Circle
            key={i}
            cx={m.cx}
            cy={m.cy}
            r={m.r}
            fill={m.fill ?? 'none'}
            stroke={m.stroke}
            strokeWidth={m.strokeWidth}
            opacity={m.opacity}
          />
        ))}
        {today ? (
          <SvgText x={today.cx} y={today.cy + 5.6} fill={colors.ink} fontSize={16} fontFamily={fonts.ui} textAnchor="middle">
            {String(today.day)}
          </SvgText>
        ) : null}
      </Svg>
      {onPressPlant || onPressDay ? (
        <Pressable
          onPress={(e) => {
            // il tocco è misurato in unità del quadrante, dal centro
            const unit = DIAL_BOX / size;
            const x = e.nativeEvent.locationX * unit - DIAL_BOX / 2;
            const y = e.nativeEvent.locationY * unit - DIAL_BOX / 2;
            const reach = Math.hypot(x, y);
            if (reach < RING_FROM) return onPressPlant?.();
            if (reach > RING_TO || !onPressDay) return;
            // i semi partono dall'alto e girano in senso orario
            const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
            const day = days[Math.round(turn * days.length) % days.length];
            if (day.when !== 'future') onPressDay(day.day);
          }}
          testID="open-plant"
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={StyleSheet.absoluteFill}
        />
      ) : null}
    </View>
  );
}
