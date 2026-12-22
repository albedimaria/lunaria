import { FlexWidget, ImageWidget, OverlapWidget, SvgWidget, TextWidget } from 'react-native-android-widget';
import type { DialDay } from '../domain/dial';
import { SEED_COUNT, seedLevel } from '../domain/thermometer';
import type { Phase } from '../domain/types';
import { dialSvg, plateSize } from '../ui/dialMarks';
import { PLANT_PLATE, PLANT_PLATE_SMALL } from '../ui/plants';
import { colors } from '../ui/theme';
import { widgetLayout, type WidgetSize } from './layout';

export interface WidgetProps {
  /** Il consiglio del giorno, o l'invito a segnare il primo ciclo. */
  text: string;
  /** Null finché non c'è un ciclo segnato. */
  cycle: { days: readonly DialDay[]; phase: Phase; /** Termometro, da 0 a 4. */ value: number } | null;
  size: WidgetSize;
}

/** Il quadrante di Oggi in piccolo: anello in SVG sopra la tavola della pianta. */
function Dial({ days, phase, size, weight }: { days: readonly DialDay[]; phase: Phase; size: number; weight: number }) {
  const plate = plateSize(size, PLANT_PLATE[phase].ratio);
  return (
    <OverlapWidget style={{ width: size, height: size }}>
      <FlexWidget style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <ImageWidget image={PLANT_PLATE_SMALL[phase]} imageWidth={Math.round(plate.width)} imageHeight={Math.round(plate.height)} />
      </FlexWidget>
      <SvgWidget svg={dialSvg(days, weight)} style={{ width: size, height: size }} />
    </OverlapWidget>
  );
}

function Thermometer({ value }: { value: number }) {
  const level = seedLevel(value);
  return (
    <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', marginTop: 9 }}>
      <TextWidget text="🧸" style={{ fontSize: 12, marginRight: 3 }} />
      {Array.from({ length: SEED_COUNT }, (_, i) => (
        <FlexWidget
          key={i}
          style={{
            width: 9,
            height: 9,
            borderRadius: 5,
            borderWidth: 1,
            borderColor: colors.ocra,
            backgroundColor: i <= level ? colors.ocra : colors.ink,
            marginHorizontal: 2,
          }}
        />
      ))}
      <TextWidget text="🔥" style={{ fontSize: 12, marginLeft: 3 }} />
    </FlexWidget>
  );
}

/** Quadrante, consiglio e termometro. Il formato dipende dallo spazio (vedi layout.ts). */
export function LunariaWidget({ text, cycle, size }: WidgetProps) {
  const { format, dial, weight, tipSize, tipLines, padding } = widgetLayout(size);
  const tall = format === 'tall';
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        flexDirection: tall ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: tall ? 'center' : 'flex-start',
        backgroundColor: colors.ink,
        borderRadius: 26,
        borderWidth: 1,
        borderColor: colors.filo,
        paddingHorizontal: padding + 2,
        paddingVertical: padding,
      }}
    >
      {cycle ? <Dial days={cycle.days} phase={cycle.phase} size={dial} weight={weight} /> : null}
      <FlexWidget
        style={
          tall
            ? { width: 'match_parent', flexDirection: 'column', alignItems: 'center', marginTop: 12 }
            : { flex: 1, flexDirection: 'column', marginLeft: cycle ? (format === 'compact' ? 10 : 14) : 4 }
        }
      >
        <TextWidget
          text={text}
          maxLines={tipLines}
          truncate="END"
          style={{ fontFamily: 'IMFellEnglish', fontSize: tipSize, color: colors.osso, textAlign: tall ? 'center' : 'left' }}
        />
        {cycle && format !== 'compact' ? <Thermometer value={cycle.value} /> : null}
      </FlexWidget>
    </FlexWidget>
  );
}
