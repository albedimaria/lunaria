import { FlexWidget, ImageWidget, TextWidget } from 'react-native-android-widget';
import type { Band, Phase } from '../domain/types';
import { PLANT_IMAGE_SMALL } from '../ui/plants';

const INK = '#0C0814';
const OCRA = '#D8A93B';
const FILO = '#3A2C52';
const OSSO = '#EDEBF2';

export interface WidgetProps {
  tip: string | null;
  band: Band | null;
  phase: Phase | null;
}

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
export function LunariaWidget({ tip, band, phase }: WidgetProps) {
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
        paddingHorizontal: 16,
        paddingVertical: 14,
      }}
    >
      {phase ? (
        <FlexWidget style={{ borderRadius: 40, borderWidth: 1, borderColor: OCRA, padding: 3, marginRight: 14 }}>
          <ImageWidget image={PLANT_IMAGE_SMALL[phase]} imageWidth={72} imageHeight={72} radius={36} />
        </FlexWidget>
      ) : null}
      <FlexWidget style={{ flex: 1, flexDirection: 'column' }}>
        <TextWidget
          text={tip ?? 'Segna l’inizio del ciclo per il consiglio del giorno.'}
          maxLines={3}
          truncate="END"
          style={{ fontFamily: 'IMFellEnglish', fontSize: 17, color: OSSO }}
        />
        {band !== null ? (
          <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <TextWidget text="🧸" style={{ fontSize: 12, marginRight: 3 }} />
            {[0, 1, 2, 3, 4].map((i) => (
              <Pip key={i} filled={i <= band} />
            ))}
            <TextWidget text="🔥" style={{ fontSize: 12, marginLeft: 3 }} />
          </FlexWidget>
        ) : null}
      </FlexWidget>
    </FlexWidget>
  );
}
