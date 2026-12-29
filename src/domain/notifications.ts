import { dateNotices, GIFT_NOTICE_DAYS } from './anniversary';
import { addDays, compareDates, diffDays, type ISODate } from './date';
import { predict } from './cycle';
import { FULL_MOON_NOTICE_DAYS, fullMoonsBetween } from './moon';
import { seeded } from './tips';
import { dayState } from './today';
import type { AppState, Band } from './types';

export type NotificationKind = 'date' | 'moon' | 'gift' | 'late' | 'arriving' | 'band' | 'daily';

export interface NotificationLines {
  /** Frasi per l'arrivo in una nuova fascia del termometro. */
  band: Record<Band, readonly string[]>;
  /** Due giorni prima del ciclo previsto. */
  arriving: readonly string[];
  /** Due giorni prima, quando le note hanno le scorte: `{nota}` prende l'elenco. */
  arrivingWithSupplies: string;
  /** Il giorno dopo la previsione. */
  lateFirst: string;
  /** I giorni di ritardo successivi. */
  late: readonly string[];
  /** Tre giorni prima di una data importante: `{nota}` prende il suo nome. */
  dateSoon: string;
  /** Due settimane prima, quando ci sono idee regalo: non le nomina, il telefono può vederlo anche lei. */
  giftSoon: string;
  /** Tre giorni prima della luna piena. */
  moonSoon: string;
  /** Come sopra, quando c'è una nota sulla luna piena: `{nota}` prende il testo. */
  moonSoonWithNote: string;
  /** Unisce i nomi di più date che cadono lo stesso giorno: «a e b». */
  joinLabels: (labels: string[]) => string;
  /** Testo unico della versione discreta. */
  discreet: string;
}

export interface PlannedNotification {
  id: string;
  kind: NotificationKind;
  date: ISODate;
  hour: number;
  body: string;
  /** Mostra le azioni «È iniziato» e «Non ancora». */
  periodActions: boolean;
  /** Mostra tre umori da salvare senza aprire l'app. */
  moodActions: boolean;
}

/** L'app si apre di rado: il piano copre più di un ciclo, così le notifiche non si fermano da sole. */
export const HORIZON_DAYS = 45;
export const MAX_PER_WEEK = 3;
/** Ogni quanti giorni ricordare il ritardo. */
const LATE_EVERY = 3;
/** Oltre questi promemoria di ritardo si tace, finché l'app non viene riaperta. */
export const MAX_LATE = 4;

const PRIORITY: Record<NotificationKind, number> = { date: 0, moon: 1, late: 2, gift: 3, arriving: 4, band: 5, daily: 6 };

function pick(lines: readonly string[], seed: string): string {
  return lines[Math.floor(seeded(seed) * lines.length)];
}

/** Al massimo `MAX_PER_WEEK` notifiche in qualsiasi finestra di 7 giorni, una al giorno. */
export function applyWeeklyCap<T extends { date: ISODate; kind: NotificationKind }>(items: readonly T[]): T[] {
  const sorted = [...items].sort(
    (a, b) => PRIORITY[a.kind] - PRIORITY[b.kind] || compareDates(a.date, b.date),
  );
  const kept: T[] = [];
  for (const n of sorted) {
    if (kept.some((k) => k.date === n.date)) continue;
    let fits = true;
    for (let s = -6; s <= 0 && fits; s++) {
      const from = addDays(n.date, s);
      const to = addDays(from, 6);
      const count = kept.filter(
        (k) => compareDates(k.date, from) >= 0 && compareDates(k.date, to) <= 0,
      ).length;
      if (count >= MAX_PER_WEEK) fits = false;
    }
    if (fits) kept.push(n);
  }
  return kept.sort((a, b) => compareDates(a.date, b.date));
}

/** Quali notifiche programmare nei prossimi `horizon` giorni, a partire da oggi. */
export function planNotifications(
  state: AppState,
  today: ISODate,
  lines: NotificationLines,
  horizon: number = HORIZON_DAYS,
): PlannedNotification[] {
  const { settings } = state;
  // prima della configurazione, o dopo aver cancellato tutto, non si avvisa di niente
  if (!settings.notificationsEnabled || !settings.onboarded) return [];
  const hour = settings.notificationHour;
  const last = addDays(today, horizon - 1);
  const inRange = (d: ISODate) => compareDates(d, today) >= 0 && compareDates(d, last) <= 0;
  const make = (kind: NotificationKind, date: ISODate, body: string): PlannedNotification => ({
    id: `${kind}-${date}`,
    kind,
    date,
    hour,
    body: settings.discreet ? lines.discreet : body,
    periodActions: kind === 'late',
    // nella versione discreta i nomi degli umori sui pulsanti direbbero troppo
    moodActions: !settings.discreet && (kind === 'band' || kind === 'daily'),
  });

  const out: PlannedNotification[] = [];

  // Date importanti: non dipendono dal ciclo.
  for (const n of settings.notifyDates ? dateNotices(state.notes.dates, today, last) : []) {
    out.push(make('date', n.on, lines.dateSoon.replace('{nota}', () => lines.joinLabels(n.labels))));
  }

  // Luna piena: nemmeno lei dipende dal ciclo.
  if (settings.notifyMoon) {
    const note = state.notes.moon.piena.trim().replace(/\.+$/, '');
    const body = note ? lines.moonSoonWithNote.replace('{nota}', () => note) : lines.moonSoon;
    for (const full of fullMoonsBetween(addDays(today, FULL_MOON_NOTICE_DAYS), addDays(last, FULL_MOON_NOTICE_DAYS))) {
      out.push(make('moon', addDays(full, -FULL_MOON_NOTICE_DAYS), body));
    }
  }

  if (settings.notifyDates && state.notes.gifts.some((g) => !g.given)) {
    for (const n of dateNotices(state.notes.dates, today, last, GIFT_NOTICE_DAYS)) {
      out.push(make('gift', n.on, lines.giftSoon.replace('{nota}', () => lines.joinLabels(n.labels))));
    }
  }

  const prediction = predict(state.cycles, today);
  if (!prediction.nextStart) return applyWeeklyCap(out);

  // Ritardo: dal giorno dopo la previsione, ogni LATE_EVERY giorni.
  let lateCount = 0;
  for (let d = addDays(prediction.nextStart, 1); settings.notifyCycle && compareDates(d, last) <= 0; d = addDays(d, LATE_EVERY)) {
    if (!inRange(d)) continue;
    if (++lateCount > MAX_LATE) break;
    const first = diffDays(prediction.nextStart, d) === 1;
    out.push(make('late', d, first ? lines.lateFirst : pick(lines.late, d)));
  }

  // Ciclo in arrivo: due giorni prima.
  if (settings.notifyCycle && prediction.lateDays === 0) {
    const d = addDays(prediction.nextStart, -2);
    const supplies = state.notes.supplies.trim();
    const body = supplies ? lines.arrivingWithSupplies.replace('{nota}', supplies) : pick(lines.arriving, d);
    if (inRange(d)) out.push(make('arriving', d, body));
  }

  // Cambio di fascia del termometro.
  const bands = new Map<ISODate, Band>();
  const bandOf = (d: ISODate): Band | null => {
    if (!bands.has(d)) {
      const s = dayState(state, d, today, prediction);
      if (!s) return null;
      bands.set(d, s.reading.band);
    }
    return bands.get(d) ?? null;
  };
  for (let d = today; compareDates(d, last) <= 0; d = addDays(d, 1)) {
    const prev = bandOf(addDays(d, -1));
    const cur = bandOf(d);
    if (settings.notifyBand && cur !== null && prev !== null && cur !== prev) {
      out.push(make('band', d, pick(lines.band[cur], d)));
    }
  }

  const capped = applyWeeklyCap(out);

  if (!settings.daily) return capped;
  const taken = new Set(capped.map((n) => n.date));
  for (let d = today; compareDates(d, last) <= 0; d = addDays(d, 1)) {
    if (taken.has(d)) continue;
    const band = bandOf(d);
    if (band === null) continue;
    capped.push(make('daily', d, pick(lines.band[band], `${d}:daily`)));
  }
  return capped.sort((a, b) => compareDates(a.date, b.date));
}
