import { StyleSheet, Text, View } from 'react-native';
import type { OutlookDay } from '../domain/outlook';
import { SEED_COUNT } from '../domain/thermometer';
import { Icon } from './Icon';
import { BAND_LABEL, longDate, weekdayShort } from './labels';
import { colors, fonts } from './theme';

const SEEDS = Array.from({ length: SEED_COUNT }, (_, i) => i);

function spoken(d: OutlookDay): string {
  const what = d.cycleStarts ? ', ciclo previsto' : d.phaseStarts ? `, inizia ${d.plant}` : '';
  return `${longDate(d.date)}: ${BAND_LABEL[d.band]}${what}`;
}

/** I prossimi giorni in breve: giorno, termometro in piccolo e un segno se inizia una fase o il ciclo. */
export function OutlookStrip({ days }: { days: readonly OutlookDay[] }) {
  if (!days.length) return null;
  const marks = days.some((d) => d.phaseStarts || d.cycleStarts);
  return (
    <View style={styles.strip} testID="outlook">
      {days.map((d, i) => (
        <View key={d.date} style={[styles.day, i > 0 && styles.line]} accessible accessibilityLabel={spoken(d)}>
          <Text style={styles.weekday}>{weekdayShort(d.date)}</Text>
          <View style={styles.seeds}>
            {SEEDS.map((s) => (
              <View key={s} style={[styles.seed, s <= d.seed && styles.full]} />
            ))}
          </View>
          {marks ? (
            <View style={styles.mark}>
              {d.cycleStarts ? <Icon name="drop" size={13} color={colors.violaChiaro} /> : null}
              {d.phaseStarts || d.cycleStarts ? (
                <Text style={styles.plant} numberOfLines={1}>
                  {d.plant}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', marginTop: 14, marginHorizontal: 22, borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  day: { flex: 1, alignItems: 'flex-start', gap: 7, paddingRight: 4 },
  line: { borderLeftWidth: 1, borderLeftColor: colors.divider, paddingLeft: 12 },
  weekday: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 18, color: colors.muto },
  seeds: { flexDirection: 'row', gap: 3 },
  seed: { width: 6, height: 6, borderRadius: 3, borderWidth: 1, borderColor: colors.ocra },
  full: { backgroundColor: colors.ocra },
  mark: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 18 },
  plant: { fontFamily: fonts.ui, fontSize: 13.5, lineHeight: 18, color: colors.ocra, flexShrink: 1 },
});
