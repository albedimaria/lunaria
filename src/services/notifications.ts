import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { currentLanguage, STRINGS, stringsFor } from '../content';
import { setMood, startCycle } from '../domain/actions';
import { isISODate, localISODate, type ISODate } from '../domain/date';
import { planNotifications } from '../domain/notifications';
import type { Language } from '../domain/language';
import type { AppState, Mood, Settings } from '../domain/types';

export const CHANNEL_ID = 'lunaria';
export const PERIOD_CATEGORY = 'period';
export const ACTION_STARTED = 'period-started';
export const ACTION_NOT_YET = 'period-not-yet';
export const MOOD_CATEGORY = 'mood';
const MOOD_ACTION_PREFIX = 'mood-';
/** I tre umori che si possono salvare dalla notifica (Android ne mostra al massimo tre). */
const MOOD_ACTIONS: readonly Mood[] = ['stanca', 'serena', 'affettuosa'];

/** Lingua con cui sono stati registrati i pulsanti; null prima della prima volta. */
let configured: Language | null = null;
const PLAN_ID = /^(date|moon|gift|late|arriving|band|daily)-/;

/** Canale, azioni e comportamento in primo piano. Si ripete solo se cambia la lingua dei pulsanti. */
export async function configureNotifications(settings: Pick<Settings, 'language'>): Promise<void> {
  const language = currentLanguage(settings.language);
  if (configured === language) return;
  const labels = STRINGS[language].notificationActions;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Lunaria',
      importance: Notifications.AndroidImportance.DEFAULT,
      lightColor: '#D8A93B',
      showBadge: false,
    });
  }
  await Notifications.setNotificationCategoryAsync(PERIOD_CATEGORY, [
    { identifier: ACTION_STARTED, buttonTitle: labels.started, options: { opensAppToForeground: true } },
    { identifier: ACTION_NOT_YET, buttonTitle: labels.notYet, options: { opensAppToForeground: false } },
  ]);
  await Notifications.setNotificationCategoryAsync(
    MOOD_CATEGORY,
    MOOD_ACTIONS.map((mood) => ({
      identifier: `${MOOD_ACTION_PREFIX}${mood}`,
      buttonTitle: labels.mood[mood],
      // si salva senza aprire l'app: ci pensa il task in background.ts
      options: { opensAppToForeground: false },
    })),
  );
  // solo a registrazione riuscita: dopo un errore si riprova alla prossima modifica
  configured = language;
}

export async function ensurePermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

function content(body: string, periodActions: boolean, moodActions = false, date?: ISODate): Notifications.NotificationContentInput {
  const category = periodActions ? PERIOD_CATEGORY : moodActions ? MOOD_CATEGORY : null;
  return {
    body,
    color: '#D8A93B',
    ...(category ? { categoryIdentifier: category } : {}),
    data: { periodActions, ...(date ? { date } : {}) },
  };
}

function atHour(date: ISODate, hour: number): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d, hour, 0, 0);
}

/**
 * Vero se una notifica del piano è scaduta ma Android non l'ha ancora consegnata: sulle sveglie
 * non esatte si prende fino a un'ora. Riprogrammando va lasciata, altrimenti si perde.
 */
export function isOverdue(id: string, hour: number, now: number): boolean {
  const date = id.replace(PLAN_ID, '');
  return PLAN_ID.test(id) && isISODate(date) && atHour(date, hour).getTime() <= now;
}

/** Cancella e riprogramma tutto secondo il piano del dominio. */
export async function scheduleAll(state: AppState, today: ISODate): Promise<number> {
  await configureNotifications(state.settings);
  // cancella solo le notifiche del piano, non quella di prova
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  const { notificationsEnabled, notificationHour } = state.settings;
  const now = Date.now();
  for (const n of scheduled) {
    if (notificationsEnabled && isOverdue(n.identifier, notificationHour, now)) continue;
    if (PLAN_ID.test(n.identifier)) await Notifications.cancelScheduledNotificationAsync(n.identifier);
  }
  if (!notificationsEnabled) return 0;
  const perm = await Notifications.getPermissionsAsync();
  if (!perm.granted) return 0;
  let count = 0;
  for (const n of planNotifications(state, today, stringsFor(state.settings).notifications)) {
    const when = atHour(n.date, n.hour);
    if (when.getTime() <= now) continue;
    await Notifications.scheduleNotificationAsync({
      identifier: n.id,
      content: content(n.body, n.periodActions, n.moodActions, n.date),
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when, channelId: CHANNEL_ID },
    });
    count++;
  }
  return count;
}

/** Pulsante di debug: la notifica del ritardo, con le azioni, tra pochi secondi. */
export async function sendTestNotification(settings: Settings): Promise<void> {
  await configureNotifications(settings);
  const { notifications, settings: labels } = stringsFor(settings);
  if (!(await ensurePermission())) throw new Error(labels.permissionDenied);
  await Notifications.scheduleNotificationAsync({
    content: content(settings.discreet ? notifications.discreet : notifications.lateFirst, true),
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 3, channelId: CHANNEL_ID },
  });
}

/**
 * Gestisce le azioni delle notifiche: «È iniziato» registra il ciclo oggi,
 * un umore lo salva nel giorno della notifica.
 * Restituisce il nuovo stato, o null se la risposta non cambia niente.
 */
export function stateAfterResponse(
  state: AppState,
  response: Notifications.NotificationResponse,
  today: ISODate = localISODate(),
): AppState | null {
  const action = response.actionIdentifier;
  if (action === ACTION_STARTED) return startCycle(state, today);
  if (action.startsWith(MOOD_ACTION_PREFIX)) {
    const mood = action.slice(MOOD_ACTION_PREFIX.length) as Mood;
    if (!MOOD_ACTIONS.includes(mood)) return null;
    const date = response.notification.request.content.data?.date;
    return setMood(state, isISODate(date) ? date : today, mood);
  }
  return null;
}
