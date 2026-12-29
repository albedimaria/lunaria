import type { CycleStat } from './insights';

/** Intervalli comuni per un'adulta (NHS, Periods; Irregular periods; Heavy periods). */
export const USUAL_CYCLE = { min: 21, max: 35 } as const;
export const USUAL_PERIOD_MAX = 7;
/** Cicli completi guardati per la nota in Lei. */
export const RANGE_WINDOW = 6;

export type RangeKind = 'short' | 'long' | 'period';

/** Che cosa di un ciclo sta fuori dagli intervalli comuni. Con un contraccettivo ormonale non valgono. */
export function outsideRange(c: { length: number | null; periodLength: number | null }, hormonal: boolean): RangeKind[] {
  if (hormonal) return [];
  const out: RangeKind[] = [];
  if (c.length !== null && c.length < USUAL_CYCLE.min) out.push('short');
  if (c.length !== null && c.length > USUAL_CYCLE.max) out.push('long');
  if (c.periodLength !== null && c.periodLength > USUAL_PERIOD_MAX) out.push('period');
  return out;
}

export interface RangeNote {
  kind: RangeKind;
  count: number;
  /** Cicli guardati: quelli con la durata, o con la fine della mestruazione segnata. */
  of: number;
}

/** Negli ultimi cicli, quanti stanno fuori dagli intervalli comuni e in che cosa. */
export function rangeNotes(stats: readonly CycleStat[], hormonal: boolean): RangeNote[] {
  const recent = stats.slice(-RANGE_WINDOW);
  const kinds: RangeKind[] = ['short', 'long', 'period'];
  return kinds.flatMap((kind) => {
    const count = recent.filter((c) => outsideRange(c, hormonal).includes(kind)).length;
    const of = kind === 'period' ? recent.filter((c) => c.periodLength !== null).length : recent.length;
    return count ? [{ kind, count, of }] : [];
  });
}
