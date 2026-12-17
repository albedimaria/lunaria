import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { G, Line, Rect, Text as SvgText } from 'react-native-svg';
import type { CycleStat } from '../domain/insights';
import { colors, fonts } from './theme';

const MONTHS = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const HEIGHT = 190;
const TOP = 22;
const BOTTOM = 24;

/**
 * Una barra per ciclo: altezza = durata, parte piena = giorni di mestruazione.
 * La linea tratteggiata è la durata media.
 */
export function CycleChart({ stats, average }: { stats: readonly CycleStat[]; average: number }) {
  const [width, setWidth] = useState(0);
  const max = Math.max(35, ...stats.map((s) => s.length));
  const plot = HEIGHT - TOP - BOTTOM;
  const y = (days: number) => TOP + plot * (1 - days / max);
  const slot = stats.length ? width / stats.length : 0;
  const bar = Math.min(26, slot * 0.56);

  return (
    <View
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      accessible
      accessibilityLabel={`Durata degli ultimi ${stats.length} cicli: ${stats.map((s) => s.length).join(', ')} giorni`}
    >
      {width > 0 ? (
        <Svg width={width} height={HEIGHT}>
          <Line x1={0} x2={width} y1={y(average)} y2={y(average)} stroke={colors.ocra} strokeWidth={1} strokeDasharray="4 4" opacity={0.7} />
          {stats.map((s, i) => {
            const cx = slot * i + slot / 2;
            const x = cx - bar / 2;
            // giorno e mese d'inizio: due cicli nello stesso mese restano distinguibili
            const month = `${Number(s.start.slice(8, 10))} ${MONTHS[Number(s.start.slice(5, 7)) - 1]}`;
            return (
              <G key={s.start}>
                <Rect x={x} y={y(s.length)} width={bar} height={plot * (s.length / max)} rx={3} fill="none" stroke={colors.viola} strokeWidth={1.2} />
                {s.periodLength ? (
                  <Rect x={x} y={y(s.periodLength)} width={bar} height={plot * (s.periodLength / max)} rx={3} fill={colors.viola} />
                ) : null}
                {/* alone di sfondo: la linea della media non attraversa il numero */}
                <SvgText x={cx} y={y(s.length) - 6} fill={colors.ink} stroke={colors.ink} strokeWidth={6} fontSize={12} fontFamily={fonts.ui} textAnchor="middle">
                  {String(s.length)}
                </SvgText>
                <SvgText x={cx} y={y(s.length) - 6} fill={colors.osso} fontSize={12} fontFamily={fonts.ui} textAnchor="middle">
                  {String(s.length)}
                </SvgText>
                <SvgText x={cx} y={HEIGHT - 6} fill={colors.muto} fontSize={11} fontFamily={fonts.ui} textAnchor="middle">
                  {month}
                </SvgText>
              </G>
            );
          })}
        </Svg>
      ) : (
        <View style={{ height: HEIGHT }} />
      )}
    </View>
  );
}

export function ChartLegend() {
  return (
    <View style={styles.legend}>
      <View style={styles.item}>
        <View style={[styles.swatch, { borderWidth: 1.2, borderColor: colors.viola }]} />
        <Text style={styles.text}>durata del ciclo</Text>
      </View>
      <View style={styles.item}>
        <View style={[styles.swatch, { backgroundColor: colors.viola }]} />
        <Text style={styles.text}>mestruazione</Text>
      </View>
      <View style={styles.item}>
        <View style={styles.dash} />
        <Text style={styles.text}>media</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 10 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  dash: { width: 14, borderTopWidth: 1, borderColor: colors.ocra, borderStyle: 'dashed' },
  text: { fontFamily: fonts.ui, fontSize: 14, color: colors.muto },
});
