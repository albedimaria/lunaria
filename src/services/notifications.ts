import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { NOTIFICATION_LINES } from '../content/notifications';
import { setMood, startCycle } from '../domain/actions';
import { MOOD_ACTIONS, MOOD_ACTION_LABELS } from '../content/notifications';
import { isISODate, localISODate, type ISODate } from '../domain/date';
import { planNotifications } from '../domain/notifications';
import type { AppState, Mood } from '../domain/types';

export const CHANNEL_ID = 'lunaria';
export const PERIOD_CATEGORY = 'period';
export const ACTION_STARTED = 'period-started';
export const ACTION_NOT_YET = 'period-not-yet';
export const MOOD_CATEGORY = 'mood';
const MOOD_ACTION_PREFIX = 'mood-';

let configured = false;
const PLAN_ID = /^(date|late|arriving|band|daily)-/;

/** Canale, azioni e comportamento in primo piano. Idempotente. */
export async function configureNotifications(): Promise<void> {
  if (configured) return;
  configured = true;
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
    { identifier: ACTION_STARTED, buttonTitle: 'È iniziato', options: { opensAppToForeground: true } },
    { identifier: ACTION_NOT_YET, buttonTitle: 'Non ancora', options: { opensAppToForeground: false } },
  ]);
  await Notifications.setNotificationCategoryAsync(
    MOOD_CATEGORY,
    MOOD_ACTIONS.map((mood) => ({
      identifier: `${MOOD_ACTION_PREFIX}${mood}`,
      buttonTitle: MOOD_ACTION_LABELS[mood],
      // apre l'app un istante: senza expo-task-manager, con l'app chiusa l'azione andrebbe persa
      options: { opensAppToForeground: true },
    })),
  );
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

/** Cancella e riprogramma tutto secondo il piano del dominio. */
export async function scheduleAll(state: AppState, today: ISODate): Promise<number> {
  await configureNotifications();
  // cancella solo le notifiche del piano, non quella di prova
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  for (const n of scheduled) {
    if (PLAN_ID.test(n.identifier)) await Notifications.cancelScheduledNotificationAsync(n.identifier);
  }
  if (!state.settings.notificationsEnabled) return 0;
  const perm = await Notifications.getPermissionsAsync();
  if (!perm.granted) return 0;
  const now = Date.now();
  let count = 0;
  for (const n of planNotifications(state, today, NOTIFICATION_LINES)) {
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
export async function sendTestNotification(discreet: boolean): Promise<void> {
  await configureNotifications();
  if (!(await ensurePermission())) throw new Error('Permesso per le notifiche negato');
  await Notifications.scheduleNotificationAsync({
    content: content(discreet ? NOTIFICATION_LINES.discreet : NOTIFICATION_LINES.lateFirst, true),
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
