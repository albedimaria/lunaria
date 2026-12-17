import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import { openDb } from '../db/expo';
import { loadState, saveState } from '../db/repository';
import { localISODate } from '../domain/date';
import type { AppState } from '../domain/types';
import { liveUpdate } from '../state/live';
import { updateWidget } from '../widget/update';
import { scheduleAll, stateAfterResponse } from './notifications';

export const RESPONSE_TASK = 'lunaria-notification-response';

/** Salva la scelta fatta su una notifica, con l'app aperta in sottofondo o del tutto chiusa. */
export async function handleBackgroundResponse(response: Notifications.NotificationResponse): Promise<void> {
  let next: AppState | null = null;
  const update = liveUpdate();
  if (update) {
    await update((s) => (next = stateAfterResponse(s, response)) ?? s);
  } else {
    const db = await openDb();
    next = stateAfterResponse(await loadState(db), response);
    if (next) await saveState(db, next);
  }
  if (next) {
    // subito, senza l'attesa di sync.ts: in sottofondo i timer possono restare fermi
    const today = localISODate();
    await Promise.allSettled([updateWidget(next, today), scheduleAll(next, today)]);
  }
  await Notifications.dismissNotificationAsync(response.notification.request.identifier);
}

TaskManager.defineTask<Notifications.NotificationTaskPayload>(RESPONSE_TASK, async ({ data, error }) => {
  if (error || !data || !('actionIdentifier' in data)) return;
  await handleBackgroundResponse(data);
});

Notifications.registerTaskAsync(RESPONSE_TASK).catch((e) => console.warn('azioni in sottofondo', e));
