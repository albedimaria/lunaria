import { TIPS } from '../content/tips';
import { localISODate, type ISODate } from '../domain/date';
import { summarize } from '../domain/summary';
import { tipText } from '../domain/tips';
import type { AppState } from '../domain/types';
import { COMPACT_HEIGHT, LunariaWidget } from './LunariaWidget';

export const WIDGET_NAME = 'Lunaria';

/** `height` in dp, da widgetInfo: sotto COMPACT_HEIGHT il widget è alto una riga. */
export function renderWidgetFor(state: AppState, today: ISODate = localISODate(), height?: number) {
  const s = summarize(state, today, TIPS);
  return <LunariaWidget tip={s.tip ? tipText(s.tip, state.notes) : null} value={s.day?.reading.value ?? null} phase={s.day?.phase ?? null}
      compact={height !== undefined && height < COMPACT_HEIGHT}
    />;
}
