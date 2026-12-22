import { StyleSheet, Text, View } from 'react-native';
import type { OutlookDay } from '../domain/outlook';
import { SEED_COUNT } from '../domain/thermometer';
import { Icon } from './Icon';
import type { Strings } from '../content';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

const SEEDS = Array.from({ length: SEED_COUNT }, (_, i) => i);

function spoken(d: OutlookDay, t: Strings): string {
  const what = d.cycleStarts ? t.today.outlookCycle : d.phaseStarts ? t.today.outlookPlant(t.plants[d.phase]) : '';
  return t.today.outlook(t.longDate(d.date), t.band[d.band]) + what;
}

/** I prossimi giorni, uno per riga: giorno, termometro in piccolo e la pianta se inizia una fase o il ciclo. */
export function OutlookRows({ days }: { days: readonly OutlookDay[] }) {
  const t = useStrings();
  return (
    <View testID="outlook">
      {days.map((d) => (
        <View key={d.date} style={styles.row} accessible accessibilityLabel={spoken(d, t)}>
          <Text style={styles.weekday}>{t.weekdayName(d.date)}</Text>
          <View style={styles.seeds}>
            {SEEDS.map((s) => (
              <View key={s} style={[styles.seed, s <= d.seed && styles.full]} />
            ))}
          </View>
          <View style={styles.mark}>
            {d.cycleStarts ? <Icon name="drop" size={14} color={colors.violaChiaro} /> : null}
            {d.phaseStarts || d.cycleStarts ? (
              <Text style={styles.plant} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                {t.plants[d.phase]}
              </Text>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 40, gap: 14 },
  weekday: { width: '34%', fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 22, color: colors.osso },
  seeds: { flexDirection: 'row', gap: 4 },
  seed: { width: 8, height: 8, borderRadius: 4, borderWidth: 1, borderColor: colors.ocra },
  full: { backgroundColor: colors.ocra },
  mark: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 5 },
  plant: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 20, color: colors.ocra, flexShrink: 1 },
});
