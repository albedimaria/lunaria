import Svg, { Circle, G, Path } from 'react-native-svg';
import { colors } from './theme';

export type IconName = 'drop' | 'seeds' | 'moon' | 'calendar' | 'gear' | 'heart' | 'thumbUp' | 'thumbDown' | 'chevron' | 'leaf' | 'cramp' | 'head' | 'tired' | 'sleep' | 'bloat';

/** Pollice a filo: polsino e mano, in su. Il pollice in giù è lo stesso ruotato. */
const THUMB = 'M3.5 9 H6.5 V16.5 H3.5 Z M6.5 9 L9.6 3.6 C10.4 2.6 12.1 3.1 11.9 4.6 L11.4 7.8 H15.4 A1.8 1.8 0 0 1 17.2 9.9 L16.2 14.9 A2 2 0 0 1 14.2 16.5 H6.5';

const GEAR = 'M16.02 8.53 L18.23 8.92 L18.23 11.08 L16.02 11.47 L15.30 13.22 L16.58 15.06 L15.06 16.58 L13.22 15.30 L11.47 16.02 L11.08 18.23 L8.92 18.23 L8.53 16.02 L6.78 15.30 L4.94 16.58 L3.42 15.06 L4.70 13.22 L3.98 11.47 L1.77 11.08 L1.77 8.92 L3.98 8.53 L4.70 6.78 L3.42 4.94 L4.94 3.42 L6.78 4.70 L8.53 3.98 L8.92 1.77 L11.08 1.77 L11.47 3.98 L13.22 4.70 L15.06 3.42 L16.58 4.94 L15.30 6.78 Z';

/** Icone a tratto sottile in ocra, da design/notturno.html. */
export function Icon({ name, size = 16, color = colors.ocra }: { name: IconName; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      {name === 'drop' && (
        <Path d="M10 2 C 13 7, 16 10, 16 13 A6 6 0 0 1 4 13 C 4 10, 7 7, 10 2 Z" stroke={color} strokeWidth={1.3} />
      )}
      {name === 'seeds' && (
        <>
          <Circle cx={7} cy={10} r={4.5} stroke={color} strokeWidth={1.3} />
          <Circle cx={13.5} cy={10} r={4.5} stroke={color} strokeWidth={1.3} />
        </>
      )}
      {name === 'moon' && (
        <Path d="M13 3 A8 8 0 1 0 17 14 A6.5 6.5 0 1 1 13 3 Z" stroke={color} strokeWidth={1.3} />
      )}
      {name === 'heart' && (
        <Path
          d="M10 16.5 C 6 13.5, 3 11, 3 7.8 A3.6 3.6 0 0 1 10 6.4 A3.6 3.6 0 0 1 17 7.8 C 17 11, 14 13.5, 10 16.5 Z"
          stroke={color}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
      )}
      {name === 'calendar' && (
        <>
          <Path d="M3.5 5.5 H16.5 V16.5 H3.5 Z" stroke={color} strokeWidth={1.3} strokeLinejoin="round" />
          <Path d="M3.5 8.5 H16.5 M7 3.5 V6.5 M13 3.5 V6.5" stroke={color} strokeWidth={1.3} strokeLinecap="round" />
          <Circle cx={10} cy={12.5} r={1.2} fill={color} />
        </>
      )}
      {name === 'leaf' && (
        <Path
          d="M10 18 V8 M10 13 C5 13 3.5 10 3.5 6.5 C7.5 6.5 10 8.5 10 13 Z M10 10 C10 5.5 12.5 3 16.5 2.5 C16.5 7 14.5 10 10 10 Z"
          stroke={color}
          strokeWidth={1.3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {/* segnali: fitta, testa, occhio chiuso, sonno, gonfiore */}
      {name === 'cramp' && (
        <Path d="M11.5 2.5 L5 11 H9.5 L8.5 17.5 L15 9 H10.5 Z" stroke={color} strokeWidth={1.3} strokeLinejoin="round" />
      )}
      {name === 'head' && (
        <>
          <Circle cx={10} cy={10} r={7} stroke={color} strokeWidth={1.3} />
          <Path d="M6 10.5 L8 8 L10 11.5 L12 8 L14 10.5" stroke={color} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {name === 'tired' && (
        <Path
          d="M3 9 C6 13.5 14 13.5 17 9 M5.5 12.2 L4.3 14.2 M10 13 V15.3 M14.5 12.2 L15.7 14.2"
          stroke={color}
          strokeWidth={1.3}
          strokeLinecap="round"
        />
      )}
      {name === 'sleep' && (
        <Path
          d="M4 5 H10 L4 12 H10 M12 10.5 H16.5 L12 16 H16.5"
          stroke={color}
          strokeWidth={1.3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {name === 'bloat' && (
        <>
          <Circle cx={10} cy={10} r={3.2} stroke={color} strokeWidth={1.3} />
          <Circle cx={10} cy={10} r={7.2} stroke={color} strokeWidth={1.3} strokeDasharray="2.6 2.6" />
        </>
      )}
      {name === 'chevron' && <Path d="M7.5 4.5 L13 10 L7.5 15.5" stroke={color} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />}
      {name === 'thumbUp' && <Path d={THUMB} stroke={color} strokeWidth={1.3} strokeLinejoin="round" />}
      {name === 'thumbDown' && (
        <G rotation={180} origin="10, 10">
          <Path d={THUMB} stroke={color} strokeWidth={1.3} strokeLinejoin="round" />
        </G>
      )}
      {name === 'gear' && (
        <>
          <Path d={GEAR} stroke={color} strokeWidth={1.2} strokeLinejoin="round" />
          <Circle cx={10} cy={10} r={2.6} stroke={color} strokeWidth={1.2} />
        </>
      )}
    </Svg>
  );
}
