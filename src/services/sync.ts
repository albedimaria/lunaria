import type { ISODate } from '../domain/date';
import type { AppState } from '../domain/types';
import { scheduleAll } from './notifications';
import { updateWidget } from '../widget/update';

let timer: ReturnType<typeof setTimeout> | null = null;

/** Dopo ogni modifica: riprogramma le notifiche e ridisegna il widget (con un piccolo ritardo). */
export function afterChange(state: AppState, today: ISODate): void {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    scheduleAll(state, today).catch((e) => console.warn('notifiche', e));
    updateWidget(state, today).catch((e) => console.warn('widget', e));
  }, 400);
}
