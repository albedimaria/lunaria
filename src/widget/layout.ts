/** Spazio del widget in dp, dato da Android. */
export interface WidgetSize {
  width: number;
  height: number;
}

export interface WidgetLayout {
  /** compact = una riga; wide = quadrante a sinistra; tall = quadrante in alto, testo sotto. */
  format: 'compact' | 'wide' | 'tall';
  dial: number;
  /** Quanto ingrossare i semi dell'anello perché restino visibili. */
  weight: number;
  tipSize: number;
  tipLines: number;
  padding: number;
}

/** Sotto questa altezza il widget è alto una riga. */
export const COMPACT_HEIGHT = 100;
/** Sopra questa altezza il quadrante passa in alto. */
export const TALL_HEIGHT = 230;
/** Larghezza minima del testo accanto al quadrante, margine compreso: ci sta il termometro intero. */
const WIDE_TEXT = 156;
/** Testo e termometro sotto il quadrante, nel formato alto. */
const TALL_TEXT = 108;

export function widgetLayout({ width, height }: WidgetSize): WidgetLayout {
  if (height < COMPACT_HEIGHT) {
    const padding = 6;
    return { format: 'compact', dial: Math.round(Math.max(40, height - 2 * padding)), weight: 1.7, tipSize: 15, tipLines: 2, padding };
  }
  if (height >= TALL_HEIGHT) {
    const padding = 14;
    const dial = Math.round(Math.min(width - 2 * padding - 16, height - 2 * padding - TALL_TEXT));
    return { format: 'tall', dial, weight: dial > 180 ? 1.1 : 1.25, tipSize: 19, tipLines: 3, padding };
  }
  const padding = 10;
  const dial = Math.round(Math.min(height - 2 * padding, width - 2 * padding - WIDE_TEXT));
  const low = height < 130;
  return { format: 'wide', dial, weight: 1.35, tipSize: low || width < 300 ? 15 : 18, tipLines: low ? 3 : 4, padding };
}
