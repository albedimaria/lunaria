import type { DialDay } from '../domain/dial';
import { colors } from './theme';

/** Il quadrante è disegnato su un quadrato di 340 unità; app e widget lo scalano. */
export const DIAL_BOX = 340;
const C = DIAL_BOX / 2;
const R = 148;
/** Metà della diagonale della tavola: così resta dentro l'anello qualunque sia la sua forma. */
const PLATE_REACH = 133;

export interface Mark {
  day: number;
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}

/**
 * I semi dell'anello, dall'alto in senso orario; oggi è l'ultimo, così sta sopra gli altri.
 * `weight` ingrossa i semi nei formati piccoli, dove altrimenti sparirebbero.
 */
export function dialMarks(days: readonly DialDay[], weight = 1): Mark[] {
  const total = days.length;
  // spazio per seme lungo l'anello: con cicli lunghi i semi si stringono, per non toccarsi
  const slot = (2 * Math.PI * R) / total;
  const radius = (r: number) => Math.min(r * weight, slot * 0.42) * Math.min(1, slot / 30);
  const at = (day: number) => {
    const a = -Math.PI / 2 + ((day - 1) / total) * 2 * Math.PI;
    return { day, cx: C + R * Math.cos(a), cy: C + R * Math.sin(a) };
  };
  const marks: Mark[] = [];
  for (const d of days) {
    if (d.when === 'today') continue;
    if (d.kind === 'period') marks.push({ ...at(d.day), r: radius(8), fill: colors.violaChiaro });
    else if (d.kind === 'ovulation') marks.push({ ...at(d.day), r: radius(6.6), stroke: colors.ocra, strokeWidth: 1.5 * weight });
    else if (d.when === 'past') marks.push({ ...at(d.day), r: radius(4.6), fill: colors.muto });
    else marks.push({ ...at(d.day), r: radius(4.4), stroke: colors.muto, strokeWidth: 1.1 * weight, opacity: 0.8 });
  }
  const today = days.find((d) => d.when === 'today');
  if (today) {
    marks.push({ ...at(today.day), r: 16.5 * Math.min(weight, 1.12) + 3.5, fill: colors.ink });
    marks.push({ ...at(today.day), r: 16.5 * Math.min(weight, 1.12), fill: colors.ocra });
  }
  return marks;
}

/** Misure della tavola dentro un quadrante largo `size`, date le sue proporzioni. */
export function plateSize(size: number, ratio: number): { width: number; height: number } {
  const height = ((2 * PLATE_REACH) / Math.sqrt(1 + ratio * ratio)) * (size / DIAL_BOX);
  return { width: height * ratio, height };
}

/** L'anello come SVG in testo, per il widget. */
export function dialSvg(days: readonly DialDay[], weight = 1): string {
  const n = (x: number) => x.toFixed(1);
  const circles = dialMarks(days, weight).map(
    (m) =>
      `<circle cx="${n(m.cx)}" cy="${n(m.cy)}" r="${n(m.r)}" fill="${m.fill ?? 'none'}"` +
      (m.stroke ? ` stroke="${m.stroke}" stroke-width="${n(m.strokeWidth ?? 1)}"` : '') +
      (m.opacity ? ` opacity="${m.opacity}"` : '') +
      '/>',
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${DIAL_BOX} ${DIAL_BOX}">${circles.join('')}</svg>`;
}
