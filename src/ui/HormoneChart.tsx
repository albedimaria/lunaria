import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { hormoneLevel, HORMONES, hormoneTrend, type Hormone } from '../domain/hormones';
import { OVULATION_MARGIN, ovulationDay, phaseRange } from '../domain/phase';
import { PHASES, type Phase } from '../domain/types';
import { useStrings } from '../state/strings';
import { PLANT_PLATE, PLANT_PLATE_SMALL } from './plants';
import { colors, fonts } from './theme';

/** Altezza di una curva e aria sopra il suo massimo. */
const STRIP = 50;
const TOP = 6;
const AXIS = 32;
const PLATE = 34;
/** Spazio ai lati: il seme di oggi sta intero anche il primo e l'ultimo giorno. */
const SIDE = 10;
const TODAY_R = 11;
/** Punti della curva per ogni giorno: abbastanza per non tagliare il picco stretto dell'LH. */
const STEPS = 8;

/** Ocra per gli ormoni dell'ovaio, viola per quelli dell'ipofisi. Il nome accanto alla curva dice quale. */
const INK: Record<Hormone, string> = {
  fsh: colors.violaChiaro,
  estrogeni: colors.ocra,
  lh: colors.violaChiaro,
  progesterone: colors.ocra,
};

interface Props {
  cycleLength: number;
  periodLength: number;
  /** Giorno del ciclo da segnare; `null` se oggi non sta sulla curva. */
  today: number | null;
  /** Fase da mettere in risalto. */
  phase?: Phase;
}

/**
 * Andamento tipico dei quattro ormoni: quattro curve una sotto l'altra, ognuna con la propria scala,
 * sullo stesso asse dei giorni. Sotto, i semi del quadrante distesi in riga e le piante delle fasi.
 */
export function HormoneChart({ cycleLength, periodLength, today, phase }: Props) {
  const { explain, guide } = useStrings();
  const t = explain.hormones;
  const [width, setWidth] = useState(0);
  const slot = Math.max(0, width - 2 * SIDE) / cycleLength;
  /** Centro di un giorno. */
  const x = (day: number) => SIDE + (day - 0.5) * slot;
  const y = (level: number) => TOP + (STRIP - TOP) * (1 - level);

  const curves = useMemo(() => {
    const at = (day: number) => SIDE + (day - 0.5) * slot;
    return HORMONES.map((hormone) => {
      const points = Array.from({ length: (cycleLength - 1) * STEPS + 1 }, (_, i) => {
        const day = 1 + i / STEPS;
        return `${at(day).toFixed(1)} ${(TOP + (STRIP - TOP) * (1 - hormoneLevel(hormone, day, cycleLength))).toFixed(1)}`;
      });
      const line = `M${points.join('L')}`;
      return { hormone, line, area: `${line}L${at(cycleLength).toFixed(1)} ${STRIP}L${at(1).toFixed(1)} ${STRIP}Z` };
    });
  }, [cycleLength, slot]);

  const ranges = PHASES.map((p) => ({ phase: p, range: phaseRange(p, cycleLength, periodLength) }));
  const band = phase ? ranges.find((r) => r.phase === phase)?.range : null;
  const current = phase ?? ranges.find((r) => r.range && today !== null && today >= r.range.from && today <= r.range.to)?.phase;
  const ov = ovulationDay(cycleLength);
  const label = [
    t.chart(cycleLength),
    ...(today === null ? [] : [`${t.today(today)}: ${HORMONES.map((h) => `${t.names[h]} ${t.trend[hormoneTrend(h, today, cycleLength)]}`).join(', ')}.`]),
    ...(phase && band ? [`${guide.phases[phase].name}: ${guide.days(band.from, band.to, cycleLength)}.`] : []),
  ].join(' ');

  return (
    <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} accessible accessibilityRole="image" accessibilityLabel={label} testID="hormone-chart">
      {curves.map(({ hormone, line, area }) => (
        <View key={hormone} style={styles.strip}>
          <View style={styles.names}>
            <Text style={styles.name}>{t.names[hormone]}</Text>
            {today === null ? null : (
              <Text style={styles.trend} testID={`trend-${hormone}`}>
                {t.trend[hormoneTrend(hormone, today, cycleLength)]}
              </Text>
            )}
          </View>
          {width > 0 ? (
            <Svg width={width} height={STRIP + 1}>
              {band ? <Rect x={x(band.from) - slot / 2} y={0} width={(band.to - band.from + 1) * slot} height={STRIP} fill={colors.notte} /> : null}
              <Line x1={SIDE} x2={width - SIDE} y1={STRIP} y2={STRIP} stroke={colors.filo} strokeWidth={1} />
              <Path d={area} fill={INK[hormone]} opacity={0.14} />
              {today === null ? null : <Line x1={x(today)} x2={x(today)} y1={0} y2={STRIP} stroke={colors.muto} strokeWidth={1} />}
              <Path d={line} fill="none" stroke={INK[hormone]} strokeWidth={2} strokeLinejoin="round" />
              {today === null ? null : (
                <Circle cx={x(today)} cy={y(hormoneLevel(hormone, today, cycleLength))} r={4.5} fill={colors.osso} stroke={colors.ink} strokeWidth={2} />
              )}
            </Svg>
          ) : (
            <View style={{ height: STRIP + 1 }} />
          )}
        </View>
      ))}

      {width > 0 ? (
        <Svg width={width} height={AXIS}>
          {Array.from({ length: cycleLength }, (_, i) => i + 1).map((day) => {
            // il seme di oggi è più grande: copre i vicini, che altrimenti spunterebbero a metà
            if (today !== null && Math.abs(day - today) * slot < TODAY_R + 4) return null;
            const r = (max: number) => Math.min(max, slot * 0.36);
            if (day <= periodLength) return <Circle key={day} cx={x(day)} cy={AXIS / 2} r={r(4.6)} fill={colors.violaChiaro} />;
            if (Math.abs(day - ov) <= OVULATION_MARGIN)
              return <Circle key={day} cx={x(day)} cy={AXIS / 2} r={r(4)} fill="none" stroke={colors.ocra} strokeWidth={1.3} />;
            return <Circle key={day} cx={x(day)} cy={AXIS / 2} r={r(2.4)} fill={colors.muto} />;
          })}
          {today === null ? null : (
            <>
              <Circle cx={x(today)} cy={AXIS / 2} r={TODAY_R + 2} fill={colors.ink} />
              <Circle cx={x(today)} cy={AXIS / 2} r={TODAY_R} fill={colors.ocra} />
              <SvgText x={x(today)} y={AXIS / 2 + 4.4} fill={colors.ink} fontSize={12.5} fontFamily={fonts.ui} textAnchor="middle">
                {String(today)}
              </SvgText>
            </>
          )}
        </Svg>
      ) : (
        <View style={{ height: AXIS }} />
      )}

      <View style={styles.plates}>
        {ranges.map(({ phase: p, range }) => {
          const w = PLATE * PLANT_PLATE[p].ratio;
          // in un ciclo breve una fase può mancare o essere troppo stretta per la sua pianta
          if (!width || !range || (range.to - range.from + 1) * slot < w) return null;
          return (
            <Image
              key={p}
              source={PLANT_PLATE_SMALL[p]}
              style={{ position: 'absolute', height: PLATE, width: w, left: (x(range.from) + x(range.to)) / 2 - w / 2, opacity: !current || p === current ? 1 : 0.45 }}
              contentFit="contain"
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: { marginTop: 12 },
  names: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 12, marginBottom: 2 },
  name: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 21, color: colors.osso },
  trend: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto },
  plates: { height: PLATE, marginTop: 2 },
});
