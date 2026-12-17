import { FlexWidget, ImageWidget, TextWidget } from 'react-native-android-widget';
import { SEED_COUNT, seedLevel } from '../domain/thermometer';
import type { Phase } from '../domain/types';
import { PLANT_IMAGE_SMALL } from '../ui/plants';

const INK = '#0C0814';
const OCRA = '#D8A93B';
const FILO = '#3A2C52';
const OSSO = '#EDEBF2';

export interface WidgetProps {
  tip: string | null;
  /** Lettura del termometro da 0 a 4. */
  value: number | null;
  phase: Phase | null;
  /** Alto una riga sola (4×1): immagine piccola, consiglio su due righe, niente semi. */
  compact?: boolean;
}

/** Sotto questa altezza (dp) il widget usa il layout compatto. */
export const COMPACT_HEIGHT = 100;

function Pip({ filled }: { filled: boolean }) {
  return (
    <FlexWidget
      style={{
        width: 9,
        height: 9,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: OCRA,
        backgroundColor: filled ? OCRA : INK,
        marginHorizontal: 2,
      }}
    />
  );
}

/** Medaglione, consiglio del giorno e termometro, come in design/notturno.html. */
export function LunariaWidget({ tip, value, phase, compact = false }: WidgetProps) {
  const image = compact ? 40 : 72;
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: INK,
        borderRadius: 26,
        borderWidth: 1,
        borderColor: FILO,
        paddingHorizontal: compact ? 12 : 16,
        paddingVertical: compact ? 6 : 14,
      }}
    >
      {phase ? (
        <FlexWidget style={{ borderRadius: 40, borderWidth: 1, borderColor: OCRA, padding: compact ? 2 : 3, marginRight: compact ? 10 : 14 }}>
          <ImageWidget image={PLANT_IMAGE_SMALL[phase]} imageWidth={image} imageHeight={image} radius={image / 2} />
        </FlexWidget>
      ) : null}
      <FlexWidget style={{ flex: 1, flexDirection: 'column' }}>
        <TextWidget
          text={tip ?? 'Segna l’inizio del ciclo per il consiglio del giorno.'}
          maxLines={compact ? 2 : 3}
          truncate="END"
          style={{ fontFamily: 'IMFellEnglish', fontSize: compact ? 14 : 17, color: OSSO }}
        />
        {value !== null && !compact ? (
          <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <TextWidget text="🧸" style={{ fontSize: 12, marginRight: 3 }} />
            {Array.from({ length: SEED_COUNT }, (_, i) => (
              <Pip key={i} filled={i <= seedLevel(value)} />
            ))}
            <TextWidget text="🔥" style={{ fontSize: 12, marginLeft: 3 }} />
          </FlexWidget>
        ) : null}
      </FlexWidget>
    </FlexWidget>
  );
}
