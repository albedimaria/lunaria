import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

interface Props {
  year: number;
  month: number;
  onChange: (year: number, month: number) => void;
  size?: number;
  canNext?: boolean;
}

export function shiftMonth(year: number, month: number, delta: number): [number, number] {
  const idx = year * 12 + (month - 1) + delta;
  return [Math.floor(idx / 12), (idx % 12) + 1];
}

export function MonthNav({ year, month, onChange, size = 30, canNext = true }: Props) {
  const t = useStrings();
  return (
    <View style={styles.head}>
      <Text style={[styles.title, { fontSize: size }]} testID="month-title">
        {t.monthName(month)}
        {year !== new Date().getFullYear() ? ` ${year}` : ''}
      </Text>
      <View style={styles.nav}>
        <Pressable
          accessibilityLabel={t.calendar.prevMonth}
          testID="month-prev"
          hitSlop={12}
          onPress={() => onChange(...shiftMonth(year, month, -1))}
          style={styles.arrowBox}
        >
          <Text style={styles.arrow}>‹</Text>
        </Pressable>
        <Pressable
          accessibilityLabel={t.calendar.nextMonth}
          testID="month-next"
          hitSlop={12}
          disabled={!canNext}
          onPress={() => onChange(...shiftMonth(year, month, 1))}
          style={styles.arrowBox}
        >
          <Text style={[styles.arrow, !canNext && { opacity: 0.3 }]}>›</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: fonts.fell, color: colors.osso },
  nav: { flexDirection: 'row', gap: 4 },
  arrowBox: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  arrow: { fontSize: 26, color: colors.muto, fontFamily: fonts.ui },
});
