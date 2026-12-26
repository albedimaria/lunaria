import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from './theme';

/**
 * La luna com'è stasera: il disco scuro e sopra la parte illuminata.
 * Crescente ha la luce a destra, calante a sinistra, come si vede dall'emisfero nord.
 */
export function MoonGlyph({ lit, waxing, size }: { lit: number; waxing: boolean; size: number }) {
  const r = 10;
  // il terminatore è mezza ellisse: piatta al quarto, tonda alla nuova e alla piena
  const rx = Math.max(0.01, r * Math.abs(1 - 2 * lit));
  const bright = `M 12 2 A ${r} ${r} 0 0 1 12 22 A ${rx} ${r} 0 0 ${lit > 0.5 ? 1 : 0} 12 2 Z`;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no">
      <Circle cx={12} cy={12} r={r} fill={colors.notte} stroke={colors.filo} strokeWidth={1} />
      {lit > 0.01 ? <Path d={bright} fill={colors.osso} transform={waxing ? undefined : 'matrix(-1 0 0 1 24 0)'} /> : null}
    </Svg>
  );
}
