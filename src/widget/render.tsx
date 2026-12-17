import { TIPS } from '../content/tips';
import { localISODate, type ISODate } from '../domain/date';
import { summarize } from '../domain/summary';
import { tipText } from '../domain/tips';
import type { AppState } from '../domain/types';
import { LunariaWidget } from './LunariaWidget';

export const WIDGET_NAME = 'Lunaria';

export function renderWidgetFor(state: AppState, today: ISODate = localISODate()) {
  const s = summarize(state, today, TIPS);
  return <LunariaWidget tip={s.tip ? tipText(s.tip, state.notes) : null} value={s.day?.reading.value ?? null} phase={s.day?.phase ?? null} />;
}
