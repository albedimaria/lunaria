import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from './theme';

export type IconName = 'drop' | 'seeds' | 'moon';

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
    </Svg>
  );
}
