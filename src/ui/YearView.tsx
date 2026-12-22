import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { makeDate, weekdayMon0 } from '../domain/date';
import type { yearGrid } from '../domain/history';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

type Month = ReturnType<typeof yearGrid>[number];

const COLUMNS = 3;
const GAP = 18;
/** Margine della schermata che ospita la vista. */
const MARGIN = 22;

/** L'anno in dodici mesi a punti: ciclo, previsione e ovulazione a colpo d'occhio. */
export function YearView({ year, months }: { year: number; months: readonly Month[] }) {
  const { width } = useWindowDimensions();
  const monthWidth = Math.floor((Math.min(width, 520) - 2 * MARGIN - (COLUMNS - 1) * GAP) / COLUMNS);
  return (
    <View style={styles.grid} testID="year-view">
      {months.map((m) => (
        <MiniMonth key={m.month1} year={year} month={m} width={monthWidth} />
      ))}
    </View>
  );
}

function MiniMonth({ year, month, width }: { year: number; month: Month; width: number }) {
  const t = useStrings();
  const cell = width / 7;
  const r = Math.min(4.2, cell * 0.32);
  const offset = weekdayMon0(makeDate(year, month.month1, 1));
  const periodDays = month.days.filter((d) => d.period === 'recorded').length;
  return (
    <View
      style={{ width }}
      accessible
      accessibilityLabel={t.history.monthSummary(t.monthShort(month.month1), periodDays)}
    >
      <Text style={styles.name}>{t.monthShort(month.month1)}</Text>
      {/* sempre sei righe: i mesi restano allineati */}
      <Svg width={width} height={cell * 6} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {month.days.map((d, i) => {
          const slot = offset + i;
          const cx = (slot % 7) * cell + cell / 2;
          const cy = Math.floor(slot / 7) * cell + cell / 2;
          return (
            <Dot key={d.date} cx={cx} cy={cy} r={r} period={d.period} ovulation={d.ovulation} isToday={d.isToday} />
          );
        })}
      </Svg>
    </View>
  );
}

function Dot({ cx, cy, r, period, ovulation, isToday }: { cx: number; cy: number; r: number } & Pick<Month['days'][number], 'period' | 'ovulation' | 'isToday'>) {
  const ring = isToday ? <Circle cx={cx} cy={cy} r={r + 2.2} stroke={colors.osso} strokeWidth={1} fill="none" /> : null;
  let dot;
  if (period === 'recorded') dot = <Circle cx={cx} cy={cy} r={r} fill={colors.violaChiaro} />;
  else if (period === 'predicted') dot = <Circle cx={cx} cy={cy} r={r - 0.6} stroke={colors.violaChiaro} strokeWidth={1.1} fill="none" />;
  else if (ovulation) dot = <Circle cx={cx} cy={cy} r={r - 0.6} stroke={colors.ocra} strokeWidth={1.1} fill="none" />;
  else dot = <Circle cx={cx} cy={cy} r={1.5} fill={colors.filo} />;
  return (
    <>
      {dot}
      {ring}
    </>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: GAP, rowGap: 14 },
  name: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto, marginBottom: 4, marginLeft: 2 },
});
