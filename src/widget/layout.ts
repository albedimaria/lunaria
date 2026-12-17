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
/** Larghezza minima del testo accanto al quadrante, margine compreso: ci sta il termometro intero. */
const WIDE_TEXT = 156;

export function widgetLayout({ width, height }: WidgetSize): WidgetLayout {
  if (height < COMPACT_HEIGHT) {
    const padding = 6;
    return { format: 'compact', dial: Math.round(Math.max(40, height - 2 * padding)), weight: 1.7, tipSize: 15, tipLines: 2, padding };
  }
  const narrow = width < 300;
  const pad = { wide: 10, tall: 14 };
  const wide = Math.min(height - 2 * pad.wide, width - 2 * pad.wide - WIDE_TEXT);
  // sotto il quadrante: tre righe di consiglio, il termometro e l'aria fra loro
  const tall = Math.min(width - 2 * pad.tall - 16, height - 2 * pad.tall - (narrow ? 98 : 108));

  // vince la disposizione in cui il quadrante viene più grande
  if (tall >= wide) {
    const dial = Math.round(tall);
    return { format: 'tall', dial, weight: dial > 180 ? 1.1 : 1.3, tipSize: narrow ? 16 : 19, tipLines: 3, padding: pad.tall };
  }
  const low = height < 130;
  return { format: 'wide', dial: Math.round(wide), weight: 1.35, tipSize: low || narrow ? 15 : 18, tipLines: low ? 3 : 4, padding: pad.wide };
}
