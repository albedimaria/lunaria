import { StyleSheet, Text, View } from 'react-native';
import type { OutlookDay } from '../domain/outlook';
import { Icon } from './Icon';
import { MoonGlyph } from './MoonGlyph';
import { Seeds } from './Seeds';
import type { Strings } from '../content';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

function spoken(d: OutlookDay, t: Strings): string {
  const what = d.cycleStarts ? t.today.outlookCycle : d.phaseStarts ? t.today.outlookPlant(t.plants[d.phase]) : '';
  return t.today.outlook(t.longDate(d.date), t.band[d.band]) + what + (d.moon ? t.moon.outlook(d.moon) : '');
}

/** I prossimi giorni, uno per riga: giorno, termometro in piccolo e la pianta se inizia una fase o il ciclo. */
export function OutlookRows({ days }: { days: readonly OutlookDay[] }) {
  const t = useStrings();
  return (
    <View testID="outlook">
      {days.map((d) => (
        <View key={d.date} style={styles.row} accessible accessibilityLabel={spoken(d, t)}>
          <Text style={styles.weekday}>{t.weekdayName(d.date)}</Text>
          <Seeds level={d.seed} />
          <View style={styles.mark}>
            {d.moon ? <MoonGlyph lit={d.moon === 'piena' ? 1 : 0} waxing size={15} /> : null}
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
  mark: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  plant: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 20, color: colors.ocra, flexShrink: 1 },
});
