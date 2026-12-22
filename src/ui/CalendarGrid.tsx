import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CalendarCell } from '../domain/calendar';
import type { ISODate } from '../domain/date';
import { MOOD_EMOJI } from './labels';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

interface Props {
  cells: CalendarCell[];
  selected?: ISODate | null;
  onPress?: (date: ISODate) => void;
  onLongPress?: (date: ISODate) => void;
  /** Giorni non toccabili (es. futuri nell'onboarding). */
  isDisabled?: (date: ISODate) => boolean;
}

export function CalendarGrid({ cells, selected, onPress, onLongPress, isDisabled }: Props) {
  const t = useStrings();
  return (
    <View>
      <View style={styles.row}>
        {t.weekdayInitials.map((d, i) => (
          <Text key={i} style={styles.dow}>
            {d}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((c) => {
          const disabled = isDisabled?.(c.date) ?? false;
          const sel = c.date === selected;
          return (
            <Pressable
              key={c.date}
              testID={`day-${c.date}`}
              accessibilityLabel={`${c.day}${c.intimacy ? `, ${t.calendar.legendIntimacy}` : ''}${c.mood ? `, ${t.mood[c.mood]}` : ''}`}
              accessibilityState={{ selected: sel, disabled }}
              disabled={disabled}
              onPress={() => onPress?.(c.date)}
              onLongPress={() => onLongPress?.(c.date)}
              delayLongPress={350}
              style={styles.cell}
            >
              <View
                style={[
                  styles.circle,
                  c.period === 'recorded' && styles.period,
                  c.period === 'predicted' && [styles.predicted, { borderColor: predictedBorder(c.chance) }],
                  c.ovulation && !c.period && styles.ovulation,
                  c.isToday && !sel && !c.period && !c.ovulation && styles.today,
                  sel && styles.selected,
                ]}
              >
                <Text
                  style={[
                    styles.num,
                    !c.inMonth && styles.out,
                    disabled && styles.out,
                    c.period === 'recorded' && styles.numPeriod,
                    c.ovulation && !c.period && styles.numOvu,
                    sel && styles.numSel,
                  ]}
                >
                  {c.day}
                </Text>
              </View>
              <View style={styles.mark}>
                {c.mood ? (
                  <Text style={styles.emoji}>{MOOD_EMOJI[c.mood]}</Text>
                ) : c.intimacy ? (
                  <View style={styles.dot} testID={`intimacy-${c.date}`} />
                ) : null}
                {c.mood && c.intimacy ? <View style={[styles.dot, styles.dotSide]} testID={`intimacy-${c.date}`} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** Bordo del giorno previsto: più la previsione è sicura, più è pieno. */
function predictedBorder(chance: number): string {
  const alpha = 0.3 + 0.7 * Math.min(1, Math.max(0, chance));
  return `rgba(107, 63, 160, ${alpha.toFixed(2)})`;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  dow: { flex: 1, textAlign: 'center', fontFamily: fonts.ui, fontSize: 14, color: colors.muto, paddingBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, height: 54, alignItems: 'center', paddingTop: 4, gap: 3 },
  circle: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  period: { backgroundColor: colors.viola },
  predicted: { borderWidth: 1.2, borderStyle: 'dashed', borderColor: colors.viola },
  ovulation: { borderWidth: 1.2, borderColor: colors.ocra },
  today: { borderWidth: 1, borderColor: colors.muto },
  selected: { backgroundColor: colors.ocra, borderWidth: 0 },
  num: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.day },
  out: { color: colors.dayOut },
  numPeriod: { color: colors.osso },
  numOvu: { color: colors.ocra },
  numSel: { color: colors.ink, fontFamily: fonts.ui },
  mark: { height: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 11, lineHeight: 13 },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.ocra },
  dotSide: { marginLeft: 3 },
});
