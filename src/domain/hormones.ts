import { ovulationDay } from './phase';

/** Dall'ipofisi all'ovaio, nell'ordine in cui agiscono nel ciclo. */
export type Hormone = 'fsh' | 'estrogeni' | 'lh' | 'progesterone';

export const HORMONES: readonly Hormone[] = ['fsh', 'estrogeni', 'lh', 'progesterone'];

/** Come si trova un ormone in un giorno, rispetto al suo andamento tipico. */
export type HormoneTrend = 'basso' | 'sale' | 'massimo' | 'scende' | 'intermedio';

/** Punto della curva: giorni dal primo giorno del ciclo (`start`) o dall'ovulazione (`ov`), e livello da 0 a 1. */
type Knot = ['start' | 'ov', number, number];

/**
 * Andamento tipico, in proporzione al massimo di ciascun ormone: non sono concentrazioni.
 * I punti prima dell'ovulazione si contano da lì, così in un ciclo lungo si allunga la prima metà e i picchi
 * restano stretti.
 * - Tempi: estrogeni 34 ore e LH 9 ore prima dell'ovulazione (Häggström 2014, da Pauerstein 1978; Endotext dà
 *   10-12 ore per l'LH); progesterone 6-8 giorni dopo (Manuale MSD).
 * - Altezze di estrogeni e progesterone: produzione giornaliera in Endotext, tabella 1 (36, 380, 250 µg di
 *   estradiolo; 1, 4, 25 mg di progesterone). Quelle di FSH e LH sono schematiche.
 */
const KNOTS: Record<Hormone, readonly Knot[]> = {
  fsh: [['start', 0, 0.5], ['start', 3, 0.55], ['ov', -2.5, 0.32], ['ov', -0.375, 1], ['ov', 1.2, 0.4], ['ov', 3, 0.28], ['ov', 8, 0.16], ['ov', 13, 0.42]],
  estrogeni: [['start', 0, 0.1], ['start', 3, 0.13], ['ov', -5, 0.38], ['ov', -3, 0.7], ['ov', -1.42, 1], ['ov', 1.8, 0.42], ['ov', 7, 0.66], ['ov', 10, 0.42], ['ov', 13, 0.14]],
  lh: [['start', 0, 0.1], ['ov', -4, 0.13], ['ov', -1.8, 0.16], ['ov', -0.375, 1], ['ov', 1.2, 0.2], ['ov', 3, 0.12], ['ov', 13, 0.08]],
  progesterone: [['start', 0, 0.05], ['ov', -2, 0.05], ['ov', 0, 0.12], ['ov', 3, 0.42], ['ov', 7, 1], ['ov', 10, 0.56], ['ov', 13, 0.12]],
};

/** I punti in giorni del ciclo. In un ciclo breve i primi lasciano il posto a quelli vicini all'ovulazione. */
function knotsFor(hormone: Hormone, cycleLength: number): [number, number][] {
  const ov = ovulationDay(cycleLength);
  const fixed = KNOTS[hormone].filter(([from]) => from === 'ov').map(([, d, v]): [number, number] => [ov + d, v]);
  const early = KNOTS[hormone]
    .filter(([from]) => from === 'start')
    .map(([, d, v]): [number, number] => [1 + d, v])
    .filter(([day]) => day < fixed[0][0]);
  return [...early, ...fixed];
}

/** Pendenza della curva in ogni punto: zero sui massimi e sui minimi, media armonica altrove (Fritsch-Carlson). */
function slopes(knots: readonly [number, number][]): number[] {
  const secant = knots.slice(1).map(([x, y], i) => (y - knots[i][1]) / (x - knots[i][0]));
  return knots.map((_, i) => {
    const [a, b] = [secant[i - 1], secant[i]];
    return a === undefined || b === undefined || a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
}

/** Livello di un ormone da 0 a 1 in un giorno del ciclo, anche frazionario. Tra due punti la curva non supera mai i loro valori. */
export function hormoneLevel(hormone: Hormone, day: number, cycleLength: number): number {
  const knots = knotsFor(hormone, cycleLength);
  if (day <= knots[0][0]) return knots[0][1];
  const i = knots.findIndex(([x]) => day <= x);
  if (i < 0) return knots[knots.length - 1][1];
  const m = slopes(knots);
  const [x0, y0] = knots[i - 1];
  const [x1, y1] = knots[i];
  const h = x1 - x0;
  const u = (day - x0) / h;
  const v = 1 - u;
  // cubica di Hermite: passa per i due punti con le pendenze date
  return y0 * (1 + 2 * u) * v * v + m[i - 1] * h * u * v * v + y1 * u * u * (3 - 2 * u) - m[i] * h * u * u * v;
}

/** Il giorno intero più vicino al massimo. */
export function hormonePeakDay(hormone: Hormone, cycleLength: number): number {
  const [peak] = knotsFor(hormone, cycleLength).reduce((best, k) => (k[1] > best[1] ? k : best));
  return Math.max(1, Math.round(peak));
}

/** Variazione nell'arco del giorno che conta come salita o discesa. */
const SLOPE = 0.022;
const LOW = 0.25;

export function hormoneTrend(hormone: Hormone, day: number, cycleLength: number): HormoneTrend {
  if (day === hormonePeakDay(hormone, cycleLength)) return 'massimo';
  const change = hormoneLevel(hormone, day + 0.5, cycleLength) - hormoneLevel(hormone, day - 0.5, cycleLength);
  if (change > SLOPE) return 'sale';
  if (change < -SLOPE) return 'scende';
  return hormoneLevel(hormone, day, cycleLength) < LOW ? 'basso' : 'intermedio';
}
